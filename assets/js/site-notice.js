/**
 * Temporary dismissible side notice (bottom-left so it never overlaps the bottom-right chat button).
 * Flip ENABLED to false (or remove the <script> tag) once the site move is finished.
 */
(function () {
  'use strict';

  var ENABLED = false;
  var STORAGE_KEY = 'lcs-moving-notice-dismissed-v1';

  if (!ENABLED) return;
  try {
    if (window.sessionStorage && window.sessionStorage.getItem(STORAGE_KEY) === '1') return;
  } catch (_) { /* ignore */ }

  function mount() {
    if (document.getElementById('lcs-moving-notice')) return;

    var box = document.createElement('aside');
    box.id = 'lcs-moving-notice';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    box.style.cssText = [
      'position:fixed',
      'left:16px',
      'bottom:16px',
      'z-index:60',
      'max-width:300px',
      'width:calc(100vw - 32px)',
      'background:#131D2B',
      'border:1px solid rgba(56,189,248,0.35)',
      'border-radius:14px',
      'padding:12px 14px',
      'box-shadow:0 14px 30px -12px rgba(0,0,0,0.75)',
      'color:#E2E8F0',
      'font-family:Inter,system-ui,-apple-system,sans-serif',
      'font-size:13px',
      'line-height:1.45',
      'display:flex',
      'align-items:flex-start',
      'gap:10px'
    ].join(';');

    var copy = document.createElement('div');
    copy.style.cssText = 'flex:1 1 auto;min-width:0;';

    var title = document.createElement('div');
    title.textContent = 'Quick Heads-Up';
    title.style.cssText = 'font-weight:700;font-size:12px;letter-spacing:0.04em;text-transform:uppercase;color:#7DD3FC;margin-bottom:3px;';

    var body = document.createElement('div');
    body.textContent = "Just like the Ravens missing the playoffs, we missed something while moving things around — so a few pictures may not show up right now. We're rebuilding it as soon as we can.";
    body.style.cssText = 'color:#CBD5E1;font-size:12.5px;';

    copy.appendChild(title);
    copy.appendChild(body);

    var close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss notice');
    close.textContent = '×';
    close.style.cssText = [
      'flex:none',
      'background:transparent',
      'border:0',
      'color:#94A3B8',
      'font-size:18px',
      'line-height:1',
      'padding:2px 4px',
      'margin:-2px -4px 0 0',
      'cursor:pointer',
      'border-radius:6px'
    ].join(';');
    close.addEventListener('click', function () {
      try {
        if (window.sessionStorage) window.sessionStorage.setItem(STORAGE_KEY, '1');
      } catch (_) { /* ignore */ }
      box.remove();
    });
    close.addEventListener('mouseenter', function () { close.style.color = '#FFFFFF'; });
    close.addEventListener('mouseleave', function () { close.style.color = '#94A3B8'; });

    box.appendChild(copy);
    box.appendChild(close);
    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
