// Chạy trước app.js trên trình duyệt cũ (Chromium 63): thêm hàm còn thiếu và bù CSS gap / aspect-ratio.
(function () {
  "use strict";
  var FIXES = /*FIXES*/null;

  // ---------- hàm còn thiếu ----------
  if (!Object.fromEntries) {
    Object.fromEntries = function (it) {
      var o = {};
      Array.from(it, function (kv) { o[kv[0]] = kv[1]; });
      return o;
    };
  }
  if (!Array.prototype.flat) {
    Object.defineProperty(Array.prototype, "flat", { configurable: true, writable: true, value: function (d) {
      d = d === undefined ? 1 : d;
      return this.reduce(function (a, x) { return a.concat(Array.isArray(x) && d > 0 ? x.flat(d - 1) : [x]); }, []);
    } });
  }
  if (!Array.prototype.flatMap) {
    Object.defineProperty(Array.prototype, "flatMap", { configurable: true, writable: true, value: function (f, t) {
      return this.map(f, t).flat(1);
    } });
  }
  if (!window.globalThis) window.globalThis = window;

  // Chrome < 72: fetch mặc định không gửi / không nhận cookie ("omit") nên đăng nhập xong vẫn bị đẩy về trang đăng nhập
  if (new Request("/").credentials === "omit") {
    var plainFetch = window.fetch;
    window.fetch = function (input, init) {
      if (typeof input !== "string") return plainFetch.apply(window, arguments);
      return plainFetch.call(window, input, Object.assign({ credentials: "same-origin" }, init));
    };
  }

  // AbortController (Chrome 66): fetch bị hủy thì báo lỗi AbortError như trình duyệt mới
  if (!window.AbortController) {
    var Signal = function () { this.aborted = false; this._l = []; };
    Signal.prototype.addEventListener = function (t, f) { if (t === "abort") this._l.push(f); };
    Signal.prototype.removeEventListener = function (t, f) { this._l = this._l.filter(function (x) { return x !== f; }); };
    window.AbortController = function () { this.signal = new Signal(); };
    window.AbortController.prototype.abort = function () {
      var s = this.signal;
      if (s.aborted) return;
      s.aborted = true;
      s._l.slice().forEach(function (f) { try { f.call(s, { type: "abort" }); } catch (e) { setTimeout(function () { throw e; }); } });
      if (s.onabort) s.onabort({ type: "abort" });
    };
    var abortError = function () {
      var e = new Error("The operation was aborted."); e.name = "AbortError"; return e;
    };
    var realFetch = window.fetch;
    window.fetch = function (input, init) {
      var s = init && init.signal;
      if (!(s instanceof Signal)) return realFetch.apply(this, arguments);
      if (s.aborted) return Promise.reject(abortError());
      var opts = Object.assign({}, init); delete opts.signal;
      return new Promise(function (ok, fail) {
        s.addEventListener("abort", function () { fail(abortError()); });
        realFetch.call(window, input, opts).then(ok, fail);
      });
    };
  }

  // addEventListener(..., { signal }) (Chrome 90): gỡ listener khi signal bị hủy
  try {
    var hasSignalOpt = false;
    window.addEventListener("x-test", null, Object.defineProperty({}, "signal", { get: function () { hasSignalOpt = true; } }));
    if (!hasSignalOpt) {
      var nativeAdd = EventTarget.prototype.addEventListener;
      EventTarget.prototype.addEventListener = function (type, fn, opts) {
        var self = this;
        if (opts && typeof opts === "object" && opts.signal) {
          var sig = opts.signal;
          if (sig.aborted) return;
          var capture = !!opts.capture;
          sig.addEventListener("abort", function () { self.removeEventListener(type, fn, capture); });
        }
        return nativeAdd.call(this, type, fn, opts);
      };
    }
  } catch (e) { /* bỏ qua */ }

  // Toàn màn hình không tiền tố (Chrome 71): dùng bản webkit
  var E = Element.prototype, Dp = Document.prototype;
  if (!E.requestFullscreen && E.webkitRequestFullscreen) {
    E.requestFullscreen = function () {
      var el = this;
      return new Promise(function (ok, fail) {
        var done = function (e) {
          document.removeEventListener("webkitfullscreenchange", done);
          document.removeEventListener("webkitfullscreenerror", done);
          (e.type === "webkitfullscreenerror" ? fail : ok)();
        };
        document.addEventListener("webkitfullscreenchange", done);
        document.addEventListener("webkitfullscreenerror", done);
        el.webkitRequestFullscreen();
      });
    };
    Dp.exitFullscreen = function () {
      return new Promise(function (ok) {
        var done = function () { document.removeEventListener("webkitfullscreenchange", done); ok(); };
        document.addEventListener("webkitfullscreenchange", done);
        document.webkitExitFullscreen();
      });
    };
    Object.defineProperty(Dp, "fullscreenElement", { configurable: true, get: function () { return document.webkitFullscreenElement || null; } });
    Object.defineProperty(Dp, "fullscreenEnabled", { configurable: true, get: function () { return !!document.webkitFullscreenEnabled; } });
    document.addEventListener("webkitfullscreenchange", function () {
      document.dispatchEvent(new Event("fullscreenchange"));
    });
  }

  // ---------- CSS: gap của flex, aspect-ratio ----------
  if (!FIXES || (window.CSS && CSS.supports && CSS.supports("aspect-ratio: 1"))) return;
  var style = document.createElement("style");
  style.id = "legacy-gap";
  // đặt TRƯỚC style.css: luật margin của tác giả (vd margin-left: auto) cùng độ ưu tiên vẫn thắng
  var first = document.querySelector("link[rel=stylesheet], style");
  (first ? first.parentNode : document.head).insertBefore(style, first);
  var pending = FIXES.gaps.slice();
  var addRule = function (media, css) {
    var rule = media ? "@media " + media + "{" + css + "}" : css;
    try { style.sheet.insertRule(rule, style.sheet.cssRules.length); } catch (e) { /* selector lạ */ }
  };
  var parts = function (sel, tail) {
    return sel.split(/,(?![^(]*\))/).map(function (s) { return s.trim() + tail; }).join(", ");
  };
  var nonZero = function (v) { return v && !/^0(px)?$/.test(v); };
  function fixGaps() {
    pending = pending.filter(function (g) {
      var media = g[0], sel = g[1], row = g[2], col = g[3], el;
      try { el = document.querySelector(sel); } catch (e) { return false; }
      if (!el) return true;
      var cs = getComputedStyle(el);
      if (cs.display.indexOf("flex") < 0) return cs.display === "none";  // grid: đã có grid-gap; ẩn: chờ hiện ra
      var column = cs.flexDirection.indexOf("column") === 0, wrap = cs.flexWrap !== "nowrap";
      if (wrap) {
        addRule(media, parts(sel, " > *") + "{" + (nonZero(col) ? "margin-right:" + col + ";" : "") +
          (nonZero(row) ? "margin-bottom:" + row + ";" : "") + "}");
      } else if (column) {
        if (nonZero(row)) addRule(media, parts(sel, " > * + *") + "{margin-top:" + row + "}");
      } else if (nonZero(col)) {
        addRule(media, parts(sel, " > * + *") + "{margin-left:" + col + "}");
      }
      return false;
    });
  }
  // aspect-ratio: đặt chiều cao theo chiều rộng (bỏ qua khung đã có chiều cao cố định từ CSS)
  var ratios = FIXES.ratios;
  function fixRatios() {
    ratios.forEach(function (r) {
      if (!r[2] || (r[0] && !matchMedia(r[0]).matches)) return;
      var els;
      try { els = document.querySelectorAll(r[1]); } catch (e) { return; }
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var auto = ratios.some(function (a) {
          try { return !a[2] && (!a[0] || matchMedia(a[0]).matches) && el.matches(a[1]); } catch (e) { return false; }
        });
        if (auto || el.hasAttribute("data-no-ar")) { if (el.dataset.ar) { el.style.height = ""; delete el.dataset.ar; } continue; }
        if (!el.dataset.ar && el.style.height) continue;  // JS của trang tự đặt chiều cao
        var w = el.getBoundingClientRect().width;
        if (!w) continue;
        var h = Math.round(w / r[2]) + "px";
        if (el.style.height !== h) { el.style.height = h; el.dataset.ar = "1"; }
      }
    });
  }
  var queued = false;
  function run() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; fixGaps(); fixRatios(); });
  }
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "open"] });
  window.addEventListener("resize", run);
  document.addEventListener("DOMContentLoaded", run);
  run();
})();
