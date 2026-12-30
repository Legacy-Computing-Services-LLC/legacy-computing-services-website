/**
 * SERA — Editable Site Configuration & Staged Product Data
 * Maintained by Legacy Computing Services LLC (Bel Air, Maryland)
 *
 * All copy, demo stage accounts, privacy promises, platform
 * readiness statuses, roadmap milestones, FAQs, and launch toggles live here.
 * Edit this file to update the website without modifying index.html or script.js.
 */
window.SERA_SITE_DATA = {
  SITE_CONFIG: {
    brandName: "SERA",
    etymology: "Latin: bar, bolt, lock",
    companyName: "Legacy Computing Services LLC",
    companyUrl: "https://legacycomputingservices.com",
    companyLocation: "Bel Air, Maryland",
    buildVersion: "1.0.22",
    stagingMode: false,
    stagingLabel: "Live Release",
    releaseManifestUrl: "https://downloads.legacycomputingservices.com/sera/manifest.json",
    downloads: {
      macArm64: "https://downloads.legacycomputingservices.com/sera/v1.0.22/Sera_1.0.22_aarch64.dmg",
      winSetup: "https://downloads.legacycomputingservices.com/sera/v1.0.22/Sera_1.0.22_x64-setup.exe",
      winArm64: "https://downloads.legacycomputingservices.com/sera/v1.0.22/Sera_1.0.22_arm64-setup.exe",
      iosAppStore: "https://apps.apple.com/us/app/id6849968017",
      chromeWebStore: "https://chromewebstore.google.com/detail/kmfenpieacdcijfjlmannldagjkomalc",
      firefoxAmo: "https://addons.mozilla.org/addon/sera-password-manager/",
    },
    sha256: {
      macArm64: "0f69f2b9f0658f64aa576a178ef9382bebf2d494536cd88793323be371fece17",
      winSetup: "7ffb73c70bffe225aefc21adde4f6e2bce6298c987eab002446f6d277fbec246",
      winArm64: "9ff57b70a762be27e304f06b74906e7461e08155dfc1eabd37b9eba34bdff5b5",
    },
    siteUrl: "https://legacycomputingservices.com/sera/",
    contactEmail: "scott@legacycomputingservices.com",
    /** Leave blank while in development; populate with live vault URL at launch. */
    launchVaultUrl: "",
    /** Optional override; defaults to Legacy Computing Services inquiry-handoff.js. */
    waitlistEndpoint: "",
    copyrightYear: "2026",
  },

  DEMO_ACCOUNTS: [
    {
      id: "google-personal",
      service: "Google",
      label: "Personal",
      username: "alex@example.com",
      space: "personal",
      spaceName: "My Space",
      hasTotp: true,
      totpBaseSeed: 482917,
      maskedPassword: "••••••••••••••",
      note: "Primary Google account with 6-digit login code.",
    },
    {
      id: "google-jordan",
      service: "Google",
      label: "Jordan",
      username: "jordan@example.com",
      space: "family",
      spaceName: "Family Space",
      hasTotp: false,
      totpBaseSeed: 0,
      maskedPassword: "••••••••••••",
      note: "Shared in Family Space for household school & calendar access.",
    },
    {
      id: "google-household",
      service: "Google",
      label: "Household",
      username: "family.bills@example.com",
      space: "family",
      spaceName: "Family Space",
      hasTotp: true,
      totpBaseSeed: 731504,
      maskedPassword: "••••••••••••••••",
      note: "Receipts, utility notices, and shared family storage.",
    },
    {
      id: "chase-banking",
      service: "Chase Banking",
      label: "Joint Checking",
      username: "mercer_household",
      space: "family",
      spaceName: "Family Space",
      hasTotp: true,
      totpBaseSeed: 295618,
      maskedPassword: "••••••••••••••••••",
      note: "Monthly mortgage and household bill pay.",
    },
    {
      id: "github",
      service: "GitHub",
      label: "Developer",
      username: "alex.dev",
      space: "personal",
      spaceName: "My Space",
      hasTotp: true,
      totpBaseSeed: 614820,
      maskedPassword: "••••••••••••••••",
      note: "Personal repositories and hardware key backup.",
    },
    {
      id: "metro-electric",
      service: "Metro Electric Utility",
      label: "Home Service",
      username: "acct-8841-mercer",
      space: "family",
      spaceName: "Family Space",
      hasTotp: false,
      totpBaseSeed: 0,
      maskedPassword: "••••••••••••••",
      note: "Auto-pay enabled · paperless statements.",
    },
    {
      id: "netflix",
      service: "Netflix",
      label: "Family Plan",
      username: "family.media@example.com",
      space: "family",
      spaceName: "Family Space",
      hasTotp: false,
      totpBaseSeed: 0,
      maskedPassword: "•••••••••••••",
      note: "Living room and travel streaming.",
    },
  ],

  AUTOFILL_DEMO: {
    origin: "https://accounts.google.com",
    step1Hint: "Email only",
    step2Hint: "Password step",
    email: "jordan@example.com",
    accountTitle: "Google (Jordan)",
    spaceName: "Family Space",
    otherAccounts: [
      { title: "Google (Personal)", email: "alex@example.com", spaceName: "My Space" },
      { title: "Google (Household)", email: "family.bills@example.com", spaceName: "Family Space" },
    ],
  },

  LEGACY_DEMO: {
    letterTitle: "Important First Steps",
    letterBody:
      "Everything our family needs for the first 30 days is grouped below in order. Start with joint banking and electric service, then work through the cancel checklist whenever you are ready.",
    urgent: [
      {
        id: "leg-chase",
        title: "Chase Banking — Joint Checking",
        detail: "Direct deposit, mortgage auto-pay, and emergency savings.",
        directive: "Pass on to Family",
      },
      {
        id: "leg-electric",
        title: "Metro Electric Utility",
        detail: "Home electric account · auto-pay on the 18th.",
        directive: "Pass on to Family",
      },
    ],
    closeList: [
      {
        id: "close-netflix",
        title: "Netflix Family Plan",
        detail: "Monthly streaming subscription — safe to cancel anytime.",
      },
      {
        id: "close-cloud",
        title: "Old Cloud Storage Account",
        detail: "Cancel monthly storage plan after downloading family photos.",
      },
      {
        id: "close-gym",
        title: "Regional Fitness Membership",
        detail: "Call front desk with account number saved inside notes.",
      },
    ],
    privateNote:
      "Items marked Exclude from Legacy (like work or client logins) stay strictly in My Space and are left out of your family's Legacy checklist.",
  },

  PRIVACY_PROMISES: [
    {
      title: "Two things unlock your vault",
      body:
        "SERA uses both the password you remember and your printable Backup Card. Even if someone ever guesses or steals a password elsewhere, they still cannot get in without your paper card.",
    },
    {
      title: "Locked before it leaves your device",
      body:
        "Every login, credit card, note, and shared family folder is locked right on your phone or computer before it ever syncs. We can never read your passwords — and we can never hand over what we don't have.",
    },
    {
      title: "Separate locks for family spaces",
      body:
        "Shared household logins stay separate from your private accounts. Invite family members to a shared Space without opening the rest of your vault.",
    },
    {
      title: "Cleans up after itself",
      body:
        "Step away and SERA locks itself. Copy a password and it clears from your clipboard 30 seconds later so nothing sensitive sits around.",
    },
  ],

  PRICING_PLANS: [
    {
      id: "personal",
      name: "Personal",
      price: "$20",
      period: "/yr",
      tagline: "Simple, private password protection for one person across every device.",
      highlighted: false,
      legacyIncluded: false,
      legacyLabel: "Not included",
      legacyDetail: "Upgrade to Family ($40/yr) for Sera Legacy Mode.",
      features: [
        "1 user · Private My Space",
        "Windows, macOS & iOS native apps + browser extension",
        "Unlimited accounts, 6-digit login codes & Safety Check",
        "Password Rotation Reminders & local Smart Organize",
        "QR Sign-In, Travel Mode & self-destructing Send a Link",
        "Offline encrypted vault & 30-day Trash",
      ],
      ctaLabel: "Download & Start 14-Day Trial",
      ctaHref: "#downloads",
    },
    {
      id: "family",
      name: "Family",
      price: "$40",
      period: "/yr",
      tagline: "Shared household security with full Sera Legacy handoffs for loved ones.",
      highlighted: true,
      badge: "Includes Sera Legacy",
      legacyIncluded: true,
      legacyLabel: "Included (Full)",
      legacyDetail: "Up to 5 Legacy Contacts, 5 Sealed Legacy Access Cards & Guided Walkthrough.",
      features: [
        "Up to 5 household members",
        "Shared Family Space + up to 3 shared Spaces",
        "Full Sera Legacy Mode (Space-scoped handoffs)",
        "Up to 5 Legacy Contacts & 5 Sealed Legacy Access Cards",
        "Family Transfer Code password reset support",
        "Everything in Personal",
      ],
      ctaLabel: "Download & Start 14-Day Trial",
      ctaHref: "#downloads",
    },
    {
      id: "smb",
      name: "SMB / Business",
      price: "$60",
      period: "/user/yr",
      tagline: "Shared Team Spaces with an Admin Center, enforced policies, and audit logs.",
      highlighted: false,
      mspNote: "Included at $0 with Legacy Computing Services Managed IT",
      legacyIncluded: false,
      legacyLabel: "Not included",
      legacyDetail: "Built around shared Team Spaces & business permissions.",
      features: [
        "Seat-based annual licensing ($60/user/yr)",
        "Dedicated Admin Center with Owner / Admin / Member role guide",
        "Enforced Security Policies & immutable Audit Log (CSV/JSON export)",
        "Team Security Dashboard & guided Offboarding Checklist",
        "Private locks per team, separate from personal accounts & 30-day Trash",
      ],
      ctaLabel: "Ask About Team / Managed IT",
      ctaHref: "#staging-updates",
    },
    {
      id: "self-hosted",
      layout: "wide",
      name: "Self-Hosted",
      price: "$80",
      period: "/year",
      subLabel: "Billed yearly · One household (up to 5 seats)",
      tagline: "Flat household license · Run SERA under your own roof",
      highlighted: false,
      badge: "Your Own Server",
      legacyIncluded: true,
      legacyLabel: "Included (Full)",
      legacyDetail: "Up to 5 seats + full Sera Legacy Mode on your own server.",
      leadNote:
        "For most families, our managed cloud ($20–$40/yr) is the easiest choice—everything is already wired up, updated, and maintained for you. If you prefer to run everything under your own roof, we support that too.",
      explanation:
        "Cloud storage is the cheap part—your $80/year license funds ongoing engineering across the Windows, Mac, iOS, Android, and browser apps, continuous security analysis, the documented 22-table Supabase schema and RLS policies, version-to-version migration scripts, and direct email support. We read feedback from both our site and the app stores, and we actively modify and improve SERA based on what real people tell us. It's a team effort to keep a product like this maintained—and coffee isn't cheap.",
      featuresTitle: "What You Get",
      featureItems: [
        {
          title: "All SERA Apps & Extensions:",
          text: "Full access across Windows, macOS (with Safari), iPhone & iPad, Android (in 2.0), Chrome, and Firefox—kept updated as OSes evolve.",
        },
        {
          title: "Complete Self-Hosting Kit:",
          text: "The documented 22-table Supabase schema, Row-Level Security (RLS) policies, and step-by-step setup guide.",
        },
        {
          title: "Tested Upgrade Migrations:",
          text: "Version-to-version database migration scripts so updates don't break your vault.",
        },
        {
          title: "Family Spaces + Sera Legacy Mode:",
          text: "Up to 5 seats included under one flat household license—no per-user math.",
        },
        {
          title: "Priority Self-Hosted Release List:",
          text: "Low-noise direct emails for new versions, schema changes, security advisories, and upcoming roadmap notes.",
        },
        {
          title: "Direct Builder Support:",
          text: "Email help straight from LCS when setting up, configuring RLS, or upgrading your instance.",
        },
        {
          title: "Ongoing Security & Feedback Loop:",
          text: "Continuous security analysis and bug fixes shaped directly by feedback from the site and app stores.",
        },
      ],
      licenseTerms:
        "SERA's apps, schema, migration scripts, and self-hosting kit are proprietary software owned by Legacy Computing Services LLC. Your license covers personal, household use on your own server only—no redistribution, resale, commercial hosting, or republishing to any app store or marketplace. The 5-seat limit defines your non-commercial household license—not your server capacity. Have more than 5 people in your household? Email us—we can add extra seats to your household license without pushing you onto a business plan.",
      ctaLabel: "Buy Self-Hosted ($80/yr)",
      ctaHref: "#staging-updates",
      ctaCheckoutEndpoint: "https://sera-self-hosted-api.legacycomputing.workers.dev/checkout",
      ctaSecondaryLabel: "Ask a Question",
      ctaSelectInterest: "Self-Hosting",
    },
  ],

  PLATFORMS: [
    {
      name: "Windows & Mac Desktop",
      status: "Live · v1.0.22",
      statusKind: "built",
      target: "Windows 10/11 & macOS (All Apple Silicon Macs)",
      summary:
        "Windows Hello and Touch ID unlock, SMB Admin Center, drag-and-drop Spaces, and auto-updates.",
      highlight: "",
    },
    {
      name: "iPhone & iPad (iOS)",
      status: "Live · App Store",
      statusKind: "built",
      target: "iOS 17+ · AutoFill, Passkeys & 2FA",
      summary:
        "Face ID unlock, built-in Authenticator, synced passkeys, full editing, and 1-tap QR pairing.",
      highlight: "",
    },
    {
      name: "Chrome Extension",
      status: "Live",
      statusKind: "built",
      target: "Chrome, Brave & Chromium",
      summary:
        "One-click install from the Chrome Web Store. Fills passwords, passkeys, and 2FA codes, and unlocks with Sera Desktop.",
      highlight: "",
    },
    {
      name: "Safari Extension (macOS)",
      status: "Bundled in Mac",
      statusKind: "built",
      target: "macOS Safari",
      summary:
        "Signed, notarized, and included inside the macOS v1.0.22 installer. No separate download needed.",
      highlight: "",
    },
    {
      name: "Firefox Add-ons",
      status: "Live",
      statusKind: "built",
      target: "Firefox 142+ (Desktop)",
      summary:
        "One-click install from Mozilla Add-ons. Fills passwords, passkeys, and 2FA codes, and unlocks with Sera Desktop.",
      highlight: "",
    },
    {
      name: "Microsoft Edge Add-ons",
      status: "Coming Soon",
      statusKind: "planned",
      target: "Microsoft Edge",
      summary:
        "Ready to publish once Microsoft finishes company verification.",
      highlight: "",
    },
    {
      name: "Self-Hosted Option",
      status: "Included",
      statusKind: "built",
      target: "Your Own Server or Home Lab",
      summary:
        "Run your sync server on your own hardware using our ready-made self-hosting setup.",
      highlight: "",
    },
  ],

  ROADMAP_PHASES: [
    {
      phase: "Phase I",
      label: "Completed · Desktop & Core Vault",
      state: "complete",
      items: [
        "Windows & notarized macOS Desktop apps (v1.0.22) with Windows Hello & Touch ID",
        "Bundled macOS Safari extension + automatic Chrome/Firefox desktop unlock",
        "Live Stripe billing ($20 / $40 / $60 per user/yr), MD sales tax & self-serve Billing Portal",
        "SMB Admin Center, Role Guide, Security Policies, Audit Log & Offboarding Checklist",
        "Synced WebAuthn passkeys, automatic 2FA code fill & auto-detected payment card brands",
        "Sera Legacy Mode, self-destructing links, Travel Mode & Rotation Reminders",
      ],
    },
    {
      phase: "Phase II",
      label: "Live Now · Mobile & Browser Stores",
      state: "current",
      items: [
        "iPhone & iPad app live on the Apple App Store (v1.0.6 update queued)",
        "Chrome Web Store extension live with one-click install",
        "Firefox Add-ons (AMO) extension live with one-click install",
        "Edge Add-ons registered — waiting on Microsoft company vetting",
        "Windows on ARM installer live (Snapdragon Copilot+ & Surface PCs)",
      ],
    },
    {
      phase: "Phase III",
      label: "Planned Next",
      state: "planned",
      items: [
        "Microsoft Azure Artifact Signing for Windows installers (removes SmartScreen prompt)",
        "Windows 11 & macOS OS-native system Passkey Providers",
        "Native Android app (Kotlin & Jetpack Compose)",
        "Independent third-party security review",
      ],
    },
  ],

  FAQS: [
    {
      id: "faq-zk",
      question: "Can Legacy Computing Services ever read my passwords?",
      answer:
        "No. Your Sera Password and printable Backup Card never leave your device. Every login, Space name, note, credit card, and shared link is locked on your device before it is ever saved or synced.",
    },
    {
      id: "faq-why",
      question: "Why build SERA when other password managers already exist?",
      answer:
        "Most password managers got bloated with pop-ups, upsells, and features nobody asked for. A Certified Ethical Hacker leads the build with hands-on code checks at every major release, but the honest reason we built SERA is simpler: we use it ourselves every day, and we wouldn't trust our own families' passwords to it if we didn't.",
    },
    {
      id: "faq-pricing",
      question: "Why is Sera Legacy included with Family ($40/yr)?",
      answer:
        "Sera Legacy is built for passing accounts and instructions to loved ones, so keeping it inside the Family plan keeps the lineup simple: Personal ($20/yr) is just for you, and Family ($40/yr) covers up to 5 people plus full Legacy handoffs. Even if you live alone and only want one trusted adult child or sibling covered for emergencies, Family is $40/yr total — less than most single-user password managers.",
    },
    {
      id: "faq-trial",
      question: "What happens if my 14-day trial ends or I cancel?",
      answer:
        "Your passwords are never held hostage. Sera switches to Read-Only Mode so every existing login stays readable, copyable, and exportable. Creating or editing new items simply requires an active yearly plan.",
    },
    {
      id: "faq-forgot",
      question: "What happens if I forget my Sera Password?",
      answer:
        "Because we never know your password, a normal 'reset password' email cannot unlock your vault. Instead, you can keep an optional paper Recovery Key in a safe, or use Family Assisted Reset — where an approved trusted contact sends you a one-time 15-minute code after confirming it's really you.",
    },
    {
      id: "faq-legacy",
      question: "If I set up Sera Legacy, can my family see everything right away?",
      answer:
        "No. You pick a 7-, 14-, or 30-day waiting period so you can cancel any request you didn't expect. Anything you mark Exclude from Legacy (like work or client logins) is also left out of your family's Legacy checklist.",
    },
    {
      id: "faq-extension",
      question: "How does the browser extension stop shady websites from stealing logins?",
      answer:
        "The autofill menu stays walled off from the webpage, so a shady site can't read your options or trick you into filling. It only fills when you click on a real, secure HTTPS site—and keeps your unlocked logins strictly in memory, never saved loose on your drive.",
    },
    {
      id: "faq-status",
      question: "Can I try SERA today?",
      answer:
        "Yes! Windows & notarized Mac desktop apps (with bundled Safari extension), the iPhone & iPad app on the Apple App Store, the Chrome Web Store extension, and the Firefox Add-ons extension are all live today with a 14-day free trial. Edge + Windows publisher signing are waiting on Microsoft verification.",
    },
    {
      id: "faq-continuity",
      question: "What happens to my vault if Legacy Computing Services ever stops running SERA?",
      answer:
        "Your vault runs offline-first directly on your devices. Even if a subscription lapses or our servers ever go offline, your existing passwords remain readable, copyable, and exportable in standard formats (CSV and encrypted JSON) alongside your printable Emergency Binder / Backup Card—and you can optionally self-host your own sync server under your own roof.",
    },
    {
      id: "faq-self-hosted-price",
      question: "Why is Self-Hosted $80/year if I'm running my own server?",
      answer:
        "For most families, our managed cloud ($20–$40/yr) is simpler because everything is already wired up and maintained for you. If you prefer to self-host, server storage is the inexpensive part—your $80/year flat license pays for ongoing development across all desktop, mobile, and browser apps, continuous security analysis, tested database migration scripts, the documented 22-table RLS schema, priority Self-Hosted Release List emails, and direct support. We also read every piece of feedback from our site and the app stores and actively update SERA based on what users need. It's a maintained product—and coffee isn't cheap. Self-hosted files and schemas are licensed strictly for your own household use and may not be redistributed, resold, or republished to any app store. The 5-seat cap isn't about limiting your hardware—it defines a non-commercial household license so personal self-hosting stays distinct from business deployments or resale. If your household has more than 5 people, just email us and we'll add extra non-commercial seats without moving you to an SMB plan.",
    },
  ],
};
