"""Lọc chuyển động, cảnh báo vùng và nhận diện khuôn mặt cho worker."""

import json
import os
import urllib.parse
import uuid
from collections import defaultdict
from datetime import datetime

import cv2
import numpy as np

from common import IMAGES_DIR
from detector import GROUP_LABELS
from faces import FACE_MATCH, face_crop, is_frontal, to_blob
from recognizer import iou

MOTION_THRESHOLD = float(os.environ.get("LPR_MOTION", 0.003))   # tỉ lệ điểm ảnh thay đổi; 0 = tắt lọc
MOTION_HOLD = float(os.environ.get("LPR_MOTION_HOLD", 3))        # tiếp tục xử lý vài giây sau khi hết chuyển động
HEARTBEAT = float(os.environ.get("LPR_HEARTBEAT", 10))           # vẫn xử lý định kỳ để giữ trạng thái xe đỗ
FACE_MIN_SIZE = int(os.environ.get("LPR_FACE_MIN_SIZE", 32))     # mặt nhỏ hơn (px) thì bỏ qua
FACE_GAP = float(os.environ.get("LPR_FACE_GAP", 300))            # cùng một người trong khoảng này -> 1 sự kiện
FRAME_MAX_WIDTH = 1280
FULL_FRAME = np.array([[0, 0], [1, 0], [1, 1], [0, 1]], np.float32)


class MotionGate:
    """Chỉ cho chạy AI khi khung hình thay đổi, giúp camera đứng yên gần như không tốn CPU."""

    def __init__(self):
        self.prev = None
        self.active_until = self.last_run = 0.0
        self.checked = self.passed = 0

    def check(self, frame, now) -> bool:
        self.checked += 1
        if MOTION_THRESHOLD <= 0:
            self.passed += 1
            return True
        small = cv2.resize(frame, (320, 180), interpolation=cv2.INTER_AREA)
        gray = cv2.GaussianBlur(cv2.cvtColor(small, cv2.COLOR_BGR2GRAY), (5, 5), 0)
        gray[:10, :90] = 0  # đồng hồ camera Xiaomi ở góc trên trái đổi mỗi giây
        if self.prev is not None:
            changed = np.count_nonzero(cv2.absdiff(gray, self.prev) > 25) / gray.size
            if changed > MOTION_THRESHOLD:
                self.active_until = now + MOTION_HOLD
        else:
            self.active_until = now + MOTION_HOLD
        self.prev = gray
        if now < self.active_until or now - self.last_run >= HEARTBEAT:
            self.last_run = now
            self.passed += 1
            return True
        return False

    def take_ratio(self):
        """Tỉ lệ khung được phân tích từ lần gọi trước (để hiển thị trên web)."""
        ratio = self.passed / self.checked if self.checked else None
        self.checked = self.passed = 0
        return ratio


def save_event_images(cam, crop, frame, now, draw):
    """Lưu ảnh cắt + ảnh toàn cảnh (thu nhỏ, đã vẽ khung). Trả đường dẫn tương đối trong IMAGES_DIR."""
    d = datetime.fromtimestamp(now)
    day_dir = IMAGES_DIR / "events" / f"{d:%Y-%m-%d}"
    day_dir.mkdir(parents=True, exist_ok=True)
    stem = f"{cam}_{d:%H%M%S}_{uuid.uuid4().hex[:6]}"
    annotated = frame.copy()
    draw(annotated)
    scale = min(1.0, FRAME_MAX_WIDTH / annotated.shape[1])
    if scale < 1:
        annotated = cv2.resize(annotated, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(day_dir / f"{stem}_crop.jpg"), crop, [cv2.IMWRITE_JPEG_QUALITY, 90])
    cv2.imwrite(str(day_dir / f"{stem}_frame.jpg"), annotated, [cv2.IMWRITE_JPEG_QUALITY, 80])
    rel = day_dir.relative_to(IMAGES_DIR)
    return f"{rel}/{stem}_crop.jpg", f"{rel}/{stem}_frame.jpg"


def overwrite_event_images(conn, event_id, crop, frame, draw, paths=None):
    """Thay ảnh của sự kiện (hoặc của paths cho sẵn) bằng khung rõ hơn, giữ nguyên tên file."""
    img, frame_img = paths or conn.execute("SELECT img, frame_img FROM events WHERE id = ?", (event_id,)).fetchone()
    annotated = frame.copy()
    draw(annotated)
    scale = min(1.0, FRAME_MAX_WIDTH / annotated.shape[1])
    if scale < 1:
        annotated = cv2.resize(annotated, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(IMAGES_DIR / img), crop, [cv2.IMWRITE_JPEG_QUALITY, 90])
    cv2.imwrite(str(IMAGES_DIR / frame_img), annotated, [cv2.IMWRITE_JPEG_QUALITY, 80])


def crop_box(frame, box, pad=0.1):
    h, w = frame.shape[:2]
    x1, y1, x2, y2 = box
    px, py = int((x2 - x1) * pad), int((y2 - y1) * pad)
    return frame[max(0, y1 - py):min(h, y2 + py), max(0, x1 - px):min(w, x2 + px)]


def same_object(a, b) -> bool:
    """Cùng một vật nếu 2 khung chồng nhau, hoặc tâm gần nhau (khung xe đỗ bị người đi qua che, co giãn)."""
    if iou(a, b) > 0.2:
        return True
    ca = ((a[0] + a[2]) / 2, (a[1] + a[3]) / 2)
    cb = ((b[0] + b[2]) / 2, (b[1] + b[3]) / 2)
    diag = ((a[2] - a[0]) ** 2 + (a[3] - a[1]) ** 2) ** 0.5
    return ((ca[0] - cb[0]) ** 2 + (ca[1] - cb[1]) ** 2) ** 0.5 < diag * 0.25


def in_schedule(start: str, end: str, now: float) -> bool:
    if not start or not end:
        return True
    t = datetime.fromtimestamp(now).strftime("%H:%M")
    return start <= t < end if start <= end else t >= start or t < end  # khung qua đêm, vd 22:00-06:00


def clock(now):
    return datetime.fromtimestamp(now).strftime("%H:%M:%S %d/%m")


def playback_url(cam, t):
    """Địa chỉ mở video đúng lúc sự việc (lùi vài giây để thấy cả lúc đi tới); None nếu chưa khai báo địa chỉ web."""
    base = os.environ.get("LPR_PUBLIC_URL", "").rstrip("/")
    return f"{base}/#/playback?camera={urllib.parse.quote(cam)}&t={int(t) - 5}" if base else None


# thời gian chờ mặc định giữa 2 tin cùng loại (giây), người dùng chỉnh trong trang Cài đặt
DEFAULT_COOLDOWN = {"camera": 120, "unknown": 0, "watch": 300}


class NotifyPolicy:
    """Quyết định có gửi Telegram cho một sự kiện không, và nếu không thì vì sao.

    Gửi khi: camera bật loại thông báo đó, đang trong khung giờ gửi, đã qua thời gian chờ kể từ
    tin trước có cùng khoá (vùng / camera / người / biển). Sự kiện luôn được ghi lịch sử dù có gửi hay không.
    """

    def __init__(self, notifier):
        self.notifier = notifier
        self.settings, self.matrix = {}, {}
        self.last_sent = {}

    def load(self, settings, matrix):
        self.settings, self.matrix = settings, matrix

    def times(self, mode):
        """(giờ bắt đầu, giờ kết thúc, thời gian chờ) của một loại thông báo."""
        prefix = "camera_alert" if mode == "camera" else mode
        cooldown = self.settings.get(f"{prefix}_cooldown")
        return (self.settings.get(f"{prefix}_start", ""), self.settings.get(f"{prefix}_end", ""),
                int(cooldown) if cooldown not in (None, "") else DEFAULT_COOLDOWN[mode])

    def send(self, cam, mode, key, now, text, photo, times=None, enabled=True, at=None):
        """Gửi nếu được phép. at = lúc sự việc xảy ra nếu khác now. Trả (đã gửi?, lý do không gửi)."""
        if mode not in self.matrix.get(cam, ()):
            return False, "Camera không bật gửi loại thông báo này"
        if not enabled:
            return False, "Đã tắt gửi Telegram cho mục này"
        start, end, cooldown = times or self.times(mode)
        if not in_schedule(start, end, now):
            return False, f"Ngoài khung giờ gửi ({start}–{end})"
        if now - self.last_sent.get(key, -1e12) < cooldown:
            return False, f"Đang trong thời gian chờ {cooldown} giây"
        if not self.notifier.send(text, photo, playback_url(cam, at or now)):
            return False, "Chưa cài đặt Telegram"
        self.last_sent[key] = now
        return True, ""


class ZoneMonitor:
    """Báo khi có người/xe MỚI đi vào vùng; xe đỗ sẵn trong vùng không bị báo lặp lại.

    Sau khi worker khởi động, camera mất luồng một lúc hoặc vừa tạo vùng, hệ thống "học lại cảnh"
    trong BASELINE giây: những gì đang có sẵn trong vùng được ghi nhận nhưng không báo.
    """

    PRESENT_TTL = 30      # vật đang di chuyển: mất dấu quá lâu thì coi như đã rời vùng
    PARKED_TTL = 300      # xe đứng yên lâu (xe đỗ): chịu được bị che khuất / nhận sót lâu hơn
    PARKED_AFTER = 60     # có mặt liên tục bao lâu thì coi là đứng yên
    # người: nhớ đúng bằng "thời gian chờ" của vùng (cài trong trang Camera), không áp dụng kiểu xe đỗ 5 phút —
    # người đứng lâu ở cổng rồi đi, người khác tới đúng chỗ đó vẫn được báo
    BASELINE = 20
    STALL = 25            # không có khung nào lâu hơn (khung định kỳ là 10 s) = mất luồng / vừa khởi động
    # vùng trong cài đặt zone_always (cần cảnh giác cao): có người là báo, kể cả trong lúc học lại cảnh
    ONE_FRAME_CONF = 0.6  # vùng trong cài đặt zone_one_frame: người chắc từ mức này thì báo ngay từ 1 khung
    # vùng trong cài đặt zone_need_motion: vật mới phải đang cử động mới được tính (lọc đống đồ, bao tải... bị
    # nhận nhầm là người). So với khung ~2 giây trước, cần ít nhất MOVE_MIN điểm ảnh trong khung vật thay đổi.
    MOVE_MIN = float(os.environ.get("LPR_ZONE_MOVE_MIN", 0.03))
    MOVE_REF = 2.0        # giây: lấy khung cũ nhất trong khoảng này làm mốc so sánh
    MOVE_VS_BG = 3.0      # và phải gấp ngần này phần nền thay đổi (nắng / mây làm cả khung sáng tối cùng lúc)
    # cũng các vùng đó: "người" thấy ở đúng một chỗ, khung gần như y hệt, kéo dài quá SPOT_STATIC giây = đồ vật
    # (bao tải, bạt bị gió lay vẫn có chuyển động). Vật mới trùng chỗ đó không được tính; quên sau SPOT_FORGET giây.
    # Khung giữ nguyên lần thấy đầu (không đi theo vật): người đi lại thì khung lệch dần, không thành "đồ vật".
    SPOT_IOU = 0.6
    SPOT_STATIC = 60
    SPOT_FORGET = 1800
    # Chỗ bỏ qua cố định (đồ vật hay bị nhận nhầm, khung lúc to lúc nhỏ): đọc từ zone_spots_<cam>.json cạnh thư
    # mục ảnh, {"<id vùng>": [[x1, y1, x2, y2], ...]}. So theo phần chồng lên khung nhỏ hơn, không tự học thêm.
    FIXED_OVERLAP = 0.7   # phần khung nhỏ hơn nằm trong khung kia
    FIXED_AREA = 4.0      # và diện tích hai khung không chênh quá ngần này lần (người nhỏ đi qua chỗ bạt to)

    # Vùng KHÔNG bật lọc chuyển động mà có khung trong file trên (vd. bao bạt để sát tường): người thật hay đứng
    # trùng đúng chỗ đồ vật nên không bỏ theo vị trí. Chỉ bỏ khi chỗ đó còn giống hệt hơn 1 phút trước (đồ vật không
    # bị ai che). Đo 24/12: đồ vật giống 0.84-0.94, người thật cao nhất 0.64.
    LOOK_IOU = 0.5        # khung trùng khung đã khai
    LOOK_SAME = 0.76      # tương quan với ảnh nền
    LOOK_EVERY = 10       # giây giữa 2 ảnh nền
    LOOK_KEEP = 60        # số ảnh nền giữ lại (10 phút)
    LOOK_AGE = 1800       # ảnh nền cũ hơn thì bỏ
    LOOK_OLD = 60         # chỉ so với ảnh nền chụp trước đó ít nhất chừng này giây

    def __init__(self, conn, policy, camera_names):
        self.looks = {}                      # zone id -> [(lúc, ảnh xám)] ảnh nền chỗ đồ vật
        self.conn, self.policy, self.camera_names = conn, policy, camera_names
        self.zones = defaultdict(list)       # camera -> [zone]
        self.present = defaultdict(list)     # zone id -> [[bbox, last_seen, hits, recorded, since, group]]
        self.last_frame = {}                 # camera -> lúc xử lý khung gần nhất
        self.baseline_until = {}             # camera / zone id -> hết giai đoạn học cảnh
        self.history = defaultdict(list)     # camera -> [(lúc, ảnh xám nhỏ, khung người đã báo)] để xét cử động
        self.spots = defaultdict(list)       # zone id -> [[khung, lần đầu thấy, lần cuối thấy]] chỗ có vật đứng im
        self.fixed = {}                      # camera -> (lúc đọc file, {zone id: [khung bỏ qua cố định]})

    def load(self, settings, matrix):
        self.zones.clear()
        one_frame = set(filter(None, settings.get("zone_one_frame", "").split(",")))
        need_motion = set(filter(None, settings.get("zone_need_motion", "").split(",")))
        always = set(filter(None, settings.get("zone_always", "").split(",")))
        for r in self.conn.execute("SELECT * FROM zones WHERE enabled = 1"):
            z = dict(r)
            z["points"] = np.array(json.loads(z["points"]), np.float32)
            z["classes"] = set(filter(None, z["classes"].split(",")))
            z["one_frame"] = str(z["id"]) in one_frame
            z["need_motion"] = str(z["id"]) in need_motion
            z["always"] = str(z["id"]) in always
            if len(z["points"]) >= 3 and z["classes"]:
                self.zones[z["camera"]].append(z)
        # chế độ "toàn bộ camera": mỗi camera được chọn có thêm một vùng ảo phủ cả khung hình
        classes = set(filter(None, settings.get("camera_alert_classes", "person").split(",")))
        for cam in (c for c, modes in matrix.items() if "camera" in modes):
            self.zones[cam].append({
                "id": f"cam:{cam}", "name": "Toàn khung hình", "points": FULL_FRAME, "classes": classes,
                "start_time": "", "end_time": "", "cooldown": 0, "notify": 1, "virtual": True,
            })

    def cameras(self):
        return {c for c, zs in self.zones.items() if zs}

    def process(self, cam, frame, dets, now):
        h, w = frame.shape[:2]
        if now - self.last_frame.get(cam, 0) > max(self.STALL, HEARTBEAT * 2.5):
            self.baseline_until[cam] = now + self.BASELINE
        self.last_frame[cam] = now
        gray = ref = None
        known_all, bg = [], 0.0
        if any(z.get("need_motion") for z in self.zones.get(cam, [])):
            gray, ref = self._motion_frames(cam, frame, now)
            if ref is not None:
                bg = self._background_change(gray, ref[0], [d[2] for d in dets], w, h)
        for z in self.zones.get(cam, []):
            present = self.present[z["id"]]
            person_ttl = float(z.get("cooldown") or 0) or self.PRESENT_TTL
            present[:] = [p for p in present if now - p[1] < (
                person_ttl if p[5] == "person" else
                self.PARKED_TTL if p[1] - p[4] > self.PARKED_AFTER else self.PRESENT_TTL)]
            zone_start = self.baseline_until.setdefault(z["id"], now + self.BASELINE)
            quiet = now < max(self.baseline_until.get(cam, 0), zone_start)
            poly = (z["points"] * [w, h]).astype(np.int32)
            new, seen = [], []
            for group, conf, box in dets:
                if group not in z["classes"]:
                    continue
                x1, y1, x2, y2 = box
                # tính theo chân / bánh xe (đáy khung) hoặc tâm đối tượng
                anchors = [((x1 + x2) / 2, float(y2)), ((x1 + x2) / 2, (y1 + y2) / 2)]
                if not any(cv2.pointPolygonTest(poly, a, False) >= 0 for a in anchors):
                    continue
                p = next((p for p in present if same_object(p[0], box)), None)
                if p is None:
                    p = [box, now, 0, quiet and not (z.get("always") and group == "person"), now, group]  # vật có sẵn lúc học cảnh: coi như đã ghi
                    present.append(p)
                p[0], p[1], p[5] = box, now, group
                seen.append((group, conf, box, p))
            static = set()
            if z.get("need_motion"):
                static = self._update_spots(z, [d[2] for d in seen], now)
                fixed = self._fixed_spots(cam, z["id"], now)
                static |= {i for i, d in enumerate(seen) if any(
                    self._overlap(f, d[2]) >= self.FIXED_OVERLAP for f in fixed)}
            else:
                static = self._same_look(cam, z["id"], frame, seen, now)
            # người / vật đã báo đang thấy trong khung này: chuyển động chỗ họ đứng không tính cho vật mới bên cạnh
            # (cả chỗ họ đứng ở khung mốc: họ vừa bước đi khỏi đó cũng làm điểm ảnh thay đổi)
            known = [p[0] for p in present if p[3] and p[1] == now]
            known_all += known
            for i, (group, conf, box, p) in enumerate(seen):
                if p[3]:
                    continue
                if i in static:
                    continue  # đúng chỗ một vật đã đứng im hơn SPOT_STATIC giây
                if z.get("need_motion") and ref is not None and not self._moving(
                        gray, ref[0], box, known + ref[1], w, h, bg):
                    continue  # đứng im hoàn toàn: đồ vật bị nhận nhầm, chưa tính lần thấy này
                p[2] += 1
                # cần thấy ở 2 khung liên tiếp để tránh báo nhầm do bóng / nhiễu
                sure = z.get("one_frame") and group == "person" and conf >= self.ONE_FRAME_CONF
                if (p[2] >= 2 or sure) and not p[3]:
                    p[3] = True
                    if not quiet or (z.get("always") and group == "person"):
                        new.append((group, conf, box))
            if new:
                self.alert(cam, z, frame, new, now)
        if gray is not None:
            self.history[cam][-1][2].extend(known_all)

    def _motion_frames(self, cam, frame, now):
        """Ảnh xám nhỏ của khung này và (ảnh, khung người đã báo) của khung mốc ~MOVE_REF giây trước, hoặc None."""
        small = cv2.resize(frame, (320, 180), interpolation=cv2.INTER_AREA)
        gray = cv2.GaussianBlur(cv2.cvtColor(small, cv2.COLOR_BGR2GRAY), (5, 5), 0)
        hist = self.history[cam]
        recent = [x[1:] for x in hist if now - x[0] <= self.MOVE_REF]
        # camera đứng im chỉ có khung định kỳ (10 s): so với khung trước đó
        ref = recent[0] if recent else (hist[-1][1:] if hist and now - hist[-1][0] <= HEARTBEAT * 1.5 else None)
        hist.append((now, gray, []))
        hist[:] = [x for x in hist[:-1] if now - x[0] <= self.MOVE_REF] + hist[-1:]
        return gray, ref

    def _overlap(self, a, b):
        aa = max(1, (a[2] - a[0]) * (a[3] - a[1]))
        ab = max(1, (b[2] - b[0]) * (b[3] - b[1]))
        if max(aa, ab) > min(aa, ab) * self.FIXED_AREA:
            return 0.0
        ix = max(0, min(a[2], b[2]) - max(a[0], b[0]))
        iy = max(0, min(a[3], b[3]) - max(a[1], b[1]))
        return ix * iy / min(aa, ab)

    def _same_look(self, cam, zid, frame, seen, now):
        """Chỉ số trong seen của những vật trùng khung đồ vật đã khai mà chỗ đó trông y như hơn LOOK_OLD giây trước.
        Người vừa tới thì không có trong ảnh cũ; đã báo rồi (p[3]) thì không xét lại."""
        fixed = self._fixed_spots(cam, zid, now)
        if not fixed:
            return set()
        h, w = frame.shape[:2]
        X1, Y1 = max(0, min(f[0] for f in fixed) - 40), max(0, min(f[1] for f in fixed) - 40)
        X2, Y2 = min(w, max(f[2] for f in fixed) + 40), min(h, max(f[3] for f in fixed) + 40)
        area = cv2.cvtColor(frame[Y1:Y2, X1:X2], cv2.COLOR_BGR2GRAY)
        refs = self.looks[zid] = [r for r in self.looks.get(zid, []) if now - r[0] < self.LOOK_AGE and r[1].shape == area.shape]

        def patch(img, b):
            q = img[max(0, int(b[1]) - Y1):max(0, int(b[3]) - Y1), max(0, int(b[0]) - X1):max(0, int(b[2]) - X1)]
            if min(q.shape) < 16:
                return None
            q = cv2.resize(q, (32, max(8, round(q.shape[0] * 32 / q.shape[1]))), interpolation=cv2.INTER_AREA)
            q = cv2.GaussianBlur(q, (3, 3), 0).astype(np.float32)
            return (q - q.mean()) / (q.std() + 1e-3)

        static, old = set(), [r for t, r in refs if now - t >= self.LOOK_OLD]
        for i, (_, _, box, p) in enumerate(seen):
            if p[3] or not old or not any(iou(f, box) >= self.LOOK_IOU for f in fixed):
                continue
            a = patch(area, box)
            if a is not None and sum(float((a * patch(r, box)).mean()) >= self.LOOK_SAME for r in old) >= min(2, len(old)):
                static.add(i)
        if not refs or now - refs[-1][0] >= self.LOOK_EVERY:
            refs.append((now, area))
            del refs[:-self.LOOK_KEEP]
        return static

    def _fixed_spots(self, cam, zid, now):
        """Chỗ bỏ qua cố định của vùng, đọc lại file mỗi phút (sửa file không cần khởi động lại)."""
        c = self.fixed.get(cam)
        if c is None or now - c[0] >= 60:
            data = {}
            try:
                with open(os.path.join(os.path.dirname(IMAGES_DIR), f"zone_spots_{cam}.json")) as f:
                    for k, v in json.load(f).items():
                        data[int(k) if str(k).isdigit() else k] = [tuple(x[0] if isinstance(x[0], list) else x)[:4] for x in v]
            except (OSError, ValueError, TypeError, IndexError):
                pass
            c = self.fixed[cam] = (now, data)
        return c[1].get(zid, [])

    def _update_spots(self, z, boxes, now):
        """Ghi nhận vị trí các vật trong vùng; trả về chỉ số những vật nằm đúng chỗ đã đứng im đủ lâu."""
        spots = self.spots[z["id"]]
        spots[:] = [s for s in spots if now - s[2] < (self.SPOT_FORGET if s[2] - s[1] >= self.SPOT_STATIC else 300)]
        static = set()
        for i, box in enumerate(boxes):
            s = max(spots, key=lambda s: iou(s[0], box), default=None)
            if s is None or iou(s[0], box) < self.SPOT_IOU:
                spots.append([box, now, now])
                continue
            if s[2] - s[1] >= self.SPOT_STATIC:
                static.add(i)
            s[2] = now
        if len(spots) > 300:  # người đi lại để lại nhiều chỗ ngắn hạn: bỏ bớt chỗ cũ, giữ chỗ đứng im
            keep = sorted(spots, key=lambda s: (s[2] - s[1] >= self.SPOT_STATIC, s[2]))[-300:]
            spots[:] = keep
        return static

    @staticmethod
    def _cell(b, sx, sy):
        return (int(b[0] * sx), int(b[1] * sy), int(np.ceil(b[2] * sx)), int(np.ceil(b[3] * sy)))

    def _background_change(self, gray, ref, boxes, w, h):
        """Tỉ lệ điểm ảnh thay đổi ở phần nền (ngoài mọi vật phát hiện được): cao khi nắng / mây / camera chỉnh sáng."""
        sx, sy = gray.shape[1] / w, gray.shape[0] / h
        mask = np.ones(gray.shape, bool)
        for b in boxes:
            x1, y1, x2, y2 = self._cell(b, sx, sy)
            mask[max(0, y1):max(0, y2), max(0, x1):max(0, x2)] = False
        if mask.sum() < mask.size * 0.2:
            return 0.0
        return float((cv2.absdiff(gray, ref) > 25)[mask].mean())

    def _moving(self, gray, ref, box, known, w, h, bg=0.0):
        """Trong khung vật (trừ phần chồng lên người đã báo) có đủ điểm ảnh thay đổi so với khung mốc không,
        và thay đổi rõ hơn hẳn phần nền."""
        sx, sy = gray.shape[1] / w, gray.shape[0] / h

        def cell(b):
            return self._cell(b, sx, sy)

        x1, y1, x2, y2 = cell(box)
        x2, y2 = max(x2, x1 + 1), max(y2, y1 + 1)
        mask = np.ones((y2 - y1, x2 - x1), bool)
        for k in known:
            kx1, ky1, kx2, ky2 = cell(k)
            mask[max(0, ky1 - y1):max(0, ky2 - y1), max(0, kx1 - x1):max(0, kx2 - x1)] = False
        if mask.sum() < mask.size * 0.25:
            return False  # gần như nằm trọn trong người đã báo: không tách được, coi là đứng im
        changed = cv2.absdiff(gray[y1:y2, x1:x2], ref[y1:y2, x1:x2]) > 25
        moved = float(changed[mask].mean())
        return moved >= self.MOVE_MIN and moved >= bg * self.MOVE_VS_BG

    def alert(self, cam, z, frame, new, now):
        group, conf, box = max(new, key=lambda d: d[1])
        labels = sorted({GROUP_LABELS[g] for g, _, _ in new})

        def draw(img):  # chỉ khoanh người / xe; không vẽ vùng lên ảnh báo cho đỡ rối mắt
            for _, _, (x1, y1, x2, y2) in new:
                cv2.rectangle(img, (x1, y1), (x2, y2), (0, 255, 255), 4)

        img, frame_img = save_event_images(cam, crop_box(frame, box), frame, now, draw)
        label = ", ".join(labels)
        cam_name = self.camera_names.get(cam, cam)
        if z.get("virtual"):
            text = f"⚠️ {label} xuất hiện – {cam_name}\n{clock(now)}"
        else:
            text = f"⚠️ {label} vào vùng «{z['name']}» – {cam_name}\n{clock(now)}"
        if z.get("virtual"):
            notified, note = self.policy.send(cam, "camera", ("camera", cam), now, text, IMAGES_DIR / frame_img)
        else:  # vùng tự vẽ dùng khung giờ / thời gian chờ riêng của vùng
            # người có thời gian chờ riêng: xe / chó mèo vừa báo ở vùng đó không được chặn tin báo có người
            person = any(g == "person" for g, _, _ in new)
            notified, note = self.policy.send(
                cam, "zone", ("zone", z["id"], "person") if person else ("zone", z["id"]), now, text, IMAGES_DIR / frame_img,
                times=(z["start_time"], z["end_time"], z["cooldown"]), enabled=bool(z["notify"]))
            if notified and person:
                self.policy.last_sent[("zone", z["id"])] = now
        self.conn.execute(
            "INSERT INTO events(kind, camera, ts, last_seen, label, zone_id, score, img, frame_img, notified, note)"
            " VALUES ('zone', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (cam, now, now, label, None if z.get("virtual") else z["id"], conf, img, frame_img, int(notified), note))
        self.conn.commit()
        print(f"{datetime.now():%H:%M:%S}  {cam:<8}  vùng «{z['name']}»: {label}", flush=True)


class FaceMonitor:
    """Tìm mặt trong phần trên của mỗi người được phát hiện, so với ảnh mẫu của người quen.

    Mỗi người được theo dõi thành một "track": người lạ chỉ được ghi khi thấy ít nhất 2 lần
    (để kịp nhận ra nếu thật ra là người quen), cùng một người trong FACE_GAP giây chỉ ghi 1 sự kiện.
    """

    def __init__(self, conn, policy, analyzer, camera_names):
        self.conn, self.policy, self.analyzer, self.camera_names = conn, policy, analyzer, camera_names
        self.tracks = defaultdict(list)  # camera -> [track dict]
        self.known = np.zeros((0, 512), np.float32)
        self.known_ids = np.zeros(0, np.int64)
        self.people = {}
        self.signature = None

    def load(self):
        sig = self.conn.execute("SELECT COUNT(*), MAX(id) FROM faces").fetchone()
        self.people = {r["id"]: dict(r) for r in self.conn.execute("SELECT id, name, notify FROM people")}
        if tuple(sig) == self.signature:
            return
        self.signature = tuple(sig)
        rows = self.conn.execute("SELECT person_id, embedding FROM faces").fetchall()
        self.known = np.array([np.frombuffer(r["embedding"], np.float32) for r in rows], np.float32).reshape(-1, 512)
        self.known_ids = np.array([r["person_id"] for r in rows], np.int64)

    def match(self, emb):
        """Trả (person_id hoặc None, độ giống cao nhất)."""
        if not len(self.known):
            return None, 0.0
        sims = self.known @ emb
        i = int(sims.argmax())
        pid = int(self.known_ids[i])
        return (pid if sims[i] >= FACE_MATCH and pid in self.people else None), float(sims[i])

    def process(self, cam, frame, dets, now):
        """Trả về [(khung người, person_id)] những người nhận ra được tên trong khung này."""
        h, w = frame.shape[:2]
        recognized = []
        tracks = self.tracks[cam]
        # track người lạ mới thấy 1 lần thì chỉ giữ 10 giây, track đã ghi thì giữ FACE_GAP
        tracks[:] = [t for t in tracks if now - t["last_seen"] < (FACE_GAP if t["event_id"] else 10)]
        for group, conf, (x1, y1, x2, y2) in dets:
            if group != "person" or conf < 0.5:
                continue
            bw, bh = x2 - x1, y2 - y1
            rx1, ry1 = max(0, int(x1 - bw * 0.15)), max(0, int(y1 - bh * 0.08))
            rx2, ry2 = min(w, int(x2 + bw * 0.15)), min(h, int(y1 + max(bh * 0.5, bw * 1.2)))
            region = frame[ry1:ry2, rx1:rx2]
            if region.size == 0:
                continue
            faces = self.analyzer.detect(region, 320)
            if not faces:
                continue
            score, fbox, kps = faces[0]
            fbox = fbox + [rx1, ry1, rx1, ry1]
            kps = kps + [rx1, ry1]
            size = min(fbox[2] - fbox[0], fbox[3] - fbox[1])
            if size < FACE_MIN_SIZE or score < 0.6 or not is_frontal(kps, fbox):
                continue
            emb = self.analyzer.embed(frame, kps)
            pid, sim = self.match(emb)
            self.observe(cam, tracks, frame, (x1, y1, x2, y2), fbox.astype(int), emb, pid, sim, score * size, now)
            if pid is not None:
                recognized.append(((x1, y1, x2, y2), pid))
        return recognized

    def observe(self, cam, tracks, frame, pbox, fbox, emb, pid, sim, quality, now):
        def same(t):
            if pid is not None and t["pid"] is not None:
                return pid == t["pid"]
            close = float(t["emb"] @ emb)
            # cùng vị trí vài giây trước vẫn phải hơi giống mặt, tránh gộp 2 người đứng cùng chỗ
            return close > 0.45 or (now - t["last_seen"] < 5 and iou(t["pbox"], pbox) > 0.3 and close > 0.2)

        t = next((t for t in tracks if same(t)), None)
        if t is None:
            t = {"pid": None, "emb": emb, "pbox": pbox, "last_seen": now, "hits": 0, "quality": 0,
                 "sim": 0.0, "event_id": None, "frame": None, "fbox": None}
            tracks.append(t)
        t["pbox"], t["last_seen"] = pbox, now
        t["hits"] += 1
        upgraded = pid is not None and t["pid"] is None
        if upgraded:
            t["pid"] = pid
        # track đã biết tên chỉ lấy ảnh từ những lần cũng nhận ra đúng người đó
        improved = upgraded or (quality > t["quality"] * 1.15 and (t["pid"] is None or pid == t["pid"]))
        if improved:
            t.update(emb=emb, quality=quality, sim=sim, frame=frame, fbox=fbox)

        if t["event_id"] is None:
            if t["pid"] is not None or t["hits"] >= 2:
                self.create_event(cam, t, now)
        else:
            if improved:
                self.update_event(t)
            self.conn.execute("UPDATE events SET last_seen = ? WHERE id = ?", (now, t["event_id"]))
            self.conn.commit()

    def _draw(self, t):
        x1, y1, x2, y2 = t["fbox"]
        color = (0, 200, 0) if t["pid"] else (0, 0, 255)
        return lambda img: cv2.rectangle(img, (x1, y1), (x2, y2), color, 3)

    def _label(self, t):
        return self.people[t["pid"]]["name"] if t["pid"] in self.people else "Người lạ"

    def create_event(self, cam, t, now):
        img, frame_img = save_event_images(cam, face_crop(t["frame"], t["fbox"]), t["frame"], now, self._draw(t))
        label = self._label(t)
        icon = "👤" if t["pid"] else "❓"
        text = f"{icon} {label} – {self.camera_names.get(cam, cam)}\n{clock(now)}"
        if t["pid"] in self.people:  # người quen: chỉ báo khi người này nằm trong danh sách theo dõi
            if self.people[t["pid"]]["notify"]:
                notified, note = self.policy.send(cam, "watch", ("watch", cam, t["pid"]), now, text,
                                                  IMAGES_DIR / frame_img)
            else:
                notified, note = False, "Người này không nằm trong danh sách theo dõi"
        else:
            notified, note = self.policy.send(cam, "unknown", ("unknown", cam), now, text, IMAGES_DIR / frame_img)
        cur = self.conn.execute(
            "INSERT INTO events(kind, camera, ts, last_seen, label, person_id, score, img, frame_img, embedding,"
            " notified, note) VALUES ('face', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (cam, now, now, label, t["pid"], t["sim"], img, frame_img, to_blob(t["emb"]), int(notified), note))
        self.conn.commit()
        t["event_id"] = cur.lastrowid
        t["frame"] = None  # đã lưu ảnh, không giữ frame trong RAM
        print(f"{datetime.now():%H:%M:%S}  {cam:<8}  khuôn mặt: {label} (giống {t['sim']:.2f})", flush=True)

    def update_event(self, t):
        overwrite_event_images(self.conn, t["event_id"], face_crop(t["frame"], t["fbox"]), t["frame"], self._draw(t))
        self.conn.execute("UPDATE events SET label = ?, person_id = ?, score = ?, embedding = ? WHERE id = ?",
                          (self._label(t), t["pid"], t["sim"], to_blob(t["emb"]), t["event_id"]))
        t["frame"] = None
