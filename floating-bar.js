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
