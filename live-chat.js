/* HERO live-chat launcher (ABL) — replaces Chatwoot widget.
   Full HERO POW burst cutout, bottom-right, opens Kate Trulove Fetch Mode avatar. */
(function () {
  if (window.__heroLiveChat) return;
  window.__heroLiveChat = 1;

  var HREF = 'https://www.buddyfetch.ai/ginger?mode=fetch';

  var css =
    '.hero-live-chat{position:fixed;right:18px;bottom:22px;width:170px;display:block;' +
    'background:transparent;border:0;padding:0;z-index:9999;text-decoration:none;' +
    '-webkit-tap-highlight-color:transparent;transform-origin:100% 100%;' +
    'transition:transform .15s ease}' +
    '.hero-live-chat:hover{transform:translateY(-2px) scale(1.03)}' +
    '.hero-live-chat:active{transform:translateY(0) scale(.99)}' +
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
    '.hero-live-chat .hlc-tip{display:none}}';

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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
