// Màn hình chờ của app tivi: kiểm tra mạng rồi mở trang camera (chế độ TV) ngay trong app.
// Viết kiểu ES5 cho tivi đời cũ. Địa chỉ server mặc định lấy từ server.js (không đưa lên git), đổi được bằng nút ĐỎ.
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var KEY = { LEFT: 37, UP: 38, RIGHT: 39, DOWN: 40, ENTER: 13, BACK: 10009, RED: 403 };
  var retryTimer = null;

  function server() {
    var s = "";
    try { s = localStorage.getItem("server") || ""; } catch (e) { /* bỏ qua */ }
    return (s || window.DEFAULT_SERVER || "").replace(/\/+$/, "");
  }

  function exitApp() {
    try { tizen.application.getCurrentApplication().exit(); } catch (e) { /* không phải tivi */ }
  }

  // Bấm Back ở trang camera: trang đó lùi về đây (nó không có API tizen) → thoát app
  var opened = false;
  try { opened = sessionStorage.getItem("opened") === "1"; sessionStorage.removeItem("opened"); } catch (e) { /* bỏ qua */ }
  try { opened = opened || performance.navigation.type === 2; } catch (e) { /* bỏ qua */ }  // 2 = tới đây bằng Back
  if (opened) return exitApp();

  try { tizen.tvinputdevice.registerKey("ColorF0Red"); } catch (e) { /* không phải tivi */ }
  // đang xem camera thì tivi không bật màn hình chờ (screen saver)
  try { webapis.appcommon.setScreenSaver(webapis.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_OFF); } catch (e) { /* không phải tivi */ }

  // giữ màn hình chờ trong lịch sử để Back quay lại được: chỉ chuyển trang sau khi trang này tải xong
  // (chuyển sớm hơn thì trình duyệt thay luôn mục lịch sử)
  function open(url, key) {
    if (document.readyState !== "complete") { window.addEventListener("load", function () { setTimeout(function () { open(url, key); }, 50); }); return; }
    try { sessionStorage.setItem("opened", "1"); } catch (e) { /* bỏ qua */ }
    if (!key) { location.href = url; return; }
    var f = document.createElement("form"), i = document.createElement("input");
    f.method = "post"; f.action = url; f.hidden = true;
    i.name = "key"; i.value = key;
    f.appendChild(i); document.body.appendChild(f); f.submit();
  }

  function show(id, on) { $(id).hidden = !on; }

  function status(text) { $("status").textContent = text; }

  function connect() {
    clearTimeout(retryTimer);
    var s = server();
    show("form", false);
    $("server").textContent = s;
    if (!s) return editServer();
    status("Đang kết nối…");
    show("actions", false);
    var done = false;
    var fail = function () {
      if (done) return;
      done = true;
      status("Chưa kết nối được tới server. Tự thử lại sau 10 giây.");
      show("actions", true);
      $("retry").focus();
      retryTimer = setTimeout(connect, 10000);
    };
    var timer = setTimeout(fail, 10000);
    // no-cors: chỉ cần biết server trả lời được (không đọc nội dung)
    fetch(s + "/api/version?t=" + Date.now(), { mode: "no-cors", cache: "no-store" }).then(function () {
      if (done) return;
      done = true;
      clearTimeout(timer);
      status("Đang mở…");
      // mã của tivi này (server.js): vào thẳng không cần đăng nhập. Chỉ gửi cho đúng server mặc định.
      if (window.DEVICE_KEY && s === window.DEFAULT_SERVER) open(s + "/api/device-login", window.DEVICE_KEY);
      else open(s + "/?tv=1#/live");
    }, function () { clearTimeout(timer); fail(); });
  }

  function editServer() {
    clearTimeout(retryTimer);
    show("actions", false);
    show("form", true);
    status("Nhập địa chỉ server camera");
    $("url").value = server() || "https://";
    $("url").focus();
  }

  $("form").onsubmit = function (e) {
    e.preventDefault();
    var v = $("url").value.trim();
    if (!/^https?:\/\/[^\s]+$/i.test(v)) { status("Địa chỉ phải bắt đầu bằng http:// hoặc https://"); return; }
    try { localStorage.setItem("server", v); } catch (err) { /* bỏ qua */ }
    connect();
  };
  $("cancel").onclick = connect;
  $("retry").onclick = connect;
  $("edit").onclick = editServer;

  // di chuyển giữa các nút bằng mũi tên
  function focusables() {
    return Array.prototype.filter.call(document.querySelectorAll("button, input"), function (el) {
      return el.offsetParent !== null;
    });
  }
  document.addEventListener("keydown", function (e) {
    var k = e.keyCode;
    if (k === KEY.RED) { e.preventDefault(); return editServer(); }
    if (k === KEY.BACK) {
      e.preventDefault();
      return $("form").hidden ? exitApp() : connect();
    }
    if (k !== KEY.LEFT && k !== KEY.RIGHT && k !== KEY.UP && k !== KEY.DOWN) return;
    var list = focusables();
    var i = list.indexOf(document.activeElement);
    if (document.activeElement && document.activeElement.tagName === "INPUT" && (k === KEY.LEFT || k === KEY.RIGHT)) return;
    e.preventDefault();
    var step = k === KEY.LEFT || k === KEY.UP ? -1 : 1;
    var next = list[(i + step + list.length) % list.length] || list[0];
    if (next) next.focus();
  });

  connect();
})();
