/* HERO live-chat launcher (ABL) — replaces Chatwoot widget.
   Round POW HERO icon, bottom-right, opens Kate Trulove Fetch Mode avatar. */
(function () {
  if (window.__heroLiveChat) return;
  window.__heroLiveChat = 1;

  var HREF = 'https://www.buddyfetch.ai/ginger?mode=fetch';

  var css =
    '.hero-live-chat{position:fixed;right:20px;bottom:22px;width:64px;height:64px;border-radius:50%;' +
    'display:flex;align-items:center;justify-content:center;background:#fff;padding:0;' +
    'box-shadow:0 10px 26px rgba(0,0,0,.22),0 2px 8px rgba(0,0,0,.12);z-index:9999;' +
    'text-decoration:none;-webkit-tap-highlight-color:transparent;' +
    'transition:transform .15s ease,box-shadow .15s ease}' +
    '.hero-live-chat:hover{transform:translateY(-2px) scale(1.03);box-shadow:0 14px 30px rgba(0,0,0,.26)}' +
    '.hero-live-chat:active{transform:translateY(0) scale(.98)}' +
    '.hero-live-chat:focus-visible{outline:3px solid #DC143C;outline-offset:3px}' +
    '.hero-live-chat img{width:100%;height:100%;border-radius:50%;display:block}' +
    '.hero-live-chat .hlc-dot{position:absolute;top:2px;right:2px;width:13px;height:13px;border-radius:50%;' +
    'background:#22c55e;border:2px solid #fff;box-sizing:content-box}' +
    '.hero-live-chat .hlc-tip{position:absolute;right:76px;top:50%;transform:translateY(-50%);' +
    'background:#111;color:#fff;font:600 13px/1 system-ui,-apple-system,Segoe UI,Arial,sans-serif;' +
    'padding:9px 11px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;' +
    'transition:opacity .15s ease}' +
    '.hero-live-chat:hover .hlc-tip,.hero-live-chat:focus-visible .hlc-tip{opacity:1}' +
    '@media (max-width:900px){.hero-live-chat{bottom:100px;right:16px}}' +
    '@media (max-width:480px){.hero-live-chat{width:60px;height:60px;right:14px;bottom:86px}' +
    '.hero-live-chat .hlc-tip{display:none}}' +
    '@media (max-width:380px){.hero-live-chat{width:56px;height:56px;bottom:80px;right:12px}}';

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
      '<img src="hero-pow-icon-256.png" srcset="hero-pow-icon-256.png 1x, hero-pow-icon-512.png 2x" ' +
      'width="64" height="64" alt="Live chat with Kate — HERO logo" loading="lazy" decoding="async">' +
      '<span class="hlc-dot" aria-hidden="true"></span>' +
      '<span class="hlc-tip" aria-hidden="true">Live chat</span>';
    document.body.appendChild(a);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
