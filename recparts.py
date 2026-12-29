"""Đóng gói lại một phút video ghi hình thành fMP4 (không nén lại, ~0,1 giây một phút) để trang Xem lại nối các phút
liền nhau vào một thẻ video duy nhất. Các phút vừa dùng giữ trong bộ nhớ."""

import struct
import subprocess
import threading
from collections import OrderedDict

CACHE_MB = 64
SCALE = 90000

_cache: OrderedDict[str, dict] = OrderedDict()
_lock = threading.Lock()


def boxes(b, a: int = 0, end: int | None = None):
    end = len(b) if end is None else end
    while a + 8 <= end:
        n, kind = struct.unpack_from(">I4s", b, a)
        head = 8
        if n == 1:
            n, head = struct.unpack_from(">Q", b, a + 8)[0], 16
        elif n == 0:
            n = end - a
        if n < head:
            return
        yield kind, a, a + head, min(a + n, end)
        a += n


def find(b, path, a=0, end=None):
    for kind, _, body, stop in boxes(b, a, end):
        if kind == path[0]:
            return (body, stop) if len(path) == 1 else find(b, path[1:], body, stop)
    return None


def video_time(b, body: int, stop: int):
    """(giờ bắt đầu, độ dài) của phần hình trong một moof, tính bằng 1/SCALE giây; None nếu moof không có hình (track 1)."""
    for kind, _, x, y in boxes(b, body, stop):
        if kind != b"traf":
            continue
        start, dur, default, track = 0, 0, 0, 0
        for k, _, p, q in boxes(b, x, y):
            flags = int.from_bytes(b[p + 1:p + 4], "big")
            if k == b"tfhd":
                track = struct.unpack_from(">I", b, p + 4)[0]
                o = p + 8 + (8 if flags & 1 else 0) + (4 if flags & 2 else 0)
                if flags & 8:
                    default = struct.unpack_from(">I", b, o)[0]
            elif k == b"tfdt":
                start = struct.unpack_from(">Q" if b[p] == 1 else ">I", b, p + 4)[0]
            elif k == b"trun":
                n = struct.unpack_from(">I", b, p + 4)[0]
                o = p + 8 + (4 if flags & 1 else 0) + (4 if flags & 4 else 0)
                step = 4 * sum(bool(flags & f) for f in (0x100, 0x200, 0x400, 0x800))
                dur += sum(struct.unpack_from(">I", b, o + i * step)[0] for i in range(n)) if flags & 0x100 else n * default
        if track == 1:
            return start, dur
    return None


def split(b: bytes) -> dict:
    """fMP4 của ffmpeg -> {init, data (các moof + mdat), marks: [(giây bắt đầu, vị trí trong data)], dur}."""
    init_end, marks, end = 0, [], 0.0
    for kind, a, body, stop in boxes(b):
        if kind in (b"ftyp", b"moov"):
            init_end = stop
        elif kind == b"moof" and init_end and (t := video_time(b, body, stop)):
            marks.append((t[0] / SCALE, a - init_end))
            end = (t[0] + t[1]) / SCALE
    if not marks:
        raise ValueError("file không có hình")
    return {"init": b[:init_end], "data": b[init_end:], "marks": marks, "dur": end}


def part_at(p: dict, start: float) -> int:
    """Vị trí trong data của đoạn (bắt đầu bằng khung khoá) chứa giây start."""
    return max((o for t, o in p["marks"] if t <= start), default=p["marks"][0][1])


def package(path) -> dict:
    """ValueError nếu file hỏng hoặc chưa ghi xong."""
    path = str(path)
    with _lock:
        if path in _cache:
            _cache.move_to_end(path)
            return _cache[path]
    try:
        r = subprocess.run(
            ["ffmpeg", "-nostdin", "-v", "error", "-i", path, "-map", "0:v:0", "-map", "0:a:0?", "-c", "copy",
             "-video_track_timescale", str(SCALE), "-f", "mp4",
             "-movflags", "+frag_keyframe+empty_moov+default_base_moof", "pipe:1"],
            stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, timeout=20)
        if r.returncode or not r.stdout:
            raise ValueError("ffmpeg không đọc được file")
        p = split(r.stdout)
    except (subprocess.TimeoutExpired, struct.error) as e:
        raise ValueError(str(e)) from None
    with _lock:
        _cache[path] = p
        while len(_cache) > 1 and sum(len(x["data"]) for x in _cache.values()) > CACHE_MB * 2**20:
            _cache.popitem(last=False)
    return p
