# go2rtc bản sửa cho server

Server chạy go2rtc 1.9.14 (commit b5948cf) với thư mục `pkg/xiaomi/miss` thay bằng `xiaomi-miss-patched.tgz`:

- lấy từ github.com/genosajd/xiaomi-pc-view (MIT): phát lại thẻ nhớ (`xiaomi://...&playback=<unix>&speed=1`),
  danh sách file thẻ nhớ qua kênh RDT, vòng đọc lệnh (sửa go2rtc#2489);
- sửa lỗi loa CS2: `cs2/conn.go` WritePacket chép `payload` thay vì `hdr` (go2rtc PR #2406);
- phát lại: hỏi danh sách file trước để có giờ đầu file chính xác, báo giờ đó qua user_agent `playback=<unix>`,
  nối giờ khung hình qua các file liền nhau (camera đếm lại từ 0 mỗi file).
- giờ tiếng: phiên trực tiếp lấy giờ camera gắn trong từng gói tiếng (cùng đồng hồ với hình) thay vì tự đếm số mẫu.
  Wi-Fi yếu thì camera bỏ bớt gói tiếng: đếm mẫu làm phần còn lại dồn lên trước hình (đo được 6,5 giây). go2rtc nối lại
  camera thì tiếng và hình vẫn đi tiếp cùng nhau. `recorder.py` (`audio_args`) dựa vào giờ này, phải dùng cùng bản go2rtc này.

Biên dịch (Go ≥ 1.24):

    tar xzf xiaomi-miss-patched.tgz -C <go2rtc-b5948cf>
    GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build -trimpath -ldflags "-s -w" -o go2rtc .
