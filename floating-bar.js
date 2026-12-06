/* Microsoft Advertising UET tag (America's Best Lenders, tag ID 187303306) + lead click events */
(function () {
  if (/\/(lo-home|production-processing)/i.test(location.pathname)) return; /* skip loan officer pages */
  (function (w, d, t, u, o) {
    w[u] = w[u] || [], o.ts = (new Date).getTime();
    var n = d.createElement(t);
    n.src = "https://bat.bing.net/bat.js?ti=" + o.ti + ("uetq" != u ? "&q=" + u : ""),
    n.async = 1, n.onload = n.onreadystatechange = function () {
      var s = this.readyState;
      s && "loaded" !== s && "complete" !== s ||
      (o.q = w[u], w[u] = new UET(o), w[u].push("pageLoad"), n.onload = n.onreadystatechange = null);
    };
    var i = d.getElementsByTagName(t)[0];
    i.parentNode.insertBefore(n, i);
  })(window, document, "script", "uetq", { ti: "187303306", enableAutoSpaTracking: true });
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var h = a.getAttribute("href") || "";
    window.uetq = window.uetq || [];
    if (/zite\.so/i.test(h) && !/lo-login|upload/i.test(h)) {
      window.uetq.push("event", "apply_click", { event_category: "lead", event_label: h });
    } else if (/^tel:/i.test(h)) {
      window.uetq.push("event", "call_click", { event_category: "lead", event_label: h });
    }
  }, true);
})();

/* Floating pill footer bar — shared behavior (Glenn 9/3)
   Active-state toggle, home-aware highlight, Share via Web Share API with clipboard fallback. */
(function () {
  function clearActive() {
    document.querySelectorAll('.footer-btn').forEach(function (b) { b.classList.remove('active'); });
  }
  document.querySelectorAll('.footer-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var isHome = btn.getAttribute('data-home') === '1';
      var isShare = btn.getAttribute('data-share') === '1';

      if (isShare) {
        e.preventDefault();
        clearActive();
        btn.classList.add('active');
        if (navigator.share) {
          navigator.share({ title: document.title, url: location.href }).catch(function () {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(location.href).catch(function () {});
        }
        return;
      }

      // Home icon on the home page = smooth-scroll to top instead of reloading
      if (isHome) {
        var p = location.pathname.split('/').pop() || 'index.html';
        if (p === 'index.html' || p === '') {
          e.preventDefault();
          clearActive();
          btn.classList.add('active');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }

      clearActive();
      btn.classList.add('active');
    });
  });

  // Home active on home page
  (function () {
    var p = location.pathname.split('/').pop() || 'index.html';
    if (p === 'index.html' || p === '' || p === '/') {
      var h = document.querySelector('.footer-btn[data-home="1"]');
      if (h) h.classList.add('active');
    }
  })();
})();

/* Load the See Like AI Sees view (button under Get Started + ?view=ai) */
(function () {
  var s = document.createElement("script");
  s.src = "/see-like-ai.js?v=2";
  s.defer = true;
  document.head.appendChild(s);
})();

/* Phone swipe: left = next loan page, right = previous (same order as the home page bullets) */
(function () {
  var pages = ["/", "/heloc", "/purchase-loans", "/non-qm-loans", "/cash-out-refinance"];
  var p = location.pathname.replace(/\.html$/i, "").replace(/\/index$/i, "/").replace(/(.)\/$/, "$1");
  var i = pages.indexOf(p === "" ? "/" : p);
  if (i < 0 || !("ontouchstart" in window)) return;
  var sx = 0, sy = 0, st = 0, ok = false;
  function skip(t) {
    for (var n = t; n && n !== document.body; n = n.parentElement) {
      var tag = n.tagName;
      if (/^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(tag) || n.isContentEditable) return true;
      if (n.scrollWidth > n.clientWidth + 4 && /(auto|scroll)/.test(getComputedStyle(n).overflowX)) return true;
    }
    return false;
  }
  document.addEventListener("touchstart", function (e) {
    var t = e.touches[0];
    ok = e.touches.length === 1 && window.innerWidth <= 980 &&
         t.clientX > 24 && t.clientX < window.innerWidth - 24 && !skip(e.target);
    sx = t.clientX; sy = t.clientY; st = Date.now();
  }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (!ok) return;
    ok = false;
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6 || Date.now() - st > 800) return;
    var n = (i + (dx < 0 ? 1 : -1) + pages.length) % pages.length;
    var b = document.body;
    b.style.transition = "transform .22s ease-in, opacity .22s ease-in";
    b.style.transform = "translateX(" + (dx < 0 ? "-" : "") + "40%)";
    b.style.opacity = "0";
    setTimeout(function () { location.href = pages[n]; }, 200);
  }, { passive: true });
  window.addEventListener("pageshow", function () { document.body.style.transform = ""; document.body.style.opacity = ""; document.body.style.transition = ""; });
})();
