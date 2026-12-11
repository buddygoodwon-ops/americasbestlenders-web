/* HERO live-chat launcher (ABL) — replaces Chatwoot widget.
   Full HERO POW burst cutout, bottom-right, opens Kate Trulove Fetch Mode avatar.

   Reveal behavior (Glenn, 2026-12-11): the button stays hidden on page load and
   fades/slides in (~300ms) once the visitor reaches the phone / Kate section
   (.hero-photo-frame) — shown when it is about half in view or has been scrolled
   past — and fades out again if the visitor scrolls back above it. On pages with no
   phone section it reveals after ~40% of the page has been scrolled. Respects
   prefers-reduced-motion (no animation). Same link, size and cutout as before. */
(function () {
  if (window.__heroLiveChat) return;
  window.__heroLiveChat = 1;

  var HREF = 'https://www.buddyfetch.ai/ginger?mode=fetch';

  var css =
    '.hero-live-chat{position:fixed;right:18px;bottom:22px;width:170px;display:block;' +
    'background:transparent;border:0;padding:0;z-index:9999;text-decoration:none;' +
    '-webkit-tap-highlight-color:transparent;transform-origin:100% 100%;' +
    'opacity:0;visibility:hidden;pointer-events:none;transform:translateY(16px);' +
    'transition:opacity .3s ease,transform .3s ease,visibility 0s linear .3s}' +
    '.hero-live-chat.hlc-show{opacity:1;visibility:visible;pointer-events:auto;transform:none;' +
    'transition:opacity .3s ease,transform .3s ease,visibility 0s linear 0s}' +
    '.hero-live-chat.hlc-show:hover{transform:translateY(-2px) scale(1.03)}' +
    '.hero-live-chat.hlc-show:active{transform:translateY(0) scale(.99)}' +
    '.hero-live-chat:focus-visible{outline:3px solid #DC143C;outline-offset:8px;border-radius:10px}' +
    '.hero-live-chat img{width:100%;height:auto;display:block;' +
    'filter:drop-shadow(0 7px 14px rgba(0,0,0,.38))}' +
    '.hero-live-chat .hlc-tip{position:absolute;right:calc(100% + 10px);top:50%;transform:translateY(-50%);' +
    'background:#111;color:#fff;font:600 13px/1 system-ui,-apple-system,Segoe UI,Arial,sans-serif;' +
    'padding:9px 11px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;' +
    'transition:opacity .15s ease;filter:none}' +
    '.hero-live-chat:hover .hlc-tip,.hero-live-chat:focus-visible .hlc-tip{opacity:1}' +
    '@media (max-width:900px){.hero-live-chat{bottom:100px;right:14px}}' +
    '@media (max-width:480px){.hero-live-chat{width:120px;bottom:84px;right:10px}' +
    '.hero-live-chat .hlc-tip{display:none}}' +
    '@media (prefers-reduced-motion: reduce){.hero-live-chat,.hero-live-chat.hlc-show{transition:none}}';

  function mount() {
    if (document.querySelector('.hero-live-chat')) return;
    var st = document.createElement('style');
    st.id = 'hero-live-chat-css';
    st.textContent = css;
    document.head.appendChild(st);

    var a = document.createElement('a');
    a.className = 'hero-live-chat';
    a.href = HREF;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Live chat — talk to Kate now');
    a.setAttribute('title', 'Live chat');
    a.innerHTML =
      '<img src="hero-pow-burst.png" width="680" height="503" ' +
      'alt="Live chat with Kate — HERO logo" decoding="async">' +
      '<span class="hlc-tip" aria-hidden="true">Live chat</span>';
    document.body.appendChild(a);
    setupReveal(a);
  }

  function setupReveal(el) {
    var target = document.querySelector('.hero-photo-frame') || document.querySelector('.phone');
    var shown = false, raf = 0;

    function want() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (target) {
        var r = target.getBoundingClientRect();
        /* "about half in view" = top reached the viewport middle;
           "scrolled past" = section now above the viewport. */
        var reached = (r.top <= window.innerHeight * 0.5) || (r.bottom <= 0);
        return y > 4 && reached;
      }
      /* no phone section: reveal after ~40% of the page has been scrolled */
      var doc = document.documentElement;
      var max = Math.max(0, (doc.scrollHeight || document.body.scrollHeight) - window.innerHeight);
      return max > 0 ? (y / max) >= 0.4 : false;
    }
    function apply() { raf = 0; var n = want(); if (n !== shown) { shown = n; el.classList.toggle('hlc-show', n); } }
    function schedule() { if (!raf) raf = requestAnimationFrame(apply); }

    if (target && 'IntersectionObserver' in window) {
      /* re-evaluate as the phone section crosses the viewport middle / leaves the top */
      new IntersectionObserver(schedule, { threshold: [0, 0.5], rootMargin: '0px 0px -50% 0px' }).observe(target);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('orientationchange', schedule, { passive: true });

    apply();
    if (document.readyState !== 'complete') window.addEventListener('load', schedule);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
