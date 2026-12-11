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

/* Phone swipe v2: page follows the finger, neighbors preloaded, new page slides in (no blank screen) */
(function () {
  var pages = ["/", "/heloc", "/purchase-loans", "/non-qm-loans", "/cash-out-refinance"];
  var p = location.pathname.replace(/\.html$/i, "").replace(/\/index$/i, "/").replace(/(.)\/$/, "$1");
  var i = pages.indexOf(p === "" ? "/" : p);
  if (i < 0 || !("ontouchstart" in window)) return;
  var N = pages.length, nextU = pages[(i + 1) % N], prevU = pages[(i - 1 + N) % N];
  var b = document.body, de = document.documentElement;
  /* if the swipe started on the phone video, open the next page at its phone video too */
  function scrollPhone() {
    var fr = document.querySelector(".hero-photo-frame"); if (!fr) return;
    var r = fr.getBoundingClientRect(), y = window.scrollY + r.top - Math.max(0, (window.innerHeight - r.height) / 2);
    var sb = de.style.scrollBehavior; de.style.scrollBehavior = "auto"; window.scrollTo(0, Math.max(0, y)); de.style.scrollBehavior = sb;
  }
  function goPhone() {
    var f = null; try { f = sessionStorage.getItem("ablSwipeTo"); sessionStorage.removeItem("ablSwipeTo"); } catch (e) {}
    if (f !== "phone") return;
    scrollPhone();
    var y0 = window.scrollY;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (Math.abs(window.scrollY - y0) < 2) scrollPhone(); });
  }
  function inPhone(t) {
    var fr = document.querySelector(".hero-photo-frame"); if (!fr) return false;
    if (t && fr.contains(t)) return true;
    var r = fr.getBoundingClientRect(), mid = window.innerHeight / 2;
    return r.top < mid && r.bottom > mid;
  }
  /* slide in if we arrived by a swipe */
  function slideIn() {
  goPhone();
  var dir = null; try { dir = sessionStorage.getItem("ablSwipe"); sessionStorage.removeItem("ablSwipe"); } catch (e) {}
  if (dir && !document.prerendering) {
    b.style.transition = "none";
    b.style.transform = "translateX(" + (dir === "next" ? "100%" : "-100%") + ")";
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      b.style.transition = "transform .26s cubic-bezier(.2,.8,.2,1)"; b.style.transform = "";
      setTimeout(function () { b.style.transition = ""; }, 300);
    }); });
  }
  }
  /* a prerendered page is already drawn, so just clear the flag when it is shown */
  if (document.prerendering) document.addEventListener("prerenderingchange", function () { goPhone(); try { sessionStorage.removeItem("ablSwipe"); } catch (e) {} }, { once: true });
  else slideIn();
  /* preload neighbors: prerender where supported (Chrome), prefetch everywhere else */
  function preload() {
    try {
      if (HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
        var sr = document.createElement("script"); sr.type = "speculationrules";
        sr.textContent = JSON.stringify({ prerender: [{ source: "list", urls: [nextU, prevU] }] });
        document.head.appendChild(sr);
      }
    } catch (e) {}
    [nextU, prevU].forEach(function (u) {
      var l = document.createElement("link"); l.rel = "prefetch"; l.href = u; document.head.appendChild(l);
    });
  }
  if (document.readyState === "complete") setTimeout(preload, 300); else window.addEventListener("load", function () { setTimeout(preload, 300); });
  de.style.overflowX = "hidden";
  b.style.touchAction = "pan-y pinch-zoom";
  var sx = 0, sy = 0, st = 0, ok = false, dragging = false, dx = 0, W = 1, startT = null;
  function skip(t) {
    for (var n = t; n && n !== b; n = n.parentElement) {
      if (/^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(n.tagName) || n.isContentEditable) return true;
      if (n.scrollWidth > n.clientWidth + 4 && /(auto|scroll)/.test(getComputedStyle(n).overflowX)) return true;
    }
    return false;
  }
  document.addEventListener("touchstart", function (e) {
    var t = e.touches[0]; W = window.innerWidth; startT = e.target;
    ok = e.touches.length === 1 && W <= 980 && t.clientX > 20 && t.clientX < W - 20 && !skip(e.target);
    dragging = false; dx = 0; sx = t.clientX; sy = t.clientY; st = Date.now();
  }, { passive: true });
  document.addEventListener("touchmove", function (e) {
    if (!ok || e.touches.length !== 1) return;
    var t = e.touches[0], mx = t.clientX - sx, my = t.clientY - sy;
    if (!dragging) {
      if (Math.abs(mx) < 10 && Math.abs(my) < 10) return;
      if (Math.abs(my) > Math.abs(mx)) { ok = false; return; }
      dragging = true; b.style.transition = "none"; b.style.willChange = "transform";
    }
    dx = mx; b.style.transform = "translateX(" + dx + "px)";
  }, { passive: true });
  function settle() { b.style.transition = "transform .2s ease-out"; b.style.transform = ""; setTimeout(function () { b.style.transition = ""; b.style.willChange = ""; }, 220); }
  document.addEventListener("touchend", function () {
    if (!ok) return; ok = false;
    if (!dragging) return;
    var v = Math.abs(dx) / Math.max(1, Date.now() - st);
    if (Math.abs(dx) < W * 0.25 && !(Math.abs(dx) > 40 && v > 0.4)) { settle(); return; }
    var next = dx < 0;
    try { sessionStorage.setItem("ablSwipe", next ? "next" : "prev"); if (inPhone(startT)) sessionStorage.setItem("ablSwipeTo", "phone"); } catch (e) {}
    b.style.transition = "transform .14s ease-out";
    b.style.transform = "translateX(" + (next ? -W : W) + "px)";
    location.href = next ? nextU : prevU;
  }, { passive: true });
  document.addEventListener("touchcancel", function () { if (dragging) settle(); ok = false; }, { passive: true });
  window.addEventListener("pageshow", function (e) { if (e.persisted) { b.style.transition = ""; b.style.transform = ""; } });
})();
