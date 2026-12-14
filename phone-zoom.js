/* phone-zoom.js — America's Best Lenders
   Phones/tablets: tap the hero phone → it straightens, zooms into its screen,
   then Kate (Ginger) opens full screen on top — still on our site. Desktop: click the phone → it straightens and
   Kate (Ginger) loads right on the phone's screen (red End call button to hang up). */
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
      if (busy) return;
      phone.style.cursor = 'pointer';
      phone.setAttribute('role', 'button');
      phone.setAttribute('aria-label', 'Talk to Kate now');
    }
    syncCursor();
    window.addEventListener('resize', syncCursor);

    phone.addEventListener('click', function (e) {
      if (busy) return;
      if (e.target.closest('.phone-btn') || e.target.closest('.abl-pz-close')) return; // keep side buttons working
      e.preventDefault();
      busy = true;
      if (isMobile()) zoom(); else desktopOpen();
    });

    function makeEndButton(pos) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'abl-pz-close';
      b.setAttribute('aria-label', 'End call with Kate');
      b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" style="vertical-align:-4px;margin-right:6px;transform:rotate(135deg)"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>End call';
      b.style.cssText = pos + 'height:46px;padding:0 22px;border-radius:23px;border:0;background:#e5262d;color:#fff;font:700 16px/46px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);white-space:nowrap;';
      return b;
    }

    // Desktop: the phone straightens out and Kate (Ginger) loads on its screen
    var deskFrame = null, deskClose = null, savedTransform = '';
    function desktopOpen() {
      savedTransform = phone.style.transform;
      var straight = (savedTransform || '').replace(/rotate\([^)]*\)/, 'rotate(0deg)');
      if (straight.indexOf('rotate(') < 0) straight = 'rotate(0deg) ' + straight;
      phone.style.setProperty('transition', 'transform .45s cubic-bezier(.3,1.4,.5,1)', 'important');
      phone.style.setProperty('transform', straight, 'important');
      phone.style.cursor = 'default';
      var v = phone.querySelector('video');
      if (v) { try { v.pause(); } catch (_) {} }
      deskFrame = document.createElement('iframe');
      deskFrame.src = GINGER_URL;
      deskFrame.title = 'Talk to Kate';
      deskFrame.setAttribute('scrolling', 'no');
      deskFrame.allow = 'microphone; camera; autoplay; clipboard-write; fullscreen';
      deskFrame.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;z-index:5;background:#000;opacity:0;transition:opacity .35s;';
      deskFrame.onload = function () { deskFrame.style.opacity = '1'; };
      setTimeout(function () { if (deskFrame) deskFrame.style.opacity = '1'; }, 2500);
      deskClose = makeEndButton('position:absolute;left:50%;bottom:28px;transform:translateX(-50%);z-index:6;');
      deskClose.addEventListener('click', function (ev) { ev.stopPropagation(); desktopClose(); });
      screenEl.appendChild(deskFrame);
      screenEl.appendChild(deskClose);
    }
    function desktopClose() {
      if (deskFrame) deskFrame.remove();
      if (deskClose) deskClose.remove();
      deskFrame = deskClose = null;
      phone.style.removeProperty('transform');
      phone.style.transform = savedTransform;
      phone.style.cursor = 'pointer';
      var v = phone.querySelector('video');
      if (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      setTimeout(function () { phone.style.removeProperty('transition'); busy = false; }, 460);
    }

    function go() {
      if (window.__abl_phoneZoomDryRun) { console.log('[phone-zoom] would open', GINGER_URL); return; }
      window.location.href = GINGER_URL;
    }

    function zoom() {
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
        { duration: calm ? 200 : 380, easing: 'cubic-bezier(.3,1.4,.5,1)', fill: 'forwards' });
      back.animate([{ opacity: 0 }, { opacity: .55 }], { duration: 380, fill: 'forwards' });

      a1.onfinish = function () {
        clone.animate(
          [{ transform: 'rotate(0deg) scale(1.04)' },
           { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')' }],
          { duration: calm ? 300 : 650, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
        back.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 650, fill: 'forwards' });
        var a3 = label.animate([{ opacity: 0 }, { opacity: 1 }],
          { duration: 300, delay: 450, fill: 'forwards' });
        a3.onfinish = function () { setTimeout(openOverlay, 150); };
      };

      // Kate opens on top of the zoomed-in screen, still on americasbestlenders.com
      var frame = null, endBtn = null, closing = false;
      function openOverlay() {
        if (window.__abl_phoneZoomDryRun) { console.log('[phone-zoom] would open', GINGER_URL); return; }
        frame = document.createElement('iframe');
        frame.src = GINGER_URL;
        frame.title = 'Talk to Kate';
        frame.setAttribute('scrolling', 'no');
        frame.allow = 'microphone; camera; autoplay; clipboard-write; fullscreen';
        frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483003;background:#000;opacity:0;transition:opacity .35s;';
        frame.onload = function () { frame.style.opacity = '1'; label.style.display = 'none'; };
        setTimeout(function () { if (frame) { frame.style.opacity = '1'; label.style.display = 'none'; } }, 3000);
        endBtn = makeEndButton('position:fixed;left:50%;bottom:calc(22px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483004;');
        endBtn.addEventListener('click', function () { endCall(true); });
        document.body.appendChild(frame);
        document.body.appendChild(endBtn);
        document.documentElement.style.overflow = 'hidden';
        try { history.pushState({ ablKate: 1 }, ''); } catch (_) {}
        window.addEventListener('popstate', onPop);
      }
      function onPop() { endCall(false); }
      function endCall(fromButton) {
        if (closing) return; closing = true;
        window.removeEventListener('popstate', onPop);
        if (fromButton) { try { if (history.state && history.state.ablKate) history.back(); } catch (_) {} }
        if (frame) frame.remove();
        if (endBtn) endBtn.remove();
        frame = endBtn = null;
        label.style.opacity = '0';
        document.documentElement.style.overflow = '';
        // zoom back out to the phone
        var out = clone.animate(
          [{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')' }, { transform: tilt }],
          { duration: calm ? 250 : 550, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
        back.animate([{ opacity: 1 }, { opacity: 0 }], { duration: calm ? 250 : 550, fill: 'forwards' });
        out.onfinish = reset;
      }

      // Reset if the user comes back with the Back button
      function reset() {
        [back, clone, label].forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
        phone.style.visibility = ''; busy = false; closing = false;
        var pv = phone.querySelector('video'); if (pv) { var pp = pv.play(); if (pp && pp.catch) pp.catch(function () {}); }
      }
      window.__abl_phoneZoomReset = reset;
      window.addEventListener('pageshow', function (ev) { if (ev.persisted) reset(); }, { once: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
