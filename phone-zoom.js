/* phone-zoom.js — America's Best Lenders
   On phones/tablets: tap the hero phone → it straightens, zooms into its
   screen until the screen fills the display, then opens Kate (Ginger). */
(function () {
  var GINGER_URL = 'https://www.buddyfetch.ai/ginger?mode=fetch';
  var MQ = '(max-width: 900px), (hover: none) and (pointer: coarse)';

  function init() {
    var phone = document.querySelector('.hero-photo-frame .phone') || document.querySelector('.phone');
    if (!phone) return;
    var screenEl = phone.querySelector('.phone-screen') || phone;
    var busy = false;

    function isMobile() {
      return window.__abl_phoneZoomForce || window.matchMedia(MQ).matches;
    }

    // Hint that the phone is tappable (mobile only)
    function syncCursor() {
      phone.style.cursor = isMobile() ? 'pointer' : '';
      if (isMobile()) {
        phone.setAttribute('role', 'link');
        phone.setAttribute('aria-label', 'Tap to talk to Kate now');
      }
    }
    syncCursor();
    window.addEventListener('resize', syncCursor);

    phone.addEventListener('click', function (e) {
      if (!isMobile() || busy) return;
      if (e.target.closest('.phone-btn')) return; // keep side buttons working
      e.preventDefault();
      busy = true;
      zoom();
    });

    function go() {
      if (window.__abl_phoneZoomDryRun) { console.log('[phone-zoom] would open', GINGER_URL); return; }
      window.location.href = GINGER_URL;
    }

    function zoom() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return go();

      var vw = window.innerWidth, vh = window.innerHeight;
      var r = phone.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var w = phone.offsetWidth, h = phone.offsetHeight;
      var sw = screenEl.offsetWidth || w, sh = screenEl.offsetHeight || h;
      var tilt = getComputedStyle(phone).transform;
      if (!tilt || tilt === 'none') tilt = 'rotate(0deg)';

      // Backdrop
      var back = document.createElement('div');
      back.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#0b0b0d;opacity:0;pointer-events:auto;';

      // Clone the phone into a fixed layer so nothing clips it
      var clone = phone.cloneNode(true);
      clone.removeAttribute('id');
      clone.style.cssText += ';position:fixed;margin:0;left:' + (cx - w / 2) + 'px;top:' + (cy - h / 2) +
        'px;width:' + w + 'px;height:' + h + 'px;z-index:2147483001;transform:' + tilt +
        ';transform-origin:50% 50%;transition:none;animation:none;will-change:transform;';

      // Keep the video playing in the clone at the same spot
      var v0 = phone.querySelector('video'), v1 = clone.querySelector('video');
      if (v0 && v1) {
        v1.muted = true; v1.playsInline = true;
        try { v1.currentTime = v0.currentTime; } catch (_) {}
        var p = v1.play(); if (p && p.catch) p.catch(function () {});
      }

      // "Connecting" label that appears on the zoomed-in screen
      var label = document.createElement('div');
      label.innerHTML = '<div style="background:rgba(15,10,8,.78);padding:18px 26px;border-radius:18px;box-shadow:0 8px 30px rgba(0,0,0,.35)"><div style="width:34px;height:34px;border:3px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;margin:0 auto 12px;animation:ablPzSpin .8s linear infinite"></div>Connecting you to Kate…</div>';
      label.style.cssText = 'position:fixed;inset:0;z-index:2147483002;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font:600 17px/1.3 "Space Grotesk",system-ui,sans-serif;text-align:center;opacity:0;pointer-events:none;';
      if (!document.getElementById('abl-pz-style')) {
        var st = document.createElement('style'); st.id = 'abl-pz-style';
        st.textContent = '@keyframes ablPzSpin{to{transform:rotate(360deg)}}';
        document.head.appendChild(st);
      }

      document.body.appendChild(back);
      document.body.appendChild(clone);
      document.body.appendChild(label);
      phone.style.visibility = 'hidden';

      var k = Math.max(vw / sw, vh / sh) * 1.04;          // screen fills the display
      var dx = vw / 2 - cx, dy = vh / 2 - cy;

      var a1 = clone.animate(
        [{ transform: tilt }, { transform: 'rotate(0deg) scale(1.04)' }],
        { duration: 380, easing: 'cubic-bezier(.3,1.4,.5,1)', fill: 'forwards' });
      back.animate([{ opacity: 0 }, { opacity: .55 }], { duration: 380, fill: 'forwards' });

      a1.onfinish = function () {
        clone.animate(
          [{ transform: 'rotate(0deg) scale(1.04)' },
           { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')' }],
          { duration: 650, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
        back.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 650, fill: 'forwards' });
        var a3 = label.animate([{ opacity: 0 }, { opacity: 1 }],
          { duration: 300, delay: 450, fill: 'forwards' });
        a3.onfinish = function () { setTimeout(go, 150); };
      };

      // Reset if the user comes back with the Back button
      function reset() {
        [back, clone, label].forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
        phone.style.visibility = ''; busy = false;
      }
      window.__abl_phoneZoomReset = reset;
      window.addEventListener('pageshow', function (ev) { if (ev.persisted) reset(); }, { once: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
