(function() {
  "use strict";
  var FIXES = { "gaps": [["", "button, .btn", "7px", "7px"], ["", "label.check", "8px", "8px"], ["", ".actions", "8px", "8px"], ["", ".edit-row", "6px", "6px"], ["", ".topbar", "20px", "20px"], ["", ".brand", "10px", "10px"], ["", ".mainnav", "2px", "2px"], ["", ".rail-foot", "4px", "4px"], ["(min-width: 761px)", "html:not(.tv):not(.app) .topbar", "0", "0"], ["(min-width: 761px)", "html:not(.tv):not(.app) .mainnav", "4px", "4px"], ["(min-width: 761px)", "html:not(.tv):not(.app) .mainnav a", "4px", "4px"], ["", ".page-head, .pb-bar", "12px", "12px"], ["", ".head-actions", "8px", "8px"], ["", ".filters", "12px", "12px"], ["", ".filter-bar", "8px", "8px"], ["", ".filters.open .filters-more", "14px", "14px"], ["", ".filters-more > label:not(.check)", "5px", "5px"], ["", ".chip-rows", "8px", "20px"], ["", ".chips", "6px", "6px"], ["", ".grid", "20px", "14px"], ["", ".card .row", "8px", "8px"], ["", ".card .meta", "8px", "8px"], ["", ".what", "6px", "6px"], ["", ".pager", "14px", "14px"], ["", ".inline-form", "8px", "8px"], ["", ".range label", "8px", "8px"], ["", ".plate-head", "14px", "24px"], ["", ".plate-head > span", "12px", "12px"], ["", ".plate-head .facts", "10px", "28px"], ["", ".daychart", "8px", "12px"], ["", ".legend", "6px", "16px"], ["", ".tl-item", "14px", "14px"], ["", ".cam-grid", "28px", "20px"], ["", ".cam .body", "10px", "10px"], ["", ".cam .status", "6px", "6px"], ["", ".cam-actions", "8px", "8px"], ["", ".cam-more summary", "8px", "8px"], ["", ".cam-fields", "12px", "12px"], ["", ".switch-row", "12px", "12px"], ["", ".cam-fields > label:not(.switch-row)", "5px", "5px"], ["", ".modal-head", "12px", "12px"], ["", ".modal-content", "22px", "22px"], ["", ".modal-side", "18px", "18px"], ["", ".kv", "7px", "12px"], ["", ".assign", "8px", "8px"], ["", ".zone-editor", "22px", "22px"], ["", ".zone-side", "18px", "18px"], ["", ".zone-list", "4px", "4px"], ["", ".zone-form", "14px", "14px"], ["", ".zone-form > label:not(.check)", "5px", "5px"], ["", ".zone-form .row", "8px", "8px"], ["", ".zone-form .row.wrap", "18px", "18px"], ["", ".zone-form .field", "8px", "8px"], ["", ".zone-form .wrap", "10px", "18px"], ["", ".people-grid", "6px", "6px"], ["", ".person", "14px", "14px"], ["", ".face-strip", "14px", "10px"], ["", ".face-tile", "6px", "6px"], ["", ".face-tile.add span", "4px", "4px"], ["", ".person-modal", "26px", "26px"], ["", ".set-nav", "6px", "6px"], ["(min-width: 1100px)", 'html:not(.tv) #view[data-page="settings"]', "0", "40px"], ["(min-width: 1100px)", "html:not(.tv) .set-nav", "2px", "2px"], ["", ".steps", "6px", "6px"], ["", ".mode-legend", "4px", "14px"], ["", ".matrix .feat", "4px", "4px"], ["", ".matrix .cell", "3px", "3px"], ["", ".ai-missed-cams", "8px", "16px"], ["", ".session", "12px", "12px"], ["", ".session-actions", "8px", "8px"], ["", ".viewer-bar", "12px", "12px"], ["", ".viewer-stage", "10px", "10px"], ["", ".viewer-stage figure", "8px", "8px"], ["", ".cf-fields", "12px", "12px"], ["", ".cf-fields label", "5px", "5px"], ["", ".cam-form details ul", "4px", "4px"], ["", ".cam-order-row", "2px", "2px"], ["", ".pb-day", "4px", "4px"], ["", ".pb-cal-grid", "2px", "2px"], ["", ".pb-cal-foot", "8px", "8px"], ["", ".pb", "20px", "20px"], ["", ".pb-main", "10px", "10px"], ["", ".pb-controls", "6px", "6px"], ["", ".pb-list", "10px", "10px"], ["", ".pb-list-head", "6px", "6px"], ["", ".pb-selbar", "6px", "6px"], ["", ".pb-grid", "14px", "10px"], ["", ".pb-card", "5px", "5px"], ["(min-width: 1100px)", ".pb:not(.live-only)", "24px", "24px"], ["", ".live-grid", "12px", "12px"], ["", ".live-tile footer", "6px", "6px"], ["", ".live-grid:-webkit-full-screen", "4px", "4px"], ["", ".live-grid:fullscreen", "4px", "4px"], ["", ".live-layout", "2px", "2px"], ["", ".live-pages", "6px", "6px"], ["(max-width: 760px)", ".filters", "10px", "10px"], ["(max-width: 760px)", ".chip-rows", "8px", "8px"], ["(max-width: 760px)", ".grid", "18px", "10px"], ["(max-width: 760px)", ".live-grid", "12px", "12px"], ["(max-width: 760px)", ".cam-grid", "30px", "30px"], ["(max-width: 760px)", ".range label", "4px", "4px"], ["(max-width: 760px)", ".pb-bar", "6px", "6px"], ["(max-width: 760px)", ".pb", "14px", "14px"], ["(max-width: 760px)", ".pb-main", "8px", "8px"], ["(max-width: 760px)", ".pb-controls", "4px", "4px"], ["(max-width: 760px)", ".pb.immersive .pb-controls", "6px", "6px"], ["(max-width: 760px)", ".pb-grid", "12px", "8px"], ["(max-width: 760px)", ".tabbar a, .tabbar button", "3px", "3px"], ["(max-width: 760px)", ".modal-content", "16px", "16px"], ["(max-width: 760px)", ".sheet a, .sheet button", "14px", "14px"], ["", "html.app-full .live-grid", "4px", "4px"], ["", 'html.app #view:-webkit-any([data-page="detections"], [data-page="events"]) .grid', "14px", "12px"], ["", 'html.app #view[data-page="detections"] .grid, html.app #view[data-page="events"] .grid', "14px", "12px"], ["", ".loading-box", "12px", "12px"]], "ratios": [["", ".card .thumb", 1.7777777777777777], ["", ".tl-item img.frame", 1.7777777777777777], ["", ".snap", 1.7777777777777777], ["", ".modal-side .crop.face", 1], ["", ".face-tile img", 1], ["", ".face-tile.add span", 1], ["", ".pb-cal-grid button", 1], ["", ".pb-screen", 1.7777777777777777], ["", ".pb-thumb", 1.7777777777777777], ["", ".pb.immersive .pb-screen", 0], ["", ".live-tile", 1.7777777777777777]] };
  if (!Object.fromEntries) {
    Object.fromEntries = function(it) {
      var o = {};
      Array.from(it, function(kv) {
        o[kv[0]] = kv[1];
      });
      return o;
    };
  }
  if (!Array.prototype.flat) {
    Object.defineProperty(Array.prototype, "flat", { configurable: true, writable: true, value: function(d) {
      d = d === void 0 ? 1 : d;
      return this.reduce(function(a, x) {
        return a.concat(Array.isArray(x) && d > 0 ? x.flat(d - 1) : [x]);
      }, []);
    } });
  }
  if (!Array.prototype.flatMap) {
    Object.defineProperty(Array.prototype, "flatMap", { configurable: true, writable: true, value: function(f, t) {
      return this.map(f, t).flat(1);
    } });
  }
  if (!window.globalThis) window.globalThis = window;
  if (new Request("/").credentials === "omit") {
    var plainFetch = window.fetch;
    window.fetch = function(input, init) {
      if (typeof input !== "string") return plainFetch.apply(window, arguments);
      return plainFetch.call(window, input, Object.assign({ credentials: "same-origin" }, init));
    };
  }
  if (!window.AbortController) {
    var Signal = function() {
      this.aborted = false;
      this._l = [];
    };
    Signal.prototype.addEventListener = function(t, f) {
      if (t === "abort") this._l.push(f);
    };
    Signal.prototype.removeEventListener = function(t, f) {
      this._l = this._l.filter(function(x) {
        return x !== f;
      });
    };
    window.AbortController = function() {
      this.signal = new Signal();
    };
    window.AbortController.prototype.abort = function() {
      var s = this.signal;
      if (s.aborted) return;
      s.aborted = true;
      s._l.slice().forEach(function(f) {
        try {
          f.call(s, { type: "abort" });
        } catch (e) {
          setTimeout(function() {
            throw e;
          });
        }
      });
      if (s.onabort) s.onabort({ type: "abort" });
    };
    var abortError = function() {
      var e = new Error("The operation was aborted.");
      e.name = "AbortError";
      return e;
    };
    var realFetch = window.fetch;
    window.fetch = function(input, init) {
      var s = init && init.signal;
      if (!(s instanceof Signal)) return realFetch.apply(this, arguments);
      if (s.aborted) return Promise.reject(abortError());
      var opts = Object.assign({}, init);
      delete opts.signal;
      return new Promise(function(ok, fail) {
        s.addEventListener("abort", function() {
          fail(abortError());
        });
        realFetch.call(window, input, opts).then(ok, fail);
      });
    };
  }
  try {
    var hasSignalOpt = false;
    window.addEventListener("x-test", null, Object.defineProperty({}, "signal", { get: function() {
      hasSignalOpt = true;
    } }));
    if (!hasSignalOpt) {
      var nativeAdd = EventTarget.prototype.addEventListener;
      EventTarget.prototype.addEventListener = function(type, fn, opts) {
        var self = this;
        if (opts && typeof opts === "object" && opts.signal) {
          var sig = opts.signal;
          if (sig.aborted) return;
          var capture = !!opts.capture;
          sig.addEventListener("abort", function() {
            self.removeEventListener(type, fn, capture);
          });
        }
        return nativeAdd.call(this, type, fn, opts);
      };
    }
  } catch (e) {
  }
  var E = Element.prototype, Dp = Document.prototype;
  if (!E.requestFullscreen && E.webkitRequestFullscreen) {
    E.requestFullscreen = function() {
      var el = this;
      return new Promise(function(ok, fail) {
        var done = function(e) {
          document.removeEventListener("webkitfullscreenchange", done);
          document.removeEventListener("webkitfullscreenerror", done);
          (e.type === "webkitfullscreenerror" ? fail : ok)();
        };
        document.addEventListener("webkitfullscreenchange", done);
        document.addEventListener("webkitfullscreenerror", done);
        el.webkitRequestFullscreen();
      });
    };
    Dp.exitFullscreen = function() {
      return new Promise(function(ok) {
        var done = function() {
          document.removeEventListener("webkitfullscreenchange", done);
          ok();
        };
        document.addEventListener("webkitfullscreenchange", done);
        document.webkitExitFullscreen();
      });
    };
    Object.defineProperty(Dp, "fullscreenElement", { configurable: true, get: function() {
      return document.webkitFullscreenElement || null;
    } });
    Object.defineProperty(Dp, "fullscreenEnabled", { configurable: true, get: function() {
      return !!document.webkitFullscreenEnabled;
    } });
    document.addEventListener("webkitfullscreenchange", function() {
      document.dispatchEvent(new Event("fullscreenchange"));
    });
  }
  if (!FIXES || window.CSS && CSS.supports && CSS.supports("aspect-ratio: 1")) return;
  var style = document.createElement("style");
  style.id = "legacy-gap";
  var first = document.querySelector("link[rel=stylesheet], style");
  (first ? first.parentNode : document.head).insertBefore(style, first);
  var pending = FIXES.gaps.slice();
  var addRule = function(media, css) {
    var rule = media ? "@media " + media + "{" + css + "}" : css;
    try {
      style.sheet.insertRule(rule, style.sheet.cssRules.length);
    } catch (e) {
    }
  };
  var parts = function(sel, tail) {
    return sel.split(/,(?![^(]*\))/).map(function(s) {
      return s.trim() + tail;
    }).join(", ");
  };
  var nonZero = function(v) {
    return v && !/^0(px)?$/.test(v);
  };
  function fixGaps() {
    pending = pending.filter(function(g) {
      var media = g[0], sel = g[1], row = g[2], col = g[3], el;
      try {
        el = document.querySelector(sel);
      } catch (e) {
        return false;
      }
      if (!el) return true;
      var cs = getComputedStyle(el);
      if (cs.display.indexOf("flex") < 0) return cs.display === "none";
      var column = cs.flexDirection.indexOf("column") === 0, wrap = cs.flexWrap !== "nowrap";
      if (wrap) {
        addRule(media, parts(sel, " > *") + "{" + (nonZero(col) ? "margin-right:" + col + ";" : "") + (nonZero(row) ? "margin-bottom:" + row + ";" : "") + "}");
      } else if (column) {
        if (nonZero(row)) addRule(media, parts(sel, " > * + *") + "{margin-top:" + row + "}");
      } else if (nonZero(col)) {
        addRule(media, parts(sel, " > * + *") + "{margin-left:" + col + "}");
      }
      return false;
    });
  }
  var ratios = FIXES.ratios;
  function fixRatios() {
    ratios.forEach(function(r) {
      if (!r[2] || r[0] && !matchMedia(r[0]).matches) return;
      var els;
      try {
        els = document.querySelectorAll(r[1]);
      } catch (e) {
        return;
      }
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var auto = ratios.some(function(a) {
          try {
            return !a[2] && (!a[0] || matchMedia(a[0]).matches) && el.matches(a[1]);
          } catch (e) {
            return false;
          }
        });
        if (auto || el.hasAttribute("data-no-ar")) {
          if (el.dataset.ar) {
            el.style.height = "";
            delete el.dataset.ar;
          }
          continue;
        }
        if (!el.dataset.ar && el.style.height) continue;
        var w = el.getBoundingClientRect().width;
        if (!w) continue;
        var h = Math.round(w / r[2]) + "px";
        if (el.style.height !== h) {
          el.style.height = h;
          el.dataset.ar = "1";
        }
      }
    });
  }
  var queued = false;
  function run() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function() {
      queued = false;
      fixGaps();
      fixRatios();
    });
  }
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "open"] });
  window.addEventListener("resize", run);
  document.addEventListener("DOMContentLoaded", run);
  run();
})();

"use strict";
const $view = document.getElementById("view");
const $modal = document.getElementById("modal");
const $modalBody = document.getElementById("modal-body");
const PAGE_SIZE = 60;
const LANE_COLORS = ["--lane-1", "--lane-2", "--lane-3", "--lane-4", "--lane-5"];
let cameras = [];
let refreshTimer = null;
let me = null;
let leavePage = null;
const can = (page) => {
  page = page === "live" ? "playback" : page;
  return !me || !(page in me.pages) || me.perms.includes(page);
};
const ICONS = {
  play: `<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>`,
  pause: `<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="3"/>`,
  stop: `<rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/>`,
  back10: `<path d="M4 5v4.5h4.5M4.6 9.5A8 8 0 1 1 4 13"/><text x="12.2" y="15.6">10</text>`,
  fwd10: `<path d="M20 5v4.5h-4.5M19.4 9.5A8 8 0 1 0 20 13"/><text x="11.8" y="15.6">10</text>`,
  photo: `<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.4-2h5.2L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.8" r="3.3"/>`,
  sound: `<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.3 4.3 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>`,
  mute: `<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.7l4.6 4.6M20.6 9.7 16 14.3"/>`,
  mic: `<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/>`,
  download: `<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/>`,
  expand: `<path d="M9 4.5H4.5V9M15 4.5h4.5V9M9 19.5H4.5V15M15 19.5h4.5V15"/>`,
  shrink: `<path d="M4.5 9H9V4.5M19.5 9H15V4.5M4.5 15H9v4.5M19.5 15H15v4.5"/>`,
  close: `<path d="M6 6l12 12M18 6 6 18"/>`,
  left: `<path d="M14.5 5.5 8 12l6.5 6.5"/>`,
  right: `<path d="M9.5 5.5 16 12l-6.5 6.5"/>`,
  open: `<path d="M8 16 17 7M9.5 7H17v7.5"/>`,
  sort: `<path d="M8 5v14M4.5 8.5 8 5l3.5 3.5M16 19V5M12.5 15.5 16 19l3.5-3.5"/>`,
  pip: `<rect x="3.5" y="5" width="17" height="14" rx="2"/><rect x="12" y="11.5" width="6" height="4.5" rx="1" fill="currentColor"/>`,
  search: `<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.5 4.5"/>`,
  filter: `<path d="M4 7.5h9M17.5 7.5H20M4 16.5h2.5M11 16.5h9"/><circle cx="15.2" cy="7.5" r="2.2"/><circle cx="8.8" cy="16.5" r="2.2"/>`,
  plus: `<path d="M12 5v14M5 12h14"/>`,
  refresh: `<path d="M19.5 5v4.5H15M19 9.5A7.7 7.7 0 1 0 19.7 13"/>`,
  zone: `<path d="M5 7.5 14 5l5.5 6.5-4 7.5L6 17z"/>`,
  replay: `<path d="M4 5v4.5h4.5M4.6 9.5A8 8 0 1 1 4 13M12 8.5V13l3 1.8"/>`,
  gear: `<path d="m12 3.5 7.4 4.25v8.5L12 20.5l-7.4-4.25v-8.5z"/><circle cx="12" cy="12" r="3"/>`,
  person: `<circle cx="12" cy="7" r="3"/><path d="M6.5 20v-3.5a5.5 5.5 0 0 1 11 0V20"/>`,
  face: `<circle cx="12" cy="12" r="8"/><path d="M9 10v.01M15 10v.01M9 14.5a4.3 4.3 0 0 0 6 0"/>`,
  car: `<path d="M4 16.5v-4l2-5.5h12l2 5.5v4zM4 12.5h16M6 16.5v2M18 16.5v2"/>`,
  bike: `<circle cx="6" cy="16" r="3"/><circle cx="18" cy="16" r="3"/><path d="M6 16l3.5-6h5L18 16M14.5 10l-1-3H16M9.5 10l3 6H6"/>`,
  paw: `<path d="M8 17c0-2.5 2-4.5 4-4.5s4 2 4 4.5c0 1.5-1.2 2-2.2 2h-3.6C9.2 19 8 18.5 8 17z"/><circle cx="6.5" cy="11.5" r="1.3"/><circle cx="10" cy="7.8" r="1.3"/><circle cx="14" cy="7.8" r="1.3"/><circle cx="17.5" cy="11.5" r="1.3"/>`,
  sent: `<path d="M20 4.5 3.5 11l6 2.5L12 20z M20 4.5 9.5 13.5"/>`,
  star: `<path d="m12 4 2.4 5.1 5.6.7-4.1 3.8 1.1 5.5L12 16.4l-5 2.7 1.1-5.5L4 9.8l5.6-.7z"/>`,
  starOn: `<path fill="currentColor" d="m12 4 2.4 5.1 5.6.7-4.1 3.8 1.1 5.5L12 16.4l-5 2.7 1.1-5.5L4 9.8l5.6-.7z"/>`,
  sun: `<circle cx="12" cy="12" r="3.8"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18"/>`,
  moon: `<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>`
};
const icon = (name) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const setIcon = (el, name, label = "") => {
  el.innerHTML = icon(name) + (label ? `<span>${label}</span>` : "");
};
const CLOSE = icon("close");
const pageHead = (title, actions = "", sub = "") => `<header class="page-head"><div><h1>${title}</h1>${sub}</div>${actions ? `<div class="head-actions">${actions}</div>` : ""}</header>`;
const PAGE_TITLES = {
  live: "Xem",
  playback: "Xem l\u1EA1i",
  events: "C\u1EA3nh b\xE1o",
  detections: "Bi\u1EC3n s\u1ED1",
  plate: "Bi\u1EC3n s\u1ED1",
  people: "Khu\xF4n m\u1EB7t",
  cameras: "Camera",
  settings: "C\xE0i \u0111\u1EB7t",
  users: "Ng\u01B0\u1EDDi d\xF9ng"
};
const theme = () => document.documentElement.dataset.theme === "light" ? "light" : "dark";
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem("theme", t);
  } catch (e) {
  }
  document.querySelector("meta[name=theme-color]").content = t === "light" ? "#f6f6f7" : "#0f1012";
  document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
    const label = t === "light" ? "Giao di\u1EC7n t\u1ED1i" : "Giao di\u1EC7n s\xE1ng";
    setIcon(b, t === "light" ? "moon" : "sun", label);
    b.title = label;
  });
  window.dispatchEvent(new Event("resize"));
}
const APP = (() => {
  try {
    return !!window.CameraApp;
  } catch (e) {
    return false;
  }
})();
const appCall = (fn, ...args) => {
  var _a, _b;
  try {
    (_b = (_a = window.CameraApp) == null ? void 0 : _a[fn]) == null ? void 0 : _b.call(_a, ...args);
  } catch (e) {
  }
};
const APP_HIDDEN = ["people", "cameras", "settings", "users"];
if (APP) {
  document.documentElement.classList.add("app");
  const b = document.createElement("button");
  b.type = "button";
  b.className = "ghost app-settings";
  setIcon(b, "gear", "C\xE0i \u0111\u1EB7t");
  b.onclick = () => appCall("settings");
  document.querySelector(".topbar [data-logout]").before(b);
}
const TV = APP || (() => {
  const m = (location.search + location.hash).match(/[?&]tv=([01])/);
  try {
    if (m) localStorage.setItem("tv", m[1]);
    const v = localStorage.getItem("tv");
    if (v) return v === "1";
  } catch (e) {
  }
  const ua = navigator.userAgent;
  return /Android ?TV|Google ?TV|\bAFT[A-Z0-9]|BRAVIA|SMART-?TV|SmartTV|MiTV|MIBOX|Tizen|Web0S|webOS|HbbTV|CrKey|TV Bro/i.test(ua) || /Android/i.test(ua) && !/Mobile/i.test(ua) && navigator.maxTouchPoints === 0;
})();
document.documentElement.classList.toggle("tv", TV);
const ONE_VIDEO = /Tizen/i.test(navigator.userAgent);
const IOS_WEBVIEW = /iPhone|iPod|iPad/.test(navigator.userAgent) && !navigator.standalone && !(/Safari\//.test(navigator.userAgent) && /Mobile\/15E148/.test(navigator.userAgent));
const FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea, [tabindex]:not([tabindex='-1'])";
let spatialEdge = null;
function spatialMove(dir) {
  const scope = [...document.querySelectorAll("dialog[open]")].pop() || document.fullscreenElement || document;
  const els = [...scope.querySelectorAll(FOCUSABLE)].filter((el) => {
    if (el.closest("[hidden], .tabbar") || el.tabIndex < 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden";
  });
  const cur = document.activeElement;
  if (!cur || cur === document.body || !els.includes(cur)) {
    const first = els.find((el) => el.closest(".live-tile, main")) || els[0];
    first == null ? void 0 : first.focus();
    return;
  }
  const a = cur.getBoundingClientRect();
  const ax = a.left + a.width / 2, ay = a.top + a.height / 2;
  let best = null, bestScore = Infinity;
  for (const el of els) {
    if (el === cur || cur.contains(el) || el.contains(cur)) continue;
    const b = el.getBoundingClientRect();
    const bx = b.left + b.width / 2, by = b.top + b.height / 2;
    let main, side;
    if (dir === "ArrowRight") {
      main = b.left - a.right;
      side = Math.abs(by - ay);
    } else if (dir === "ArrowLeft") {
      main = a.left - b.right;
      side = Math.abs(by - ay);
    } else if (dir === "ArrowDown") {
      main = b.top - a.bottom;
      side = Math.abs(bx - ax);
    } else {
      main = a.top - b.bottom;
      side = Math.abs(bx - ax);
    }
    if (main < -20) continue;
    if ((dir === "ArrowRight" || dir === "ArrowLeft") && (b.bottom <= a.top || b.top >= a.bottom)) continue;
    const score = Math.max(main, -10) + side * 2;
    if (score < bestScore) {
      bestScore = score;
      best = el;
    }
  }
  if (best) {
    best.focus({ preventScroll: true });
    best.scrollIntoView({ block: "nearest", inline: "nearest" });
  } else spatialEdge == null ? void 0 : spatialEdge(dir);
}
if (TV) {
  const exitTizen = () => {
    if (!/Tizen/.test(navigator.userAgent) || /SamsungBrowser/.test(navigator.userAgent)) return;
    let n = history.length - 1;
    const step = () => {
      if (n > 0) {
        history.go(-n--);
        setTimeout(step, 250);
      }
    };
    step();
  };
  window.addEventListener("keydown", (e) => {
    if (e.keyCode !== 10009 && e.key !== "XF86Back") return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const dlg = [...document.querySelectorAll("dialog[open]")].pop();
    if (dlg) {
      if (dlg.dispatchEvent(new Event("cancel", { cancelable: true }))) dlg.close();
      return;
    }
    const esc2 = new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true, cancelable: true });
    if (!(document.activeElement || document.body).dispatchEvent(esc2)) return;
    if (document.fullscreenElement) return void document.exitFullscreen().catch(() => {
    });
    if (!/^#\/(live)?(\?|$)/.test(location.hash || "#/")) return history.back();
    exitTizen();
  }, true);
  window.addEventListener("keydown", (e) => {
    var _a, _b;
    if ((e.key === "Enter" || e.key === " ") && ((_b = (_a = e.target).matches) == null ? void 0 : _b.call(_a, ".card[tabindex], .chip input"))) {
      e.preventDefault();
      e.target.click();
    }
  });
  window.addEventListener("keydown", (e) => {
    var _a, _b;
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const t = e.target;
    if (((_a = t.matches) == null ? void 0 : _a.call(t, "input:not([type=checkbox]):not([type=radio]):not([type=button]), textarea")) && (e.key === "ArrowLeft" || e.key === "ArrowRight")) return;
    if (((_b = t.matches) == null ? void 0 : _b.call(t, "select, textarea")) && (e.key === "ArrowUp" || e.key === "ArrowDown")) return;
    e.preventDefault();
    spatialMove(e.key);
  });
}
const esc = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const img = (rel) => "/images/" + rel.split("/").map(encodeURIComponent).join("/");
const thumb = (rel) => "/images/thumb/" + rel.split("/").map(encodeURIComponent).join("/");
const pad = (n) => String(n).padStart(2, "0");
const fmtTime = (t) => {
  const d = new Date(t * 1e3);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const fmtTimeSec = (t) => {
  const d = new Date(t * 1e3);
  return `${fmtTime(t)}:${pad(d.getSeconds())}`;
};
const fmtDate = (t) => {
  const d = new Date(t * 1e3);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};
const fmtDateTime = (t) => `${fmtTime(t)} ${fmtDate(t)}`;
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayKey = (t) => isoDate(new Date(t * 1e3));
const WEEKDAYS = ["Ch\u1EE7 nh\u1EADt", "Th\u1EE9 2", "Th\u1EE9 3", "Th\u1EE9 4", "Th\u1EE9 5", "Th\u1EE9 6", "Th\u1EE9 7"];
const fmtDayLabel = (t) => {
  const d = new Date(t * 1e3);
  const today = isoDate(/* @__PURE__ */ new Date());
  const yest = isoDate(new Date(Date.now() - 864e5));
  const k = isoDate(d);
  const name = k === today ? "H\xF4m nay" : k === yest ? "H\xF4m qua" : WEEKDAYS[d.getDay()];
  return `${name}, ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
};
function fmtDuration(sec) {
  sec = Math.max(0, Math.round(sec));
  if (sec < 60) return `${sec} gi\xE2y`;
  const m = Math.round(sec / 60);
  if (m < 60) return `${m} ph\xFAt`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h} gi\u1EDD ${m % 60} ph\xFAt` : `${h} gi\u1EDD`;
}
function ago(t) {
  const s = Date.now() / 1e3 - t;
  if (s < 60) return "v\u1EEBa xong";
  if (s < 3600) return `${Math.floor(s / 60)} ph\xFAt tr\u01B0\u1EDBc`;
  if (s < 86400) return `${Math.floor(s / 3600)} gi\u1EDD tr\u01B0\u1EDBc`;
  return fmtDate(t);
}
const camName = (id) => {
  var _a;
  return ((_a = cameras.find((c) => c.id === id)) == null ? void 0 : _a.name) || id;
};
const camColor = (id) => `var(${LANE_COLORS[Math.max(0, cameras.findIndex((c) => c.id === id)) % LANE_COLORS.length]})`;
const plateLink = (p) => `#/plate/${encodeURIComponent(p)}`;
const videoLink = (cam, t) => {
  var _a;
  return ((_a = cameras.find((c) => c.id === cam)) == null ? void 0 : _a.record_enabled) ? `<a href="#/playback?camera=${encodeURIComponent(cam)}&t=${Math.floor(t) - 5}"><button type="button">Xem video</button></a>` : "";
};
let pageAbort = new AbortController();
async function api(path, opts = {}) {
  const signal = !opts.method || opts.method === "GET" ? pageAbort.signal : void 0;
  try {
    return await request(path, { headers: { "Content-Type": "application/json" }, signal, ...opts });
  } catch (e) {
    if (signal == null ? void 0 : signal.aborted) return new Promise(() => {
    });
    throw e;
  }
}
let busyN = 0, busyTimer = null;
const busy = (d) => {
  busyN += d;
  if (busyN > 0) busyTimer != null ? busyTimer : busyTimer = setTimeout(() => document.documentElement.classList.add("loading"), 250);
  else {
    clearTimeout(busyTimer);
    busyTimer = null;
    document.documentElement.classList.remove("loading");
  }
};
const seen = /* @__PURE__ */ new Map();
const remember = (path, data) => {
  seen.delete(path);
  seen.set(path, { at: Date.now(), data });
  if (seen.size > 12) seen.delete(seen.keys().next().value);
  return data;
};
const recall = (path) => {
  const c = seen.get(path);
  return c && Date.now() - c.at < 30 * 6e4 ? c.data : null;
};
const listUrl = (kind, f = {}, offset = 0) => `/api/${kind}?${new URLSearchParams({ ...f, limit: PAGE_SIZE, offset })}`;
const skeletonCards = (n = TV ? 8 : 12) => `<div class="grid" aria-busy="true" aria-label="\u0110ang t\u1EA3i">${`<div class="card skel"><div class="thumb"></div><div class="body"><i></i><i class="short"></i></div></div>`.repeat(n)}</div>`;
const spinner = (text = "\u0110ang t\u1EA3i\u2026") => {
  const title = PAGE_TITLES[location.hash.replace(/^#\//, "").split(/[/?]/)[0]];
  return `${title ? pageHead(title) : ""}<div class="empty loading-box"><span class="spin"></span>${text}</div>`;
};
const chips = (name, opts, cur = "", label = "") => `<div class="chips" role="radiogroup" aria-label="${label}">${opts.map(([v, l]) => `<label class="chip"><input type="radio" name="${name}" value="${esc(v)}" ${cur === v ? "checked" : ""}><span>${l}</span></label>`).join("")}</div>`;
const cameraChips = (cur) => cameras.length > 1 ? chips(
  "camera",
  [["", "M\u1ECDi camera"], ...cameras.map((c) => [c.id, esc(c.name)])],
  cameras.some((c) => c.id === cur) ? cur : "",
  "Camera"
) : `<input type="hidden" name="camera" value="">`;
function byDay(items, card, at) {
  let day = "", html = "";
  for (const it of items) {
    const k = dayKey(at(it));
    if (k !== day) {
      html += `${day ? "</div>" : ""}<h2 class="day-head">${fmtDayLabel(at(it))}</h2><div class="grid">`;
      day = k;
    }
    html += card(it);
  }
  return html + "</div>";
}
async function request(path, opts) {
  const { quiet, ...rest } = opts;
  if (quiet) return send(path, rest);
  busy(1);
  try {
    return await send(path, rest);
  } finally {
    busy(-1);
  }
}
async function send(path, opts) {
  const r = await fetch(path, opts);
  if (r.status === 401) {
    try {
      sessionStorage.setItem("afterLogin", location.hash);
    } catch (e) {
    }
    location.replace("/login");
    throw new Error("Ch\u01B0a \u0111\u0103ng nh\u1EADp");
  }
  if (!r.ok) {
    const text = await r.text();
    let msg = text || r.statusText;
    try {
      msg = JSON.parse(text).detail || msg;
    } catch (e) {
    }
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }
  return r.json();
}
function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  const box = [...document.querySelectorAll("dialog[open]")].pop();
  if (box) el.style.top = `${Math.max(0, box.getBoundingClientRect().top) + 10}px`;
  (box || document.body).appendChild(el);
  box == null ? void 0 : box.addEventListener("close", () => {
    if (el.isConnected) {
      el.style.top = "";
      document.body.appendChild(el);
    }
  }, { once: true });
  setTimeout(() => el.remove(), 2200);
}
function readParams() {
  const q = location.hash.split("?")[1] || "";
  return Object.fromEntries(new URLSearchParams(q));
}
function setParams(base, params) {
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== "" && v != null));
  const qs = new URLSearchParams(clean).toString();
  history.replaceState(null, "", base + (qs ? "?" + qs : ""));
  if (APP && base === "#/playback") appCall("current", clean.camera || "");
}
const $sheet = document.getElementById("more-sheet");
const MORE_PAGES = ["cameras", "settings", "users"];
function applyAccount() {
  document.querySelectorAll("[data-nav]").forEach((a) => a.hidden = !can(a.dataset.nav));
  document.querySelectorAll("[data-account]").forEach((b) => b.hidden = me.open);
  document.querySelectorAll("[data-logout]").forEach((b) => b.hidden = me.open);
  document.querySelector(".topbar [data-account]").innerHTML = `<i class="avatar">${esc((me.username || "?").slice(0, 1).toUpperCase())}</i><span>${esc(me.username)}</span>`;
  if (APP) {
    APP_HIDDEN.forEach((p) => document.querySelectorAll(`[data-nav="${p}"]`).forEach((a) => a.hidden = true));
    document.querySelectorAll("[data-account], [data-nav-more]").forEach((b) => b.hidden = true);
    document.querySelectorAll('[data-nav="detections"]').forEach((a) => {
      a.querySelector("span").textContent = "Bi\u1EC3n s\u1ED1";
    });
  }
}
let routeGen = 0;
let curPage = "", prevPage = "";
async function route() {
  var _a;
  const gen = ++routeGen;
  const page = location.hash.split("?")[0];
  const changed = page !== curPage;
  if (changed) {
    prevPage = curPage;
    curPage = page;
  }
  pageAbort.abort();
  pageAbort = new AbortController();
  clearInterval(refreshTimer);
  leavePage == null ? void 0 : leavePage();
  leavePage = null;
  document.documentElement.classList.remove("pb-lock");
  if ($sheet.open) $sheet.close();
  const path = location.hash.replace(/^#/, "").split("?")[0] || "/";
  const nav = path.startsWith("/plate/") ? "detections" : path.slice(1).split("/")[0];
  const tab = nav === "playback" ? "live" : nav;
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === tab));
  document.querySelector("[data-nav-more]").classList.toggle("active", MORE_PAGES.includes(nav));
  document.title = `${PAGE_TITLES[nav] || "Camera"} \xB7 Camera AI`;
  window.scrollTo(0, 0);
  $view.dataset.page = path.split("/")[1] || "";
  if (!me) {
    if (!$view.firstChild) $view.innerHTML = spinner();
    const cams = cameras.length ? null : api("/api/cameras").catch(() => []);
    me = await api("/api/me");
    applyAccount();
    if (cams) cameras = await cams;
  }
  const first = Object.keys(me.pages).find(can);
  if (path === "/" && first) {
    location.replace(`#/${first === "playback" ? "live" : first}`);
    return;
  }
  if (path === "/plates") {
    location.replace("#/detections");
    return;
  }
  if (path === "/visitors") {
    location.replace("#/events");
    return;
  }
  if (APP) appCall("current", path === "/playback" ? readParams().camera || ((_a = cameras.find((c) => c.record_enabled)) == null ? void 0 : _a.id) || "" : "");
  if (!can(nav) || APP && APP_HIDDEN.includes(nav)) {
    $view.innerHTML = `<div class="empty">${first ? "T\xE0i kho\u1EA3n c\u1EE7a b\u1EA1n kh\xF4ng \u0111\u01B0\u1EE3c m\u1EDF trang n\xE0y." : "T\xE0i kho\u1EA3n c\u1EE7a b\u1EA1n ch\u01B0a \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n m\u1EDF trang n\xE0o. Nh\u1EDD admin c\u1EA5p quy\u1EC1n."}</div>`;
    return;
  }
  const oldContent = changed ? $view.firstChild : null;
  const loading = oldContent && setTimeout(() => {
    if (gen === routeGen && $view.firstChild === oldContent) $view.innerHTML = spinner();
  }, 300);
  if (!cameras.length) cameras = await api("/api/cameras").catch(() => []);
  if (gen !== routeGen) return;
  try {
    if (path === "/detections") await viewDetections();
    else if (path.startsWith("/plate/")) await viewTimeline(decodeURIComponent(path.slice(7)));
    else if (path === "/cameras") await viewCameras();
    else if (path === "/events") await viewEvents();
    else if (path === "/people") await viewPeople();
    else if (path === "/playback") await viewPlayback();
    else if (path === "/live") await viewLive();
    else if (path === "/settings") await viewSettings();
    else if (path === "/users") await viewUsers();
    else $view.innerHTML = `<div class="empty">Kh\xF4ng t\xECm th\u1EA5y trang</div>`;
  } catch (e) {
    if (gen === routeGen) $view.innerHTML = `<div class="empty">L\u1ED7i t\u1EA3i d\u1EEF li\u1EC7u: ${esc(e.message)}</div>`;
  } finally {
    clearTimeout(loading);
  }
  if (gen === routeGen) setTimeout(() => {
    if (gen === routeGen) prefetchLists(path);
  }, 1500);
}
let prefetched = false;
async function prefetchLists(path) {
  var _a;
  if (prefetched || TV || document.hidden || ((_a = navigator.connection) == null ? void 0 : _a.saveData)) return;
  prefetched = true;
  const list = [
    ["events", "/events", { q: "", kind: "", camera: "", date_from: "", date_to: "", sort: "" }],
    ["sightings", "/detections", { q: "", camera: "", date_from: "", date_to: "", sort: "" }]
  ];
  for (const [kind, page, f] of list) {
    if (path === page || !can(page.slice(1))) continue;
    const url = listUrl(kind, f);
    if (recall("/api/stats") == null) await request("/api/stats", { quiet: true }).then((d) => remember("/api/stats", d)).catch(() => {
    });
    await request(url, { quiet: true }).then((d) => remember(url, d)).catch(() => {
    });
  }
}
window.addEventListener("hashchange", route);
function collapsibleFilters(form, keys) {
  const toggle = form.querySelector(".filters-toggle");
  const mark = () => {
    const n = keys.filter((k) => form[k].value).length;
    toggle.innerHTML = `${icon("filter")}<span>B\u1ED9 l\u1ECDc</span>${n ? `<b>${n}</b>` : ""}`;
    toggle.classList.toggle("on", n > 0);
  };
  const open = (on) => {
    toggle.setAttribute("aria-expanded", String(form.classList.toggle("open", on)));
    document[on ? "addEventListener" : "removeEventListener"]("pointerdown", outside, true);
  };
  const outside = (e) => {
    if (!form.contains(e.target) || !document.body.contains(form)) open(false);
  };
  toggle.onclick = () => open(!form.classList.contains("open"));
  form.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && form.classList.contains("open")) {
      open(false);
      toggle.focus();
    }
  });
  form.addEventListener("change", mark);
  mark();
  return mark;
}
function clearFilters(form) {
  for (const k of ["q", "date_from", "date_to", "sort"]) form[k].value = "";
  form.querySelectorAll('.chip input[value=""]').forEach((b) => b.checked = true);
}
function autoFilter(form, apply) {
  form.addEventListener("change", (e) => {
    if (e.target.type !== "search" && e.target.id !== "auto") apply();
  });
  form.q.addEventListener("search", () => {
    if (!form.q.value) apply();
  });
}
const filtersHtml = (p, { placeholder, kinds = "", sorts }) => `
    <form class="filters" id="filters">
      <div class="filter-bar">
        <label class="search">${icon("search")}<input type="search" name="q" value="${esc(p.q || "")}" placeholder="${placeholder}" enterkeyhint="search" aria-label="T\xECm"></label>
        <button type="button" class="filters-toggle" aria-expanded="false" aria-controls="filters-more"></button>
        <div class="filters-more" id="filters-more">
          <label>T\u1EEB ng\xE0y<input type="date" name="date_from" value="${esc(p.date_from || "")}"></label>
          <label>\u0110\u1EBFn ng\xE0y<input type="date" name="date_to" value="${esc(p.date_to || "")}"></label>
          <label class="wide">S\u1EAFp x\u1EBFp<select name="sort">${sorts.map(([k, l]) => `<option value="${k}" ${(p.sort || "") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          <label class="check wide"><input type="checkbox" id="auto" checked> T\u1EF1 c\u1EADp nh\u1EADt khi c\xF3 m\u1EDBi</label>
          <button type="button" id="clear" class="wide">B\u1ECF h\u1EBFt b\u1ED9 l\u1ECDc</button>
        </div>
      </div>
      <div class="chip-rows">${kinds}${cameraChips(p.camera)}</div>
    </form>`;
async function viewDetections() {
  const p = readParams();
  $view.innerHTML = `
    ${pageHead("Bi\u1EC3n s\u1ED1", "", `<p class="stat-line" id="stats"></p>`)}
    ${filtersHtml(p, { placeholder: "T\xECm bi\u1EC3n s\u1ED1, vd 30A123", sorts: [["", "M\u1EDBi nh\u1EA5t tr\u01B0\u1EDBc"], ["oldest", "C\u0169 nh\u1EA5t tr\u01B0\u1EDBc"], ["count", "Nhi\u1EC1u l\u1EA7n nh\u1EA5t (m\u1ED7i bi\u1EC3n 1 th\u1EBB)"]] })}
    <div id="list"></div>`;
  const form = document.getElementById("filters");
  const markFilters = collapsibleFilters(form, ["date_from", "date_to", "sort"]);
  let offset = Number(p.offset || 0);
  let loadN = 0;
  const load = async (auto2 = false) => {
    markFilters();
    const f = Object.fromEntries(new FormData(form));
    setParams("#/detections", { ...f, offset: offset || "" });
    const n = ++loadN, url = listUrl("sightings", f, offset);
    const show = (data2) => renderCards(data2, offset, (o) => {
      offset = o;
      load();
    });
    const list = document.getElementById("list");
    if (!auto2) {
      const old = recall(url);
      if (old) show(old);
      else list.innerHTML = skeletonCards();
      renderStats(recall("/api/stats"));
    }
    const stats = api("/api/stats", { quiet: auto2 }).then((s) => {
      if (n === loadN) renderStats(remember("/api/stats", s));
    });
    const data = remember(url, await api(url, { quiet: auto2 }));
    if (n === loadN) show(data);
    await stats;
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    offset = 0;
    load();
  });
  autoFilter(form, () => {
    offset = 0;
    load();
  });
  document.getElementById("clear").onclick = () => {
    clearFilters(form);
    offset = 0;
    load();
  };
  const auto = document.getElementById("auto");
  refreshTimer = setInterval(() => {
    if (auto.checked && !$modal.open && offset === 0) load(true).catch(() => {
    });
  }, 1e4);
  await load();
}
const fmtNum = (v) => v === "\u2026" ? `<i class="skel-num"></i>` : Number(v != null ? v : 0).toLocaleString("vi-VN");
function renderStats(s) {
  if (!s) s = { today_sightings: "\u2026", today_plates: "\u2026", total_sightings: "\u2026", total_plates: "\u2026" };
  const el = document.getElementById("stats");
  if (el) el.innerHTML = `H\xF4m nay <b>${fmtNum(s.today_sightings)}</b> l\u01B0\u1EE3t, <b>${fmtNum(s.today_plates)}</b> bi\u1EC3n<span class="more"> \xB7 \u0111\xE3 l\u01B0u ${fmtNum(s.total_sightings)} l\u01B0\u1EE3t, ${fmtNum(s.total_plates)} bi\u1EC3n</span>`;
}
function patchList(list, html) {
  if (list.sig === html && list.querySelector(".card[data-key]")) return;
  const tpl = document.createElement("template");
  tpl.innerHTML = html;
  const old = new Map([...list.querySelectorAll(".card[data-key]")].map((el) => [el.dataset.key, el]));
  for (const el of tpl.content.querySelectorAll(".card[data-key]")) {
    const o = old.get(el.dataset.key);
    if (o && o.html === el.innerHTML) el.replaceWith(o);
    else el.html = el.innerHTML;
  }
  list.replaceChildren(...tpl.content.childNodes);
  list.sig = html;
}
function renderCards(data, offset, goto) {
  const list = document.getElementById("list");
  if (!list) return;
  if (!data.items.length) {
    list.innerHTML = `<div class="empty">Ch\u01B0a c\xF3 l\u1EA7n nh\u1EADn di\u1EC7n n\xE0o kh\u1EDBp b\u1ED9 l\u1ECDc.</div>`;
    return;
  }
  patchList(list, `${readParams().sort === "count" ? `<div class="grid">${data.items.map(cardHtml).join("")}</div>` : byDay(data.items, cardHtml, (x) => x.first_seen)}
    <div class="pager">
      <button ${offset === 0 ? "disabled" : ""} data-go="${offset - PAGE_SIZE}">\u2039 M\u1EDBi h\u01A1n</button>
      <span>${offset + 1}\u2013${offset + data.items.length} / ${data.total}${readParams().sort === "count" ? " bi\u1EC3n" : ""}</span>
      <button ${offset + PAGE_SIZE >= data.total ? "disabled" : ""} data-go="${offset + PAGE_SIZE}">C\u0169 h\u01A1n \u203A</button>
    </div>`);
  list.querySelectorAll(".card").forEach((el, i) => el.onclick = (e) => {
    if (!e.target.closest("a")) openSighting(data.items[i], () => goto(offset));
  });
  list.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => {
    goto(Math.max(0, Number(b.dataset.go)));
    window.scrollTo(0, 0);
  });
}
function cardHtml(s) {
  const dur = s.last_seen - s.first_seen;
  const flag = s.ai_status === "read" && !s.corrected_plate ? `<span class="note" title="M\xE1y kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c, AI qua OpenRouter \u0111\u1ECDc">AI-cloud \u0111\u1ECDc</span>` : s.ai_status === "fixed" && s.corrected_plate === s.ai_plate ? `<span class="note">AI-cloud \u0111\xE3 s\u1EEDa</span>` : s.corrected_plate ? `<span class="note">\u0110\xE3 s\u1EEDa tay</span>` : s.ai_status === "differs" ? `<span class="note warn" title="AI-cloud \u0111\u1ECDc l\xE0 ${esc(s.ai_plate)}">AI-cloud: ${esc(s.ai_plate)}?</span>` : s.ocr_score < 0.9 ? `<span class="note ${s.ocr_score < 0.8 ? "warn" : ""}" title="M\u1EE9c ch\u1EAFc ch\u1EAFn khi m\xE1y \u0111\u1ECDc bi\u1EC3n">ch\u1EAFc ${Math.round(s.ocr_score * 100)}%</span>` : "";
  return `<div class="card" data-key="${s.id}"${TV ? ` tabindex="0"` : ""}>
    <div class="thumb">
      <img class="frame" loading="lazy" decoding="async" src="${thumb(s.frame_img)}" alt="">
      <img class="crop" loading="lazy" src="${img(s.plate_img)}" alt="">
    </div>
    <div class="body">
      <div class="row"><span class="plate">${esc(s.plate)}</span><time>${fmtTime(s.first_seen)}</time></div>
      <div class="meta"><span>${esc(s.camera_name || s.camera)}${dur >= 60 ? ` \xB7 ${fmtDuration(dur)}` : ""}${readParams().sort === "count" ? ` \xB7 ${fmtDate(s.first_seen)}` : ""}</span>${flag}${s.plate_count > 1 ? `<a class="seen-count" href="${plateLink(s.plate)}" title="Xem l\u1ECBch tr\xECnh bi\u1EC3n n\xE0y">${s.plate_count} l\u1EA7n</a>` : ""}</div>
    </div>
  </div>`;
}
function readerName(s) {
  return s.reader === "fast" ? "AI-Local" : "OCR";
}
function aiPlateText(s) {
  const src = readerName(s);
  const pct = s.ai_conf != null ? ` <span class="badge">${Math.round(s.ai_conf * 100)}%</span>` : "";
  return {
    ok: `<b>${esc(s.ai_plate)}</b>${pct} <span class="badge ok">gi\u1ED1ng ${src}</span>`,
    fixed: `<b>${esc(s.ai_plate)}</b>${pct} <span class="badge accent">\u0111\xE3 t\u1EF1 s\u1EEDa</span>`,
    read: `<b>${esc(s.ai_plate)}</b>${pct} <span class="badge accent">m\xE1y kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c, AI-cloud \u0111\u1ECDc</span>`,
    differs: `<b>${esc(s.ai_plate)}</b>${pct} <span class="badge warn">kh\xE1c ${src}</span>`,
    unreadable: `<span class="hint" style="margin:0">kh\xF4ng \u0111\u1ECDc r\xF5 \u0111\u01B0\u1EE3c${s.ai_plate ? ` (${esc(s.ai_plate)})` : ""}</span>`,
    error: `<span class="hint" style="margin:0">l\u1ED7i khi g\u1ECDi AI</span>`
  }[s.ai_status] || "";
}
function openSighting(s, onChange) {
  const dur = s.last_seen - s.first_seen;
  $modalBody.innerHTML = `
    <div class="modal-head">
      <span class="plate lg">${esc(s.plate)}</span>
      <button class="icon-btn" id="m-close" aria-label="\u0110\xF3ng">${CLOSE}</button>
    </div>
    <div class="modal-content">
      <div><img class="frame" src="${img(s.frame_img)}" alt="\u1EA2nh to\xE0n c\u1EA3nh"></div>
      <div class="modal-side">
        <img class="crop" src="${img(s.plate_img)}" alt="\u1EA2nh bi\u1EC3n s\u1ED1">
        <dl class="kv">
          <dt>B\u1ED9 \u0111\u1ECDc</dt><dd>${s.ai_status === "read" && !s.reader ? "AI-cloud (m\xE1y kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c)" : s.reader === "fast" ? "AI-Local (m\xF4 h\xECnh t\u1EF1 hu\u1EA5n luy\u1EC7n, ch\u1EA1y tr\xEAn m\xE1y ch\u1EE7)" : "OCR c\u0169"}</dd>
          <dt>M\xE1y \u0111\u1ECDc th\xF4</dt><dd><code>${esc(s.raw_text)}</code></dd>
          <dt>M\xE1y lu\u1EADn ra</dt><dd><b>${esc(s.ocr_plate)}</b> <span class="badge">${Math.round(s.ocr_score * 100)}%</span></dd>
          ${s.ai_status ? `<dt>AI-cloud \u0111\u1ECDc l\u1EA1i</dt><dd>${aiPlateText(s)}</dd>` : ""}
          <dt>Camera</dt><dd>${esc(s.camera_name || s.camera)}${s.camera_location ? ` \xB7 ${esc(s.camera_location)}` : ""}</dd>
          <dt>Xu\u1EA5t hi\u1EC7n</dt><dd>${fmtTimeSec(s.first_seen)} ${fmtDate(s.first_seen)}</dd>
          <dt>Th\u1EA5y l\u1EA7n cu\u1ED1i</dt><dd>${fmtTimeSec(s.last_seen)}${dur >= 1 ? ` (${fmtDuration(dur)})` : ""}</dd>
          <dt>S\u1ED1 l\u1EA7n \u0111\u1ECDc</dt><dd>${s.reads}</dd>
        </dl>
        <div>
          <div class="sub" style="margin:0 0 6px">S\u1EEDa bi\u1EC3n s\u1ED1 n\u1EBFu \u0111\u1ECDc sai</div>
          <form class="edit-row" id="m-edit">
            <input name="plate" value="${esc(s.corrected_plate || s.ocr_plate)}" aria-label="Bi\u1EC3n s\u1ED1">
            <button class="primary">L\u01B0u</button>
          </form>
          ${s.corrected_plate ? `<button id="m-reset" style="margin-top:6px">D\xF9ng l\u1EA1i k\u1EBFt qu\u1EA3 m\xE1y \u0111\u1ECDc</button>` : ""}
          ${s.ai_status === "differs" && s.ai_plate && s.ai_plate !== s.plate ? `<button id="m-ai" style="margin-top:6px">D\xF9ng k\u1EBFt qu\u1EA3 AI-cloud: ${esc(s.ai_plate)}</button>` : ""}
        </div>
        <div class="actions">
          <a href="${plateLink(s.plate)}"><button type="button">Xem l\u1ECBch tr\xECnh</button></a>
          ${videoLink(s.camera, s.first_seen)}
          <button class="danger" id="m-del" type="button">Xo\xE1 l\u1EA7n n\xE0y</button>
        </div>
      </div>
    </div>`;
  $modal.showModal();
  const close = () => $modal.close();
  document.getElementById("m-close").onclick = close;
  $modalBody.querySelectorAll("a").forEach((a) => a.onclick = close);
  const save = async (plate) => {
    await api(`/api/sightings/${s.id}`, { method: "PATCH", body: JSON.stringify({ plate }) });
    toast("\u0110\xE3 l\u01B0u");
    close();
    onChange == null ? void 0 : onChange();
  };
  document.getElementById("m-edit").onsubmit = (e) => {
    e.preventDefault();
    save(e.target.plate.value);
  };
  const reset = document.getElementById("m-reset");
  if (reset) reset.onclick = () => save("");
  const useAi = document.getElementById("m-ai");
  if (useAi) useAi.onclick = () => save(s.ai_plate);
  document.getElementById("m-del").onclick = async () => {
    if (!confirm(`Xo\xE1 l\u1EA7n nh\u1EADn di\u1EC7n ${s.plate} l\xFAc ${fmtDateTime(s.first_seen)}? \u1EA2nh c\u0169ng s\u1EBD b\u1ECB xo\xE1.`)) return;
    await api(`/api/sightings/${s.id}`, { method: "DELETE" });
    toast("\u0110\xE3 xo\xE1");
    close();
    onChange == null ? void 0 : onChange();
  };
}
$modal.addEventListener("click", (e) => {
  if (e.target === $modal) $modal.close();
});
async function viewTimeline(plate) {
  const p = readParams();
  const today = /* @__PURE__ */ new Date();
  const from = p.date_from || isoDate(new Date(today.getTime() - 6 * 864e5));
  const to = p.date_to || isoDate(today);
  const data = await api(`/api/plates/${encodeURIComponent(plate)}/timeline?date_from=${from}&date_to=${to}`);
  const sm = data.summary;
  const camsSeen = [...new Set(data.items.map((s) => s.camera))];
  $view.innerHTML = `
    <div class="plate-head">
      <span><button type="button" class="back-btn" id="tl-back" aria-label="Quay l\u1EA1i trang tr\u01B0\u1EDBc">${icon("left")}</button><span class="plate lg">${esc(plate)}</span></span>
      <button type="button" id="watch" class="${data.watched ? "primary" : ""}" title="G\u1EEDi Telegram m\u1ED7i khi xe n\xE0y xu\u1EA5t hi\u1EC7n">${data.watched ? `${icon("starOn")}<span>\u0110ang theo d\xF5i</span>` : `${icon("star")}<span>Theo d\xF5i bi\u1EC3n n\xE0y</span>`}</button>
      <div class="facts">
        <div class="fact"><div class="label">T\u1ED5ng s\u1ED1 l\u1EA7n xu\u1EA5t hi\u1EC7n</div><div class="value">${sm.n || 0}</div></div>
        <div class="fact"><div class="label">L\u1EA7n \u0111\u1EA7u th\u1EA5y</div><div class="value">${sm.first_seen ? fmtDateTime(sm.first_seen) : "\u2014"}</div></div>
        <div class="fact"><div class="label">L\u1EA7n cu\u1ED1i th\u1EA5y</div><div class="value">${sm.last_seen ? fmtDateTime(sm.last_seen) : "\u2014"}</div></div>
        <div class="fact"><div class="label">T\u1ED5ng th\u1EDDi gian c\xF3 m\u1EB7t</div><div class="value">${fmtDuration(sm.dwell || 0)}</div></div>
      </div>
    </div>
    <form class="inline-form range" id="f">
      <label>T\u1EEB<input type="date" name="date_from" value="${from}"></label>
      <label>\u0111\u1EBFn<input type="date" name="date_to" value="${to}"></label>
      <button class="primary">Xem</button>
      <span class="hint">${data.items.length} l\u1EA7n trong kho\u1EA3ng n\xE0y</span>
    </form>
    <div id="chart"></div>
    <div id="timeline"></div>`;
  document.getElementById("tl-back").onclick = () => prevPage ? history.back() : location.hash = "#/detections";
  document.getElementById("f").onsubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    location.replace(`${plateLink(plate)}?${new URLSearchParams(f)}`);
  };
  document.getElementById("watch").onclick = async () => {
    const r = await api(`/api/plates/${encodeURIComponent(plate)}/watch`, { method: "POST", body: JSON.stringify({ watch: !data.watched }) });
    toast(r.watched ? "\u0110\xE3 theo d\xF5i. B\u1EADt c\u1ED9t \u201C\u0110\u1ED1i t\u01B0\u1EE3ng c\u1EE5 th\u1EC3\u201D cho camera trong C\xE0i \u0111\u1EB7t \u0111\u1EC3 nh\u1EADn Telegram." : "\u0110\xE3 b\u1ECF theo d\xF5i");
    route();
  };
  if (!data.items.length) {
    document.getElementById("timeline").innerHTML = `<div class="empty">Kh\xF4ng c\xF3 l\u1EA7n xu\u1EA5t hi\u1EC7n n\xE0o trong kho\u1EA3ng th\u1EDDi gian n\xE0y.</div>`;
    return;
  }
  renderDayChart(data.items, camsSeen);
  renderTimeline(data.items);
}
function renderDayChart(items, camsSeen) {
  var _a, _b;
  const days = {};
  for (const s of items) ((_b = days[_a = dayKey(s.first_seen)]) != null ? _b : days[_a] = []).push(s);
  const keys = Object.keys(days).sort().reverse();
  const rowsHtml = keys.map((k) => {
    const start = (/* @__PURE__ */ new Date(k + "T00:00:00")).getTime() / 1e3;
    const bars = days[k].map((s, i) => {
      const left = Math.max(0, (s.first_seen - start) / 864);
      const width = Math.min(100 - left, Math.max(0.3, (s.last_seen - s.first_seen) / 864));
      return `<div class="bar" data-k="${k}" data-i="${i}" style="left:${left}%;width:${width}%;background:${camColor(s.camera)}"
        title="${esc(s.camera_name || s.camera)}: ${fmtTime(s.first_seen)}\u2013${fmtTime(s.last_seen)}"></div>`;
    }).join("");
    return `<div class="day">${fmtDayLabel(start)}</div><div class="track">${bars}</div>`;
  }).join("");
  const axis = [0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => `<span style="left:${h / 24 * 100}%">${h}h</span>`).join("");
  const el = document.getElementById("chart");
  el.innerHTML = `<div class="panel">
    <h2>Theo ng\xE0y</h2>
    <div class="daychart">${rowsHtml}<div></div><div class="axis">${axis}</div></div>
    <div class="legend">${camsSeen.map((c) => `<span><i style="background:${camColor(c)}"></i>${esc(camName(c))}</span>`).join("")}</div>
  </div>`;
  el.querySelectorAll(".bar").forEach((b) => b.onclick = () => openSighting(days[b.dataset.k][b.dataset.i], route));
}
function renderTimeline(items) {
  const sorted = [...items].sort((a, b) => b.first_seen - a.first_seen);
  let html = "", currentDay = "";
  sorted.forEach((s, i) => {
    const k = dayKey(s.first_seen);
    if (k !== currentDay) {
      if (currentDay) html += `</div>`;
      html += `<div class="tl-day">${fmtDayLabel(s.first_seen)}</div><div class="tl">`;
      currentDay = k;
    }
    const dur = s.last_seen - s.first_seen;
    html += `<div class="tl-item" style="--dot:${camColor(s.camera)}">
      <div class="when"><b>${fmtTime(s.first_seen)}${dur >= 60 ? ` \u2013 ${fmtTime(s.last_seen)}` : ""}</b><span>${dur >= 60 ? `c\xF3 m\u1EB7t ${fmtDuration(dur)}` : "\u0111i qua"}</span></div>
      <div class="what">
        <div class="cam">${esc(s.camera_name || s.camera)}</div>
        ${s.camera_location ? `<div class="loc">${esc(s.camera_location)}</div>` : ""}
        <div class="loc">${s.ai_status === "read" && !s.reader ? "AI-cloud" : `${readerName(s)} ${Math.round(s.ocr_score * 100)}%`} \xB7 ${s.reads} l\u1EA7n \u0111\u1ECDc${s.corrected_plate ? " \xB7 \u0111\xE3 s\u1EEDa tay" : ""}</div>
      </div>
      <img class="frame" loading="lazy" src="${thumb(s.frame_img)}" data-i="${i}" alt="">
    </div>`;
    const prev = sorted[i + 1];
    if (prev && dayKey(prev.first_seen) === k) {
      const gap = s.first_seen - prev.last_seen;
      html += prev.camera !== s.camera ? `<div class="tl-move">\u2191 di chuy\u1EC3n t\u1EEB <b>${esc(prev.camera_name || prev.camera)}</b> sang <b>${esc(s.camera_name || s.camera)}</b> sau ${fmtDuration(gap)}</div>` : `<div class="tl-move">\u2191 quay l\u1EA1i sau ${fmtDuration(gap)}</div>`;
    }
  });
  html += `</div>`;
  const el = document.getElementById("timeline");
  el.innerHTML = `<div class="panel"><h2>T\u1EEBng l\u1EA7n xu\u1EA5t hi\u1EC7n</h2>${html}</div>`;
  el.querySelectorAll("img.frame").forEach((im) => im.onclick = () => openSighting(sorted[im.dataset.i], route));
}
const ZONE_CLASSES = [["person", "Ng\u01B0\u1EDDi"], ["car", "\xD4 t\xF4"], ["bike", "Xe m\xE1y / xe \u0111\u1EA1p"], ["animal", "Ch\xF3 / m\xE8o"]];
const ZONE_COLORS = ["#ff3b30", "#ff9500", "#ffcc00", "#34c759", "#5ac8fa", "#af52de"];
const zoneColor = (i) => ZONE_COLORS[i % ZONE_COLORS.length];
function zonesSvg(zones, w = 1e3, h = 562) {
  return `<svg class="zone-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${zones.map((z, i) => `<polygon points="${z.points.map(([x, y]) => `${x * w},${y * h}`).join(" ")}" style="--zc:${zoneColor(i)}" class="${z.enabled ? "" : "off"}"></polygon>`).join("")}</svg>`;
}
async function viewCameras() {
  const [cams, zones, rec] = await Promise.all([api("/api/cameras"), api("/api/zones"), api("/api/recordings").catch(() => ({}))]);
  cameras = cams;
  $view.innerHTML = `
    ${pageHead("Camera", (me == null ? void 0 : me.cameras) ? "" : `<button class="primary" id="cam-add">${icon("plus")}<span>Th\xEAm camera</span></button>`)}
    ${cameras.length ? "" : `<div class="empty">Ch\u01B0a c\xF3 camera n\xE0o. B\u1EA5m \u201CTh\xEAm camera\u201D \u0111\u1EC3 th\xEAm camera c\xF3 RTSP (Dahua, Imou, Hikvision, EZVIZ, Tapo\u2026).</div>`}
    <div class="cam-grid">${cameras.map((c) => {
    var _a;
    return camHtml(c, zones.filter((z) => z.camera === c.id), (_a = rec.cameras) == null ? void 0 : _a[c.id]);
  }).join("")}</div>`;
  const addBtn = document.getElementById("cam-add");
  if (addBtn) addBtn.onclick = () => openCameraForm(null);
  $view.querySelectorAll(".cam").forEach((el) => {
    const id = el.dataset.id;
    el.querySelector("[data-source]").onclick = () => openCameraForm(cameras.find((c) => c.id === id));
    el.querySelector("[data-delete]").onclick = async () => {
      const cam = cameras.find((c) => c.id === id);
      if (!confirm(`Xo\xE1 camera \u201C${cam.name}\u201D?
L\u1ECBch s\u1EED bi\u1EC3n s\u1ED1, ng\u01B0\u1EDDi qua l\u1EA1i v\u1EABn gi\u1EEF; v\xF9ng c\u1EA3nh b\xE1o c\u1EE7a camera n\xE0y s\u1EBD b\u1ECB xo\xE1.`)) return;
      try {
        await api(`/api/cameras/${encodeURIComponent(id)}`, { method: "DELETE" });
        toast("\u0110\xE3 xo\xE1 camera");
        cameras = await api("/api/cameras");
        viewCameras();
      } catch (e) {
        toast(e.message);
      }
    };
    const camZones = zones.filter((z) => z.camera === id);
    const snap = el.querySelector(".snap");
    const loadSnap = () => {
      snap.innerHTML = "\u0110ang l\u1EA5y \u1EA3nh\u2026";
      const im = new Image();
      im.onload = () => {
        snap.innerHTML = "";
        snap.appendChild(im);
        snap.insertAdjacentHTML("beforeend", zonesSvg(camZones));
      };
      im.onerror = () => {
        snap.textContent = "Kh\xF4ng l\u1EA5y \u0111\u01B0\u1EE3c \u1EA3nh (camera offline?)";
      };
      im.src = `/api/cameras/${encodeURIComponent(id)}/snapshot?t=${Date.now()}`;
    };
    el.querySelector("[data-snap]").onclick = loadSnap;
    el.querySelector("[data-zones]").onclick = () => openZoneEditor(cameras.find((c) => c.id === id), route);
    const recBox = el.querySelector("[name=record]");
    recBox.onchange = () => el.querySelector("[data-rec-audio]").hidden = !recBox.checked;
    el.querySelector("form").onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      await api(`/api/cameras/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: f.elements.name.value,
          location: f.elements.location.value,
          lpr_enabled: f.elements.lpr.checked,
          face_enabled: f.elements.face.checked,
          record_enabled: f.elements.record.checked,
          record_audio: f.elements.record_audio.checked,
          talk_enabled: f.elements.talk.checked
        })
      });
      toast("\u0110\xE3 l\u01B0u. Worker s\u1EBD \xE1p d\u1EE5ng trong kho\u1EA3ng 15 gi\xE2y.");
      cameras = await api("/api/cameras");
      el.querySelector("[data-playback]").hidden = !f.elements.record.checked;
      el.querySelector(".cam-title").innerHTML = `<b>${esc(f.elements.name.value)}</b>${f.elements.location.value ? `<span>${esc(f.elements.location.value)}</span>` : ""}`;
    };
    loadSnap();
  });
}
function recBadge(c, r) {
  if (!c.record_enabled) return "";
  if (r == null ? void 0 : r.recording) return `<span class="badge rec">\u0110ang ghi</span>`;
  if (!(r == null ? void 0 : r.error)) return `<span class="badge warn">Ch\u1EDD ghi</span>`;
  const down = r.down_since ? Date.now() / 1e3 - r.down_since : Infinity;
  const label = down < 120 ? "\u0110ang n\u1ED1i l\u1EA1i" : `Ghi h\xECnh l\u1ED7i${r.down_since ? ` t\u1EEB ${ago(r.down_since)}` : ""}`;
  return `<span class="badge warn" title="${esc(r.error)}">${label}</span>`;
}
function camHtml(c, zones, rec) {
  const now = Date.now() / 1e3;
  const active = c.lpr_enabled || c.face_enabled || c.track_enabled || c.zones;
  let status;
  if (!active) status = `<span class="badge">Ch\u01B0a b\u1EADt t\xEDnh n\u0103ng</span>`;
  else if (c.connected && c.last_frame_at && now - c.last_frame_at < 30) {
    status = `<span class="badge ok" title="${(c.fps || 0).toFixed(1)} khung/gi\xE2y${c.motion != null ? `, AI ch\u1EA1y ${Math.round(c.motion * 100)}% s\u1ED1 khung` : ""}">\u0110ang ho\u1EA1t \u0111\u1ED9ng</span>`;
  } else status = `<span class="badge danger">M\u1EA5t k\u1EBFt n\u1ED1i${c.last_frame_at ? ` \xB7 khung cu\u1ED1i ${ago(c.last_frame_at)}` : ""}</span>`;
  const sw = (name, label, on, extra = "") => `<label class="switch-row"${extra}><span>${label}</span><input type="checkbox" class="switch" name="${name}" ${on ? "checked" : ""}></label>`;
  return `<div class="cam" data-id="${esc(c.id)}">
    <div class="snap"></div>
    <button type="button" class="snap-btn" data-snap aria-label="L\u1EA5y \u1EA3nh m\u1EDBi" title="L\u1EA5y \u1EA3nh m\u1EDBi">${icon("refresh")}</button>
    <form class="body">
      <div class="cam-title"><b>${esc(c.name)}</b>${c.location ? `<span>${esc(c.location)}</span>` : ""}</div>
      <div class="status">${status}${recBadge(c, rec)}</div>
      <div class="cam-actions">
        <button type="button" data-zones>${icon("zone")}<span>V\xF9ng c\u1EA3nh b\xE1o${zones.length ? ` \xB7 ${zones.length}` : ""}</span></button>
        <a class="btn" href="#/playback?camera=${encodeURIComponent(c.id)}" data-playback ${c.record_enabled ? "" : "hidden"}>${icon("replay")}<span>Xem l\u1EA1i</span></a>
      </div>
      <details class="cam-more">
        <summary>${icon("gear")}<span>T\xEDnh n\u0103ng v\xE0 t\xEAn</span>${icon("right")}</summary>
        <div class="cam-fields">
          ${sw("lpr", "\u0110\u1ECDc bi\u1EC3n s\u1ED1", c.lpr_enabled)}
          ${sw("face", "Nh\u1EADn khu\xF4n m\u1EB7t", c.face_enabled)}
          ${sw("record", "Ghi h\xECnh", c.record_enabled)}
          ${sw("record_audio", "Ghi k\xE8m ti\u1EBFng", c.record_audio, ` data-rec-audio ${c.record_enabled ? "" : "hidden"}`)}
          ${sw("talk", "N\xF3i qua loa camera", c.talk_enabled, ` title="Hi\u1EC7n n\xFAt micro khi xem tr\u1EF1c ti\u1EBFp (camera ph\u1EA3i c\xF3 loa). Camera ngo\xE0i \u0111\u01B0\u1EDDng th\xEC \u0111\u1EC3 t\u1EAFt."`)}
          <label>T\xEAn<input name="name" value="${esc(c.name)}" placeholder="T\xEAn camera"></label>
          <label>V\u1ECB tr\xED<input name="location" value="${esc(c.location)}" placeholder="vd: c\u1ED5ng tr\u01B0\u1EDBc"></label>
          <p class="hint src" title="${esc(c.source || "")}">M\xE3 lu\u1ED3ng <code>${esc(c.id)}</code> \xB7 ${c.source ? `ngu\u1ED3n <code>${esc(c.source)}</code>` : "kh\xF4ng th\u1EA5y ngu\u1ED3n trong go2rtc"} \xB7 ${fmtNum(c.sightings)} l\u01B0\u1EE3t bi\u1EC3n s\u1ED1</p>
          <div class="actions">
            <button class="primary">L\u01B0u</button>
            <button type="button" data-source>\u0110\u1ED5i link</button>
            <button type="button" class="danger" data-delete>Xo\xE1 camera</button>
          </div>
        </div>
      </details>
    </form>
  </div>`;
}
const LAN_TIP = "M\xE1y ch\u1EE7 ph\u1EA3i c\xF9ng m\u1EA1ng v\u1EDBi camera (ho\u1EB7c n\u1ED1i VPN t\u1EDBi m\u1EA1ng \u0111\xF3).";
const CAM_BRANDS = {
  dahua: {
    label: "Dahua / KBVision / \u0111\u1EA7u ghi Dahua",
    port: 554,
    user: "admin",
    channel: true,
    path: (ch, sub) => `/cam/realmonitor?channel=${ch}&subtype=${sub}`,
    help: `T\xE0i kho\u1EA3n l\xE0 t\xE0i kho\u1EA3n t\u1EA1o l\xFAc <b>kh\u1EDFi t\u1EA1o camera</b> (app DMSS, ConfigTool ho\u1EB7c v\xE0o IP camera b\u1EB1ng tr\xECnh duy\u1EC7t). RTSP b\u1EADt s\u1EB5n.
      Camera n\u1ED1i qua <b>\u0111\u1EA7u ghi</b>: nh\u1EADp IP v\xE0 t\xE0i kho\u1EA3n c\u1EE7a \u0111\u1EA7u ghi, <b>K\xEAnh</b> = s\u1ED1 k\xEAnh c\u1EE7a camera tr\xEAn \u0111\u1EA7u ghi.`
  },
  imou: {
    label: "Imou",
    port: 554,
    user: "admin",
    channel: false,
    path: (ch, sub) => `/cam/realmonitor?channel=1&subtype=${sub}`,
    help: `T\xE0i kho\u1EA3n <code>admin</code>, m\u1EADt kh\u1EA9u l\xE0 <b>Safety code</b> in tr\xEAn tem d\u01B0\u1EDBi \u0111\u1EBF camera (n\u1EBFu \u0111\xE3 \u0111\u1ED5i m\u1EADt kh\u1EA9u thi\u1EBFt b\u1ECB trong app Imou Life th\xEC d\xF9ng m\u1EADt kh\u1EA9u m\u1EDBi).
      D\xF2ng ch\u1EA1y pin (Cell, Cell Go\u2026) kh\xF4ng c\xF3 RTSP. M\u1ED9t s\u1ED1 firmware m\u1EDBi ph\u1EA3i b\u1EADt RTSP / ONVIF trong app Imou Life \u2192 c\xE0i \u0111\u1EB7t thi\u1EBFt b\u1ECB.`
  },
  hik: {
    label: "Hikvision / HiLook / \u0111\u1EA7u ghi Hikvision",
    port: 554,
    user: "admin",
    channel: true,
    path: (ch, sub) => `/Streaming/Channels/${ch}0${sub + 1}`,
    help: `T\xE0i kho\u1EA3n <code>admin</code> v\xE0 m\u1EADt kh\u1EA9u \u0111\u1EB7t l\xFAc <b>k\xEDch ho\u1EA1t</b> (app Hik-Connect ho\u1EB7c ph\u1EA7n m\u1EC1m SADP).
      Qua <b>\u0111\u1EA7u ghi</b>: nh\u1EADp IP \u0111\u1EA7u ghi, <b>K\xEAnh</b> = s\u1ED1 k\xEAnh camera (k\xEAnh 3 lu\u1ED3ng ch\xEDnh \u2192 <code>/Streaming/Channels/301</code>).`
  },
  ezviz: {
    label: "EZVIZ",
    port: 554,
    user: "admin",
    channel: false,
    path: (ch, sub) => `/Streaming/Channels/10${sub + 1}`,
    help: `T\xE0i kho\u1EA3n <code>admin</code>, m\u1EADt kh\u1EA9u l\xE0 <b>m\xE3 x\xE1c minh</b> 6 ch\u1EEF in hoa tr\xEAn tem camera.
      M\u1ED9t s\u1ED1 m\u1EABu ph\u1EA3i b\u1EADt RTSP trong app EZVIZ (C\xE0i \u0111\u1EB7t thi\u1EBFt b\u1ECB \u2192 m\u1EE5c m\u1EA1ng / RTSP), m\u1ED9t s\u1ED1 m\u1EABu \u0111\u1EDDi m\u1EDBi kh\xF4ng c\xF3 RTSP.`
  },
  tapo: {
    label: "TP-Link Tapo / VIGI",
    port: 554,
    user: "",
    channel: false,
    path: (ch, sub) => `/stream${sub + 1}`,
    help: `Tapo: t\u1EA1o <b>T\xE0i kho\u1EA3n camera</b> trong app Tapo \u2192 ch\u1ECDn camera \u2192 C\xE0i \u0111\u1EB7t \u2192 C\xE0i \u0111\u1EB7t n\xE2ng cao \u2192 T\xE0i kho\u1EA3n camera, r\u1ED3i d\xF9ng t\xE0i kho\u1EA3n \u0111\xF3
      (kh\xF4ng ph\u1EA3i t\xE0i kho\u1EA3n TP-Link c\u1EE7a b\u1EA1n). VIGI: d\xF9ng t\xE0i kho\u1EA3n \u0111\u0103ng nh\u1EADp camera.`
  },
  reolink: {
    label: "Reolink",
    port: 554,
    user: "admin",
    channel: true,
    path: (ch, sub) => `/h264Preview_${String(ch).padStart(2, "0")}_${sub ? "sub" : "main"}`,
    help: `B\u1EADt RTSP trong app / Reolink Client: C\xE0i \u0111\u1EB7t \u2192 M\u1EA1ng \u2192 N\xE2ng cao \u2192 C\xE0i \u0111\u1EB7t c\u1ED5ng \u2192 RTSP.
      Camera 4K / H.265 kh\xF4ng ra h\xECnh th\xEC ch\u1ECDn \u201CNh\u1EADp link \u0111\u1EA7y \u0111\u1EE7\u201D v\xE0 \u0111\u1ED5i <code>h264Preview</code> th\xE0nh <code>h265Preview</code>.`
  },
  uniview: {
    label: "Uniview (UNV)",
    port: 554,
    user: "admin",
    channel: true,
    path: (ch, sub) => `/unicast/c${ch}/s${sub}/live`,
    help: `T\xE0i kho\u1EA3n \u0111\u0103ng nh\u1EADp camera / \u0111\u1EA7u ghi Uniview. Qua \u0111\u1EA7u ghi: <b>K\xEAnh</b> = s\u1ED1 k\xEAnh camera.`
  },
  onvif: {
    label: "H\xE3ng kh\xE1c c\xF3 ONVIF (t\u1EF1 t\xECm lu\u1ED3ng)",
    port: 80,
    user: "admin",
    channel: false,
    onvif: true,
    help: `\u0110a s\u1ED1 camera IP c\xF3 <b>ONVIF</b>: h\u1EC7 th\u1ED1ng t\u1EF1 h\u1ECFi camera link RTSP. C\u1ED5ng ONVIF th\u01B0\u1EDDng l\xE0 80 (m\u1ED9t s\u1ED1 h\xE3ng 8000, 8080 ho\u1EB7c 2020).
      C\xF3 h\xE3ng ph\u1EA3i b\u1EADt ONVIF v\xE0 t\u1EA1o t\xE0i kho\u1EA3n ONVIF ri\xEAng trong app camera.`
  },
  custom: {
    label: "Nh\u1EADp link RTSP \u0111\u1EA7y \u0111\u1EE7",
    custom: true,
    help: `D\xE1n link RTSP c\u1EE7a camera, v\xED d\u1EE5 <code>rtsp://user:matkhau@192.168.1.50:554/...</code>. Link th\u01B0\u1EDDng c\xF3 trong h\u01B0\u1EDBng d\u1EABn c\u1EE7a h\xE3ng,
      ho\u1EB7c t\xECm b\u1EB1ng ph\u1EA7n m\u1EC1m <b>ONVIF Device Manager</b> (Windows). N\xEAn th\u1EED tr\u01B0\u1EDBc b\u1EB1ng VLC (Media \u2192 Open Network Stream).
      M\u1EADt kh\u1EA9u c\xF3 k\xFD t\u1EF1 \u0111\u1EB7c bi\u1EC7t (@ # : /) th\xEC ph\u1EA3i vi\u1EBFt d\u1EA1ng m\xE3 ho\xE1, vd <code>@</code> \u2192 <code>%40</code>.`
  }
};
function cameraSource(f, masked = false) {
  const b = CAM_BRANDS[f.brand.value];
  if (b.custom) {
    const url = f.url.value.trim();
    return masked ? url.replace(/(:\/\/[^:/@?#]*:)[^@/]*@/, "$1\u2022\u2022\u2022@") : url;
  }
  const ip = f.ip.value.trim();
  if (!ip) return "";
  const user = f.user.value.trim(), pass = f.pass.value;
  const auth = user ? `${encodeURIComponent(user)}${pass ? ":" + (masked ? "\u2022\u2022\u2022" : encodeURIComponent(pass)) : ""}@` : "";
  const host = ip + (f.port.value.trim() ? `:${f.port.value.trim()}` : "");
  if (b.onvif) return `onvif://${auth}${host}`;
  const ch = Math.max(1, parseInt(f.channel.value, 10) || 1);
  return `rtsp://${auth}${host}${b.path(ch, parseInt(f.sub.value, 10) || 0)}`;
}
async function fetchImage(path, body) {
  const r = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) {
    let msg = r.statusText;
    try {
      msg = (await r.json()).detail || msg;
    } catch (e) {
    }
    throw new Error(msg);
  }
  return URL.createObjectURL(await r.blob());
}
function openCameraForm(cam) {
  const edit = !!cam;
  $modalBody.innerHTML = `
    <div class="modal-head">
      <b>${edit ? `\u0110\u1ED5i link \xB7 ${esc(cam.name)}` : "Th\xEAm camera"}</b>
      <button class="icon-btn" id="cf-close" aria-label="\u0110\xF3ng">${CLOSE}</button>
    </div>
    <form id="cf" class="zone-form cam-form" autocomplete="off">
      ${edit ? `<p class="hint" style="margin:0">Link hi\u1EC7n t\u1EA1i: <code>${esc(cam.source || "\u2014")}</code></p>` : `
      <label>T\xEAn camera<input name="name" required placeholder="vd: C\u1ED5ng tr\u01B0\u1EDBc"></label>
      <label>V\u1ECB tr\xED<input name="location" placeholder="vd: c\u1ED5ng tr\u01B0\u1EDBc, nh\xECn ra \u0111\u01B0\u1EDDng (kh\xF4ng b\u1EAFt bu\u1ED9c)"></label>`}
      <label>H\xE3ng camera<select name="brand">${Object.entries(CAM_BRANDS).map(([k, b]) => `<option value="${k}">${esc(b.label)}</option>`).join("")}</select></label>
      <div class="cf-guide" id="cf-guide"></div>
      <div class="cf-fields" id="cf-fields">
        <label>\u0110\u1ECBa ch\u1EC9 IP<input name="ip" inputmode="decimal" placeholder="192.168.1.50"></label>
        <label>C\u1ED5ng<input name="port" inputmode="numeric"></label>
        <label>T\xE0i kho\u1EA3n<input name="user" autocomplete="off"></label>
        <label>M\u1EADt kh\u1EA9u<input name="pass" type="password" autocomplete="new-password"></label>
        <label id="cf-ch">K\xEAnh<input name="channel" inputmode="numeric" value="1"></label>
        <label id="cf-sub">Lu\u1ED3ng<select name="sub">
          <option value="0">Ch\xEDnh (n\xE9t nh\u1EA5t, d\xF9ng \u0111\u1EC3 \u0111\u1ECDc bi\u1EC3n s\u1ED1)</option>
          <option value="1">Ph\u1EE5 (nh\u1EB9, \u0111\u1EE7 cho v\xF9ng / ng\u01B0\u1EDDi qua l\u1EA1i)</option>
        </select></label>
      </div>
      <label id="cf-url" hidden>Link camera<input name="url" placeholder="rtsp://user:matkhau@192.168.1.50:554/..."></label>
      <p class="hint" style="margin:0">Link s\u1EBD d\xF9ng: <code id="cf-preview">\u2014</code></p>
      ${edit ? "" : `
      <div class="row wrap">
        <label class="check"><input type="checkbox" name="lpr"> Bi\u1EC3n s\u1ED1</label>
        <label class="check"><input type="checkbox" name="face"> Khu\xF4n m\u1EB7t</label>
      </div>`}
      <div class="cf-snap" id="cf-snap" hidden></div>
      <p class="cf-msg" id="cf-msg" role="status"></p>
      <div class="row">
        <span style="flex:1"></span>
        <button type="button" id="cf-test">Th\u1EED k\u1EBFt n\u1ED1i</button>
        <button class="primary" id="cf-save">${edit ? "L\u01B0u link m\u1EDBi" : "Th\xEAm camera"}</button>
      </div>
      <details class="hint">
        <summary>T\xECm IP camera v\xE0 c\xE1c l\u1ED7i hay g\u1EB7p</summary>
        <ul>
          <li><b>IP camera</b>: xem trong app c\u1EE7a h\xE3ng (th\xF4ng tin thi\u1EBFt b\u1ECB) ho\u1EB7c danh s\xE1ch thi\u1EBFt b\u1ECB trong trang qu\u1EA3n tr\u1ECB router. N\xEAn \u0111\u1EB7t <b>IP t\u0129nh</b> (gi\u1EEF IP) tr\xEAn router \u0111\u1EC3 link kh\xF4ng \u0111\u1ED5i.</li>
          <li>${LAN_TIP}</li>
          <li><b>Sai m\u1EADt kh\u1EA9u</b>: camera Dahua / Hikvision kho\xE1 \u0111\u0103ng nh\u1EADp v\xE0i ph\xFAt sau nhi\u1EC1u l\u1EA7n sai, ch\u1EDD r\u1ED3i th\u1EED l\u1EA1i.</li>
          <li><b>Kh\xF4ng k\u1EBFt n\u1ED1i \u0111\u01B0\u1EE3c</b>: ki\u1EC3m tra IP, c\u1ED5ng 554, camera \u0111\xE3 b\u1EADt RTSP ch\u01B0a. Th\u1EED link b\u1EB1ng VLC tr\xEAn m\xE1y t\xEDnh c\xF9ng m\u1EA1ng.</li>
          <li>\u0110\u1ECDc bi\u1EC3n s\u1ED1 n\xEAn d\xF9ng <b>lu\u1ED3ng ch\xEDnh</b>. Camera ch\u1EC9 \u0111\u1EC3 c\u1EA3nh b\xE1o v\xF9ng / ng\u01B0\u1EDDi qua l\u1EA1i c\xF3 th\u1EC3 d\xF9ng lu\u1ED3ng ph\u1EE5 cho nh\u1EB9 m\xE1y ch\u1EE7.</li>
          <li>Camera Xiaomi kh\xF4ng c\xF3 RTSP n\xEAn kh\xF4ng th\xEAm \u1EDF \u0111\xE2y \u0111\u01B0\u1EE3c, ph\u1EA3i c\u1EA5u h\xECnh go2rtc ki\u1EC3u <code>xiaomi://</code>.</li>
        </ul>
      </details>
    </form>`;
  $modal.classList.add("narrow");
  $modal.addEventListener("close", () => $modal.classList.remove("narrow"), { once: true });
  $modal.showModal();
  const f = document.getElementById("cf");
  const msg = document.getElementById("cf-msg"), snap = document.getElementById("cf-snap");
  const close = () => $modal.close();
  document.getElementById("cf-close").onclick = close;
  let touched = {};
  ["port", "user"].forEach((k) => f[k].addEventListener("input", () => {
    touched[k] = true;
  }));
  const update = () => {
    const b = CAM_BRANDS[f.brand.value];
    document.getElementById("cf-guide").innerHTML = b.help;
    document.getElementById("cf-fields").hidden = !!b.custom;
    document.getElementById("cf-url").hidden = !b.custom;
    document.getElementById("cf-ch").hidden = !b.channel;
    document.getElementById("cf-sub").hidden = !!b.onvif;
    if (!b.custom) {
      if (!touched.port) f.port.value = b.port;
      if (!touched.user) f.user.value = b.user;
    }
    document.getElementById("cf-preview").textContent = cameraSource(f, true) || "\u2014";
  };
  f.brand.onchange = update;
  f.addEventListener("input", () => {
    document.getElementById("cf-preview").textContent = cameraSource(f, true) || "\u2014";
  });
  update();
  const busy2 = (on, text = "") => {
    f.querySelectorAll("button").forEach((b) => {
      if (b.id !== "cf-close") b.disabled = on;
    });
    msg.className = "cf-msg";
    msg.textContent = text;
  };
  const fail = (e) => {
    busy2(false);
    msg.className = "cf-msg err";
    msg.textContent = e.message;
  };
  const source = () => {
    const s = cameraSource(f);
    if (!s) throw new Error(CAM_BRANDS[f.brand.value].custom ? "Ch\u01B0a nh\u1EADp link camera" : "Ch\u01B0a nh\u1EADp \u0111\u1ECBa ch\u1EC9 IP");
    return s;
  };
  document.getElementById("cf-test").onclick = async () => {
    try {
      busy2(true, "\u0110ang k\u1EBFt n\u1ED1i camera\u2026 (c\xF3 th\u1EC3 m\u1EA5t t\u1EDBi 20 gi\xE2y)");
      const url = await fetchImage("/api/cameras/test", { source: source() });
      snap.hidden = false;
      snap.innerHTML = `<img src="${url}" alt="\u1EA2nh th\u1EED t\u1EEB camera">`;
      busy2(false, "K\u1EBFt n\u1ED1i \u0111\u01B0\u1EE3c, h\xECnh \u1EDF tr\xEAn. B\u1EA5m \u201C" + (edit ? "L\u01B0u link m\u1EDBi" : "Th\xEAm camera") + "\u201D \u0111\u1EC3 l\u01B0u.");
      msg.className = "cf-msg ok";
    } catch (e) {
      fail(e);
    }
  };
  f.onsubmit = async (e) => {
    e.preventDefault();
    try {
      busy2(true, "\u0110ang k\u1EBFt n\u1ED1i camera v\xE0 l\u01B0u\u2026");
      if (edit) {
        await api(`/api/cameras/${encodeURIComponent(cam.id)}/source`, { method: "PUT", body: JSON.stringify({ source: source() }) });
        toast("\u0110\xE3 \u0111\u1ED5i link camera");
      } else {
        await api("/api/cameras", { method: "POST", body: JSON.stringify({
          name: f.elements.name.value.trim(),
          location: f.elements.location.value.trim(),
          source: source(),
          lpr_enabled: f.elements.lpr.checked,
          face_enabled: f.elements.face.checked
        }) });
        toast("\u0110\xE3 th\xEAm camera, b\u1EAFt \u0111\u1EA7u x\u1EED l\xFD sau kho\u1EA3ng 15 gi\xE2y");
      }
      close();
      cameras = await api("/api/cameras");
      viewCameras();
    } catch (e2) {
      fail(e2);
    }
  };
}
async function openZoneEditor(cam, onClose) {
  let zones = await api(`/api/zones?camera=${encodeURIComponent(cam.id)}`);
  let sel = zones.length ? 0 : -1;
  let points = sel >= 0 ? zones[0].points.map((p) => [...p]) : [];
  let drawing = sel < 0;
  let size = { w: 1e3, h: 562 };
  $modalBody.innerHTML = `
    <div class="modal-head">
      <b>V\xF9ng c\u1EA3nh b\xE1o \xB7 ${esc(cam.name)}</b>
      <button class="icon-btn" id="z-close" aria-label="\u0110\xF3ng">${CLOSE}</button>
    </div>
    <div class="zone-editor">
      <div>
        <div class="stage" id="z-stage"><div class="snap-msg">\u0110ang l\u1EA5y \u1EA3nh camera\u2026</div></div>
        <p class="hint" id="z-hint"></p>
      </div>
      <div class="zone-side">
        <div class="zone-list" id="z-list"></div>
        <form id="z-form" class="zone-form"></form>
      </div>
    </div>`;
  $modal.classList.add("wide");
  $modal.showModal();
  const close = () => {
    $modal.close();
  };
  $modal.addEventListener("close", () => {
    $modal.classList.remove("wide");
    onClose == null ? void 0 : onClose();
  }, { once: true });
  document.getElementById("z-close").onclick = close;
  const stage = document.getElementById("z-stage");
  const im = new Image();
  im.onload = () => {
    size = { w: im.naturalWidth, h: im.naturalHeight };
    stage.innerHTML = "";
    stage.appendChild(im);
    stage.insertAdjacentHTML("beforeend", `<svg id="z-svg"></svg>`);
    bindSvg();
    render();
  };
  im.onerror = () => {
    stage.innerHTML = `<div class="snap-msg">Kh\xF4ng l\u1EA5y \u0111\u01B0\u1EE3c \u1EA3nh camera. Ki\u1EC3m tra camera c\xF3 \u0111ang online kh\xF4ng.</div>`;
  };
  im.src = `/api/cameras/${encodeURIComponent(cam.id)}/snapshot?t=${Date.now()}`;
  const color = () => zoneColor(sel >= 0 ? sel : zones.length);
  function renderSvg() {
    const svg = document.getElementById("z-svg");
    if (!svg) return;
    const { w, h } = size;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const r = Math.max(w, h) / 120;
    const others = zones.map((z, i) => i === sel ? "" : `<polygon class="other" style="--zc:${zoneColor(i)}" points="${z.points.map(([x, y]) => `${x * w},${y * h}`).join(" ")}"></polygon>`).join("");
    const pts = points.map(([x, y]) => `${x * w},${y * h}`).join(" ");
    const shape = points.length >= 3 && !drawing ? `<polygon class="current" style="--zc:${color()}" points="${pts}"></polygon>` : `<polyline class="current" style="--zc:${color()}" points="${pts}"></polyline>`;
    const handles = points.map(([x, y], i) => `<circle data-i="${i}" cx="${x * w}" cy="${y * h}" r="${i === 0 && drawing && points.length >= 3 ? r * 1.6 : r}" style="--zc:${color()}"></circle>`).join("");
    svg.innerHTML = others + shape + handles;
  }
  function render() {
    renderSvg();
    document.getElementById("z-hint").textContent = drawing ? points.length < 3 ? `B\u1EA5m l\xEAn \u1EA3nh \u0111\u1EC3 \u0111\u1EB7t c\xE1c g\xF3c c\u1EE7a v\xF9ng (\u0111\xE3 c\xF3 ${points.length}/3 \u0111i\u1EC3m t\u1ED1i thi\u1EC3u).` : "B\u1EA5m v\xE0o \u0111i\u1EC3m \u0111\u1EA7u ti\xEAn ho\u1EB7c n\xFAt \u201CXong\u201D \u0111\u1EC3 kh\xE9p v\xF9ng. C\xF3 th\u1EC3 ti\u1EBFp t\u1EE5c th\xEAm \u0111i\u1EC3m." : "K\xE9o c\xE1c ch\u1EA5m tr\xF2n \u0111\u1EC3 ch\u1EC9nh v\xF9ng. C\u1EA3nh b\xE1o khi ch\xE2n ng\u01B0\u1EDDi / b\xE1nh xe n\u1EB1m trong v\xF9ng.";
    document.getElementById("z-list").innerHTML = zones.map((z2, i) => `
      <button type="button" class="zone-item ${i === sel ? "active" : ""}" data-i="${i}">
        <i style="background:${zoneColor(i)}"></i><span>${esc(z2.name)}</span>
        ${z2.enabled ? "" : `<span class="badge">T\u1EAFt</span>`}
      </button>`).join("") + `<button type="button" class="zone-item ${sel < 0 ? "active" : ""}" data-i="-1">${icon("plus")}<span>V\xF9ng m\u1EDBi</span></button>`;
    document.querySelectorAll(".zone-item").forEach((b) => b.onclick = () => select(Number(b.dataset.i)));
    const z = sel >= 0 ? zones[sel] : { name: `V\xF9ng ${zones.length + 1}`, classes: ["person"], start_time: "", end_time: "", cooldown: 60, notify: 1, enabled: 1 };
    const form = document.getElementById("z-form");
    form.innerHTML = `
      <label>T\xEAn v\xF9ng<input name="zname" value="${esc(z.name)}" required></label>
      <fieldset><legend>B\xE1o khi c\xF3</legend>${ZONE_CLASSES.map(([k, l]) => `<label class="check"><input type="checkbox" name="cls" value="${k}" ${z.classes.includes(k) ? "checked" : ""}> ${l}</label>`).join("")}</fieldset>
      <fieldset><legend>Khung gi\u1EDD g\u1EEDi Telegram (tr\u1ED1ng = c\u1EA3 ng\xE0y; ngo\xE0i gi\u1EDD v\u1EABn ghi l\u1ECBch s\u1EED)</legend>
        <div class="row"><input type="time" name="start" value="${esc(z.start_time)}" aria-label="T\u1EEB gi\u1EDD"><span>\u2192</span><input type="time" name="end" value="${esc(z.end_time)}" aria-label="\u0110\u1EBFn gi\u1EDD"></div>
      </fieldset>
      <label>Kh\xF4ng g\u1EEDi l\u1EB7p l\u1EA1i trong (gi\xE2y)<input type="number" name="cooldown" min="0" max="86400" value="${z.cooldown}"></label>
      <label class="check"><input type="checkbox" name="notify" ${z.notify ? "checked" : ""}> G\u1EEDi Telegram</label>
      <label class="check"><input type="checkbox" name="enabled" ${z.enabled ? "checked" : ""}> \u0110ang b\u1EADt</label>
      <div class="actions">
        ${drawing ? `<button type="button" id="z-done" ${points.length < 3 ? "disabled" : ""}>Xong</button>` : `<button type="button" id="z-redraw">V\u1EBD l\u1EA1i</button>`}
        <button class="primary" ${points.length < 3 ? "disabled" : ""}>${sel >= 0 ? "L\u01B0u v\xF9ng" : "T\u1EA1o v\xF9ng"}</button>
        ${sel >= 0 ? `<button type="button" class="danger" id="z-del">Xo\xE1</button>` : ""}
      </div>`;
    const done = document.getElementById("z-done");
    if (done) done.onclick = () => {
      drawing = false;
      render();
    };
    const redraw = document.getElementById("z-redraw");
    if (redraw) redraw.onclick = () => {
      points = [];
      drawing = true;
      render();
    };
    const del = document.getElementById("z-del");
    if (del) del.onclick = async () => {
      if (!confirm(`Xo\xE1 v\xF9ng \u201C${zones[sel].name}\u201D?`)) return;
      await api(`/api/zones/${zones[sel].id}`, { method: "DELETE" });
      zones.splice(sel, 1);
      select(zones.length ? 0 : -1);
      toast("\u0110\xE3 xo\xE1 v\xF9ng");
    };
    form.onsubmit = async (e) => {
      e.preventDefault();
      const f = form.elements;
      const body = {
        name: f.zname.value,
        points,
        classes: [...form.querySelectorAll("[name=cls]:checked")].map((c) => c.value),
        start_time: f.start.value,
        end_time: f.end.value,
        cooldown: Number(f.cooldown.value || 0),
        notify: f.notify.checked,
        enabled: f.enabled.checked
      };
      if (body.start_time && !body.end_time || !body.start_time && body.end_time) {
        toast("Nh\u1EADp \u0111\u1EE7 c\u1EA3 gi\u1EDD b\u1EAFt \u0111\u1EA7u v\xE0 k\u1EBFt th\xFAc");
        return;
      }
      try {
        if (sel >= 0) zones[sel] = await api(`/api/zones/${zones[sel].id}`, { method: "PATCH", body: JSON.stringify(body) });
        else {
          zones.push(await api("/api/zones", { method: "POST", body: JSON.stringify({ ...body, camera: cam.id }) }));
          sel = zones.length - 1;
        }
        drawing = false;
        toast("\u0110\xE3 l\u01B0u v\xF9ng, c\xF3 hi\u1EC7u l\u1EF1c sau kho\u1EA3ng 15 gi\xE2y");
        render();
      } catch (err) {
        toast(err.message);
      }
    };
  }
  function select(i) {
    sel = i;
    points = i >= 0 ? zones[i].points.map((p) => [...p]) : [];
    drawing = i < 0;
    render();
  }
  function bindSvg() {
    const svg = document.getElementById("z-svg");
    const toNorm = (e) => {
      const r = svg.getBoundingClientRect();
      return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
    };
    let drag = -1;
    svg.addEventListener("pointerdown", (e) => {
      const c = e.target.closest("circle");
      if (c) {
        const i = Number(c.dataset.i);
        if (drawing && i === 0 && points.length >= 3) {
          drawing = false;
          render();
          return;
        }
        drag = i;
        svg.setPointerCapture(e.pointerId);
        return;
      }
      if (drawing) {
        points.push(toNorm(e).map((v) => Math.round(v * 1e4) / 1e4));
        render();
      }
    });
    svg.addEventListener("pointermove", (e) => {
      if (drag >= 0) {
        points[drag] = toNorm(e);
        renderSvg();
      }
    });
    svg.addEventListener("pointerup", () => {
      drag = -1;
    });
  }
}
async function viewEvents() {
  const p = readParams();
  const kinds = [["", "T\u1EA5t c\u1EA3"], ["sent", "\u0110\xE3 g\u1EEDi Telegram"], ["zone", "V\xE0o v\xF9ng"], ["face", "Khu\xF4n m\u1EB7t"]];
  $view.innerHTML = `
    ${pageHead("C\u1EA3nh b\xE1o", "", `<p class="stat-line" id="stats"></p>`)}
    ${filtersHtml(p, {
    placeholder: "T\xECm: \xE1o \u0111\u1ECF, n\u1EEF, \xF4 t\xF4 tr\u1EAFng, ch\xF3\u2026",
    sorts: [["", "M\u1EDBi nh\u1EA5t tr\u01B0\u1EDBc"], ["old", "C\u0169 nh\u1EA5t tr\u01B0\u1EDBc"], ["sim", "Gi\u1ED1ng m\xF4 t\u1EA3 nh\u1EA5t tr\u01B0\u1EDBc"]],
    kinds: chips("kind", kinds, kinds.some(([k]) => k === p.kind) ? p.kind : "", "Lo\u1EA1i c\u1EA3nh b\xE1o")
  })}
    <p class="hint" id="search-note" hidden></p>
    <div id="list"></div>`;
  const form = document.getElementById("filters");
  const markFilters = collapsibleFilters(form, ["date_from", "date_to", "sort"]);
  const note = document.getElementById("search-note");
  let offset = Number(p.offset || 0);
  const showSearchNote = async () => {
    const q = form.q.value.trim();
    note.hidden = !q;
    if (!q) return;
    const st = await api("/api/events/search-status", { quiet: true }).catch(() => ({ pending: 0 }));
    const how = { sim: "gi\u1ED1ng nh\u1EA5t tr\u01B0\u1EDBc", old: "c\u0169 nh\u1EA5t tr\u01B0\u1EDBc" }[form.sort.value] || "m\u1EDBi nh\u1EA5t tr\u01B0\u1EDBc";
    note.textContent = `C\xE1c \u1EA3nh gi\u1ED1ng \u201C${q}\u201D nh\u1EA5t, x\u1EBFp ${how}. T\xECm t\u1ED1t nh\u1EA5t v\u1EDBi m\xE0u \xE1o / m\u0169 / xe, nam / n\u1EEF, \xF4 t\xF4, ch\xF3 / m\xE8o; kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c ch\u1EEF.` + (st.pending > 50 ? ` C\xF2n ${st.pending.toLocaleString("vi-VN")} \u1EA3nh \u0111ang \u0111\u01B0\u1EE3c chu\u1EA9n b\u1ECB \u0111\u1EC3 t\xECm.` : "");
  };
  let loadN = 0;
  const load = async (auto2 = false) => {
    markFilters();
    const f = Object.fromEntries(new FormData(form));
    setParams("#/events", { ...f, offset: offset || "" });
    const n = ++loadN, url = listUrl("events", f, offset);
    let stats = recall("/api/stats"), data = recall(url);
    if (!auto2) {
      showStats(stats, data);
      if (data) show(data, f);
      else document.getElementById("list").innerHTML = skeletonCards();
    }
    const s = api("/api/stats", { quiet: auto2 }).then((v) => {
      stats = remember("/api/stats", v);
      if (n === loadN) showStats(stats, data);
    });
    const fresh = remember(url, await api(url, { quiet: auto2 }));
    if (n !== loadN) return;
    data = fresh;
    show(data, f);
    showStats(stats, data);
    await s;
  };
  const showStats = (stats, data) => {
    const el = document.getElementById("stats"), filtered = ["q", "kind", "camera", "date_from", "date_to"].some((k) => form[k].value);
    if (el) el.innerHTML = `H\xF4m nay <b>${fmtNum(stats ? stats.today_zone_events + stats.today_face_events : "\u2026")}</b> l\u01B0\u1EE3t` + (filtered ? `<span> \xB7 kh\u1EDBp b\u1ED9 l\u1ECDc <b>${fmtNum(data ? data.total : "\u2026")}</b></span>` : "");
  };
  const show = (data, f) => {
    const bySim = f.q.trim() && f.sort === "sim", old = f.sort === "old";
    const list = document.getElementById("list");
    if (!data.items.length) {
      list.innerHTML = `<div class="empty">${f.q.trim() ? "Kh\xF4ng t\xECm th\u1EA5y c\u1EA3nh b\xE1o n\xE0o kh\u1EDBp m\xF4 t\u1EA3." : "Ch\u01B0a c\xF3 c\u1EA3nh b\xE1o n\xE0o. V\u1EBD v\xF9ng c\u1EA3nh b\xE1o ho\u1EB7c b\u1EADt \u201CKhu\xF4n m\u1EB7t\u201D \u1EDF trang Camera."}</div>`;
      return;
    }
    patchList(list, `${bySim ? `<div class="grid">${data.items.map((e) => eventCardHtml(e, true)).join("")}</div>` : byDay(data.items, eventCardHtml, (e) => e.ts)}
      <div class="pager">
        <button ${offset === 0 ? "disabled" : ""} data-go="${offset - PAGE_SIZE}">${bySim ? "\u2039 Gi\u1ED1ng h\u01A1n" : old ? "\u2039 C\u0169 h\u01A1n" : "\u2039 M\u1EDBi h\u01A1n"}</button>
        <span>${offset + 1}\u2013${offset + data.items.length} / ${data.total}</span>
        <button ${offset + PAGE_SIZE >= data.total ? "disabled" : ""} data-go="${offset + PAGE_SIZE}">${bySim ? "K\xE9m gi\u1ED1ng h\u01A1n \u203A" : old ? "M\u1EDBi h\u01A1n \u203A" : "C\u0169 h\u01A1n \u203A"}</button>
      </div>`);
    list.querySelectorAll(".card").forEach((el, i) => el.onclick = () => openEvent(data.items[i], () => load()));
    list.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => {
      offset = Math.max(0, Number(b.dataset.go));
      load();
      window.scrollTo(0, 0);
    });
  };
  const apply = () => {
    offset = 0;
    showSearchNote();
    load();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    apply();
  };
  autoFilter(form, apply);
  const auto = document.getElementById("auto");
  refreshTimer = setInterval(() => {
    if (auto.checked && !$modal.open && offset === 0 && !form.q.value.trim() && !form.sort.value) load(true).catch(() => {
    });
  }, 1e4);
  document.getElementById("clear").onclick = () => {
    clearFilters(form);
    apply();
  };
  showSearchNote();
  await load();
}
const labelIcon = (label) => /người/i.test(label) ? "person" : /chó|mèo/i.test(label) ? "paw" : /xe máy|xe đạp/i.test(label) ? "bike" : "car";
function eventBadge(e) {
  if (e.kind === "zone") return `<span class="what">${icon(labelIcon(e.label))}<span>${esc(e.label)}</span></span>`;
  return `<span class="what ${e.person_id ? "" : "stranger"}">${icon("face")}<span>${e.person_id ? esc(e.label) : "Ng\u01B0\u1EDDi l\u1EA1"}</span></span>`;
}
function eventCardHtml(e, withDate = false) {
  return `<div class="card" data-key="${e.id}"${TV ? ` tabindex="0"` : ""}>
    <div class="thumb">
      <img class="frame" loading="lazy" decoding="async" src="${thumb(e.frame_img)}" alt="">
      <img class="crop ${e.kind === "face" ? "face" : ""}" loading="lazy" src="${img(e.img)}" alt="">
    </div>
    <div class="body">
      <div class="row">${eventBadge(e)}<time>${withDate === true ? `${fmtDate(e.ts).slice(0, 5)} ` : ""}${fmtTime(e.ts)}</time></div>
      <div class="meta"><span>${esc(e.camera_name || e.camera)}${e.zone_name && e.zone_name !== e.camera_name ? ` \xB7 ${esc(e.zone_name)}` : ""}</span>${e.notified ? `<span class="sent" title="\u0110\xE3 g\u1EEDi Telegram">${icon("sent")}</span>` : ""}</div>
    </div>
  </div>`;
}
async function openEvent(e, onChange) {
  const people = e.kind === "face" ? await api("/api/people") : [];
  const dur = e.last_seen - e.ts;
  $modalBody.innerHTML = `
    <div class="modal-head">
      <span>${eventBadge(e)}</span>
      <button class="icon-btn" id="m-close" aria-label="\u0110\xF3ng">${CLOSE}</button>
    </div>
    <div class="modal-content">
      <div><img class="frame" src="${img(e.frame_img)}" alt="\u1EA2nh to\xE0n c\u1EA3nh"></div>
      <div class="modal-side">
        <img class="crop ${e.kind === "face" ? "face" : ""}" src="${img(e.img)}" alt="">
        <dl class="kv">
          <dt>Lo\u1EA1i</dt><dd>${e.kind === "zone" ? "\u0110i v\xE0o v\xF9ng c\u1EA3nh b\xE1o" : "Khu\xF4n m\u1EB7t"}</dd>
          ${e.kind === "zone" ? `<dt>V\xF9ng</dt><dd>${e.zone_name ? esc(e.zone_name) : "To\xE0n khung h\xECnh"}</dd>` : ""}
          <dt>Camera</dt><dd>${esc(e.camera_name || e.camera)}</dd>
          <dt>Th\u1EDDi gian</dt><dd>${fmtTimeSec(e.ts)} ${fmtDate(e.ts)}</dd>
          ${dur >= 1 ? `<dt>Th\u1EA5y \u0111\u1EBFn</dt><dd>${fmtTimeSec(e.last_seen)} (${fmtDuration(dur)})</dd>` : ""}
          <dt>${e.kind === "face" ? "\u0110\u1ED9 gi\u1ED1ng" : "\u0110\u1ED9 tin c\u1EADy"}</dt><dd>${Math.round(e.score * 100)}%</dd>
          <dt>Telegram</dt><dd>${e.notified ? "\u0110\xE3 g\u1EEDi" : `Kh\xF4ng g\u1EEDi${e.note ? ` \u2014 ${esc(e.note)}` : ""}`}</dd>
        </dl>
        ${e.kind === "face" && e.has_face ? `
        <form id="m-assign" class="assign">
          <div class="sub" style="margin:0">${e.person_id ? "Nh\u1EADn sai? G\xE1n cho ng\u01B0\u1EDDi kh\xE1c:" : "Bi\u1EBFt ng\u01B0\u1EDDi n\xE0y? G\xE1n t\xEAn \u0111\u1EC3 l\u1EA7n sau t\u1EF1 nh\u1EADn ra:"}</div>
          <select name="person"><option value="">\u2014 Ch\u1ECDn ng\u01B0\u1EDDi quen \u2014</option>${people.map((pp) => `<option value="${pp.id}" ${pp.id === e.person_id ? "selected" : ""}>${esc(pp.name)}</option>`).join("")}</select>
          <input name="newname" placeholder="ho\u1EB7c nh\u1EADp t\xEAn ng\u01B0\u1EDDi m\u1EDBi">
          <button class="primary">G\xE1n</button>
        </form>` : ""}
        <div class="actions">
          ${e.person_id ? `<a href="#/people?person=${e.person_id}"><button type="button">Xem ng\u01B0\u1EDDi n\xE0y</button></a>` : ""}
          ${videoLink(e.camera, e.ts)}
          <button class="danger" id="m-del" type="button">Xo\xE1</button>
        </div>
      </div>
    </div>`;
  if (!$modal.open) $modal.showModal();
  const close = () => $modal.close();
  document.getElementById("m-close").onclick = close;
  $modalBody.querySelectorAll("a").forEach((a) => a.onclick = close);
  const assign = document.getElementById("m-assign");
  if (assign) assign.onsubmit = async (ev) => {
    ev.preventDefault();
    const f = assign.elements;
    if (!f.person.value && !f.newname.value.trim()) {
      toast("Ch\u1ECDn ng\u01B0\u1EDDi ho\u1EB7c nh\u1EADp t\xEAn");
      return;
    }
    try {
      const r = await api(`/api/events/${e.id}/assign`, { method: "POST", body: JSON.stringify({ person_id: f.person.value ? Number(f.person.value) : null, name: f.newname.value }) });
      toast(`\u0110\xE3 g\xE1n cho ${r.name}${r.relabeled > 1 ? ` (v\xE0 ${r.relabeled - 1} l\u1EA7n th\u1EA5y gi\u1ED1ng kh\xE1c)` : ""}`);
      close();
      onChange == null ? void 0 : onChange();
    } catch (err) {
      toast(err.message);
    }
  };
  document.getElementById("m-del").onclick = async () => {
    if (!confirm("Xo\xE1 c\u1EA3nh b\xE1o n\xE0y? \u1EA2nh c\u0169ng s\u1EBD b\u1ECB xo\xE1.")) return;
    await api(`/api/events/${e.id}`, { method: "DELETE" });
    toast("\u0110\xE3 xo\xE1");
    close();
    onChange == null ? void 0 : onChange();
  };
}
async function viewPeople() {
  const p = readParams();
  const [people, unknown] = await Promise.all([api("/api/people"), api("/api/events?unknown=true&limit=36")]);
  $view.innerHTML = `
    ${pageHead("Khu\xF4n m\u1EB7t")}
    <form class="inline-form" id="add">
      <input name="pname" placeholder="T\xEAn ng\u01B0\u1EDDi quen, vd: B\u1ED1" required>
      <button class="primary">Th\xEAm ng\u01B0\u1EDDi</button>
    </form>
    <div id="people">${people.length ? `<div class="people-grid">${people.map((pp) => `
      <div class="person" data-id="${pp.id}">
        ${pp.face_img ? `<img src="${img(pp.face_img)}" alt="">` : `<div class="avatar">${esc(pp.name.slice(0, 1).toUpperCase())}</div>`}
        <div>
          <div class="name">${esc(pp.name)} ${pp.notify ? `<span class="badge accent">Theo d\xF5i</span>` : ""}</div>
          <div class="meta">${pp.faces} \u1EA3nh m\u1EABu${pp.faces < 3 ? ` <span class="badge warn">n\xEAn th\xEAm \u1EA3nh</span>` : ""}</div>
          <div class="meta">${pp.last_seen ? `th\u1EA5y ${ago(pp.last_seen)} \xB7 ${pp.events} l\u1EA7n` : "ch\u01B0a th\u1EA5y l\u1EA7n n\xE0o"}</div>
        </div>
      </div>`).join("")}</div>` : `<div class="empty">Ch\u01B0a c\xF3 ng\u01B0\u1EDDi quen n\xE0o. Th\xEAm ng\u01B0\u1EDDi, r\u1ED3i b\u1EADt \u201CKhu\xF4n m\u1EB7t\u201D cho camera \u1EDF trang Camera.</div>`}</div>
    <div class="panel">
      <h2>Ng\u01B0\u1EDDi l\u1EA1 g\u1EA7n \u0111\xE2y</h2>
      ${unknown.items.length ? `<div class="face-strip">${unknown.items.map((e, i) => `
        <button type="button" class="face-tile" data-i="${i}" title="${esc(camName(e.camera))} \xB7 ${fmtDateTime(e.ts)}">
          <img loading="lazy" src="${img(e.img)}" alt=""><span>${fmtTime(e.ts)} ${fmtDate(e.ts).slice(0, 5)}</span>
        </button>`).join("")}</div>` : `<div class="sub" style="margin:0">Ch\u01B0a c\xF3 khu\xF4n m\u1EB7t l\u1EA1 n\xE0o.</div>`}
    </div>`;
  document.getElementById("add").onsubmit = async (e) => {
    e.preventDefault();
    const r = await api("/api/people", { method: "POST", body: JSON.stringify({ name: e.target.elements.pname.value }) });
    await viewPeople();
    openPerson(r.id);
  };
  $view.querySelectorAll(".person").forEach((el) => el.onclick = () => openPerson(Number(el.dataset.id)));
  $view.querySelectorAll(".face-tile").forEach((b) => b.onclick = () => openEvent(unknown.items[b.dataset.i], viewPeople));
  if (p.person) {
    history.replaceState(null, "", "#/people");
    openPerson(Number(p.person));
  }
}
async function openPerson(pid) {
  const [people, faces, events] = await Promise.all([
    api("/api/people"),
    api(`/api/people/${pid}/faces`),
    api(`/api/events?person_id=${pid}&limit=12`)
  ]);
  const pp = people.find((x) => x.id === pid);
  if (!pp) return;
  $modalBody.innerHTML = `
    <div class="modal-head">
      <b>${esc(pp.name)}</b>
      <button class="icon-btn" id="m-close" aria-label="\u0110\xF3ng">${CLOSE}</button>
    </div>
    <div class="person-modal">
      <section>
        <h2>\u1EA2nh m\u1EABu (${faces.length})</h2>
        <div class="face-strip">${faces.map((f) => `
          <div class="face-tile"><img src="${img(f.img)}" alt=""><button type="button" class="x" data-del="${f.id}" aria-label="Xo\xE1 \u1EA3nh">${CLOSE}</button></div>`).join("")}
          <label class="face-tile add"><input type="file" accept="image/*" multiple hidden id="m-upload"><span>${icon("plus")}Th\xEAm \u1EA3nh</span></label>
        </div>
        <p class="hint">M\u1ED7i \u1EA3nh n\xEAn c\xF3 m\u1ED9t khu\xF4n m\u1EB7t r\xF5. N\u1EBFu \u1EA3nh c\xF3 nhi\u1EC1u ng\u01B0\u1EDDi, h\u1EC7 th\u1ED1ng l\u1EA5y m\u1EB7t l\u1EDBn nh\u1EA5t.</p>
      </section>
      <form id="m-person" class="zone-form">
        <label>T\xEAn<input name="pname" value="${esc(pp.name)}" required></label>
        <label>Ghi ch\xFA<input name="note" value="${esc(pp.note)}" placeholder="vd: ng\u01B0\u1EDDi nh\xE0, giao h\xE0ng\u2026"></label>
        <label class="check"><input type="checkbox" name="notify" ${pp.notify ? "checked" : ""}> Theo d\xF5i: g\u1EEDi Telegram m\u1ED7i khi th\u1EA5y (c\u1ED9t \u201C\u0110\u1ED1i t\u01B0\u1EE3ng c\u1EE5 th\u1EC3\u201D trong C\xE0i \u0111\u1EB7t)</label>
        <div class="actions"><button class="primary">L\u01B0u</button><button type="button" class="danger" id="m-del">Xo\xE1 ng\u01B0\u1EDDi n\xE0y</button></div>
      </form>
      <section>
        <h2>L\u1EA7n th\u1EA5y g\u1EA7n \u0111\xE2y</h2>
        ${events.items.length ? `<div class="face-strip">${events.items.map((e, i) => `
          <button type="button" class="face-tile" data-ev="${i}"><img loading="lazy" src="${img(e.img)}" alt=""><span>${esc(camName(e.camera))}<br>${fmtTime(e.ts)} ${fmtDate(e.ts).slice(0, 5)}</span></button>`).join("")}</div>` : `<div class="sub" style="margin:0">Ch\u01B0a th\u1EA5y l\u1EA7n n\xE0o.</div>`}
      </section>
    </div>`;
  if (!$modal.open) $modal.showModal();
  const refresh = () => openPerson(pid);
  const closeAndReload = () => {
    $modal.close();
    if (location.hash.startsWith("#/people")) viewPeople();
  };
  document.getElementById("m-close").onclick = closeAndReload;
  document.getElementById("m-upload").onchange = async (e) => {
    let ok = 0;
    for (const file of e.target.files) {
      try {
        await api(`/api/people/${pid}/faces`, { method: "POST", body: file, headers: { "Content-Type": file.type || "application/octet-stream" } });
        ok++;
      } catch (err) {
        toast(`${file.name}: ${err.message}`);
        await new Promise((r) => setTimeout(r, 1500));
      }
    }
    if (ok) toast(`\u0110\xE3 th\xEAm ${ok} \u1EA3nh m\u1EABu`);
    refresh();
  };
  $modalBody.querySelectorAll("[data-del]").forEach((b) => b.onclick = async () => {
    if (!confirm("Xo\xE1 \u1EA3nh m\u1EABu n\xE0y?")) return;
    await api(`/api/faces/${b.dataset.del}`, { method: "DELETE" });
    refresh();
  });
  $modalBody.querySelectorAll("[data-ev]").forEach((b) => b.onclick = () => openEvent(events.items[b.dataset.ev], refresh));
  document.getElementById("m-person").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target.elements;
    await api(`/api/people/${pid}`, { method: "PATCH", body: JSON.stringify({ name: f.pname.value, note: f.note.value, notify: f.notify.checked }) });
    toast("\u0110\xE3 l\u01B0u");
    closeAndReload();
  };
  document.getElementById("m-del").onclick = async () => {
    if (!confirm(`Xo\xE1 ${pp.name} v\xE0 to\xE0n b\u1ED9 \u1EA3nh m\u1EABu? C\xE1c l\u1EA7n th\u1EA5y tr\u01B0\u1EDBc \u0111\xE2y s\u1EBD chuy\u1EC3n th\xE0nh \u201CNg\u01B0\u1EDDi l\u1EA1\u201D.`)) return;
    await api(`/api/people/${pid}`, { method: "DELETE" });
    toast("\u0110\xE3 xo\xE1");
    closeAndReload();
  };
}
const NOTIFY_MODES = [
  ["zone", "V\xF9ng c\u1EA3nh b\xE1o", "c\xF3 ng\u01B0\u1EDDi / xe v\xE0o v\xF9ng \u0111\xE3 v\u1EBD (t\u1EAFt ri\xEAng t\u1EEBng v\xF9ng trong tr\xECnh v\u1EBD v\xF9ng)"],
  ["camera", "To\xE0n khung h\xECnh", "c\xF3 \u0111\u1ED1i t\u01B0\u1EE3ng xu\u1EA5t hi\u1EC7n \u1EDF b\u1EA5t k\u1EF3 \u0111\xE2u tr\xEAn camera, kh\xF4ng c\u1EA7n v\u1EBD v\xF9ng"],
  ["unknown", "Ng\u01B0\u1EDDi l\u1EA1", "th\u1EA5y khu\xF4n m\u1EB7t kh\xF4ng c\xF3 trong danh s\xE1ch ng\u01B0\u1EDDi quen"],
  ["watch", "\u0110\u1ED1i t\u01B0\u1EE3ng c\u1EE5 th\u1EC3", "th\u1EA5y ng\u01B0\u1EDDi quen / bi\u1EC3n s\u1ED1 trong danh s\xE1ch theo d\xF5i b\xEAn d\u01B0\u1EDBi"]
];
function deviceName(ua) {
  const os = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android" : /Mac OS X/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "Thi\u1EBFt b\u1ECB kh\xE1c";
  const app = /EdgA?\//.test(ua) ? "Edge" : /CriOS|Chrome\//.test(ua) ? "Chrome" : /FxiOS|Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "";
  return app ? `${os} \xB7 ${app}` : os;
}
function aiModeOpts(cur, auto, suggest) {
  return [["off", "T\u1EAFt"], ["auto", auto], ["suggest", suggest]].map(([v, l]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${l}</option>`).join("");
}
function aiMissedText(s) {
  const sel = s.ai_read_missed_cams || [], by = s.ai_missed_today || {};
  const who = sel.length ? sel.map(camName).join(", ") : "m\u1ECDi camera b\u1EADt Bi\u1EC3n s\u1ED1";
  const counts = cameras.filter((c) => c.lpr_enabled || by[c.id]).map((c) => `${esc(c.name)} <b>${by[c.id] || 0}</b>`).join(" \xB7 ");
  const d = s.ai_read_missed_since ? new Date(s.ai_read_missed_since * 1e3) : null;
  return `${s.ai_read_missed ? `\u0110ang ch\u1EA1y cho: <b>${esc(who)}</b>` : "\u0110ang t\u1EAFt"}${d ? ` \xB7 b\u1ECF qua \u1EA3nh tr\u01B0\u1EDBc ${fmtTime(d / 1e3)} ${fmtDate(d / 1e3)}` : ""}<br>H\xF4m nay AI \u0111\xE3 xem: ${counts || "ch\u01B0a c\xF3"}${s.ai_read_missed_daily ? ` (t\u1ED1i \u0111a ${s.ai_read_missed_daily}/ng\xE0y)` : ""}`;
}
function aiStatusText(s) {
  const st = s.ai_state || {}, t = s.ai_today;
  if (!s.ai_key_set) return "Ch\u01B0a nh\u1EADp API key.";
  if (!s.ai_model) return "Ch\u01B0a ch\u1ECDn model.";
  const parts = [];
  if (st.at) parts.push(st.ok ? `Ho\u1EA1t \u0111\u1ED9ng b\xECnh th\u01B0\u1EDDng (${ago(st.at)})` : `<span class="warn">L\u1ED7i ${ago(st.at)}: ${esc(st.message)}</span>`);
  parts.push(`H\xF4m nay: ${st.calls || 0} l\u1EA7n g\u1ECDi, ${(st.tokens || 0).toLocaleString("vi-VN")} token${st.cost ? `, $${st.cost.toFixed(4)}` : ""}`);
  const v = t.visits, pl = t.plates;
  const nv = Object.values(v).reduce((a, b) => a + b, 0), np = Object.values(pl).reduce((a, b) => a + b, 0);
  if (nv) parts.push(`\u0111\xE3 xem ${nv} c\u1EB7p ng\u01B0\u1EDDi (t\u1EF1 g\u1ED9p ${t.merged}, kh\xE1c ng\u01B0\u1EDDi ${v.different || 0}, ch\u01B0a ch\u1EAFc ${v.unsure || 0})`);
  const np2 = np - (pl.read || 0);
  if (np2) parts.push(`\u0111\xE3 \u0111\u1ECDc l\u1EA1i ${np2} bi\u1EC3n (gi\u1ED1ng m\xE1y \u0111\u1ECDc ${pl.ok || 0}, t\u1EF1 s\u1EEDa ${pl.fixed || 0}, kh\xE1c ${pl.differs || 0})`);
  const cd = t.candidates || {};
  if (pl.read || cd.unreadable) parts.push(`\u0111\u1ECDc \u0111\u01B0\u1EE3c ${pl.read || 0} bi\u1EC3n m\xE1y b\u1ECF s\xF3t${cd.unreadable ? `, ${cd.unreadable} bi\u1EC3n AI kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c` : ""}`);
  if (cd.blurry) parts.push(`b\u1ECF qua ${cd.blurry} bi\u1EC3n qu\xE1 m\u1EDD (kh\xF4ng g\u1ECDi AI)`);
  if (cd.parked) parts.push(`b\u1ECF qua ${cd.parked} l\u1EA7n xe \u0111\u1ED7 (kh\xF4ng g\u1ECDi AI)`);
  if (s.ai_pending && s.ai_visits !== "off") parts.push(`c\xF2n ${s.ai_pending} c\u1EB7p ch\u1EDD AI xem`);
  return parts.join(" \xB7 ");
}
async function loadSessions() {
  const box = document.getElementById("sessions");
  const list = await api("/api/sessions").catch(() => null);
  if (!box) return;
  if (!list) {
    box.innerHTML = `<span class="hint">\u0110\u0103ng nh\u1EADp b\u1EB1ng m\u1EADt kh\u1EA9u tr\u1EF1c ti\u1EBFp (kh\xF4ng c\xF3 phi\xEAn).</span>`;
    return;
  }
  const canLock = (x) => x.user_id && x.username !== (me == null ? void 0 : me.username) && ((me == null ? void 0 : me.is_admin) || (me == null ? void 0 : me.perms.includes("users")) && !x.is_admin);
  box.innerHTML = list.map((x) => `<div class="session">
      <div><b>${esc(deviceName(x.agent))}</b>${x.current ? ` <span class="badge ok">Thi\u1EBFt b\u1ECB n\xE0y</span>` : ""}
        <div class="hint" style="margin:0">${x.username !== (me == null ? void 0 : me.username) ? `<b>${esc(x.username)}</b> \xB7 ` : ""}${x.location ? `${esc(x.location)} \xB7 ` : ""}${esc(x.ip)} \xB7 m\u1EDF l\u1EA7n cu\u1ED1i ${esc(ago(x.last_seen))} \xB7 \u0111\u0103ng nh\u1EADp ${esc(fmtDate(x.created_at))}</div></div>
      <div class="session-actions">
        <button type="button" data-sid="${esc(x.id)}" data-current="${x.current ? 1 : ""}">\u0110\u0103ng xu\u1EA5t</button>
        ${canLock(x) ? `<button type="button" class="danger" data-lock="${x.user_id}" data-name="${esc(x.username)}">Kho\xE1 t\xE0i kho\u1EA3n</button>` : ""}
      </div>
    </div>`).join("") || `<span class="hint">Kh\xF4ng c\xF3 phi\xEAn n\xE0o.</span>`;
  box.querySelectorAll("[data-lock]").forEach((b) => b.onclick = async () => {
    if (!confirm(`Kho\xE1 t\xE0i kho\u1EA3n ${b.dataset.name}? Ng\u01B0\u1EDDi n\xE0y b\u1ECB \u0111\u0103ng xu\u1EA5t ngay tr\xEAn m\u1ECDi thi\u1EBFt b\u1ECB v\xE0 kh\xF4ng \u0111\u0103ng nh\u1EADp l\u1EA1i \u0111\u01B0\u1EE3c cho \u0111\u1EBFn khi \u0111\u01B0\u1EE3c m\u1EDF kho\xE1.`)) return;
    try {
      await api(`/api/users/${b.dataset.lock}`, { method: "PATCH", body: JSON.stringify({ disabled: true }) });
    } catch (e) {
      toast(e.message);
      return;
    }
    if (document.getElementById("u-add")) viewUsers();
    else loadSessions();
  });
  box.querySelectorAll("[data-sid]").forEach((b) => b.onclick = async () => {
    if (!confirm("\u0110\u0103ng xu\u1EA5t thi\u1EBFt b\u1ECB n\xE0y?")) return;
    await api(`/api/sessions/${b.dataset.sid}`, { method: "DELETE" });
    if (b.dataset.current) location.replace("/login");
    else loadSessions();
  });
}
const fmtGB = (bytes) => bytes < 1e9 ? `${Math.round(bytes / 1e6)} MB` : `${(bytes / 1e9).toFixed(bytes >= 1e11 ? 0 : 1)} GB`;
const fmtRecKey = (k) => k ? `${k.slice(11, 13)}:${k.slice(14, 16)} ${k.slice(8, 10)}/${k.slice(5, 7)}/${k.slice(0, 4)}` : "\u2014";
const recKeyTs = (k) => (/* @__PURE__ */ new Date(`${k.slice(0, 10)}T${k.slice(11, 19).replace(/-/g, ":")}`)).getTime() / 1e3;
const recPerDay = (r) => cameras.filter((c) => c.record_enabled).reduce((sum, c) => {
  var _a;
  const x = ((_a = r.cameras) == null ? void 0 : _a[c.id]) || {};
  const span = x.oldest && x.newest ? recKeyTs(x.newest) - recKeyTs(x.oldest) : 0;
  return sum + (span > 3600 ? x.bytes / span * 86400 : 0);
}, 0);
function recSettingsHtml(r, limitGb, s3On = false) {
  var _a;
  const cams = cameras.filter((c) => {
    var _a2, _b;
    return c.record_enabled || ((_b = (_a2 = r.cameras) == null ? void 0 : _a2[c.id]) == null ? void 0 : _b.files);
  });
  let perDay = 0;
  const rowsHtml = cams.map((c) => {
    var _a2;
    const x = ((_a2 = r.cameras) == null ? void 0 : _a2[c.id]) || {};
    const span = x.oldest && x.newest ? recKeyTs(x.newest) - recKeyTs(x.oldest) : 0;
    const rate = span > 3600 ? x.bytes / span * 86400 : 0;
    if (c.record_enabled) perDay += rate;
    return `<tr>
      <td><b>${esc(c.name)}</b><div>${recBadge(c, x) || `<span class="badge">\u0110\xE3 t\u1EAFt ghi</span>`}</div></td>
      <td>${fmtGB(x.bytes || 0)}${rate ? `<div class="hint" style="margin:0">~${fmtGB(rate)}/ng\xE0y</div>` : ""}</td>
      <td>${fmtRecKey(x.oldest)}</td>
      <td>${x.files ? `<a href="#/playback?camera=${encodeURIComponent(c.id)}">Xem l\u1EA1i</a>` : ""}</td>
    </tr>`;
  }).join("");
  const days = perDay ? Math.floor(limitGb * 1e9 / perDay) : null;
  const s3Days = perDay && s3On && ((_a = r.s3) == null ? void 0 : _a.max_gb) ? Math.floor(r.s3.max_gb * 1e9 / perDay) : null;
  return `
    <div class="zone-form">
      <label>Dung l\u01B0\u1EE3ng t\u1ED1i \u0111a cho video (GB)<input type="number" name="rec_max_gb" min="1" step="1" value="${Math.round(limitGb)}"></label>
      <p class="hint" style="margin:0">${s3On ? "\u0110\u1EA7y th\xEC chuy\u1EC3n video c\u0169 nh\u1EA5t l\xEAn S3 (xem ph\u1EA7n L\u01B0u tr\u1EEF S3 b\xEAn d\u01B0\u1EDBi)." : "\u0110\u1EA7y th\xEC t\u1EF1 xo\xE1 video c\u0169 nh\u1EA5t."} \u0110ang d\xF9ng <b>${fmtGB(r.bytes || 0)}</b>${r.disk_free != null ? `, \u1ED5 c\xF2n tr\u1ED1ng ${fmtGB(r.disk_free)}` : ""}.${days != null ? s3Days != null ? ` V\u1EDBi c\xE1c camera \u0111ang ghi, l\u01B0u \u0111\u01B0\u1EE3c kho\u1EA3ng <b>${days + s3Days} ng\xE0y</b>: ${days} ng\xE0y tr\xEAn m\xE1y ch\u1EE7 + ${s3Days} ng\xE0y tr\xEAn S3 (gi\u1EDBi h\u1EA1n ${Math.round(r.s3.max_gb)} GB).` : ` V\u1EDBi c\xE1c camera \u0111ang ghi, l\u01B0u \u0111\u01B0\u1EE3c kho\u1EA3ng <b>${days} ng\xE0y</b>.` : ""}${r.recorder_alive === false && cams.some((c) => c.record_enabled) ? ` <span class="warn">D\u1ECBch v\u1EE5 ghi h\xECnh ch\u01B0a ch\u1EA1y.</span>` : ""}</p>
    </div>
    ${cams.length ? `<div class="table-wrap matrix-wrap" style="margin-top:12px"><table>
      <thead><tr><th>Camera</th><th>Dung l\u01B0\u1EE3ng</th><th>L\u01B0u t\u1EEB</th><th></th></tr></thead>
      <tbody>${rowsHtml}</tbody></table></div>` : `<p class="hint" style="margin:12px 0 0">Ch\u01B0a camera n\xE0o b\u1EADt ghi h\xECnh. Tick \u201CGhi h\xECnh\u201D \u1EDF trang <a href="#/cameras">Camera</a>.</p>`}`;
}
function s3SettingsHtml(s, r) {
  const x = r.s3, perDay = recPerDay(r);
  const ago2 = (t) => {
    const m = Math.round((Date.now() / 1e3 - t) / 60);
    return m < 60 ? `${m} ph\xFAt tr\u01B0\u1EDBc` : `${Math.round(m / 60)} gi\u1EDD tr\u01B0\u1EDBc`;
  };
  const status = x ? `\u0110ang c\xF3 <b>${fmtGB(x.bytes)}</b> tr\xEAn S3 (${x.files.toLocaleString("vi-VN")} ph\xFAt video)${Object.keys(x.cameras || {}).length ? `, c\u0169 nh\u1EA5t ${fmtRecKey(Object.values(x.cameras).map((c) => c.oldest).sort()[0])}` : ""}.${x.pending > 1e9 ? ` \u0110ang ch\u1EDD \u0111\u1EA9y l\xEAn ${fmtGB(x.pending)}${x.reserve_gb ? ` (v\xF9ng d\u1EF1 ph\xF2ng ${Math.round(x.reserve_gb)} GB)` : ""}.` : ""}${x.error ? ` <span class="warn">L\u1ED7i ${ago2(x.error_at)}: ${esc(x.error)}</span>` : ""}` : "";
  return `
    <p class="hint" style="margin:0 0 10px">\u1ED4 tr\xEAn m\xE1y ch\u1EE7 s\u1EAFp \u0111\u1EA7y th\xEC \u0111\u1EA9y c\xE1c ph\xFAt video c\u0169 nh\u1EA5t l\xEAn S3 r\u1ED3i m\u1EDBi xo\xE1 tr\xEAn m\xE1y, thay v\xEC xo\xE1 lu\xF4n.
      Trang Xem l\u1EA1i v\u1EABn xem \u0111\u01B0\u1EE3c nh\u01B0 th\u01B0\u1EDDng (v\u1EA1ch t\xEDm, nh\xE3n <b>S3</b>), ch\u1EC9 m\u1EDF ch\u1EADm h\u01A1n v\xE0i gi\xE2y. Kho S3 v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n th\xEC xo\xE1 ph\xFAt c\u0169 nh\u1EA5t tr\xEAn S3.</p>
    <div class="zone-form">
      <label class="check"><input type="checkbox" name="s3_enabled" ${s.s3_enabled ? "checked" : ""}> \u1ED4 \u0111\u1EA7y th\xEC chuy\u1EC3n video c\u0169 l\xEAn S3</label>
      <label>T\xEAn bucket
        <span class="edit-row">
          <input name="s3_bucket" value="${esc(s.s3_bucket)}" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="vd camera-nha-toi">
          <button type="button" id="s3-check">Ki\u1EC3m tra t\xEAn</button>
        </span>
      </label>
      <p class="hint" style="margin:0" id="s3-check-msg">T\xEAn bucket l\xE0 duy nh\u1EA5t tr\xEAn to\xE0n AWS (ch\u1EEF th\u01B0\u1EDDng, s\u1ED1, d\u1EA5u g\u1EA1ch ngang). T\xEAn c\xF2n tr\u1ED1ng th\xEC h\u1EC7 th\u1ED1ng t\u1EF1 t\u1EA1o bucket (ch\u1EB7n truy c\u1EADp c\xF4ng khai) khi b\u1EA5m \u201CTh\u1EED k\u1EBFt n\u1ED1i\u201D ho\u1EB7c khi b\u1EADt.</p>
      <label>V\xF9ng (region)<input name="s3_region" value="${esc(s.s3_region)}" autocomplete="off" autocapitalize="none"></label>
      <label>Access key<input name="s3_access_key" type="password" autocomplete="off" placeholder="${s.s3_access_key_hint ? `\u0110\xE3 l\u01B0u (${esc(s.s3_access_key_hint)}) \u2014 nh\u1EADp \u0111\u1EC3 thay` : "AKIA\u2026"}"></label>
      <label>Secret key<input name="s3_secret_key" type="password" autocomplete="off" placeholder="${s.s3_secret_set ? "\u0110\xE3 l\u01B0u \u2014 nh\u1EADp \u0111\u1EC3 thay" : ""}"></label>
      <label>\u0110\u1ECBa ch\u1EC9 S3 (\u0111\u1EC3 tr\u1ED1ng n\u1EBFu d\xF9ng Amazon S3)<input name="s3_endpoint" value="${esc(s.s3_endpoint)}" inputmode="url" autocapitalize="none" placeholder="vd https://<account>.r2.cloudflarestorage.com"></label>
      <label>Gi\u1EDBi h\u1EA1n dung l\u01B0\u1EE3ng tr\xEAn S3 (GB)<input type="number" name="s3_max_gb" min="1" step="1" value="${Math.round(s.s3_max_gb)}"></label>
      <label>V\xF9ng d\u1EF1 ph\xF2ng khi m\u1EA5t m\u1EA1ng (GB)<input type="number" name="s3_reserve_gb" min="1" step="1" value="${Math.round(s.s3_reserve_gb)}"></label>
      <p class="hint" style="margin:0">Lu\xF4n ch\u1EEBa ch\u1EEBng n\xE0y tr\xEAn \u1ED5 m\xE1y ch\u1EE7: m\u1EA5t m\u1EA1ng kh\xF4ng \u0111\u1EA9y l\xEAn S3 \u0111\u01B0\u1EE3c th\xEC video m\u1EDBi v\u1EABn ghi v\xE0o \u0111\xE2y, kh\xF4ng ph\u1EA3i xo\xE1 video c\u0169; c\xF3 m\u1EA1ng l\u1EA1i th\xEC t\u1EF1 \u0111\u1EA9y b\xF9.${perDay ? ` V\u1EDBi c\xE1c camera \u0111ang ghi (~${fmtGB(perDay / 24)}/gi\u1EDD), ${Math.round(s.s3_reserve_gb)} GB \u0111\u1EE7 cho kho\u1EA3ng <b>${(s.s3_reserve_gb * 1e9 / (perDay / 24)).toFixed(1)} gi\u1EDD</b> m\u1EA5t m\u1EA1ng.` : ""}</p>
      <p class="hint" style="margin:0">Amazon S3 Singapore kho\u1EA3ng $0,025/GB/th\xE1ng: \u0111\u1EA7y ${Math.round(s.s3_max_gb)} GB t\u1ED1n kho\u1EA3ng <b>$${(s.s3_max_gb * 0.025).toFixed(0)}/th\xE1ng</b>, c\u1ED9ng kho\u1EA3ng $1 ph\xED ghi file; xem l\u1EA1i video tr\xEAn S3 t\u1ED1n th\xEAm kho\u1EA3ng $0,09/GB t\u1EA3i v\u1EC1.</p>
      <p class="hint" style="margin:0">Video \u0111\u01B0\u1EE3c m\xE3 ho\xE1 AES-256 tr\xEAn m\xE1y ch\u1EE7 tr\u01B0\u1EDBc khi g\u1EEDi, t\xEAn file tr\xEAn S3 c\u0169ng l\xE0 chu\u1ED7i ng\u1EABu nhi\xEAn. Kho\xE1 gi\u1EA3i m\xE3 ch\u1EC9 n\u1EB1m tr\xEAn m\xE1y ch\u1EE7: ng\u01B0\u1EDDi v\xE0o \u0111\u01B0\u1EE3c t\xE0i kho\u1EA3n AWS, k\u1EC3 c\u1EA3 t\u1EA3i file t\u1EEB console, kh\xF4ng xem \u0111\u01B0\u1EE3c video.
        <b>M\u1EA5t kho\xE1 l\xE0 m\u1EA5t to\xE0n b\u1ED9 video tr\xEAn S3</b>, n\xEAn t\u1EA3i b\u1EA3n sao kho\xE1 v\xE0 c\u1EA5t \u1EDF ch\u1ED7 an to\xE0n (tr\xECnh qu\u1EA3n l\xFD m\u1EADt kh\u1EA9u, USB ri\xEAng).</p>
      ${status ? `<p class="hint" style="margin:0">${status}</p>` : ""}
      <div class="actions">
        <button type="button" id="s3-test">Th\u1EED k\u1EBFt n\u1ED1i</button>
        ${s.s3_has_key ? `<a href="/api/settings/s3/key" download><button type="button">T\u1EA3i b\u1EA3n sao kho\xE1</button></a>` : ""}
      </div>
    </div>`;
}
function plateReaderStatus(s) {
  const m = s.plate_fast_model, c = s.plate_fast_today || {};
  const on = s.plate_fast && m && !s.plate_fast_disabled_env;
  const state = !m ? `<span class="badge warn">Ch\u01B0a c\xF3 file m\xF4 h\xECnh</span>` : s.plate_fast_disabled_env ? `<span class="badge warn">\u0110ang t\u1EAFt tr\xEAn m\xE1y ch\u1EE7 (LPR_FAST=0)</span>` : on ? `<span class="badge ok">\u0110ang d\xF9ng</span>` : `<span class="badge">\u0110ang t\u1EAFt</span>`;
  const info = m ? [
    m.arch ? `model ${m.arch}` : "",
    m.version || (m.arch ? "" : m.name),
    m.trained ? `hu\u1EA5n luy\u1EC7n ${m.trained}` : `c\u1EADp nh\u1EADt ${fmtDateTime(m.updated)}`,
    m.accuracy ? `\u0111\u1ECDc \u0111\xFAng ${Math.round(m.accuracy * 100)}% tr\xEAn \u1EA3nh ki\u1EC3m tra (OCR c\u0169 ${Math.round((m.baseline || 0) * 100)}%)` : ""
  ].filter(Boolean).join(" \xB7 ") : "";
  return `<div class="field"><div class="wrap">${state} <b>AI-Local</b> <span>${esc(info)}</span></div></div>
    <div class="hint" style="margin:0">H\xF4m nay ch\u1ED1t \u0111\u01B0\u1EE3c: <b>${c.fast || 0}</b> bi\u1EC3n b\u1EB1ng AI-Local \xB7 <b>${c.ocr || 0}</b> b\u1EB1ng OCR c\u0169 \xB7 <b>${c.ai || 0}</b> do AI-cloud \u0111\u1ECDc${c.other ? ` \xB7 ${c.other} bi\u1EC3n t\u1EEB tr\u01B0\u1EDBc l\xFAc c\xF3 th\u1ED1ng k\xEA n\xE0y` : ""}</div>`;
}
async function viewSettings() {
  const [s, people, rec] = await Promise.all([api("/api/settings"), api("/api/people"), api("/api/recordings").catch(() => ({}))]);
  cameras = await api("/api/cameras");
  const checks = (name, items, selected) => items.map(([v, l]) => `<label class="check"><input type="checkbox" name="${name}" value="${esc(v)}" ${selected.includes(v) ? "checked" : ""}> ${esc(l)}</label>`).join("");
  const needs = {
    zone: (c) => c.zones ? "" : "ch\u01B0a v\u1EBD v\xF9ng",
    camera: () => "",
    unknown: (c) => c.face_enabled ? "" : "ch\u01B0a b\u1EADt Khu\xF4n m\u1EB7t",
    watch: (c) => c.face_enabled || c.lpr_enabled ? "" : "ch\u01B0a b\u1EADt Bi\u1EC3n s\u1ED1 / Khu\xF4n m\u1EB7t"
  };
  const features = (c) => [c.lpr_enabled && "Bi\u1EC3n s\u1ED1", c.face_enabled && "Khu\xF4n m\u1EB7t", c.zones && `${c.zones} v\xF9ng`].filter(Boolean);
  $view.innerHTML = `
    ${pageHead("C\xE0i \u0111\u1EB7t")}
    <nav class="set-nav" id="set-nav" aria-label="M\u1EE5c c\xE0i \u0111\u1EB7t"></nav>
    <form id="settings">
      <div class="panel settings">
        <h2>G\u1EEDi Telegram theo t\u1EEBng camera</h2>
        <dl class="mode-legend">${NOTIFY_MODES.map(([k, l, d]) => `<dt>${l}</dt><dd>${d}</dd>`).join("")}</dl>
        <div class="table-wrap matrix-wrap"><table class="matrix">
          <thead><tr><th>Camera</th>${NOTIFY_MODES.map(([, l]) => `<th>${l}</th>`).join("")}</tr></thead>
          <tbody>${cameras.map((c) => `<tr>
            <td><b>${esc(c.name)}</b><div class="feat">${features(c).map((f) => `<span class="badge">${f}</span>`).join(" ") || `<span class="hint" style="margin:0">ch\u01B0a b\u1EADt t\xEDnh n\u0103ng</span>`}</div></td>
            ${NOTIFY_MODES.map(([k]) => {
    const on = (s.notify_matrix[c.id] || []).includes(k);
    const warn = needs[k](c);
    return `<td><label class="cell"><input type="checkbox" data-cam="${esc(c.id)}" data-mode="${k}" ${on ? "checked" : ""}>${warn ? `<small class="${on ? "warn" : ""}">${warn}</small>` : ""}</label></td>`;
  }).join("")}
          </tr>`).join("")}</tbody>
        </table></div>
        <p class="hint">\xD4 c\xF3 ghi ch\xFA v\xE0ng: \u0111\xE3 b\u1EADt g\u1EEDi nh\u01B0ng camera ch\u01B0a b\u1EADt t\xEDnh n\u0103ng t\u01B0\u01A1ng \u1EE9ng \u1EDF trang <a href="#/cameras">Camera</a> n\xEAn s\u1EBD ch\u01B0a c\xF3 g\xEC \u0111\u1EC3 g\u1EEDi.</p>
      </div>
      <div class="panel settings">
        <h2>Th\u1EDDi gian g\u1EEDi</h2>
        <p class="hint" style="margin:0 0 10px">Ngo\xE0i khung gi\u1EDD ho\u1EB7c \u0111ang trong th\u1EDDi gian ch\u1EDD th\xEC kh\xF4ng g\u1EEDi Telegram, nh\u01B0ng s\u1EF1 ki\u1EC7n v\u1EABn \u0111\u01B0\u1EE3c ghi v\xE0o trang C\u1EA3nh b\xE1o. V\xF9ng c\u1EA3nh b\xE1o c\xF3 khung gi\u1EDD / th\u1EDDi gian ch\u1EDD ri\xEAng trong tr\xECnh v\u1EBD v\xF9ng.</p>
        <div class="table-wrap matrix-wrap"><table class="times">
          <thead><tr><th>Lo\u1EA1i</th><th>G\u1EEDi t\u1EEB</th><th>\u0111\u1EBFn</th><th>Kh\xF4ng g\u1EEDi l\u1EB7p l\u1EA1i trong (gi\xE2y)</th></tr></thead>
          <tbody>${[["camera", "To\xE0n khung h\xECnh", "m\u1ED7i camera"], ["unknown", "Ng\u01B0\u1EDDi l\u1EA1", "m\u1ED7i camera"], ["watch", "\u0110\u1ED1i t\u01B0\u1EE3ng c\u1EE5 th\u1EC3", "m\u1ED7i ng\u01B0\u1EDDi / bi\u1EC3n tr\xEAn m\u1ED7i camera"]].map(([k, l, per]) => `<tr>
            <td><b>${l}</b><div class="hint" style="margin:0">t\xEDnh ri\xEAng ${per}</div></td>
            <td><input type="time" name="${k}_start" value="${esc(s.times[k].start)}" aria-label="${l}: g\u1EEDi t\u1EEB"></td>
            <td><input type="time" name="${k}_end" value="${esc(s.times[k].end)}" aria-label="${l}: \u0111\u1EBFn"></td>
            <td><input type="number" name="${k}_cooldown" min="0" max="86400" value="${s.times[k].cooldown}" aria-label="${l}: th\u1EDDi gian ch\u1EDD"></td>
          </tr>`).join("")}</tbody>
        </table></div>
        <div class="zone-form" style="margin-top:12px">
          <div class="field"><span class="hint" style="margin:0">\u201CTo\xE0n khung h\xECnh\u201D b\xE1o khi xu\u1EA5t hi\u1EC7n</span><div class="wrap">${checks("cls", ZONE_CLASSES, s.camera_alert_classes)}</div></div>
        </div>
      </div>
      <div class="panel settings">
        <h2>T\u1EA7n su\u1EA5t qu\xE9t</h2>
        <div class="zone-form">
          <label>Khi kh\xF4ng c\xF3 chuy\u1EC3n \u0111\u1ED9ng, v\u1EABn qu\xE9t m\u1ED7i (gi\xE2y)<input type="number" name="scan_interval" min="2" max="60" value="${s.scan_interval}"></label>
          <p class="hint" style="margin:0">Khi c\xF3 chuy\u1EC3n \u0111\u1ED9ng h\u1EC7 th\u1ED1ng lu\xF4n qu\xE9t 2 l\u1EA7n/gi\xE2y. Qu\xE9t \u0111\u1ECBnh k\u1EF3 th\u01B0a h\u01A1n th\xEC \u0111\u1EE1 t\u1ED1n CPU nh\u01B0ng ng\u01B0\u1EDDi \u0111\u1EE9ng y\xEAn l\xE2u c\xF3 th\u1EC3 b\u1ECB t\xEDnh th\xE0nh nhi\u1EC1u l\u01B0\u1EE3t.</p>
        </div>
      </div>
      <div class="panel settings">
        <h2>Ng\u01B0\u1EDDi qua l\u1EA1i</h2>
        <div class="zone-form">
          <label>Nh\u1EADn ra l\u1EA1i ng\u01B0\u1EDDi \u0111\xE3 g\u1EB7p trong v\xF2ng (gi\u1EDD)
            <span class="edit-row">
              <input type="number" name="reid_window_hours" min="1" max="168" value="${s.reid_window_hours}" list="reid-presets">
              <datalist id="reid-presets"><option value="12"><option value="24"><option value="48"><option value="72"><option value="168"></datalist>
            </span>
          </label>
          <p class="hint" style="margin:0">Ng\u01B0\u1EDDi m\u1EDBi xu\u1EA5t hi\u1EC7n ch\u1EC9 \u0111\u01B0\u1EE3c so v\u1EDBi nh\u1EEFng ng\u01B0\u1EDDi \u0111\xE3 th\u1EA5y trong kho\u1EA3ng n\xE0y, t\u1ED1i \u0111a 168 gi\u1EDD (7 ng\xE0y). H\u1EC7 th\u1ED1ng nh\u1EADn ra ng\u01B0\u1EDDi ch\u1EE7 y\u1EBFu qua qu\u1EA7n \xE1o, m\u0169, xe: \u0111\u1EC3 d\xE0i th\xEC nh\u1EADn ra \u0111\u01B0\u1EE3c ng\u01B0\u1EDDi quay l\u1EA1i h\xF4m sau n\u1EBFu m\u1EB7c gi\u1ED1ng, nh\u01B0ng d\u1EC5 g\u1ED9p nh\u1EA7m nh\u1EEFng ng\u01B0\u1EDDi l\u1EA1 m\u1EB7c gi\u1ED1ng nhau h\u01A1n. M\u1EB7c \u0111\u1ECBnh 12 gi\u1EDD. Ng\u01B0\u1EDDi quen c\xF3 khu\xF4n m\u1EB7t trong trang <a href="#/people">Khu\xF4n m\u1EB7t</a> th\xEC lu\xF4n \u0111\u01B0\u1EE3c nh\u1EADn ra, kh\xF4ng ph\u1EE5 thu\u1ED9c kho\u1EA3ng n\xE0y.</p>
        </div>
      </div>
      <div class="panel settings">
        <h2>Ghi h\xECnh</h2>
        ${recSettingsHtml(rec, s.rec_max_gb, s.s3_enabled)}
      </div>
      <div class="panel settings">
        <h2>L\u01B0u tr\u1EEF S3</h2>
        ${s3SettingsHtml(s, rec)}
      </div>
      <div class="panel settings">
        <h2>Danh s\xE1ch \u201C\u0110\u1ED1i t\u01B0\u1EE3ng c\u1EE5 th\u1EC3\u201D</h2>
        <div class="zone-form">
          <div class="field"><span class="hint" style="margin:0">Ng\u01B0\u1EDDi quen</span><div class="wrap">${people.length ? checks("person", people.map((p) => [String(p.id), p.name]), s.watch_people.map(String)) : `<span class="hint" style="margin:0">Ch\u01B0a c\xF3 ng\u01B0\u1EDDi quen n\xE0o. Th\xEAm \u1EDF trang <a href="#/people">Khu\xF4n m\u1EB7t</a>.</span>`}</div></div>
          <label>Bi\u1EC3n s\u1ED1 (m\u1ED7i d\xF2ng m\u1ED9t bi\u1EC3n)<textarea name="plates" rows="3" placeholder="30A-123.45&#10;29X1-678.90">${esc(s.watch_plates.join("\n"))}</textarea></label>
        </div>
      </div>
      <div class="panel settings">
        <h2>K\u1EBFt n\u1ED1i Telegram</h2>
        <ol class="steps">
          <li>Trong Telegram, m\u1EDF <b>@BotFather</b>, g\u1EEDi <code>/newbot</code>, \u0111\u1EB7t t\xEAn cho bot. BotFather s\u1EBD g\u1EEDi l\u1EA1i m\u1ED9t <b>token</b>.</li>
          <li>D\xE1n token v\xE0o \xF4 d\u01B0\u1EDBi r\u1ED3i b\u1EA5m <b>L\u01B0u</b>.</li>
          <li>M\u1EDF bot v\u1EEBa t\u1EA1o, b\u1EA5m <b>Start</b> (ho\u1EB7c th\xEAm bot v\xE0o nh\xF3m gia \u0111\xECnh r\u1ED3i g\u1EEDi m\u1ED9t tin b\u1EA5t k\u1EF3 trong nh\xF3m).</li>
          <li>B\u1EA5m <b>T\u1EF1 l\u1EA5y chat ID</b>, sau \u0111\xF3 b\u1EA5m <b>G\u1EEDi th\u1EED</b>.</li>
        </ol>
        <div class="zone-form">
          <label>Token bot<input name="token" type="password" autocomplete="off" placeholder="${s.telegram_token_set ? `\u0110\xE3 l\u01B0u (${esc(s.telegram_token_hint)}) \u2014 nh\u1EADp \u0111\u1EC3 thay` : "123456789:AA\u2026"}"></label>
          <label>Chat ID<input name="chat" value="${esc(s.telegram_chat_id)}" placeholder="B\u1EA5m \u201CT\u1EF1 l\u1EA5y chat ID\u201D"></label>
          <div class="actions">
            <button type="button" id="tg-detect">T\u1EF1 l\u1EA5y chat ID</button>
            <button type="button" id="tg-test">G\u1EEDi th\u1EED</button>
            ${s.telegram_token_set ? `<button type="button" class="danger" id="tg-clear">Xo\xE1 token</button>` : ""}
          </div>
        </div>
      </div>
      <div class="panel settings">
        <h2>B\u1ED9 \u0111\u1ECDc bi\u1EC3n tr\xEAn m\xE1y (AI-Local)</h2>
        <div class="zone-form">
          ${plateReaderStatus(s)}
          <label class="check"><input type="checkbox" name="plate_fast" ${s.plate_fast ? "checked" : ""}> D\xF9ng m\xF4 h\xECnh \u0111\u1ECDc bi\u1EC3n VN t\u1EF1 hu\u1EA5n luy\u1EC7n (ch\u1EA1y tr\xEAn m\xE1y ch\u1EE7, mi\u1EC5n ph\xED)</label>
          <label>Ch\u1ED1t bi\u1EC3n ngay (kh\xF4ng c\u1EA7n \u0111\u1ECDc tr\xF9ng 3 l\u1EA7n) khi m\xF4 h\xECnh t\u1EF1 tin t\u1EEB
            <select name="plate_fast_sure">${[0.9, 0.93, 0.95, 0.97, 0.99].map((x) => `<option value="${x}" ${Math.abs(s.plate_fast_sure - x) < 1e-3 ? "selected" : ""}>${Math.round(x * 100)}%</option>`).join("")}</select>
          </label>
        </div>
      </div>
      <div class="panel settings">
        <h2>Tr\u1EE3 l\xFD AI</h2>
        <p class="hint" style="margin:0 0 10px">Nh\u1EDD AI xem l\u1EA1i nh\u1EEFng ch\u1ED7 h\u1EC7 th\u1ED1ng tr\xEAn m\xE1y ch\u01B0a ch\u1EAFc. Ch\u1EC9 g\u1EEDi \u1EA3nh bi\u1EC3n s\u1ED1 / \u1EA3nh c\u1EAFt ng\u01B0\u1EDDi l\xEAn nh\xE0 cung c\u1EA5p AI, kh\xF4ng g\u1EEDi video.</p>
        <div class="zone-form">
          <label>API key<input name="ai_key" type="password" autocomplete="off" placeholder="${s.ai_key_set ? `\u0110\xE3 l\u01B0u (${esc(s.ai_key_hint)}) \u2014 nh\u1EADp \u0111\u1EC3 thay` : "sk-or-\u2026"}"></label>
          <p class="hint" style="margin:0">T\u1EA1o key OpenRouter \u1EDF <a href="https://openrouter.ai/settings/keys" target="_blank" rel="noopener">openrouter.ai/settings/keys</a>, n\xEAn \u0111\u1EB7t gi\u1EDBi h\u1EA1n chi ti\xEAu cho key \u0111\xF3.</p>
          <label>\u0110\u1ECBa ch\u1EC9 API<input name="ai_base_url" value="${esc(s.ai_base_url)}" inputmode="url"></label>
          <label>Model so ng\u01B0\u1EDDi (ph\u1EA3i \u0111\u1ECDc \u0111\u01B0\u1EE3c \u1EA3nh)
            <span class="edit-row">
              <select name="ai_model" id="ai-model">${s.ai_model ? `<option value="${esc(s.ai_model)}">${esc(s.ai_model)}</option>` : `<option value="">\u2014 B\u1EA5m \u201CT\u1EA3i danh s\xE1ch\u201D \u2014</option>`}</select>
              <button type="button" id="ai-load">T\u1EA3i danh s\xE1ch</button>
            </span>
          </label>
          <label>Model \u0111\u1ECDc bi\u1EC3n s\u1ED1
            <select name="ai_plate_model" id="ai-plate-model"><option value="">\u2014 D\xF9ng chung model so ng\u01B0\u1EDDi \u2014</option>${s.ai_plate_model ? `<option value="${esc(s.ai_plate_model)}" selected>${esc(s.ai_plate_model)}</option>` : ""}</select>
          </label>
          <p class="hint" style="margin:0">Bi\u1EC3n xe m\xE1y nh\u1ECF, ch\u1EE5p ch\xE9o c\u1EA7n model \u0111\u1ECDc ch\u1EEF t\u1ED1t h\u01A1n: th\u1EED th\u1EF1c t\u1EBF Gemini 3.1 Flash Lite \u0111\u1ECDc \u0111\xFAng bi\u1EC3n m\xE0 GLM Flash kh\xF4ng \u0111\u1ECDc ch\u1EAFc \u0111\u01B0\u1EE3c.</p>
          <h3 class="sub-h">AI d\xF9ng cho vi\u1EC7c g\xEC</h3>
          <label class="check"><input type="checkbox" name="ai_read_missed" ${s.ai_read_missed ? "checked" : ""}> \u0110\u1ECDc bi\u1EC3n s\u1ED1 m\xE1y th\u1EA5y nh\u01B0ng kh\xF4ng \u0111\u1ECDc ra (xe ch\u1EA1y nhanh, bi\u1EC3n nh\u1ECF / nghi\xEAng)</label>
          <div class="ai-missed-cams">
            <span>Ch\u1EC9 cho camera:</span>
            ${cameras.filter((c) => c.lpr_enabled || (s.ai_read_missed_cams || []).includes(c.id)).map((c) => `<label class="check"><input type="checkbox" name="ai_cam" value="${esc(c.id)}" ${(s.ai_read_missed_cams || []).includes(c.id) ? "checked" : ""}> ${esc(c.name)}</label>`).join("")}
          </div>
          <label>T\u1ED1i \u0111a m\u1ED7i ng\xE0y (\u1EA3nh, 0 = kh\xF4ng gi\u1EDBi h\u1EA1n)<input name="ai_read_missed_daily" type="number" min="0" step="100" value="${s.ai_read_missed_daily || 0}"></label>
          <div class="hint" style="margin:0">${aiMissedText(s)}</div>
          <label>Ch\u1EC9 g\u1EEDi AI khi m\xE1y \u0111\u1ECDc \u0111\u01B0\u1EE3c bi\u1EC3n t\u1EEB
            <select name="ai_min_ocr">${[[0, "0% (g\u1EEDi t\u1EA5t c\u1EA3)"], [0.2, "20%"], [0.3, "30%"], [0.4, "40%"], [0.5, "50%"]].map(([x, t]) => `<option value="${x}" ${Math.abs(s.ai_min_ocr - x) < 0.01 ? "selected" : ""}>${t}</option>`).join("")}</select>
          </label>
          <p class="hint" style="margin:0">\u1EA2nh qu\xE1 m\u1EDD th\xEC AI \u0111\u1ECDc c\u0169ng hay sai m\xE0 v\u1EABn t\u1ED1n ti\u1EC1n. M\u1EE9c c\xE0ng cao c\xE0ng r\u1EBB nh\u01B0ng b\u1ECF s\xF3t nhi\u1EC1u xe ch\u1EA1y nhanh h\u01A1n.</p>
          <label>Ki\u1EC3m tra l\u1EA1i bi\u1EC3n s\u1ED1 m\xE1y \u0111\xE3 \u0111\u1ECDc
            <select name="ai_plates">${aiModeOpts(s.ai_plates, "T\u1EF1 s\u1EEDa khi OCR kh\xF4ng ch\u1EAFc m\xE0 AI ch\u1EAFc ch\u1EAFn", "Ch\u1EC9 ghi \xFD ki\u1EBFn AI, t\xF4i t\u1EF1 ch\u1ECDn")}</select>
          </label>
          <label>So ng\u01B0\u1EDDi qua l\u1EA1i \u201Cc\xF3 th\u1EC3 tr\xF9ng\u201D
            <select name="ai_visits">${aiModeOpts(s.ai_visits, "T\u1EF1 g\u1ED9p / b\u1ECF g\u1EE3i \xFD khi AI ch\u1EAFc ch\u1EAFn", "Ch\u1EC9 ghi \xFD ki\u1EBFn AI, t\xF4i t\u1EF1 ch\u1ECDn")}</select>
          </label>
          <p class="hint" style="margin:0">Khu\xF4n m\u1EB7t v\xE0 c\u1EA3nh b\xE1o v\xF9ng lu\xF4n ch\u1EA1y tr\xEAn m\xE1y ch\u1EE7, kh\xF4ng g\u1EEDi l\xEAn AI. Mu\u1ED1n ti\u1EBFt ki\u1EC7m th\xEC ch\u1EC9 b\u1EADt m\u1EE5c \u0111\u1ECDc bi\u1EC3n b\u1ECF s\xF3t.</p>
          <div class="actions">
            <button type="button" id="ai-test">Th\u1EED AI</button>
            ${s.ai_key_set ? `<button type="button" class="danger" id="ai-clear">Xo\xE1 key</button>` : ""}
          </div>
          <div class="hint ai-status" style="margin:0">${aiStatusText(s)}</div>
        </div>
      </div>
      <div class="panel settings">
        <h2>Thi\u1EBFt b\u1ECB \u0111ang \u0111\u0103ng nh\u1EADp</h2>
        <p class="hint" style="margin:0 0 10px">Thi\u1EBFt b\u1ECB gi\u1EEF \u0111\u0103ng nh\u1EADp cho \u0111\u1EBFn khi b\u1EA5m \u0111\u0103ng xu\u1EA5t. M\u1EA5t \u0111i\u1EC7n tho\u1EA1i ho\u1EB7c th\u1EA5y thi\u1EBFt b\u1ECB l\u1EA1 th\xEC \u0111\u0103ng xu\u1EA5t thi\u1EBFt b\u1ECB \u0111\xF3 \u1EDF \u0111\xE2y.</p>
        <div id="sessions" class="sessions"><span class="hint">\u0110ang t\u1EA3i\u2026</span></div>
      </div>
      <div class="save-bar"><button class="primary">L\u01B0u c\xE0i \u0111\u1EB7t</button></div>
    </form>`;
  loadSessions();
  settingsNav();
  const form = document.getElementById("settings");
  form.querySelectorAll("[data-mode]").forEach((cb) => cb.onchange = () => {
    var _a;
    return (_a = cb.parentElement.querySelector("small")) == null ? void 0 : _a.classList.toggle("warn", cb.checked);
  });
  const values = (name) => [...form.querySelectorAll(`[name=${name}]:checked`)].map((c) => c.value);
  const save = async () => {
    const f = form.elements;
    const matrix = Object.fromEntries(cameras.map((c) => [c.id, []]));
    form.querySelectorAll("[data-mode]:checked").forEach((cb) => matrix[cb.dataset.cam].push(cb.dataset.mode));
    const body = {
      telegram_chat_id: f.chat.value,
      notify_matrix: matrix,
      camera_alert_classes: values("cls"),
      scan_interval: Number(f.scan_interval.value || 10),
      reid_window_hours: Number(f.reid_window_hours.value || 12),
      rec_max_gb: Number(f.rec_max_gb.value) || s.rec_max_gb,
      ...Object.fromEntries(["camera", "unknown", "watch"].flatMap((k) => {
        const prefix = k === "camera" ? "camera_alert" : k;
        return [[`${prefix}_start`, f[`${k}_start`].value], [`${prefix}_end`, f[`${k}_end`].value], [`${prefix}_cooldown`, Number(f[`${k}_cooldown`].value || 0)]];
      })),
      watch_people: values("person").map(Number),
      watch_plates: f.plates.value.split(/[\n,;]+/).map((x) => x.trim()).filter(Boolean)
    };
    if (f.token.value.trim()) body.telegram_token = f.token.value.trim();
    Object.assign(body, {
      ai_base_url: f.ai_base_url.value.trim(),
      ai_model: f.ai_model.value,
      ai_plate_model: f.ai_plate_model.value,
      ai_visits: f.ai_visits.value,
      ai_plates: f.ai_plates.value,
      ai_read_missed: f.ai_read_missed.checked,
      ai_min_ocr: parseFloat(f.ai_min_ocr.value),
      ai_read_missed_cams: values("ai_cam"),
      ai_read_missed_daily: Number(f.ai_read_missed_daily.value || 0)
    });
    if (f.ai_key.value.trim()) body.ai_api_key = f.ai_key.value.trim();
    Object.assign(body, { plate_fast: f.plate_fast.checked, plate_fast_sure: parseFloat(f.plate_fast_sure.value) });
    Object.assign(body, {
      s3_enabled: f.s3_enabled.checked,
      s3_bucket: f.s3_bucket.value.trim(),
      s3_region: f.s3_region.value.trim(),
      s3_endpoint: f.s3_endpoint.value.trim(),
      s3_max_gb: Number(f.s3_max_gb.value) || s.s3_max_gb,
      s3_reserve_gb: Number(f.s3_reserve_gb.value) || s.s3_reserve_gb
    });
    if (f.s3_access_key.value.trim()) body.s3_access_key = f.s3_access_key.value.trim();
    if (f.s3_secret_key.value.trim()) body.s3_secret_key = f.s3_secret_key.value.trim();
    await api("/api/settings", { method: "PUT", body: JSON.stringify(body) });
  };
  const run = async (fn) => {
    try {
      await fn();
    } catch (err) {
      toast(err.message);
    }
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    run(async () => {
      await save();
      toast("\u0110\xE3 l\u01B0u. Worker \xE1p d\u1EE5ng trong kho\u1EA3ng 15 gi\xE2y.");
      viewSettings();
    });
  };
  document.getElementById("tg-detect").onclick = () => run(async () => {
    await save();
    const r = await api("/api/settings/telegram/detect-chat", { method: "POST" });
    form.elements.chat.value = r.chat_id;
    toast(`\u0110\xE3 l\u1EA5y chat ID c\u1EE7a ${r.title || r.chat_id}`);
  });
  document.getElementById("tg-test").onclick = () => run(async () => {
    await save();
    await api("/api/settings/telegram/test", { method: "POST" });
    toast("\u0110\xE3 g\u1EEDi tin th\u1EED, ki\u1EC3m tra Telegram");
  });
  document.getElementById("ai-load").onclick = () => run(async () => {
    await save();
    const models = await api("/api/settings/ai/models");
    const price = (m) => m.price_in != null ? ` \xB7 v\xE0o $${m.price_in.toFixed(2)} / ra $${m.price_out.toFixed(2)} m\u1ED7i 1M token` : "";
    const opts = (cur) => models.map((m) => `<option value="${esc(m.id)}" ${m.id === cur ? "selected" : ""}>${esc(m.id)}${price(m)}</option>`).join("");
    const sel = document.getElementById("ai-model"), psel = document.getElementById("ai-plate-model");
    sel.innerHTML = `<option value="">\u2014 Ch\u1ECDn model \u2014</option>` + opts(sel.value);
    psel.innerHTML = `<option value="">\u2014 D\xF9ng chung model so ng\u01B0\u1EDDi \u2014</option>` + opts(psel.value);
    toast(models.some((m) => m.vision === null) ? `${models.length} model \u2014 ch\u1ECDn m\u1ED9t model r\u1ED3i b\u1EA5m \u201CTh\u1EED AI\u201D \u0111\u1EC3 ch\u1EAFc n\xF3 \u0111\u1ECDc \u0111\u01B0\u1EE3c \u1EA3nh` : `${models.length} model \u0111\u1ECDc \u0111\u01B0\u1EE3c \u1EA3nh`);
  });
  document.getElementById("s3-check").onclick = () => run(async () => {
    const f = form.elements, el = document.getElementById("s3-check-msg");
    if (!f.s3_bucket.value.trim()) return toast("Nh\u1EADp t\xEAn bucket");
    if (f.s3_access_key.value.trim() || f.s3_secret_key.value.trim()) await save();
    el.textContent = "\u0110ang ki\u1EC3m tra\u2026";
    const r = await api("/api/settings/s3/check-bucket", { method: "POST", body: JSON.stringify({ bucket: f.s3_bucket.value.trim() }) });
    el.innerHTML = `<span class="${r.status === "free" || r.status === "mine" ? "ok" : "warn"}">${r.status === "free" || r.status === "mine" ? "\u2713" : "\u2717"} ${esc(r.message)}</span>`;
  });
  form.elements.s3_bucket.oninput = () => document.getElementById("s3-check-msg").textContent = "B\u1EA5m \u201CKi\u1EC3m tra t\xEAn\u201D \u0111\u1EC3 xem t\xEAn c\xF2n tr\u1ED1ng kh\xF4ng.";
  document.getElementById("s3-test").onclick = () => run(async () => {
    await save();
    toast("\u0110ang ki\u1EC3m tra bucket, th\u1EED ghi / \u0111\u1ECDc 8 MB l\xEAn S3\u2026");
    const r = await api("/api/settings/s3/test", { method: "POST" });
    alert(`${r.created ? `\u0110\xE3 t\u1EA1o bucket ${r.bucket} (${r.region}). ` : `Bucket ${r.bucket}. `}S3 ho\u1EA1t \u0111\u1ED9ng. \u0110\u1EA9y l\xEAn ${r.up_mbps} Mbit/s, t\u1EA3i v\u1EC1 ${r.down_mbps} Mbit/s.

Khi \u1ED5 \u0111\xE3 \u0111\u1EA7y, c\xE1c camera \u0111ang ghi c\u1EA7n \u0111\u1EA9y l\xEAn trung b\xECnh kho\u1EA3ng 7 Mbit/s li\xEAn t\u1EE5c.`);
    viewSettings();
  });
  document.getElementById("ai-test").onclick = () => run(async () => {
    await save();
    const r = await api("/api/settings/ai/test", { method: "POST" });
    alert(`AI tr\u1EA3 l\u1EDDi sau ${r.seconds} gi\xE2y (${r.tokens} token${r.cost ? `, $${r.cost.toFixed(5)}` : ""})${r.with_image ? ", \u0111\xE3 g\u1EEDi k\xE8m \u1EA3nh bi\u1EC3n s\u1ED1 g\u1EA7n nh\u1EA5t" : ""}:

${r.reply}`);
  });
  const aiClear = document.getElementById("ai-clear");
  if (aiClear) aiClear.onclick = () => run(async () => {
    if (!confirm("Xo\xE1 API key? AI s\u1EBD ng\u1EEBng xem l\u1EA1i.")) return;
    await api("/api/settings", { method: "PUT", body: JSON.stringify({ ai_api_key: "" }) });
    viewSettings();
  });
  const clear = document.getElementById("tg-clear");
  if (clear) clear.onclick = () => run(async () => {
    if (!confirm("Xo\xE1 token Telegram? S\u1EBD kh\xF4ng g\u1EEDi c\u1EA3nh b\xE1o n\u1EEFa.")) return;
    await api("/api/settings", { method: "PUT", body: JSON.stringify({ telegram_token: "" }) });
    viewSettings();
  });
}
function settingsNav() {
  const nav = document.getElementById("set-nav"), parts = [...document.querySelectorAll("#settings .panel")];
  nav.innerHTML = parts.map((el, i) => `<button type="button" data-i="${i}">${el.querySelector("h2").textContent}</button>`).join("");
  const links = [...nav.children];
  links.forEach((b, i) => b.onclick = () => parts[i].scrollIntoView({ behavior: "smooth", block: "start" }));
  if (!window.IntersectionObserver) return;
  const seenParts = /* @__PURE__ */ new Set();
  const io = new IntersectionObserver((list) => {
    list.forEach((x) => seenParts[x.isIntersecting ? "add" : "delete"](x.target));
    const on = parts.findIndex((el) => seenParts.has(el));
    links.forEach((b, i) => b.classList.toggle("on", i === on));
    if (on >= 0 && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = links[on].offsetLeft - links[0].offsetLeft;
  }, { rootMargin: "-90px 0px -50% 0px" });
  parts.forEach((el) => io.observe(el));
}
const PB_SPANS = [[86400, "24 gi\u1EDD"], [7200, "2 gi\u1EDD"], [1200, "20 ph\xFAt"]];
const PB_SPEEDS = [1, 2, 4, 8, 16];
const dayStartTs = (date) => (/* @__PURE__ */ new Date(`${date}T00:00:00`)).getTime() / 1e3;
const shiftDate = (date, days) => {
  const d = /* @__PURE__ */ new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + days);
  return isoDate(d);
};
const motionLevel = (m) => m == null ? 0 : m >= 10 ? 3 : m >= 4 ? 2 : m >= 1.5 ? 1 : 0;
async function viewPlayback() {
  const p = readParams();
  if (!cameras.length) {
    $view.innerHTML = `${pageHead("Xem l\u1EA1i")}<div class="empty">Ch\u01B0a c\xF3 camera n\xE0o. Th\xEAm camera \u1EDF trang <a href="#/cameras">Camera</a>.</div>`;
    return;
  }
  const recording = (id) => {
    var _a;
    return !!((_a = cameras.find((c) => c.id === id)) == null ? void 0 : _a.record_enabled);
  };
  let cam = cameras.some((c) => c.id === p.camera) ? p.camera : (cameras.find((c) => c.record_enabled) || cameras[0]).id;
  let pos = p.t ? Number(p.t) : null;
  let date = pos ? dayKey(pos) : p.date || isoDate(/* @__PURE__ */ new Date());
  let span = 7200, speed = 1, muted = true;
  let segs = [], cur = -1, pendingOffset = null, waitingLive = false, drag = null;
  let swap = null, swapTimer = null;
  let needTap = false;
  let chain = IOS_WEBVIEW && !!window.ManagedMediaSource, M = null;
  const logs = [];
  let logTimer = null;
  const note = (m) => {
    if (!IOS_WEBVIEW || logs.length > 60) return;
    logs.push(`${(/* @__PURE__ */ new Date()).toTimeString().slice(0, 8)} ${m} t=${video.currentTime.toFixed(1)} rs=${video.readyState} p=${+video.paused} m=${+video.muted} fs=${+!!video.webkitDisplayingFullscreen}`);
    logTimer != null ? logTimer : logTimer = setTimeout(() => {
      logTimer = null;
      fetch("/api/client-log", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lines: logs.splice(0) }) }).catch(() => {
      });
    }, 3e3);
  };
  let listHour = null;
  let selecting = false;
  const picked = /* @__PURE__ */ new Set();
  let live = null, liveTimer = null;
  $view.innerHTML = `
    <header class="pb-bar">
      ${prevPage ? `<button type="button" class="pb-return icon-btn" id="pb-return" aria-label="Quay l\u1EA1i trang tr\u01B0\u1EDBc">${icon("left")}</button>` : ""}
      <h1 class="pb-cam"><select id="pb-cam" aria-label="Camera">${cameras.map((c) => `<option value="${esc(c.id)}" ${c.id === cam ? "selected" : ""}>${esc(c.name)}${c.record_enabled ? "" : " (ch\u1EC9 tr\u1EF1c ti\u1EBFp)"}</option>`).join("")}</select></h1>
      <span class="pb-day">
        <button type="button" class="icon-btn" id="pb-prev" aria-label="Ng\xE0y tr\u01B0\u1EDBc">${icon("left")}</button>
        <button type="button" id="pb-date" class="pb-date-btn" aria-label="Ch\u1ECDn ng\xE0y" aria-haspopup="dialog">${fmtDayLabel(dayStartTs(date))}</button>
        <div class="pb-cal" id="pb-cal" role="dialog" aria-label="Ch\u1ECDn ng\xE0y" hidden></div>
        <button type="button" class="icon-btn" id="pb-next" aria-label="Ng\xE0y sau">${icon("right")}</button>
      </span>
      <button type="button" id="pb-live" class="pb-live-btn" title="Xem tr\u1EF1c ti\u1EBFp lu\u1ED3ng camera">Tr\u1EF1c ti\u1EBFp</button>
    </header>
    <div class="pb" id="pb">
      <div class="pb-main">
      <div class="pb-screen" id="pb-screen">
        <video class="on" playsinline muted preload="auto"></video>
        <video playsinline muted preload="auto"></video>
        <video class="pb-live-v" playsinline muted></video>
        <div class="pb-clock" id="pb-clock"></div>
        <div class="pb-wait" id="pb-wait" hidden><span class="spin"></span></div>
        <div class="pb-msg" id="pb-msg"></div>
      </div>
      <div class="pb-controls">
        <button type="button" id="pb-speed" title="T\u1ED1c \u0111\u1ED9 ph\xE1t">1\xD7</button>
        <button type="button" id="pb-snap" title="Ch\u1EE5p \u1EA3nh khung h\xECnh" aria-label="Ch\u1EE5p \u1EA3nh khung h\xECnh">${icon("photo")}</button>
        <span class="grow"></span>
        <button type="button" id="pb-back" title="L\xF9i 10 gi\xE2y" aria-label="L\xF9i 10 gi\xE2y">${icon("back10")}</button>
        <button type="button" id="pb-play" class="primary" aria-label="Ph\xE1t / t\u1EA1m d\u1EEBng">${icon("play")}</button>
        <button type="button" id="pb-fwd" title="T\u1EDBi 10 gi\xE2y" aria-label="T\u1EDBi 10 gi\xE2y">${icon("fwd10")}</button>
        <span class="grow"></span>
        <button type="button" id="pb-talk" class="pb-talk" title="N\xF3i qua loa camera" aria-label="N\xF3i qua loa camera" hidden>${icon("mic")}</button>
        <button type="button" id="pb-mute" title="B\u1EADt / t\u1EAFt ti\u1EBFng" aria-label="B\u1EADt / t\u1EAFt ti\u1EBFng">${icon("mute")}</button>
        <a id="pb-dl" download title="T\u1EA3i \u0111o\u1EA1n 1 ph\xFAt \u0111ang xem"><button type="button" aria-label="T\u1EA3i \u0111o\u1EA1n 1 ph\xFAt \u0111ang xem">${icon("download")}</button></a>
        <button type="button" id="pb-full" title="To\xE0n m\xE0n h\xECnh" aria-label="To\xE0n m\xE0n h\xECnh">${icon("expand")}</button>
      </div>
      <div class="pb-timeline" id="pb-tl" title="C\u1ED9t cao = ph\xFAt \u0111\xF3 c\xF3 nhi\u1EC1u chuy\u1EC3n \u0111\u1ED9ng; v\u1EA1ch d\u01B0\u1EDBi = c\xF3 video (t\xEDm: tr\xEAn S3). K\xE9o \u0111\u1EC3 tua."><canvas></canvas><div class="pb-needle"></div>
        <button type="button" class="pb-zoom" id="pb-zoom" title="\u0110\u1ED9 d\xE0i thanh th\u1EDDi gian">2 gi\u1EDD</button></div>
      <p class="hint pb-norec">Camera n\xE0y kh\xF4ng b\u1EADt ghi h\xECnh n\xEAn ch\u1EC9 xem tr\u1EF1c ti\u1EBFp. Mu\u1ED1n xem l\u1EA1i th\xEC v\xE0o trang <a href="#/cameras">Camera</a>, b\u1EADt \u201CGhi h\xECnh\u201D r\u1ED3i b\u1EA5m L\u01B0u.</p>
      </div>
      <section class="pb-list">
        <div class="pb-list-head">
          <button type="button" id="pb-list-back" class="ghost" hidden>${icon("left")}<span>C\xE1c gi\u1EDD</span></button>
          <h2 id="pb-list-title"></h2>
          <span class="grow"></span>
          ${(me == null ? void 0 : me.is_admin) ? `<button type="button" id="pb-sel" class="ghost">Ch\u1ECDn \u0111\u1EC3 xo\xE1</button>` : ""}
        </div>
        <div class="pb-selbar" id="pb-selbar" hidden>
          <span id="pb-sel-n"></span>
          <span class="grow"></span>
          <button type="button" id="pb-sel-all"></button>
          <button type="button" id="pb-sel-del" class="danger" disabled>Xo\xE1</button>
          <button type="button" id="pb-sel-cancel">Hu\u1EF7</button>
        </div>
        <div class="pb-grid" id="pb-grid"></div>
      </section>
    </div>`;
  const $ = (id) => document.getElementById(id);
  const tl = $("pb-tl"), canvas = tl.querySelector("canvas"), msg = $("pb-msg");
  const vids = [...$("pb-screen").querySelectorAll("video")];
  let video = vids[0];
  const spare = () => vids[0] === video ? vids[1] : vids[0];
  const liveV = $("pb-screen").querySelector(".pb-live-v");
  const shown = () => live ? liveV : video;
  const isToday = () => date === isoDate(/* @__PURE__ */ new Date());
  const day0 = () => dayStartTs(date);
  const ongoing = () => Date.now() / 1e3 < day0() + 86400 + 150;
  const clampDay = (t) => Math.min(Math.max(t, day0()), day0() + 86399, Date.now() / 1e3);
  const showMsg = (text) => {
    msg.textContent = text;
    msg.classList.toggle("show", !!text);
    if (text) $("pb-wait").hidden = true;
  };
  const fileUrl = (s) => `/rec/${encodeURIComponent(cam)}/${date}/${s.s3 ? "s3/" : ""}${s.f}`;
  const thumbUrl = (s) => `/rec/${encodeURIComponent(cam)}/${date}/${s.f.slice(0, -4)}.jpg`;
  const hourOf = (s) => new Date(s.t * 1e3).getHours();
  const ranges = () => {
    const out = [];
    for (const s of segs) {
      const last = out[out.length - 1];
      if (last && s.t - last[1] < 5 && last[2] === !!s.s3) last[1] = s.t + s.d;
      else out.push([s.t, s.t + s.d, !!s.s3]);
    }
    return out;
  };
  function draw() {
    var _a;
    const w = tl.clientWidth, h = tl.clientHeight, dpr = window.devicePixelRatio || 1;
    if (!w) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const css = getComputedStyle(document.documentElement);
    const color = (v) => css.getPropertyValue(v).trim();
    const center = pos != null ? pos : day0() + 43200;
    const t0 = center - span / 2, k = w / span;
    const X = (t) => (t - t0) * k;
    ctx.fillStyle = color("--bg");
    if (X(day0()) > 0) ctx.fillRect(0, 0, X(day0()), h);
    if (X(day0() + 86400) < w) ctx.fillRect(X(day0() + 86400), 0, w - X(day0() + 86400), h);
    const base = h - 25;
    for (const [a, b, onS3] of ranges()) {
      if (b < t0 || a > t0 + span) continue;
      ctx.fillStyle = color(onS3 ? "--lane-4" : "--tl-rec");
      ctx.fillRect(X(a), base, Math.max(2, X(b) - X(a)), 3);
    }
    for (const s of segs) {
      const lv = motionLevel(s.m);
      if (!lv || s.t + s.d < t0 || s.t > t0 + span) continue;
      const wide = X(s.t + s.d) - X(s.t), tall = [0, 0.22, 0.55, 1][lv] * (base - 7);
      ctx.fillStyle = color(["", "--tl-rec", "--tl-mid", "--tl-high"][lv]);
      ctx.fillRect(X(s.t), base - 2 - tall, Math.max(1.5, wide - (wide > 4 ? 1.5 : 0)), tall);
    }
    const [minor, major] = span >= 86400 ? [3600, 3 * 3600] : span >= 7200 ? [600, 1800] : [60, 300];
    ctx.fillStyle = color("--muted");
    ctx.strokeStyle = color("--muted");
    ctx.font = "11px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.textAlign = "center";
    const first = day0() + Math.ceil((t0 - day0()) / minor) * minor;
    for (let t = first; t <= t0 + span; t += minor) {
      const x = Math.round(X(t)) + 0.5, isMajor = Math.round(t - day0()) % major === 0;
      ctx.globalAlpha = isMajor ? 0.9 : 0.4;
      ctx.beginPath();
      ctx.moveTo(x, h - 19);
      ctx.lineTo(x, h - (isMajor ? 15 : 17));
      ctx.stroke();
      if (isMajor) ctx.fillText(fmtTime(t), x, h - 4);
    }
    ctx.globalAlpha = 1;
    $("pb-clock").textContent = live ? `Tr\u1EF1c ti\u1EBFp \xB7 ${fmtTimeSec(Date.now() / 1e3)}` : pos ? `${fmtTimeSec(pos)} \xB7 ${fmtDate(pos)}${((_a = segs[cur]) == null ? void 0 : _a.s3) ? " \xB7 S3" : ""}` : fmtDate(day0());
    $("pb-clock").classList.toggle("live", !!live);
  }
  const s3Badge = `<span class="pb-s3" title="Video n\xE0y \u0111\xE3 chuy\u1EC3n l\xEAn S3 (m\xE3 ho\xE1), m\u1EDF ch\u1EADm h\u01A1n v\xE0i gi\xE2y">S3</span>`;
  const thumbHtml = (s, lv, onS3 = s.s3) => `<span class="pb-thumb">${s.th ? `<img src="${thumbUrl(s)}" alt="" loading="lazy" decoding="async">` : `<span class="pb-noimg">${s.s3 ? "Kh\xF4ng c\xF3 \u1EA3nh" : "\u0110ang t\u1EA1o \u1EA3nh\u2026"}</span>`}${lv ? `<span class="pb-lv lv${lv}"></span>` : ""}${onS3 ? s3Badge : ""}</span>`;
  let listSig = "";
  const visibleFiles = () => segs.filter((s) => listHour == null || hourOf(s) === listHour).map((s) => s.f);
  function renderSelbar() {
    $("pb-selbar").hidden = !selecting;
    $("pb-grid").classList.toggle("selecting", selecting);
    if ($("pb-sel")) $("pb-sel").hidden = selecting || !segs.length;
    if (!selecting) return;
    const all = visibleFiles(), allOn = all.length > 0 && all.every((f) => picked.has(f));
    $("pb-sel-n").textContent = picked.size ? `\u0110\xE3 ch\u1ECDn ${picked.size} video` : "Ch\u1EA1m v\xE0o video \u0111\u1EC3 ch\u1ECDn";
    $("pb-sel-all").textContent = allOn ? "B\u1ECF ch\u1ECDn h\u1EBFt" : listHour == null ? "Ch\u1ECDn c\u1EA3 ng\xE0y" : "Ch\u1ECDn c\u1EA3 gi\u1EDD";
    $("pb-sel-all").disabled = !all.length;
    $("pb-sel-del").disabled = !picked.size;
  }
  function renderList() {
    const grid = $("pb-grid"), title = $("pb-list-title");
    listSig = `${date}|${segs.length}|${segs.filter((s) => s.th).length}`;
    $("pb-list-back").hidden = listHour == null;
    renderSelbar();
    if (!segs.length) {
      title.textContent = "";
      grid.innerHTML = "";
      return;
    }
    if (listHour == null) {
      const hours = /* @__PURE__ */ new Map();
      segs.forEach((s, i) => {
        const h = hourOf(s);
        if (!hours.has(h)) hours.set(h, []);
        hours.get(h).push(i);
      });
      title.textContent = "Theo gi\u1EDD";
      patchGrid(grid, [...hours].map(([h, idx]) => {
        var _a;
        const withImg = idx.filter((i) => segs[i].th);
        const rep = withImg.reduce((a, b) => {
          var _a2, _b;
          return ((_a2 = segs[b].m) != null ? _a2 : -1) > ((_b = segs[a].m) != null ? _b : -1) ? b : a;
        }, (_a = withImg[0]) != null ? _a : idx[0]);
        const busy2 = idx.filter((i) => motionLevel(segs[i].m) >= 2).length;
        const n = selecting ? idx.filter((i) => picked.has(segs[i].f)).length : 0;
        const check = selecting ? `<span class="pb-check ${n === idx.length ? "on" : n ? "some" : ""}" data-check
          title="Ch\u1ECDn / b\u1ECF ch\u1ECDn c\u1EA3 gi\u1EDD">${n && n < idx.length ? n : "\u2713"}</span>` : "";
        const onS3 = idx.some((i) => segs[i].s3);
        return `<button type="button" class="pb-card${n === idx.length && selecting ? " picked" : ""}" data-hour="${h}">${thumbHtml(segs[rep], 0, onS3)}${check}
          ${busy2 ? `<span class="pb-busy" title="S\u1ED1 ph\xFAt c\xF3 nhi\u1EC1u thay \u0111\u1ED5i">${busy2} ph\xFAt</span>` : ""}
          <span class="pb-card-label">${pad(h)}:00</span></button>`;
      }));
    } else {
      const idx = segs.map((_, i) => i).filter((i) => hourOf(segs[i]) === listHour);
      title.textContent = `${pad(listHour)}:00 \u2013 ${pad(listHour)}:59`;
      patchGrid(grid, idx.map((i) => {
        const s = segs[i];
        const on = selecting && picked.has(s.f);
        return `<button type="button" class="pb-card${on ? " picked" : ""}" data-i="${i}"
          title="${s.m == null ? "" : `Thay \u0111\u1ED5i ${s.m}% khung h\xECnh`}">${thumbHtml(s, motionLevel(s.m))}${selecting ? `<span class="pb-check${on ? " on" : ""}">\u2713</span>` : ""}
          <span class="pb-card-label">${fmtTime(s.t)}</span></button>`;
      }));
    }
    markCurrent();
  }
  function patchGrid(grid, cards) {
    const tpl = document.createElement("template");
    cards.forEach((html, i) => {
      const old = grid.children[i];
      if (old && old.dataset.html === html) return;
      tpl.innerHTML = html.trim();
      const el = tpl.content.firstElementChild;
      el.dataset.html = html;
      if (old) old.replaceWith(el);
      else grid.append(el);
    });
    while (grid.children.length > cards.length) grid.lastElementChild.remove();
  }
  const markCurrent = () => {
    for (const b of $("pb-grid").querySelectorAll(".pb-card[data-i]")) b.classList.toggle("cur", Number(b.dataset.i) === cur);
  };
  $("pb-grid").onclick = (e) => {
    const b = e.target.closest(".pb-card");
    if (!b) return;
    if (selecting && (b.dataset.i != null || e.target.closest("[data-check]"))) {
      const files = b.dataset.i != null ? [segs[Number(b.dataset.i)].f] : segs.filter((s) => hourOf(s) === Number(b.dataset.hour)).map((s) => s.f);
      const on = !files.every((f) => picked.has(f));
      for (const f of files) on ? picked.add(f) : picked.delete(f);
      return renderList();
    }
    if (b.dataset.hour != null) {
      listHour = Number(b.dataset.hour);
      renderList();
      $("pb-list-title").scrollIntoView({ block: "nearest" });
      return;
    }
    seek(segs[Number(b.dataset.i)].t, true);
    const top = $("pb-screen").getBoundingClientRect().top;
    if (top < 0 || top > innerHeight / 2) $("pb-screen").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  $("pb-list-back").onclick = () => {
    listHour = null;
    renderList();
  };
  const endSelect = () => {
    selecting = false;
    picked.clear();
    renderList();
  };
  if ($("pb-sel")) $("pb-sel").onclick = () => {
    selecting = true;
    renderList();
  };
  $("pb-sel-cancel").onclick = endSelect;
  $("pb-sel-all").onclick = () => {
    const all = visibleFiles(), on = !all.every((f) => picked.has(f));
    for (const f of all) on ? picked.add(f) : picked.delete(f);
    renderList();
  };
  $("pb-sel-del").onclick = async () => {
    var _a;
    const files = [...picked];
    const camLabel = ((_a = cameras.find((c) => c.id === cam)) == null ? void 0 : _a.name) || cam;
    if (!files.length || !confirm(`Xo\xE1 h\u1EB3n ${files.length} video (${files.length} ph\xFAt) c\u1EE7a ${camLabel} ng\xE0y ${fmtDate(day0())}? Kh\xF4ng kh\xF4i ph\u1EE5c \u0111\u01B0\u1EE3c.`)) return;
    if (cur >= 0 && picked.has(segs[cur].f)) {
      clearTimeout(swapTimer);
      swap = null;
      for (const v of vids) {
        v.pause();
        v.removeAttribute("src");
        v.srcObject = null;
        delete v.dataset.url;
        v.load();
      }
      stopChain();
      M = null;
      cur = -1;
    }
    const r = await api(`/api/recordings/${encodeURIComponent(cam)}/${date}`, { method: "DELETE", body: JSON.stringify({ files }) });
    toast(`\u0110\xE3 xo\xE1 ${r.deleted} video${r.skipped ? `, b\u1ECF qua ${r.skipped} video \u0111ang ghi` : ""}.`);
    const hour = listHour;
    selecting = false;
    picked.clear();
    await loadDay();
    if (hour != null && segs.some((s) => hourOf(s) === hour)) {
      listHour = hour;
      renderList();
    }
    draw();
  };
  async function loadDay() {
    $("pb").classList.toggle("live-only", !recording(cam));
    if (!segs.length) $("pb-grid").innerHTML = `<span class="pb-card skel"><span class="pb-thumb"></span></span>`.repeat(6);
    stopChain();
    segs = recording(cam) ? await api(`/api/recordings/${encodeURIComponent(cam)}/${date}`) : [];
    cur = -1;
    listHour = null;
    selecting = false;
    picked.clear();
    setParams("#/playback", { camera: cam, date });
    $("pb-date").textContent = fmtDayLabel(dayStartTs(date));
    $("pb-next").disabled = isToday();
    renderList();
  }
  function seek(t, play = !video.paused || video.ended || cur < 0 || !!live) {
    if (!recording(cam)) return;
    stopLive();
    t = clampDay(t);
    let i = segs.findIndex((s) => t >= s.t && t < s.t + s.d);
    if (i < 0) {
      i = segs.findIndex((s) => s.t > t);
      if (i < 0) {
        pos = t;
        video.pause();
        waitingLive = ongoing();
        showMsg(!segs.length ? "Ng\xE0y n\xE0y kh\xF4ng c\xF3 video" : waitingLive ? "\u0110ang ch\u1EDD \u0111o\u1EA1n video m\u1EDBi\u2026" : "Kh\xF4ng c\xF3 video sau th\u1EDDi \u0111i\u1EC3m n\xE0y");
        draw();
        return;
      }
      t = segs[i].t;
    }
    waitingLive = false;
    showMsg("");
    pos = t;
    const offset = t - segs[i].t;
    if (chain) openChain(i, offset, play);
    else if (i !== cur || swap) open(i, offset, play);
    else if (pendingOffset != null) pendingOffset = offset;
    else {
      video.currentTime = offset;
      if (play) playVideo();
    }
    draw();
  }
  async function nextDay() {
    const from = date;
    date = shiftDate(date, 1);
    await loadDay().catch(() => {
      segs = [];
    });
    if (segs.length) return seek(segs[0].t, true);
    date = from;
    await loadDay();
    showMsg("H\u1EBFt video c\u1EE7a ng\xE0y n\xE0y");
    draw();
  }
  function openChain(i, offset, play) {
    clearTimeout(swapTimer);
    swap = null;
    setCur(i);
    if (!M) {
      const ms = new window.ManagedMediaSource();
      M = { ms, sb: null, gen: 0, map: [], at: 0, want: null, from: 0, ctl: null };
      video.disableRemotePlayback = true;
      video.dataset.url = "chain";
      video.srcObject = ms;
    }
    const m = M.map.find((x) => x.f === segs[i].f), t = m && m.at + Math.min(offset, m.d - 0.1);
    if (m && M.want == null && hasTime(t)) video.currentTime = t;
    else {
      stopChain();
      M.map = [];
      M.at = Math.ceil(M.at) + 100;
      M.from = offset;
      M.want = M.at + offset;
      setWait(true);
      note(`open ${segs[i].f} o=${offset.toFixed(1)} play=${+play}`);
      feedChain(M, segs[i], ++M.gen);
    }
    if (play) playVideo();
  }
  function setCur(i) {
    cur = i;
    markCurrent();
    $("pb-dl").href = fileUrl(segs[i]);
    $("pb-dl").download = `${cam}_${date}_${segs[i].f}`;
  }
  const hasTime = (t) => {
    const b = video.buffered;
    for (let i = 0; i < b.length; i++) if (t >= b.start(i) && t < b.end(i) - 0.1) return true;
    return false;
  };
  function stopChain() {
    var _a;
    if (!M) return;
    M.gen++;
    (_a = M.ctl) == null ? void 0 : _a.abort();
  }
  const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const sbDone = (sb) => sb.updating ? new Promise((ok) => sb.addEventListener("updateend", ok, { once: true })) : null;
  async function feedChain(L, s, gen) {
    var _a;
    const on = () => M === L && L.gen === gen && document.body.contains(video);
    const day = date, id = cam;
    let tries = 0, first = true;
    if (L.ms.readyState !== "open") await new Promise((ok) => L.ms.addEventListener("sourceopen", ok, { once: true }));
    while (on()) {
      try {
        const ctl = L.ctl = new AbortController();
        const r = await fetch(`/rec/${encodeURIComponent(id)}/${day}/part/${s.f}?start=${first ? L.from.toFixed(2) : 0}`, { signal: ctl.signal });
        if (!on()) return;
        if (r.status === 404) {
          note(`404 ${s.f}`);
          if (++tries < (Date.now() / 1e3 - s.t < 200 ? 6 : 1)) {
            await sleep(2e3);
            continue;
          }
        } else if (!r.ok) throw new Error(`http ${r.status}`);
        else {
          const mime = r.headers.get("X-Mime");
          if (!L.sb) {
            L.sb = L.ms.addSourceBuffer(mime);
            L.mime = mime;
          }
          const sb = L.sb;
          await sbDone(sb);
          if (!on()) return;
          if (first && sb.buffered.length) {
            sb.abort();
            sb.remove(0, Infinity);
            await sbDone(sb);
          } else sb.abort();
          if (L.mime !== mime) {
            sb.changeType(mime);
            L.mime = mime;
          }
          if (!on()) return;
          const at = L.at;
          sb.timestampOffset = at;
          L.map.push({ f: s.f, at, d: +r.headers.get("X-Dur") || s.d });
          const rd = r.body.getReader();
          for (; ; ) {
            const { done, value } = await rd.read();
            if (!on()) return;
            if (done) break;
            await append(sb, value);
            if (!on()) return;
            if (L.want != null && hasTime(L.want)) {
              video.currentTime = L.want;
              L.want = null;
            }
          }
          const b = sb.buffered, m = L.map[L.map.length - 1];
          L.at = b.length ? Math.min(at + m.d, b.end(b.length - 1)) : at + m.d;
          m.d = L.at - at;
          if (L.want != null && b.length) {
            video.currentTime = Math.max(b.start(b.length - 1), L.at - 0.5);
            L.want = null;
          }
          first = false;
          tries = 0;
        }
      } catch (e) {
        if (!on()) return;
        if (((_a = L.map[L.map.length - 1]) == null ? void 0 : _a.f) === s.f) L.map.pop();
        note(`tai ${s.f}: ${e.name} ${e.message}`);
        if (++tries > 8) return failChain();
        await sleep(Math.min(8e3, 1e3 * tries));
        continue;
      }
      for (; ; ) {
        if (!on()) return;
        const left = L.at - video.currentTime;
        if (left < 40 * Math.max(1, speed)) {
          const n = segs.find((x) => x.t > s.t);
          if (n) {
            s = n;
            break;
          }
          if (!ongoing()) {
            if (left < 0.7) {
              note("het ngay");
              nextDay();
              return;
            }
          } else {
            if (left < 0.7 && !video.paused) showMsg("\u0110ang ch\u1EDD \u0111o\u1EA1n video m\u1EDBi\u2026");
            if (left > 5 && Date.now() / 1e3 < s.t + 2 * s.d) {
              await sleep(1e3);
              continue;
            }
            await refresh();
            if (!on()) return;
            if (!segs.some((x) => x.t > s.t)) await sleep(4e3);
            continue;
          }
        }
        await sleep(500);
      }
    }
  }
  async function append(sb, data) {
    for (let i = 0; ; i++) {
      await sbDone(sb);
      try {
        sb.appendBuffer(data);
        break;
      } catch (e) {
        if (e.name !== "QuotaExceededError" || i > 20) throw e;
        const b = sb.buffered, to = video.currentTime - 10;
        if (b.length && b.start(0) < to) sb.remove(0, to);
        else await sleep(2e3);
      }
    }
    await sbDone(sb);
  }
  function failChain() {
    const at = pos;
    stopChain();
    M = null;
    chain = false;
    cur = -1;
    video.srcObject = null;
    delete video.dataset.url;
    seek(at, true);
  }
  function followChain() {
    const t = video.currentTime, m = M.map.find((x) => t >= x.at && t < x.at + x.d);
    const i = m ? segs.findIndex((s) => s.f === m.f) : -1;
    if (i < 0) return false;
    if (i !== cur) {
      setCur(i);
      note(`minute ${m.f}`);
    }
    pos = segs[i].t + t - m.at;
    return true;
  }
  const load = (v, url) => {
    if (v.dataset.url === url && !v.error) return;
    v.dataset.url = url;
    v.src = url;
  };
  function open(i, offset, play) {
    cur = i;
    markCurrent();
    const url = fileUrl(segs[i]);
    $("pb-dl").href = url;
    $("pb-dl").download = `${cam}_${date}_${segs[i].f}`;
    clearTimeout(swapTimer);
    swap = null;
    const v = spare();
    if (offset > 0.5 || !play || v.dataset.url !== url || v.error || v.readyState < 1 || video.webkitDisplayingFullscreen) {
      load(video, url);
      pendingOffset = offset;
      if (video.readyState >= 1) applyPending();
      if (play) playVideo();
      return;
    }
    v.muted = muted;
    v.playbackRate = v.defaultPlaybackRate = speed;
    swap = { v, offset: 0, play, stage: "seek" };
    swapSeek();
    swapTimer = setTimeout(() => {
      if (swap && swap.v === v) playOnShown();
    }, 4e3);
  }
  function playOnShown() {
    const { v, play } = swap;
    swap = null;
    clearTimeout(swapTimer);
    v.pause();
    pendingOffset = 0;
    load(video, fileUrl(segs[cur]));
    if (video.readyState >= 1) applyPending();
    if (play) playVideo();
  }
  function swapSeek() {
    swap.stage = "seek";
    const v = swap.v;
    v.currentTime = Math.min(swap.offset, Math.max(0, (v.duration || 60) - 0.2));
  }
  function finishSwap() {
    const v = swap.v;
    swap = null;
    clearTimeout(swapTimer);
    pendingOffset = null;
    if (v !== video) {
      const old = video;
      video = v;
      v.classList.add("on");
      old.classList.remove("on");
      old.pause();
    }
    syncPlayBtn();
  }
  function applyPending() {
    video.currentTime = Math.min(pendingOffset, Math.max(0, video.duration - 0.2));
    pendingOffset = null;
  }
  function preloadNext() {
    const n = segs[cur + 1];
    if (!n || swap || video.webkitDisplayingFullscreen || video.duration - video.currentTime > 20) return;
    const v = spare();
    if (v.dataset.url !== fileUrl(n)) {
      v.muted = muted;
      load(v, fileUrl(n));
    }
  }
  function playVideo(v = video) {
    if (v === video && v.readyState < 3) setWait(true);
    const blocked = (e) => {
      if (v === video) note(`play ${e.name}`);
      if (e.name !== "NotAllowedError" || v !== video || live) return;
      setTimeout(() => {
        if (!v.paused || v !== video || live || needTap) return;
        needTap = true;
        showMsg("Ch\u1EA1m v\xE0o \u0111\xE2y \u0111\u1EC3 xem");
      }, 400);
    };
    v.play().catch((e) => {
      if (e.name !== "NotAllowedError" || v.muted) return blocked(e);
      setMuted(true);
      v.play().catch(blocked);
    });
  }
  function setMuted(m) {
    muted = m;
    for (const v of [...vids, liveV]) v.muted = m;
    setIcon($("pb-mute"), m ? "mute" : "sound");
  }
  const syncPlayBtn = () => {
    setIcon($("pb-play"), shown().paused ? "play" : "pause");
  };
  let lastT = 0;
  function moving(v) {
    if (v !== video) return;
    const go = !v.paused && v.readyState >= 2 && v.currentTime !== lastT;
    lastT = v.currentTime;
    if (!go) return;
    setWait(false);
    if (needTap || M && msg.classList.contains("show") && !waitingLive) {
      needTap = false;
      showMsg("");
    }
  }
  let waitTimer = null;
  function setWait(on) {
    clearTimeout(waitTimer);
    if (!on) {
      $("pb-wait").hidden = true;
      return;
    }
    waitTimer = setTimeout(() => {
      if (document.body.contains(video) && !live && !msg.classList.contains("show") && video.readyState < 3) $("pb-wait").hidden = false;
    }, 400);
  }
  if (IOS_WEBVIEW) {
    note(`ua ${navigator.userAgent}`);
    video.addEventListener("pause", () => note("pause"));
    const onVis = () => {
      if (!document.body.contains(video)) return document.removeEventListener("visibilitychange", onVis);
      note(`page ${document.visibilityState}`);
    };
    document.addEventListener("visibilitychange", onVis);
  }
  for (const v of vids) {
    v.onloadedmetadata = () => {
      v.playbackRate = speed;
      if (v === video && !swap && pendingOffset != null) applyPending();
    };
    v.onseeked = () => {
      if (!swap || swap.v !== v || swap.stage !== "seek") return;
      if (!swap.play) return finishSwap();
      swap.stage = "play";
      video.pause();
      v.play().catch((e) => {
        if (e.name === "NotAllowedError" && swap && swap.v === v) playOnShown();
      });
    };
    v.onplaying = () => {
      if (swap && swap.v === v && swap.stage === "play") finishSwap();
      if (v === video) {
        note("playing");
        moving(v);
      }
    };
    v.onwaiting = () => {
      if (v === video) {
        note("waiting");
        setWait(true);
      }
    };
    v.oncanplay = () => {
      if (v === video) setWait(false);
    };
    v.ontimeupdate = () => {
      moving(v);
      if (M) {
        if (v === video && !drag && !live && cur >= 0 && M.want == null && followChain()) draw();
        return;
      }
      if (v !== video || swap || cur < 0 || drag || waitingLive || pendingOffset != null || msg.classList.contains("show")) return;
      pos = segs[cur].t + v.currentTime;
      draw();
      preloadNext();
    };
    v.onended = () => {
      if (v !== video || swap) return;
      note("ended");
      if (M) return;
      if (cur + 1 < segs.length) return seek(segs[cur + 1].t, true);
      if (!ongoing()) return nextDay();
      pos = segs[cur].t + v.duration;
      waitingLive = true;
      showMsg("\u0110ang ch\u1EDD \u0111o\u1EA1n video m\u1EDBi\u2026");
      draw();
      refresh();
    };
    v.onplay = v.onpause = () => {
      if (v === video) syncPlayBtn();
    };
    v.onerror = () => {
      var _a, _b, _c, _d;
      if (!v.dataset.url) return;
      if (swap && swap.v === v) finishSwap();
      if (v !== video) return;
      if (M) {
        note(`error ${(_a = v.error) == null ? void 0 : _a.code} ${((_b = v.error) == null ? void 0 : _b.message) || ""}`);
        return failChain();
      }
      setWait(false);
      showMsg(((_c = segs[cur]) == null ? void 0 : _c.s3) ? "Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c \u0111o\u1EA1n video n\xE0y t\u1EEB S3. Ki\u1EC3m tra m\u1EA1ng c\u1EE7a m\xE1y ch\u1EE7 ho\u1EB7c ph\u1EA7n L\u01B0u tr\u1EEF S3 \u1EDF trang C\xE0i \u0111\u1EB7t." : ((_d = v.error) == null ? void 0 : _d.code) === 4 ? "Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng ph\xE1t \u0111\u01B0\u1EE3c video H.265 c\u1EE7a camera. D\xF9ng Safari (iPhone, Mac) ho\u1EB7c Chrome / Edge (Android, Windows, Mac), ho\u1EB7c b\u1EA5m \u201CT\u1EA3i \u0111o\u1EA1n\u201D \u0111\u1EC3 xem b\u1EB1ng \u1EE9ng d\u1EE5ng kh\xE1c." : "Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c \u0111o\u1EA1n video n\xE0y.");
    };
  }
  $view.querySelector(".pb").addEventListener("click", () => {
    for (const v of [...vids, liveV]) {
      if (v.dataset.unlocked || !v.paused || swap && swap.v === v) continue;
      v.dataset.unlocked = "1";
      v.play().catch(() => {
      });
      v.pause();
    }
  }, true);
  $("pb-play").onclick = () => {
    if (live) liveV.paused ? playVideo(liveV) : liveV.pause();
    else if (waitingLive || cur < 0) seek(pos != null ? pos : day0(), true);
    else if (swap) swap.play = !swap.play;
    else if (video.paused) playVideo();
    else video.pause();
  };
  let dlFile = null;
  $("pb-dl").onclick = async (e) => {
    const a = e.currentTarget, url = a.href;
    if (!url || !navigator.canShare || !matchMedia("(pointer: coarse)").matches) return;
    e.preventDefault();
    try {
      if ((dlFile == null ? void 0 : dlFile.url) !== url) {
        toast("\u0110ang t\u1EA3i video\u2026");
        const r = await fetch(url);
        if (!r.ok) throw new Error(r.statusText);
        dlFile = { url, file: new File([await r.blob()], a.download, { type: "video/mp4" }) };
      }
      if (!navigator.canShare({ files: [dlFile.file] })) return void window.open(url, "_blank");
      await navigator.share({ files: [dlFile.file] });
    } catch (err) {
      if (err.name === "NotAllowedError") toast("\u0110\xE3 t\u1EA3i xong, b\u1EA5m n\xFAt t\u1EA3i l\u1EA7n n\u1EEFa \u0111\u1EC3 l\u01B0u.");
      else if (err.name !== "AbortError") toast(`Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c video: ${err.message}`);
    }
  };
  $("pb-snap").onclick = () => saveSnapshot(shown(), cam, live ? Date.now() / 1e3 : pos != null ? pos : Date.now() / 1e3);
  if (prevPage) $("pb-return").onclick = () => history.back();
  $("pb-back").onclick = () => seek((pos != null ? pos : day0()) - 10);
  $("pb-fwd").onclick = () => seek((pos != null ? pos : day0()) + 10);
  $("pb-speed").onclick = (e) => {
    speed = PB_SPEEDS[(PB_SPEEDS.indexOf(speed) + 1) % PB_SPEEDS.length];
    for (const v of vids) v.playbackRate = v.defaultPlaybackRate = speed;
    e.currentTarget.textContent = `${speed}\xD7`;
  };
  $("pb-zoom").onclick = (e) => {
    const i = (PB_SPANS.findIndex(([s]) => s === span) + 1) % PB_SPANS.length;
    span = PB_SPANS[i][0];
    e.currentTarget.textContent = PB_SPANS[i][1];
    draw();
  };
  $("pb-mute").onclick = () => {
    setMuted(!muted);
    try {
      localStorage.setItem("pbSound", muted ? "0" : "1");
    } catch (e) {
    }
  };
  try {
    if (localStorage.getItem("pbSound") === "1") setMuted(false);
  } catch (e) {
  }
  const pb = $("pb");
  let autoFull = false;
  const isFull = () => pb.classList.contains("immersive");
  const setFull = (on, auto = false) => {
    if (on === isFull()) return;
    autoFull = on && auto;
    pb.classList.toggle("immersive", on);
    pb.classList.remove("bare");
    document.documentElement.classList.toggle("pb-lock", on);
    setIcon($("pb-full"), on ? "shrink" : "expand");
    $("pb-full").title = on ? "Tho\xE1t to\xE0n m\xE0n h\xECnh" : "To\xE0n m\xE0n h\xECnh";
    if (on && !auto && pb.requestFullscreen && !document.fullscreenElement) {
      pb.requestFullscreen().then(() => {
        var _a, _b;
        return (_b = (_a = screen.orientation) == null ? void 0 : _a.lock) == null ? void 0 : _b.call(_a, "landscape");
      }).catch(() => {
      });
    }
    if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {
    });
    canvas.width = 0;
    requestAnimationFrame(draw);
  };
  $("pb-full").onclick = () => setFull(!isFull());
  $("pb-screen").onclick = () => {
    if (needTap && !live) playVideo();
    else if (isFull()) pb.classList.toggle("bare");
  };
  const onFsChange = () => {
    if (!document.body.contains(video)) return document.removeEventListener("fullscreenchange", onFsChange);
    if (!document.fullscreenElement && isFull() && !autoFull) setFull(false);
  };
  document.addEventListener("fullscreenchange", onFsChange);
  const landscape = matchMedia("(orientation: landscape) and (pointer: coarse) and (max-height: 600px)");
  const onTurn = () => {
    if (!document.body.contains(video)) return landscape.removeEventListener("change", onTurn);
    if (landscape.matches) setFull(true, true);
    else if (autoFull) setFull(false);
  };
  landscape.addEventListener("change", onTurn);
  if (landscape.matches) setFull(true, true);
  tl.onpointerdown = (e) => {
    if (e.target.closest("button")) return;
    tl.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, start: pos != null ? pos : day0() + 43200, moved: false };
  };
  tl.onpointermove = (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) drag.moved = true;
    if (drag.moved) {
      pos = clampDay(drag.start - dx / tl.clientWidth * span);
      draw();
    }
  };
  tl.onpointerup = (e) => {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (!d.moved) {
      const r = tl.getBoundingClientRect();
      pos = clampDay(d.start + (e.clientX - r.left - r.width / 2) / r.width * span);
    }
    seek(pos, true);
  };
  tl.onpointercancel = () => {
    drag = null;
  };
  tl.addEventListener("wheel", (e) => {
    e.preventDefault();
    const i = PB_SPANS.findIndex(([s]) => s === span) + (e.deltaY > 0 ? -1 : 1);
    if (i < 0 || i >= PB_SPANS.length) return;
    span = PB_SPANS[i][0];
    $("pb-zoom").textContent = PB_SPANS[i][1];
    draw();
  }, { passive: false });
  const changeDay = async (d) => {
    const tod = pos != null ? pos - day0() : null;
    date = d;
    await loadDay();
    if (tod != null) seek(day0() + tod, true);
    else startPoint();
  };
  const startPoint = () => {
    if (!segs.length) {
      pos = null;
      seek(day0());
      return;
    }
    seek(isToday() ? segs[segs.length - 1].t : segs[0].t, true);
  };
  $("pb-cam").onchange = async (e) => {
    cam = e.target.value;
    if (!live && recording(cam)) return changeDay(date);
    await loadDay();
    startLive();
  };
  const cal = $("pb-cal");
  let calMonth = null, calDays = { cam: null, at: 0, map: {} };
  const calData = async () => {
    if (calDays.cam !== cam || Date.now() - calDays.at > 6e4) {
      const list = recording(cam) ? await api(`/api/recordings/${encodeURIComponent(cam)}/days`).catch(() => []) : [];
      calDays = { cam, at: Date.now(), map: Object.fromEntries(list.map((d) => [d.date, d])) };
    }
    return calDays.map;
  };
  const closeCal = () => {
    cal.hidden = true;
    document.removeEventListener("pointerdown", calOutside, true);
  };
  const calOutside = (e) => {
    if (!cal.contains(e.target) && !$("pb-date").contains(e.target)) closeCal();
  };
  async function renderCal() {
    const map = await calData();
    const [y, m] = calMonth;
    const first = new Date(y, m, 1), today = isoDate(/* @__PURE__ */ new Date());
    const lead = (first.getDay() + 6) % 7;
    const n = new Date(y, m + 1, 0).getDate();
    const cells = Array.from({ length: lead }, () => `<span></span>`);
    for (let d = 1; d <= n; d++) {
      const iso = `${y}-${pad(m + 1)}-${pad(d)}`, info = map[iso];
      const cls = [info ? "has" : "none", iso === date ? "sel" : "", iso === today ? "today" : ""].filter(Boolean).join(" ");
      const tip = info ? `${info.files} ph\xFAt video${info.s3 ? `, ${info.s3} ph\xFAt tr\xEAn S3` : ""}` : "Kh\xF4ng c\xF3 video";
      cells.push(`<button type="button" class="${cls}" data-date="${iso}" title="${tip}" ${iso > today ? "disabled" : ""}>${d}${(info == null ? void 0 : info.s3) ? `<i class="s3"></i>` : ""}</button>`);
    }
    const thisMonth = y === (/* @__PURE__ */ new Date()).getFullYear() && m === (/* @__PURE__ */ new Date()).getMonth();
    cal.innerHTML = `
      <div class="pb-cal-head">
        <button type="button" data-step="-1" aria-label="Th\xE1ng tr\u01B0\u1EDBc">${icon("left")}</button>
        <b>Th\xE1ng ${m + 1}/${y}</b>
        <button type="button" data-step="1" aria-label="Th\xE1ng sau" ${thisMonth ? "disabled" : ""}>${icon("right")}</button>
      </div>
      <div class="pb-cal-grid">${["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((w) => `<small>${w}</small>`).join("")}${cells.join("")}</div>
      <div class="pb-cal-foot"><span><i class="dot"></i>C\xF3 video <i class="dot s3"></i>C\xF3 tr\xEAn S3</span><button type="button" data-today>H\xF4m nay</button></div>`;
  }
  cal.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.dataset.step) {
      const d2 = new Date(calMonth[0], calMonth[1] + Number(b.dataset.step), 1);
      calMonth = [d2.getFullYear(), d2.getMonth()];
      return renderCal();
    }
    const d = b.dataset.today != null ? isoDate(/* @__PURE__ */ new Date()) : b.dataset.date;
    closeCal();
    if (d && d !== date) {
      pos = null;
      changeDay(d);
    }
  };
  cal.onkeydown = (e) => {
    if (e.key === "Escape") {
      closeCal();
      $("pb-date").focus();
    }
  };
  $("pb-date").onclick = async () => {
    var _a;
    if (!cal.hidden) return closeCal();
    const d = /* @__PURE__ */ new Date(`${date}T12:00:00`);
    calMonth = [d.getFullYear(), d.getMonth()];
    calDays.at = 0;
    cal.innerHTML = `<p class="hint" style="margin:8px">\u0110ang t\u1EA3i\u2026</p>`;
    cal.hidden = false;
    document.addEventListener("pointerdown", calOutside, true);
    await renderCal();
    (_a = cal.querySelector("button.sel, button.today")) == null ? void 0 : _a.focus({ preventScroll: true });
  };
  $("pb-prev").onclick = () => {
    pos = null;
    changeDay(shiftDate(date, -1));
  };
  $("pb-next").onclick = () => {
    pos = null;
    changeDay(shiftDate(date, 1));
  };
  const onKey = (e) => {
    if (!document.body.contains(video)) return document.removeEventListener("keydown", onKey);
    if (e.target.closest("input, select, textarea, .pb-cal") || $modal.open) return;
    if (e.key === "Escape" && isFull()) setFull(false);
    else if (e.key === " ") {
      e.preventDefault();
      $("pb-play").click();
    } else if (TV) return;
    else if (e.key === "ArrowLeft") seek((pos != null ? pos : day0()) - 10);
    else if (e.key === "ArrowRight") seek((pos != null ? pos : day0()) + 10);
  };
  document.addEventListener("keydown", onKey);
  const onResize = () => {
    if (!document.body.contains(video)) return window.removeEventListener("resize", onResize);
    canvas.width = 0;
    draw();
  };
  window.addEventListener("resize", onResize);
  async function refresh() {
    if (!ongoing() && waitingLive && !drag) {
      waitingLive = false;
      return nextDay();
    }
    if (!ongoing() || drag) return;
    const day = date, id = cam;
    const fresh = await api(`/api/recordings/${encodeURIComponent(cam)}/${date}`, { quiet: true }).catch(() => null);
    if (!fresh || date !== day || cam !== id) return;
    const playingFile = cur >= 0 ? segs[cur].f : null;
    segs = fresh;
    if (playingFile) cur = segs.findIndex((s) => s.f === playingFile);
    if (`${date}|${segs.length}|${segs.filter((s) => s.th).length}` !== listSig) renderList();
    if (!waitingLive) return draw();
    const next = segs.findIndex((s) => s.t + s.d > pos && (cur < 0 || s.t > segs[cur].t));
    if (next >= 0) seek(Math.max(pos, segs[next].t), true);
  }
  let tick = 0;
  refreshTimer = setInterval(() => {
    if (++tick % 5 === 0 || waitingLive) refresh();
  }, 4e3);
  async function startLive() {
    stopLive();
    clearTimeout(swapTimer);
    swap = null;
    video.pause();
    waitingLive = false;
    if (!isToday()) {
      date = isoDate(/* @__PURE__ */ new Date());
      await loadDay();
    }
    const L = live = {};
    $("pb-screen").classList.add("live");
    $("pb-live").classList.add("on");
    for (const id of ["pb-back", "pb-fwd", "pb-speed"]) $(id).disabled = true;
    $("pb-dl").removeAttribute("href");
    liveV.muted = muted;
    L.player = playLive(liveV, cam, { onMsg: showMsg, play: playVideo });
    pos = Date.now() / 1e3;
    draw();
    markCurrent();
    liveTimer = setInterval(() => {
      if (!document.body.contains(liveV)) return stopLive();
      if (document.hidden) stopTalk();
      if (!drag) {
        pos = Date.now() / 1e3;
        draw();
      }
    }, 1e3);
    checkTalk(L);
  }
  function stopLive() {
    var _a, _b, _c;
    if (!live) return;
    const L = live;
    live = null;
    clearInterval(liveTimer);
    L.player.stop();
    if (!document.body.contains(liveV)) {
      const T = talk;
      talk = null;
      if (T) {
        (_a = T.ws) == null ? void 0 : _a.close();
        (_b = T.stream) == null ? void 0 : _b.getTracks().forEach((t) => t.stop());
        (_c = T.ctx) == null ? void 0 : _c.close();
      }
      return;
    }
    stopTalk();
    $("pb-talk").hidden = true;
    $("pb-screen").classList.remove("live");
    $("pb-live").classList.remove("on");
    for (const id of ["pb-back", "pb-fwd", "pb-speed"]) $(id).disabled = false;
    if (cur >= 0) $("pb-dl").href = fileUrl(segs[cur]);
    showMsg("");
    syncPlayBtn();
  }
  liveV.onplay = liveV.onpause = () => {
    if (live) syncPlayBtn();
  };
  leavePage = () => {
    stopLive();
    stopChain();
  };
  let talk = null;
  async function checkTalk(L) {
    var _a, _b;
    if (!((_a = navigator.mediaDevices) == null ? void 0 : _a.getUserMedia) || !window.WebSocket) return;
    if (!((_b = cameras.find((c) => c.id === cam)) == null ? void 0 : _b.talk_enabled)) return;
    for (let i = 0; i < 6 && live === L; i++) {
      const r = await api(`/api/live/${encodeURIComponent(cam)}/talk`, { quiet: true }).catch(() => null);
      if (live !== L) return;
      if (r == null ? void 0 : r.ok) {
        $("pb-talk").hidden = false;
        return;
      }
      await new Promise((res) => setTimeout(res, 2500));
    }
  }
  const setTalkBtn = (state) => {
    const b = $("pb-talk");
    b.classList.toggle("wait", state === "wait");
    b.classList.toggle("on", state === "on");
    b.title = state === "off" ? "N\xF3i qua loa camera" : "T\u1EAFt micro";
  };
  async function startTalk() {
    var _a;
    const T = talk = { unmute: !muted };
    setTalkBtn("wait");
    setMuted(true);
    try {
      T.stream = await navigator.mediaDevices.getUserMedia(
        { audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }
      );
    } catch (e) {
      if (talk === T) {
        stopTalk();
        toast("Kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c micro: cho ph\xE9p trang n\xE0y d\xF9ng micro r\u1ED3i th\u1EED l\u1EA1i.");
      }
      return;
    }
    if (talk !== T) return T.stream.getTracks().forEach((t) => t.stop());
    const ctx = T.ctx = new (window.AudioContext || window.webkitAudioContext)();
    (_a = ctx.resume) == null ? void 0 : _a.call(ctx);
    const proc = ctx.createScriptProcessor(2048, 1, 1), sink = ctx.createGain();
    sink.gain.value = 0;
    ctx.createMediaStreamSource(T.stream).connect(proc);
    proc.connect(sink);
    sink.connect(ctx.destination);
    const step = ctx.sampleRate / 16e3;
    let at = 0;
    proc.onaudioprocess = (e) => {
      var _a2;
      const x = e.inputBuffer.getChannelData(0);
      const out = new Int16Array(Math.ceil(x.length / step) + 1);
      let n = 0;
      for (; at < x.length; at += step) {
        const a = Math.floor(at), b = Math.max(a + 1, Math.min(x.length, Math.floor(at + step)));
        let s = 0;
        for (let i = a; i < b; i++) s += x[i];
        out[n++] = Math.max(-1, Math.min(1, s / (b - a))) * 32767;
      }
      at -= x.length;
      if (((_a2 = T.ws) == null ? void 0 : _a2.readyState) === WebSocket.OPEN) T.ws.send(out.slice(0, n));
    };
    const ws = T.ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/api/talk/${encodeURIComponent(cam)}`);
    ws.onmessage = (e) => {
      let m = {};
      try {
        m = JSON.parse(e.data);
      } catch (e2) {
      }
      if (talk !== T) return;
      if (m.type === "ready") {
        setTalkBtn("on");
        toast("\u0110ang n\xF3i qua loa camera. B\u1EA5m n\xFAt micro l\u1EA7n n\u1EEFa \u0111\u1EC3 t\u1EAFt.");
      } else if (m.type === "error") {
        stopTalk();
        toast(m.msg);
      }
    };
    ws.onclose = () => {
      if (talk === T) {
        stopTalk();
        toast("\u0110\xE3 ng\u1EAFt n\xF3i qua loa camera.");
      }
    };
  }
  function stopTalk() {
    var _a, _b, _c;
    const T = talk;
    if (!T) return;
    talk = null;
    (_a = T.ws) == null ? void 0 : _a.close();
    (_b = T.stream) == null ? void 0 : _b.getTracks().forEach((t) => t.stop());
    (_c = T.ctx) == null ? void 0 : _c.close();
    if (T.unmute) setMuted(false);
    setTalkBtn("off");
  }
  $("pb-talk").onclick = () => talk ? stopTalk() : startTalk();
  $("pb-live").onclick = () => {
    if (!live) return startLive();
    if (!recording(cam)) return;
    stopLive();
    startPoint();
  };
  await loadDay();
  if (p.live || !recording(cam)) startLive();
  else if (pos != null) seek(pos, true);
  else startPoint();
}
function playHls(v, cam, say, getMsg, onLost, onPlaying, play) {
  let stopped = false, closed = false;
  const ac = new AbortController();
  const lost = () => {
    if (!stopped && !closed) {
      closed = true;
      onLost(false);
    }
  };
  v.addEventListener("playing", () => {
    if (!stopped) {
      say("");
      onPlaying();
    }
  }, { signal: ac.signal });
  v.addEventListener("error", lost, { signal: ac.signal });
  v.addEventListener("ended", lost, { signal: ac.signal });
  say("\u0110ang k\u1EBFt n\u1ED1i camera\u2026");
  api(`/api/live/${encodeURIComponent(cam)}/hls`).then(({ url }) => {
    if (stopped) return;
    v.src = url;
    play(v);
  }).catch((e) => {
    if (!stopped) {
      say(e.message);
      lost();
    }
  });
  return {
    ok: () => !closed && !getMsg(),
    stop() {
      stopped = true;
      ac.abort();
      v.pause();
      v.removeAttribute("src");
      v.load();
    }
  };
}
function saveSnapshot(v, cam, t = Date.now() / 1e3) {
  var _a;
  if (!v || !v.videoWidth || v.readyState < 2) return toast("Ch\u01B0a c\xF3 h\xECnh \u0111\u1EC3 ch\u1EE5p.");
  const w = v.videoWidth, h = v.videoHeight;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  g.drawImage(v, 0, 0, w, h);
  const name = ((_a = cameras.find((x) => x.id === cam)) == null ? void 0 : _a.name) || cam;
  const label = `${name} \xB7 ${fmtTimeSec(t)} ${fmtDate(t)}`;
  const fs = Math.max(14, Math.round(h / 32)), padX = Math.round(fs * 0.6);
  g.font = `600 ${fs}px system-ui, -apple-system, sans-serif`;
  const tw = g.measureText(label).width;
  g.fillStyle = "rgba(0,0,0,.55)";
  g.fillRect(0, h - fs * 1.8, tw + padX * 2, fs * 1.8);
  g.fillStyle = "#fff";
  g.textBaseline = "middle";
  g.fillText(label, padX, h - fs * 0.9);
  const d = new Date(t * 1e3);
  const fname = `${cam}_${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}.jpg`;
  let blob;
  try {
    const bin = atob(c.toDataURL("image/jpeg", 0.92).split(",")[1]);
    const buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    blob = new Blob([buf], { type: "image/jpeg" });
  } catch (err) {
    return toast(`Kh\xF4ng ch\u1EE5p \u0111\u01B0\u1EE3c: ${err.message}`);
  }
  const flash = v.parentElement;
  flash == null ? void 0 : flash.classList.remove("snap-flash");
  void (flash == null ? void 0 : flash.offsetWidth);
  flash == null ? void 0 : flash.classList.add("snap-flash");
  const file = new File([blob], fname, { type: "image/jpeg" });
  if (navigator.canShare && matchMedia("(pointer: coarse)").matches && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file] }).catch((err) => {
      if (err.name !== "AbortError") download();
    });
    return;
  }
  download();
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
    toast("\u0110\xE3 l\u01B0u \u1EA3nh ch\u1EE5p.");
  }
}
const LIVE_WAIT = [8, 12, 18, 25];
let liveOpened = 0;
function playLive(v, cam, opts = {}) {
  const onMsg = opts.onMsg || (() => {
  });
  let cur = null, timer = null, stopped = false, tries = 0, slow = 0;
  const connect = () => {
    timer = null;
    cur = playLiveOnce(v, cam, { ...opts, onMsg, wait: LIVE_WAIT[Math.min(slow, LIVE_WAIT.length - 1)] }, (fatal, hung) => {
      if (stopped || fatal || timer) return;
      cur.stop();
      if (hung) {
        slow++;
        onMsg("M\u1EA1ng ch\u1EADm, \u0111ang th\u1EED k\u1EBFt n\u1ED1i l\u1EA1i\u2026");
        timer = setTimeout(connect, 300);
        return;
      }
      onMsg("M\u1EA5t k\u1EBFt n\u1ED1i v\u1EDBi camera, \u0111ang k\u1EBFt n\u1ED1i l\u1EA1i\u2026");
      timer = setTimeout(connect, Math.min(30, 2 ** tries++) * 1e3);
    }, () => {
      tries = slow = 0;
    });
  };
  connect();
  return {
    ok: () => !timer && cur.ok(),
    stop() {
      stopped = true;
      clearTimeout(timer);
      cur.stop();
    }
  };
}
function playLiveOnce(v, cam, { onMsg = () => {
}, play, quality = "", wait = 25 }, onLost, onPlaying) {
  const MS = window.ManagedMediaSource || window.MediaSource;
  let msg = "";
  const say = (t) => {
    msg = t;
    onMsg(t);
  };
  play = play || ((x) => x.play().catch(() => {
    if (!x.muted) {
      x.muted = true;
      x.play().catch(() => {
      });
    }
  }));
  if (!MS) {
    if (v.canPlayType("application/vnd.apple.mpegurl")) return playHls(v, cam, say, () => msg, onLost, onPlaying, play);
    say("Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng xem tr\u1EF1c ti\u1EBFp \u0111\u01B0\u1EE3c.");
    return { stop() {
    }, ok: () => false };
  }
  const CALM_MS = 12e4;
  const ms = new MS(), L = { sb: null, ws: null, queue: [], stopped: false, playing: false, target: 1, fast: false, fatal: false, calm: 0 };
  const ac = new AbortController();
  v.addEventListener("waiting", () => {
    if (!L.playing || skipGap()) return;
    L.target = Math.min(3, L.target + 0.5);
    L.calm = performance.now();
  }, { signal: ac.signal });
  function skipGap() {
    const b = v.buffered, t = v.currentTime;
    for (let i = 0; i < b.length - 1; i++) {
      if (t >= b.end(i) - 0.15 && t < b.start(i + 1)) {
        v.currentTime = b.start(i + 1) + 0.01;
        return true;
      }
    }
    return false;
  }
  say("\u0110ang k\u1EBFt n\u1ED1i camera\u2026");
  ms.addEventListener("sourceopen", () => {
    if (L.stopped) return;
    const ws = L.ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/api/live/${encodeURIComponent(cam)}${quality ? `?q=${quality}` : ""}`);
    ws.binaryType = "arraybuffer";
    let t0 = performance.now(), opened = false;
    L.guard = setInterval(() => {
      const from = opened ? t0 : Math.max(t0, liveOpened);
      if (performance.now() - from < (opened ? 30 : wait) * 1e3) return;
      clearInterval(L.guard);
      onLost(false, true);
    }, 500);
    ws.onopen = () => {
      opened = true;
      t0 = liveOpened = performance.now();
    };
    ws.onmessage = (e) => {
      clearInterval(L.guard);
      if (L.stopped) return;
      if (typeof e.data !== "string") {
        L.queue.push(e.data);
        return feed();
      }
      const m = JSON.parse(e.data);
      if (m.type === "error") return say(m.msg);
      if (!MS.isTypeSupported(m.mime)) {
        L.fatal = true;
        ws.close();
        return say("Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng ph\xE1t \u0111\u01B0\u1EE3c lu\u1ED3ng camera (H.265). D\xF9ng Safari ho\u1EB7c Chrome / Edge m\u1EDBi.");
      }
      L.sb = ms.addSourceBuffer(m.mime);
      L.sb.addEventListener("updateend", feed);
    };
    ws.onclose = (e) => {
      clearInterval(L.guard);
      L.closed = true;
      if (!L.stopped) onLost(L.fatal || e.code === 4401);
    };
  }, { once: true });
  if (window.ManagedMediaSource) {
    v.disableRemotePlayback = true;
    v.srcObject = ms;
  } else v.src = URL.createObjectURL(ms);
  v.playbackRate = 1;
  function feed() {
    var _a;
    const sb = L.sb;
    if (L.stopped || !sb) return;
    if (L.playing) skipGap();
    if (sb.updating) return;
    if (L.queue.length) {
      const data = new Uint8Array(L.queue.reduce((n, b) => n + b.byteLength, 0));
      let o = 0;
      for (const b of L.queue) {
        data.set(new Uint8Array(b), o);
        o += b.byteLength;
      }
      L.queue = [];
      try {
        sb.appendBuffer(data);
      } catch (e) {
        say("L\u1ED7i ph\xE1t lu\u1ED3ng tr\u1EF1c ti\u1EBFp.");
        (_a = L.ws) == null ? void 0 : _a.close();
      }
      return;
    }
    if (!sb.buffered.length) return;
    const start = sb.buffered.start(0), end = sb.buffered.end(sb.buffered.length - 1);
    if (end - start > 30) return sb.remove(start, end - 10);
    const lag = end - v.currentTime;
    if (L.playing && L.target > 1 && performance.now() - L.calm > CALM_MS) {
      L.target = Math.max(1, L.target - 0.25);
      L.calm = performance.now();
    }
    if (!L.playing || v.currentTime < start || lag > L.target + 3) v.currentTime = Math.max(start, end - L.target);
    if (L.fast ? lag < L.target + 0.3 : lag > L.target + 1) {
      L.fast = !L.fast;
      v.playbackRate = L.fast ? 1.05 : 1;
    }
    if (!L.playing) {
      L.playing = true;
      L.calm = performance.now();
      say("");
      onPlaying();
      play(v);
    }
  }
  return {
    ok: () => !L.closed && !msg,
    // đang phát / đang kết nối bình thường
    stop() {
      var _a;
      if (L.stopped) return;
      L.stopped = true;
      clearInterval(L.guard);
      ac.abort();
      try {
        (_a = L.ws) == null ? void 0 : _a.close();
      } catch (e) {
      }
      v.pause();
      v.removeAttribute("src");
      v.srcObject = null;
      v.load();
    }
  };
}
async function viewLive() {
  if (!cameras.length) {
    $view.innerHTML = `${pageHead("Xem")}<div class="empty">Ch\u01B0a c\xF3 camera n\xE0o. Th\xEAm camera \u1EDF trang <a href="#/cameras">Camera</a>.</div>`;
    return;
  }
  const canFull = !!document.documentElement.requestFullscreen;
  const LAYOUTS = { 2: [2, 1], 4: [2, 2], 6: [3, 2] };
  let layout = 0;
  try {
    layout = Number(localStorage.getItem("liveLayout")) || 0;
  } catch (e) {
  }
  if (!LAYOUTS[layout]) layout = 0;
  let page = 0;
  $view.innerHTML = `
    ${pageHead("Xem", `
      ${cameras.length > 2 ? `<div class="live-layout" role="group" aria-label="B\u1ED1 c\u1EE5c">${[[0, "T\u1EF1 \u0111\u1ED9ng"], [2, "2"], [4, "4"], [6, "6"]].map(([n, t]) => `<button type="button" data-layout="${n}"${n ? ` aria-label="${n} camera"` : ""}>${t}</button>`).join("")}</div>` : ""}
      <span class="live-pages" hidden><button type="button" class="icon-btn" data-page="-1" aria-label="Trang tr\u01B0\u1EDBc">${icon("left")}</button><span></span><button type="button" class="icon-btn" data-page="1" aria-label="Trang sau">${icon("right")}</button></span>
      ${cameras.length > 1 && !(me == null ? void 0 : me.open) && !TV ? `<button type="button" class="icon-btn" id="live-sort" title="S\u1EAFp x\u1EBFp camera" aria-label="S\u1EAFp x\u1EBFp camera">${icon("sort")}</button>` : ""}
      ${APP ? `<button type="button" id="live-pip">${icon("pip")}<span>Thu nh\u1ECF g\xF3c m\xE0n h\xECnh</span></button>` : ""}
      ${canFull || APP ? `<button type="button" class="${TV ? "" : "icon-btn"}" id="live-full" title="To\xE0n m\xE0n h\xECnh" aria-label="To\xE0n m\xE0n h\xECnh">${icon("expand")}${TV ? "<span>To\xE0n m\xE0n h\xECnh</span>" : ""}</button>` : ""}
      <button type="button" class="primary" id="live-all"></button>`)}
    <div class="live-grid">${cameras.map((c) => `
      <article class="live-tile" data-cam="${esc(c.id)}"${TV ? ` tabindex="0" aria-label="${esc(c.name)}"` : ""}>
        <video playsinline muted></video>
        ${ONE_VIDEO ? `<img class="live-still" alt="" hidden>` : ""}
        <div class="live-msg"></div>
        <span class="live-age"></span>
        <footer>
          <div class="live-name"><b>${esc(c.name)}</b>${c.location ? `<small>${esc(c.location)}</small>` : ""}</div>
          <button type="button" class="live-sound" aria-label="B\u1EADt / t\u1EAFt ti\u1EBFng ${esc(c.name)}" title="Ti\u1EBFng"${TV ? ` tabindex="-1"` : ""}>${icon("mute")}</button>
          <button type="button" class="live-snap" aria-label="Ch\u1EE5p \u1EA3nh ${esc(c.name)}" title="Ch\u1EE5p \u1EA3nh"${TV ? ` tabindex="-1"` : ""}>${icon("photo")}</button>
          <button type="button" class="live-stop" aria-label="D\u1EEBng ${esc(c.name)}" title="D\u1EEBng"${TV ? ` tabindex="-1"` : ""}>${icon("stop")}</button>
          <button type="button" class="live-play" aria-label="Xem tr\u1EF1c ti\u1EBFp ${esc(c.name)}" title="Ph\xE1t t\u1EA1i ch\u1ED7"${TV ? ` tabindex="-1"` : ""}>${icon("play")}</button>
          <a class="live-open" href="#/playback?camera=${encodeURIComponent(c.id)}&live=1" aria-label="M\u1EDF ${esc(c.name)}" title="M\u1EDF camera, xem l\u1EA1i"${TV ? ` tabindex="-1"` : ""}>${icon("open")}</a>
        </footer>
      </article>`).join("")}</div>`;
  const grid = $view.querySelector(".live-grid");
  const tiles = [...grid.querySelectorAll(".live-tile")];
  const players = /* @__PURE__ */ new Map();
  const allBtn = document.getElementById("live-all");
  const fullBtn = document.getElementById("live-full");
  const pagesBox = $view.querySelector(".live-pages");
  let zoomed = null;
  let wake = null;
  const keepAwake = async () => {
    if (!TV || wake || !players.size || document.hidden || !navigator.wakeLock) return;
    try {
      wake = await navigator.wakeLock.request("screen");
      wake.onrelease = () => wake = null;
    } catch (e) {
    }
  };
  const syncAll = () => {
    setIcon(allBtn, players.size ? "stop" : "play", players.size ? "D\u1EEBng t\u1EA5t c\u1EA3" : "Ph\xE1t t\u1EA5t c\u1EA3");
    if (players.size) keepAwake();
    else wake == null ? void 0 : wake.release().catch(() => {
    });
  };
  syncAll();
  const setSound = (tile) => tiles.forEach((t) => {
    const has = t === tile;
    t.classList.toggle("sound", has);
    setIcon(t.querySelector(".live-sound"), has ? "sound" : "mute");
    t.querySelector("video").muted = !has;
  });
  const start = (tile) => {
    var _a;
    if (ONE_VIDEO) {
      [...players.keys()].forEach((t) => {
        if (t !== tile) {
          players.get(t).stop();
          players.delete(t);
          t.classList.remove("video-on");
          t.querySelector(".live-msg").textContent = "";
        }
      });
      tile.classList.remove("video-on");
    }
    (_a = players.get(tile)) == null ? void 0 : _a.stop();
    const v = tile.querySelector("video"), box = tile.querySelector(".live-msg");
    v.muted = !tile.classList.contains("sound");
    tile.classList.add("playing");
    players.set(tile, playLive(v, tile.dataset.cam, {
      onMsg: (t) => box.textContent = t
    }));
    syncAll();
  };
  const stop = (tile) => {
    var _a;
    (_a = players.get(tile)) == null ? void 0 : _a.stop();
    players.delete(tile);
    tile.classList.remove("playing", "sound");
    tile.querySelector(".live-msg").textContent = "";
    setIcon(tile.querySelector(".live-sound"), "mute");
    if (zoomed === tile) zoom(null);
    syncAll();
  };
  const appFullOn = () => APP && document.documentElement.classList.contains("app-full");
  const isFull = () => document.fullscreenElement === grid || appFullOn();
  const narrow = () => !isFull() && innerWidth < 760 && innerHeight > innerWidth;
  const lay = () => narrow() ? 0 : layout;
  const pages = () => lay() ? Math.ceil(tiles.length / lay()) : 1;
  const onPage = () => lay() ? tiles.slice(page * lay(), page * lay() + lay()) : tiles;
  const fit = () => {
    if (!document.body.contains(grid)) return;
    const full = isFull();
    grid.classList.toggle("compact", full || TV);
    const shown = zoomed ? [zoomed] : onPage();
    tiles.forEach((t) => t.classList.toggle("off", !shown.includes(t)));
    if (narrow() && !zoomed) {
      grid.style.gridTemplateColumns = grid.style.gridAutoRows = "";
      return;
    }
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
    const W = grid.clientWidth;
    const H = full ? grid.clientHeight : innerHeight - (grid.getBoundingClientRect().top + window.scrollY) - (parseFloat(getComputedStyle($view).paddingBottom) || 0);
    const size = (cols, rows) => Math.min((W - gap * (cols - 1)) / cols, (H - gap * (rows - 1)) / rows * 16 / 9);
    let best = { w: 0, cols: 1 };
    if (zoomed) best = { w: size(1, 1), cols: 1 };
    else if (lay()) best = { w: size(...LAYOUTS[lay()]), cols: LAYOUTS[lay()][0] };
    else for (let cols = 1; cols <= shown.length; cols++) {
      const w2 = size(cols, Math.ceil(shown.length / cols));
      if (w2 > best.w + 0.5) best = { w: w2, cols };
    }
    if (best.w < 150) {
      grid.style.gridTemplateColumns = grid.style.gridAutoRows = "";
      return;
    }
    const w = Math.floor(best.w);
    grid.style.gridTemplateColumns = `repeat(${best.cols}, ${w}px)`;
    grid.style.gridAutoRows = `${Math.floor(w * 9 / 16)}px`;
  };
  const anyPlaying = () => TV || players.size > 0;
  const show = () => {
    if (page >= pages()) page = 0;
    const was = anyPlaying();
    const shown = onPage();
    tiles.forEach((t) => {
      if (!shown.includes(t) && players.has(t)) stop(t);
    });
    if (was && ONE_VIDEO) {
      if (!shown.some((t) => players.has(t))) start(shown.includes(document.activeElement) ? document.activeElement : shown[0]);
      shown.forEach((t) => t.classList.add("playing"));
    } else if (was) shown.forEach((t) => {
      if (!players.has(t)) start(t);
    });
    $view.querySelectorAll("[data-layout]").forEach((b) => b.classList.toggle("on", Number(b.dataset.layout) === layout));
    pagesBox.hidden = pages() < 2;
    pagesBox.querySelector("span").textContent = `${page + 1}/${pages()}`;
    fit();
  };
  const goPage = (d) => {
    var _a;
    if (pages() < 2 || zoomed) return false;
    page = (page + d + pages()) % pages();
    show();
    (_a = onPage()[d > 0 ? 0 : onPage().length - 1]) == null ? void 0 : _a.focus({ preventScroll: true });
    toast(`Trang ${page + 1}/${pages()}`);
    return true;
  };
  $view.querySelectorAll("[data-layout]").forEach((b) => b.onclick = () => {
    layout = Number(b.dataset.layout);
    page = 0;
    try {
      localStorage.setItem("liveLayout", String(layout));
    } catch (e) {
    }
    show();
  });
  pagesBox.querySelectorAll("[data-page]").forEach((b) => b.onclick = () => goPage(Number(b.dataset.page)));
  spatialEdge = (dir) => {
    if (!tiles.includes(document.activeElement)) return;
    goPage(dir === "ArrowRight" || dir === "ArrowDown" ? 1 : -1);
  };
  const zoom = (tile) => {
    var _a;
    if (zoomed === tile) return;
    const was = zoomed;
    zoomed = tile;
    grid.classList.toggle("zoomed", !!tile);
    tiles.forEach((t) => t.classList.toggle("zoom", t === tile));
    if (tile) {
      if (!players.has(tile)) start(tile);
      setSound(tile);
      if (!was) history.pushState({ liveZoom: true }, "");
      tile.focus({ preventScroll: true });
      if (APP) toast("OK: thu nh\u1ECF camera n\xE0y v\xE0o g\xF3c m\xE0n h\xECnh \xB7 Quay l\u1EA1i: v\u1EC1 l\u01B0\u1EDBi");
    } else {
      if (TV) setSound(null);
      if ((_a = history.state) == null ? void 0 : _a.liveZoom) history.back();
      was == null ? void 0 : was.focus({ preventScroll: true });
    }
    fit();
  };
  const onPop = () => {
    var _a, _b, _c;
    if (zoomed && !((_a = history.state) == null ? void 0 : _a.liveZoom)) zoom(null);
    if (appFullOn() && !((_b = history.state) == null ? void 0 : _b.appFull) && !((_c = history.state) == null ? void 0 : _c.liveZoom)) appFull(false, false);
  };
  window.addEventListener("popstate", onPop);
  allBtn.onclick = () => players.size ? tiles.forEach(stop) : onPage().forEach(start);
  const appFull = (on, push = true) => {
    var _a;
    document.documentElement.classList.toggle("app-full", on);
    try {
      localStorage.setItem("appFull", on ? "1" : "");
    } catch (e) {
    }
    if (on && push) history.pushState({ appFull: true }, "");
    if (on) toast("B\u1EA5m Quay l\u1EA1i \u0111\u1EC3 tho\xE1t to\xE0n m\xE0n h\xECnh");
    fit();
    requestAnimationFrame(fit);
    if (TV && !grid.contains(document.activeElement)) (_a = zoomed || lastTile || onPage()[0]) == null ? void 0 : _a.focus({ preventScroll: true });
  };
  if (fullBtn) fullBtn.onclick = () => APP ? appFull(true) : (document.fullscreenElement ? document.exitFullscreen() : grid.requestFullscreen()).catch(() => {
  });
  const onFull = () => {
    var _a;
    if (fullBtn) setIcon(fullBtn, document.fullscreenElement ? "shrink" : "expand", TV ? document.fullscreenElement ? "Tho\xE1t to\xE0n m\xE0n h\xECnh" : "To\xE0n m\xE0n h\xECnh" : "");
    fit();
    if (TV && isFull() && !grid.contains(document.activeElement)) (_a = zoomed || onPage()[0]) == null ? void 0 : _a.focus({ preventScroll: true });
  };
  document.addEventListener("fullscreenchange", onFull);
  const sortBtn = document.getElementById("live-sort");
  if (sortBtn) sortBtn.onclick = openCameraOrder;
  let lastTile = null;
  const curCam = () => {
    var _a;
    return ((_a = zoomed || lastTile || onPage()[0]) == null ? void 0 : _a.dataset.cam) || "";
  };
  const report = () => APP && appCall("current", curCam());
  const pipBtn = document.getElementById("live-pip");
  if (pipBtn) pipBtn.onclick = () => appCall("pip", curCam());
  if (APP) grid.addEventListener("focusin", (e) => {
    const t = e.target.closest(".live-tile");
    if (t) {
      lastTile = t;
      report();
    }
  });
  tiles.forEach((tile) => {
    tile.querySelector(".live-play").onclick = () => start(tile);
    tile.querySelector(".live-sound").onclick = () => setSound(tile.classList.contains("sound") ? null : tile);
    tile.querySelector(".live-stop").onclick = (e) => {
      e.stopPropagation();
      stop(tile);
    };
    tile.querySelector(".live-snap").onclick = (e) => {
      e.stopPropagation();
      saveSnapshot(tile.querySelector("video"), tile.dataset.cam);
    };
    tile.onclick = (e) => {
      if (e.target.closest("a, button")) return;
      if (APP && zoomed === tile) return appCall("pip", tile.dataset.cam);
      if (TV) return zoom(zoomed === tile ? null : tile);
      if (!players.has(tile)) return start(tile);
      if (!players.get(tile).ok()) return start(tile);
      setSound(tile.classList.contains("sound") ? null : tile);
    };
    tile.ondblclick = (e) => {
      if (TV || e.target.closest("a, button")) return;
      zoom(zoomed === tile ? null : tile);
    };
    tile.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (APP && zoomed === tile) return appCall("pip", tile.dataset.cam);
        zoom(zoomed === tile ? null : tile);
      }
    };
  });
  let pick = 0, stillTimer = 0;
  if (ONE_VIDEO) {
    allBtn.hidden = true;
    tiles.forEach((tile) => {
      const v = tile.querySelector("video"), im = tile.querySelector(".live-still");
      v.addEventListener("timeupdate", () => {
        if (v.currentTime > 0 && !v.paused && players.has(tile)) tile.classList.add("video-on");
      });
      im.onload = () => {
        im.hidden = false;
        im.busy = 0;
      };
      im.onerror = () => {
        im.busy = 0;
      };
    });
    grid.addEventListener("focusin", (e) => {
      const tile = e.target.closest(".live-tile");
      clearTimeout(pick);
      if (tile && !zoomed && !players.has(tile)) pick = setTimeout(() => {
        if (!zoomed && !document.hidden) start(tile);
      }, 600);
    });
    const loadStills = () => {
      if (document.hidden || zoomed) return;
      onPage().forEach((tile) => {
        const im = tile.querySelector(".live-still"), now = Date.now();
        if (tile.classList.contains("video-on") || im.busy && now - im.busy < 15e3) return;
        im.busy = now;
        im.src = `/api/live/${encodeURIComponent(tile.dataset.cam)}/still?t=${now}`;
      });
    };
    stillTimer = setInterval(loadStills, 1500);
    loadStills();
  }
  let idleTimer = 0;
  if (TV) grid.classList.add("idle");
  const navActive = () => {
    grid.classList.remove("idle");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => grid.classList.add("idle"), 4e3);
  };
  const onKey = (e) => {
    if (e.key.startsWith("Arrow")) navActive();
    if ($modal.open) return;
    if (zoomed && ["Escape", "Backspace", "GoBack", "BrowserBack"].includes(e.key)) {
      e.preventDefault();
      zoom(null);
    } else if (["PageDown", "ChannelDown", "MediaTrackNext"].includes(e.key)) {
      if (goPage(1)) e.preventDefault();
    } else if (["PageUp", "ChannelUp", "MediaTrackPrevious"].includes(e.key)) {
      if (goPage(-1)) e.preventDefault();
    }
  };
  document.addEventListener("keydown", onKey);
  const today = isoDate(/* @__PURE__ */ new Date());
  const loadPoster = async (tile) => {
    var _a;
    if (players.has(tile) || tile.classList.contains("off")) return;
    const id = encodeURIComponent(tile.dataset.cam), v = tile.querySelector("video"), age = tile.querySelector(".live-age");
    const r = await fetch(`/api/live/${id}/poster`).catch(() => null);
    if (!document.body.contains(tile)) return;
    if (r == null ? void 0 : r.ok) {
      const url = URL.createObjectURL(await r.blob()), old = tile.poster;
      const im = new Image();
      im.onload = () => {
        v.poster = tile.poster = url;
        if (old) URL.revokeObjectURL(old);
      };
      im.src = url;
      age.textContent = fmtTimeSec(Number(r.headers.get("X-At")) || Date.now() / 1e3);
      return;
    }
    if (v.poster || !((_a = cameras.find((c) => c.id === tile.dataset.cam)) == null ? void 0 : _a.record_enabled)) return;
    const segs = await api(`/api/recordings/${id}/${today}`).catch(() => []);
    const last = [...segs].reverse().find((x) => x.th);
    if (last) {
      v.poster = `/rec/${id}/${today}/${last.f.slice(0, -4)}.jpg`;
      age.textContent = fmtTime(last.t);
    }
  };
  if (!TV) tiles.forEach(loadPoster);
  if (!TV) refreshTimer = setInterval(() => {
    if (document.hidden || $modal.open) return;
    if (!isFull()) tiles.forEach(loadPoster);
  }, 3e4);
  let resume = [];
  const onVis = () => {
    if (document.hidden) {
      resume = [...players.keys()];
      players.forEach((p) => p.stop());
    } else {
      resume.forEach(start);
      resume = [];
      keepAwake();
    }
  };
  document.addEventListener("visibilitychange", onVis);
  document.documentElement.classList.add("live-fit");
  let wasNarrow = narrow();
  const onResize = () => {
    if (narrow() !== wasNarrow) {
      wasNarrow = narrow();
      show();
    } else fit();
  };
  window.addEventListener("resize", onResize);
  const ro = window.ResizeObserver ? new ResizeObserver(() => fit()) : null;
  ro == null ? void 0 : ro.observe(grid);
  show();
  requestAnimationFrame(fit);
  if (TV) onPage()[0].focus({ preventScroll: true });
  try {
    if (APP && localStorage.getItem("appFull") === "1") appFull(true);
  } catch (e) {
  }
  leavePage = () => {
    spatialEdge = null;
    clearTimeout(idleTimer);
    clearTimeout(pick);
    clearInterval(stillTimer);
    ro == null ? void 0 : ro.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    document.removeEventListener("fullscreenchange", onFull);
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("popstate", onPop);
    window.removeEventListener("resize", onResize);
    document.documentElement.classList.remove("live-fit", "app-full");
    if (document.fullscreenElement === grid) document.exitFullscreen().catch(() => {
    });
    wake == null ? void 0 : wake.release().catch(() => {
    });
    players.forEach((p) => p.stop());
    tiles.forEach((t) => t.poster && URL.revokeObjectURL(t.poster));
  };
}
function openCameraOrder() {
  const order = cameras.map((c) => c.id);
  $modalBody.innerHTML = `
    <div class="modal-head">
      <b>S\u1EAFp x\u1EBFp camera</b>
      <button class="icon-btn" id="co-close" aria-label="\u0110\xF3ng">${CLOSE}</button>
    </div>
    <form id="co-form" class="zone-form cam-form">
      <p class="hint" style="margin:0">K\xE9o m\u1ED9t d\xF2ng \u0111\u1EC3 \u0111\u1ED5i ch\u1ED7. Th\u1EE9 t\u1EF1 ch\u1EC9 \xE1p d\u1EE5ng cho t\xE0i kho\u1EA3n c\u1EE7a b\u1EA1n.</p>
      <div class="cam-order" id="co-list"></div>
      <div class="actions">
        <button class="primary">L\u01B0u</button>
        <button type="button" id="co-reset">V\u1EC1 th\u1EE9 t\u1EF1 chung</button>
      </div>
    </form>`;
  const list = document.getElementById("co-list");
  const render = () => {
    list.innerHTML = order.map((id, i) => `<div class="cam-order-row" data-id="${esc(id)}">
        <span class="drag-handle" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24"><path d="M5 9h14M5 15h14"/></svg></span>
        <b>${i + 1}. ${esc(camName(id))}</b>
        <button type="button" data-move="top" data-i="${i}" ${i ? "" : "disabled"} aria-label="\u0110\u01B0a ${esc(camName(id))} l\xEAn \u0111\u1EA7u"><svg class="ic" viewBox="0 0 24 24"><path d="M6 5h12M12 20V9M7.5 13 12 8.5l4.5 4.5"/></svg></button>
        <button type="button" data-move="up" data-i="${i}" ${i ? "" : "disabled"} aria-label="\u0110\u01B0a ${esc(camName(id))} l\xEAn"><svg class="ic" viewBox="0 0 24 24"><path d="M12 19V6M7 11l5-5 5 5"/></svg></button>
        <button type="button" data-move="down" data-i="${i}" ${i < order.length - 1 ? "" : "disabled"} aria-label="\u0110\u01B0a ${esc(camName(id))} xu\u1ED1ng"><svg class="ic" viewBox="0 0 24 24"><path d="M12 5v13M7 13l5 5 5-5"/></svg></button>
      </div>`).join("");
  };
  let dragRow = null;
  list.onpointerdown = (e) => {
    const row = e.target.closest(".cam-order-row");
    if (!row || e.target.closest("button") || e.button > 0) return;
    if (!e.target.closest(".drag-handle") && e.pointerType !== "mouse") return;
    e.preventDefault();
    dragRow = row;
    row.classList.add("dragging");
    list.setPointerCapture(e.pointerId);
  };
  list.onpointermove = (e) => {
    if (!dragRow) return;
    const mid = (r) => r.getBoundingClientRect().top + r.offsetHeight / 2;
    for (let n; (n = dragRow.nextElementSibling) && e.clientY > mid(n); ) list.insertBefore(n, dragRow);
    for (let p; (p = dragRow.previousElementSibling) && e.clientY < mid(p); ) list.insertBefore(dragRow, p);
  };
  list.onpointerup = list.onpointercancel = () => {
    if (!dragRow) return;
    dragRow = null;
    order.splice(0, order.length, ...[...list.children].map((r) => r.dataset.id));
    render();
  };
  list.onclick = (e) => {
    const b = e.target.closest("[data-move]");
    if (!b) return;
    const i = Number(b.dataset.i);
    const [id] = order.splice(i, 1);
    order.splice(b.dataset.move === "top" ? 0 : b.dataset.move === "up" ? i - 1 : i + 1, 0, id);
    render();
  };
  const save = async (ids) => {
    try {
      await api("/api/me/camera-order", { method: "PUT", body: JSON.stringify({ cameras: ids }) });
      cameras = await api("/api/cameras");
    } catch (err) {
      toast(err.message);
      return;
    }
    toast("\u0110\xE3 l\u01B0u th\u1EE9 t\u1EF1 camera");
    $modal.close();
    route();
  };
  render();
  narrowModal();
  document.getElementById("co-close").onclick = () => $modal.close();
  document.getElementById("co-reset").onclick = () => save([]);
  document.getElementById("co-form").onsubmit = (e) => {
    e.preventDefault();
    save(order);
  };
}
const $viewer = document.getElementById("viewer");
function openViewer(items, start = 0) {
  if (!items.length) return;
  let i = Math.min(Math.max(0, start), items.length - 1);
  const go = (d) => {
    i = (i + d + items.length) % items.length;
    render();
  };
  function render() {
    const it = items[i];
    $viewer.innerHTML = `
      <div class="viewer-bar">
        <span class="viewer-count">${items.length > 1 ? `${i + 1}/${items.length}` : ""}</span>
        <span class="viewer-cap">${esc(it.caption || "")}</span>
        <button type="button" class="icon-btn" data-vclose aria-label="\u0110\xF3ng">${CLOSE}</button>
      </div>
      <div class="viewer-stage ${it.pair ? "pair" : ""}">${(it.pair || [it]).map((p) => `
        <figure><img src="${p.src}" alt="${esc(p.label || it.caption || "")}">${p.label ? `<figcaption>${esc(p.label)}</figcaption>` : ""}</figure>`).join("")}
      </div>
      ${items.length > 1 ? `<button type="button" class="viewer-nav prev" data-vgo="-1" aria-label="\u1EA2nh tr\u01B0\u1EDBc">${icon("left")}</button>
        <button type="button" class="viewer-nav next" data-vgo="1" aria-label="\u1EA2nh sau">${icon("right")}</button>` : ""}`;
    $viewer.querySelector("[data-vclose]").onclick = () => $viewer.close();
    $viewer.querySelectorAll("[data-vgo]").forEach((b) => b.onclick = (e) => {
      e.stopPropagation();
      go(Number(b.dataset.vgo));
    });
  }
  render();
  if (!$viewer.open) $viewer.showModal();
  $viewer.onkeydown = (e) => {
    if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
  };
  let sx = null, sy = 0;
  $viewer.onpointerdown = (e) => {
    sx = e.clientX;
    sy = e.clientY;
  };
  $viewer.onpointerup = (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) $viewer.close();
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && !e.target.closest("img, button")) $viewer.close();
  };
}
$modalBody.addEventListener("click", (e) => {
  const im = e.target.closest(".modal-content img.frame, .modal-content img.crop");
  if (!im) return;
  const all = [...$modalBody.querySelectorAll(".modal-content img.frame, .modal-content img.crop")];
  openViewer(all.map((x) => ({ src: x.src, caption: x.alt })), all.indexOf(im));
});
async function viewUsers() {
  const users = await api("/api/users");
  $view.innerHTML = `
    ${pageHead("Ng\u01B0\u1EDDi d\xF9ng", `<button class="primary" type="button" id="u-add">${icon("plus")}<span>Th\xEAm ng\u01B0\u1EDDi</span></button>`)}
    <div class="table-wrap"><table>
      <thead><tr><th>T\xE0i kho\u1EA3n</th><th>\u0110\u01B0\u1EE3c m\u1EDF</th><th>Camera</th><th>D\xF9ng g\u1EA7n nh\u1EA5t</th></tr></thead>
      <tbody>${users.map((u) => `<tr data-uid="${u.id}">
        <td><b>${esc(u.username)}</b>${u.username === me.username ? ` <span class="badge accent">B\u1EA1n</span>` : ""}${u.is_admin ? ` <span class="badge ok">Admin</span>` : ""}${u.disabled ? ` <span class="badge danger">\u0110\xE3 kho\xE1</span>` : ""}</td>
        <td>${u.is_admin ? "T\u1EA5t c\u1EA3" : u.perms.map((p) => esc(me.pages[p])).join(", ") || `<span class="hint">Ch\u01B0a c\xF3 quy\u1EC1n</span>`}</td>
        <td>${u.cameras.length ? u.cameras.map((c) => esc(camName(c))).join(", ") : "T\u1EA5t c\u1EA3"}</td>
        <td>${u.last_seen ? esc(ago(u.last_seen)) : "\u2014"}</td></tr>`).join("")}</tbody>
    </table></div>
    <div class="panel settings">
      <h2>\u0110ang \u0111\u0103ng nh\u1EADp</h2>
      <p class="hint" style="margin:0 0 10px">V\u1ECB tr\xED t\xEDnh theo IP n\xEAn ch\u1EC9 g\u1EA7n \u0111\xFAng, c\u1EE1 t\u1EC9nh/th\xE0nh. Th\u1EA5y thi\u1EBFt b\u1ECB l\u1EA1 th\xEC \u0111\u0103ng xu\u1EA5t thi\u1EBFt b\u1ECB \u0111\xF3 ho\u1EB7c kho\xE1 t\xE0i kho\u1EA3n, r\u1ED3i \u0111\u1ED5i m\u1EADt kh\u1EA9u tr\u01B0\u1EDBc khi m\u1EDF kho\xE1.</p>
      <div id="sessions" class="sessions"><span class="hint">\u0110ang t\u1EA3i\u2026</span></div>
    </div>`;
  document.getElementById("u-add").onclick = () => openUser(null);
  loadSessions();
  $view.querySelectorAll("tr[data-uid]").forEach((tr) => tr.onclick = () => openUser(users.find((u) => u.id === Number(tr.dataset.uid))));
}
function narrowModal() {
  $modal.classList.add("narrow");
  $modal.addEventListener("close", () => $modal.classList.remove("narrow"), { once: true });
  $modal.showModal();
}
function openUser(u) {
  const edit = !!u;
  const self = edit && u.username === me.username;
  const locked = self || edit && u.is_admin && !me.is_admin;
  const grantable = (p) => me.is_admin || me.perms.includes(p);
  $modalBody.innerHTML = `
    <div class="modal-head">
      <b>${edit ? esc(u.username) : "Th\xEAm ng\u01B0\u1EDDi d\xF9ng"}</b>
      <button class="icon-btn" id="u-close" aria-label="\u0110\xF3ng">${CLOSE}</button>
    </div>
    <form id="u-form" class="zone-form cam-form" autocomplete="off">
      ${edit ? "" : `<label>T\xEAn \u0111\u0103ng nh\u1EADp<input name="username" required pattern="[A-Za-z0-9_.\\-]{2,32}" title="2\u201332 k\xFD t\u1EF1: ch\u1EEF kh\xF4ng d\u1EA5u, s\u1ED1, . _ -" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="vd: bao-ve"></label>`}
      ${locked ? `<p class="hint" style="margin:0">${self ? "\u0110\xE2y l\xE0 t\xE0i kho\u1EA3n c\u1EE7a b\u1EA1n. \u0110\u1ED5i m\u1EADt kh\u1EA9u b\u1EB1ng n\xFAt \u0110\u1ED5i m\u1EADt kh\u1EA9u; quy\u1EC1n c\u1EE7a ch\xEDnh m\xECnh th\xEC nh\u1EDD admin kh\xE1c s\u1EEDa." : "Ch\u1EC9 admin s\u1EEDa \u0111\u01B0\u1EE3c t\xE0i kho\u1EA3n admin."}</p>` : `
      <label>${edit ? "M\u1EADt kh\u1EA9u m\u1EDBi (\u0111\u1EC3 tr\u1ED1ng n\u1EBFu kh\xF4ng \u0111\u1ED5i)" : "M\u1EADt kh\u1EA9u"}<input name="password" type="password" minlength="8" autocomplete="new-password" ${edit ? "" : "required"} placeholder="\xEDt nh\u1EA5t 8 k\xFD t\u1EF1"></label>
      ${me.is_admin ? `<label class="check"><input type="checkbox" name="is_admin" ${(u == null ? void 0 : u.is_admin) ? "checked" : ""}> Admin: m\u1EDF \u0111\u01B0\u1EE3c m\u1ECDi trang, s\u1EEDa \u0111\u01B0\u1EE3c c\u1EA3 t\xE0i kho\u1EA3n admin kh\xE1c</label>` : ""}
      <fieldset id="u-perms" ${(u == null ? void 0 : u.is_admin) ? "hidden" : ""}><legend>\u0110\u01B0\u1EE3c m\u1EDF c\xE1c trang</legend>
        <div class="wrap">${Object.entries(me.pages).map(([k, label]) => `
          <label class="check"><input type="checkbox" name="perm" value="${k}" ${(u == null ? void 0 : u.perms.includes(k)) ? "checked" : ""} ${grantable(k) ? "" : "disabled"}> ${esc(label)}</label>`).join("")}
        </div>
        <p class="hint" style="margin:4px 0 0">\u201CNg\u01B0\u1EDDi d\xF9ng\u201D: \u0111\u01B0\u1EE3c th\xEAm, s\u1EEDa, kho\xE1 t\xE0i kho\u1EA3n th\xE0nh vi\xEAn kh\xE1c.</p>
      </fieldset>
      <fieldset id="u-cams" ${(u == null ? void 0 : u.is_admin) ? "hidden" : ""}><legend>\u0110\u01B0\u1EE3c xem camera</legend>
        <label class="check"><input type="checkbox" name="allcams" ${(u ? !u.cameras.length : !me.cameras) ? "checked" : ""} ${me.cameras ? "disabled" : ""}> T\u1EA5t c\u1EA3 camera (k\u1EC3 c\u1EA3 camera th\xEAm sau n\xE0y)</label>
        <div class="wrap" id="u-camlist">${cameras.map((c) => `
          <label class="check"><input type="checkbox" name="cam" value="${esc(c.id)}" ${(u == null ? void 0 : u.cameras.includes(c.id)) ? "checked" : ""}> ${esc(c.name)}</label>`).join("")}
        </div>
        <p class="hint" style="margin:4px 0 0">Ch\u1EC9 th\u1EA5y bi\u1EC3n s\u1ED1, c\u1EA3nh b\xE1o, ng\u01B0\u1EDDi qua l\u1EA1i, video v\xE0 xem tr\u1EF1c ti\u1EBFp c\u1EE7a c\xE1c camera n\xE0y.</p>
      </fieldset>
      ${edit ? `<label class="check"><input type="checkbox" name="disabled" ${u.disabled ? "checked" : ""}> Kho\xE1 t\xE0i kho\u1EA3n (\u0111\u0103ng xu\u1EA5t ngay tr\xEAn m\u1ECDi thi\u1EBFt b\u1ECB)</label>` : ""}
      <div class="actions">
        <button class="primary">${edit ? "L\u01B0u" : "T\u1EA1o t\xE0i kho\u1EA3n"}</button>
        ${edit ? `<button type="button" class="danger" id="u-del">Xo\xE1 t\xE0i kho\u1EA3n</button>` : ""}
      </div>`}
    </form>`;
  narrowModal();
  document.getElementById("u-close").onclick = () => $modal.close();
  if (locked) return;
  const form = document.getElementById("u-form");
  if (form.elements.is_admin) form.elements.is_admin.onchange = (e) => {
    document.getElementById("u-perms").hidden = document.getElementById("u-cams").hidden = e.target.checked;
  };
  const allCams = form.elements.allcams;
  const syncCams = () => document.getElementById("u-camlist").hidden = allCams.checked;
  allCams.onchange = syncCams;
  syncCams();
  form.onsubmit = async (e) => {
    e.preventDefault();
    const f = form.elements;
    const body = { perms: [...form.querySelectorAll("[name=perm]:checked")].map((c) => c.value) };
    if (f.is_admin) body.is_admin = f.is_admin.checked;
    const hiddenCams = ((u == null ? void 0 : u.cameras) || []).filter((c) => !cameras.some((x) => x.id === c));
    body.cameras = allCams.checked ? [] : [...form.querySelectorAll("[name=cam]:checked")].map((c) => c.value).concat(hiddenCams);
    if (!allCams.checked && !body.cameras.length) {
      toast("Ch\u1ECDn \xEDt nh\u1EA5t m\u1ED9t camera");
      return;
    }
    if (f.password.value) body.password = f.password.value;
    if (edit) body.disabled = f.disabled.checked;
    else body.username = f.username.value.trim();
    try {
      await api(edit ? `/api/users/${u.id}` : "/api/users", { method: edit ? "PATCH" : "POST", body: JSON.stringify(body) });
    } catch (err) {
      toast(err.message);
      return;
    }
    toast(edit ? "\u0110\xE3 l\u01B0u" : "\u0110\xE3 t\u1EA1o t\xE0i kho\u1EA3n");
    $modal.close();
    viewUsers();
  };
  if (edit) document.getElementById("u-del").onclick = async () => {
    if (!confirm(`Xo\xE1 t\xE0i kho\u1EA3n ${u.username}? Ng\u01B0\u1EDDi n\xE0y b\u1ECB \u0111\u0103ng xu\u1EA5t ngay.`)) return;
    try {
      await api(`/api/users/${u.id}`, { method: "DELETE" });
    } catch (err) {
      toast(err.message);
      return;
    }
    toast("\u0110\xE3 xo\xE1");
    $modal.close();
    viewUsers();
  };
}
function openPassword() {
  if ($sheet.open) $sheet.close();
  $modalBody.innerHTML = `
    <div class="modal-head">
      <b>\u0110\u1ED5i m\u1EADt kh\u1EA9u \xB7 ${esc(me.username)}</b>
      <button class="icon-btn" id="pw-close" aria-label="\u0110\xF3ng">${CLOSE}</button>
    </div>
    <form id="pw-form" class="zone-form cam-form">
      <input name="username" autocomplete="username" value="${esc(me.username)}" hidden>
      <label>M\u1EADt kh\u1EA9u hi\u1EC7n t\u1EA1i<input name="old" type="password" autocomplete="current-password" required></label>
      <label>M\u1EADt kh\u1EA9u m\u1EDBi<input name="new" type="password" autocomplete="new-password" minlength="8" required placeholder="\xEDt nh\u1EA5t 8 k\xFD t\u1EF1"></label>
      <label>Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u m\u1EDBi<input name="new2" type="password" autocomplete="new-password" minlength="8" required></label>
      <p class="hint" style="margin:0">C\xE1c thi\u1EBFt b\u1ECB kh\xE1c \u0111ang \u0111\u0103ng nh\u1EADp t\xE0i kho\u1EA3n n\xE0y s\u1EBD ph\u1EA3i \u0111\u0103ng nh\u1EADp l\u1EA1i.</p>
      <div class="actions"><button class="primary">\u0110\u1ED5i m\u1EADt kh\u1EA9u</button></div>
    </form>`;
  narrowModal();
  document.getElementById("pw-close").onclick = () => $modal.close();
  document.getElementById("pw-form").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target.elements;
    if (f.new.value !== f.new2.value) {
      toast("Hai l\u1EA7n nh\u1EADp m\u1EADt kh\u1EA9u m\u1EDBi kh\xF4ng kh\u1EDBp");
      return;
    }
    try {
      await api("/api/me/password", { method: "POST", body: JSON.stringify({ old: f.old.value, new: f.new.value }) });
    } catch (err) {
      toast(err.message);
      return;
    }
    toast("\u0110\xE3 \u0111\u1ED5i m\u1EADt kh\u1EA9u");
    $modal.close();
  };
}
setTheme(theme());
document.querySelectorAll("[data-theme-toggle]").forEach((b) => b.onclick = () => setTheme(theme() === "light" ? "dark" : "light"));
document.querySelectorAll("[data-account]").forEach((b) => b.onclick = openPassword);
document.querySelector("[data-more]").onclick = () => $sheet.showModal();
$sheet.addEventListener("click", (e) => {
  if (e.target === $sheet) $sheet.close();
});
document.querySelectorAll("[data-logout]").forEach((b) => b.onclick = async () => {
  if (!confirm("\u0110\u0103ng xu\u1EA5t kh\u1ECFi thi\u1EBFt b\u1ECB n\xE0y?")) return;
  await fetch("/api/logout", { method: "POST" }).catch(() => {
  });
  location.replace("/login");
});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").then((r) => r.update()).catch(() => {
  });
}
const BOOT_VERSION = new URL(document.querySelector('script[src*="app.js"]').src).searchParams.get("v");
async function checkVersion() {
  if (!BOOT_VERSION || $modal.open) return;
  const r = await fetch("/api/version").then((x) => x.json()).catch(() => null);
  if (r && r.version !== BOOT_VERSION) location.reload();
}
let hiddenAt = 0;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) hiddenAt = Date.now();
  else {
    checkVersion();
    if (hiddenAt && Date.now() - hiddenAt > 6e4 && !$modal.open) route();
  }
});
route();
checkVersion();
