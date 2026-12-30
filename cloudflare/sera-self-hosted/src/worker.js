const ALLOWED_ORIGINS = new Set([
  "https://legacycomputingservices.com",
  "https://www.legacycomputingservices.com",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
  "http://localhost:8000",
  "http://127.0.0.1:8000",
]);

const SESSION_ID_RE = /^cs_(live|test)_[A-Za-z0-9]{10,200}$/;

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (ALLOWED_ORIGINS.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function jsonResponse(request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders(request),
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function isConfigured(env) {
  return Boolean(
    (env.STRIPE_SECRET_KEY || "").trim() &&
      (env.STRIPE_PRICE_ID || "").trim() &&
      env.PRIVATE_KIT &&
      (env.KIT_OBJECT_KEY || "").trim()
  );
}

async function verifyPaidSession(env, sessionId) {
  if (!SESSION_ID_RE.test(sessionId || "")) {
    return { ok: false, status: 400, error: "Invalid checkout session ID." };
  }

  const url =
    `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}` +
    "?expand[]=line_items&expand[]=subscription";

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY.trim()}`,
    },
  });

  if (!res.ok) {
    return {
      ok: false,
      status: res.status === 404 ? 404 : 502,
      error: "Could not verify checkout session.",
    };
  }

  const session = await res.json();
  if (session.status !== "complete" || session.payment_status !== "paid") {
    return {
      ok: false,
      status: 402,
      error: "Payment has not completed for this session.",
    };
  }

  const lineItems = session.line_items?.data || [];
  const matchesPrice = lineItems.some(
    (item) => item?.price?.id === env.STRIPE_PRICE_ID.trim()
  );
  if (!matchesPrice) {
    return {
      ok: false,
      status: 403,
      error: "This checkout session does not cover SERA Self-Hosted.",
    };
  }

  const sub = session.subscription;
  if (
    sub &&
    typeof sub === "object" &&
    (sub.status === "canceled" || sub.status === "incomplete_expired")
  ) {
    return {
      ok: false,
      status: 403,
      error: "This Self-Hosted license is no longer active.",
    };
  }

  return {
    ok: true,
    customerEmail:
      session.customer_details?.email || session.customer_email || "",
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (path === "/health" && request.method === "GET") {
      return jsonResponse(request, {
        ok: true,
        configured: isConfigured(env),
        kitVersion: env.KIT_VERSION || "1.0.22",
      });
    }

    if (!isConfigured(env)) {
      return jsonResponse(
        request,
        { ok: false, error: "Self-hosted checkout is not configured yet." },
        503
      );
    }

    if (path === "/checkout" && request.method === "POST") {
      let customerEmail = "";
      try {
        const body = await request.json();
        if (typeof body?.email === "string") {
          const trimmed = body.email.trim().toLowerCase();
          if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
            customerEmail = trimmed;
          }
        }
      } catch {
        // Optional body
      }

      const form = new URLSearchParams();
      form.set("mode", "subscription");
      form.set("line_items[0][price]", env.STRIPE_PRICE_ID.trim());
      form.set("line_items[0][quantity]", "1");
      form.set(
        "success_url",
        `${env.DOWNLOAD_PAGE_URL}?session_id={CHECKOUT_SESSION_ID}`
      );
      form.set("cancel_url", env.CANCEL_URL);
      form.set("allow_promotion_codes", "true");
      form.set("automatic_tax[enabled]", "true");
      form.set("billing_address_collection", "auto");
      form.set("allowed_payment_method_types[0]", "card");
      form.set("allowed_payment_method_types[1]", "link");
      form.set("branding_settings[display_name]", "Sera");
      form.set("branding_settings[background_color]", "#f8fafc");
      form.set("branding_settings[button_color]", "#06b6d4");
      form.set("branding_settings[border_style]", "rounded");
      form.set("branding_settings[font_family]", "inter");
      form.set("metadata[app]", "sera");
      form.set("metadata[tier]", "self_hosted");
      form.set("metadata[seats]", "5");
      if (customerEmail) {
        form.set("customer_email", customerEmail);
      }

      const stripeRes = await fetch(
        "https://api.stripe.com/v1/checkout/sessions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${env.STRIPE_SECRET_KEY.trim()}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: form.toString(),
        }
      );

      if (!stripeRes.ok) {
        return jsonResponse(
          request,
          { ok: false, error: "Could not start Stripe checkout session." },
          502
        );
      }

      const session = await stripeRes.json();
      if (!session?.id || !session?.url) {
        return jsonResponse(
          request,
          { ok: false, error: "Stripe did not return a checkout URL." },
          502
        );
      }

      return jsonResponse(request, {
        ok: true,
        url: session.url,
        sessionId: session.id,
      });
    }

    if (path === "/verify" && request.method === "GET") {
      const sessionId = url.searchParams.get("session_id") || "";
      const check = await verifyPaidSession(env, sessionId);
      if (!check.ok) {
        return jsonResponse(
          request,
          { ok: false, error: check.error },
          check.status
        );
      }
      return jsonResponse(request, {
        ok: true,
        customerEmail: check.customerEmail,
        kitVersion: env.KIT_VERSION || "1.0.22",
        fileName: env.KIT_OBJECT_KEY,
        sha256: env.KIT_SHA256 || "",
      });
    }

    if (path === "/download" && request.method === "GET") {
      const sessionId = url.searchParams.get("session_id") || "";
      const check = await verifyPaidSession(env, sessionId);
      if (!check.ok) {
        return jsonResponse(
          request,
          { ok: false, error: check.error },
          check.status
        );
      }

      const object = await env.PRIVATE_KIT.get(env.KIT_OBJECT_KEY);
      if (!object) {
        return jsonResponse(
          request,
          { ok: false, error: "Kit file not found in private storage." },
          404
        );
      }

      return new Response(object.body, {
        status: 200,
        headers: {
          ...corsHeaders(request),
          "Content-Type": "application/zip",
          "Content-Disposition": `attachment; filename="${env.KIT_OBJECT_KEY}"`,
          "Cache-Control": "private, no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

    return jsonResponse(request, { ok: false, error: "Not found." }, 404);
  },
};
