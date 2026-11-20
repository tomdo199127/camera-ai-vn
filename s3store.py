"""Kho video thứ hai trên S3 (hoặc dịch vụ tương thích S3: Cloudflare R2, Backblaze B2, Wasabi, MinIO...).

Ổ cứng sắp đầy thì recorder.py đẩy các phút video cũ nhất lên S3 thay vì xoá, rồi xoá bản trên máy. Kho S3 vượt giới
hạn (mặc định 900 GB) thì xoá các phút cũ nhất trên S3. Ảnh thu nhỏ và motion.json vẫn ở trên máy, nên trang Xem lại
hiện đủ như trước; lúc phát một phút trên S3, web.py tải về, giải mã vào bộ đệm trên máy rồi phát như file thường.

Mã hoá phía máy chủ trước khi gửi (AES-256-GCM), khoá chỉ nằm trên máy chủ (S3_DIR/s3.key): người có quyền vào tài
khoản AWS, kể cả admin tải file từ console, chỉ thấy dữ liệu rác. Tên object cũng là chuỗi ngẫu nhiên (HMAC), không lộ
tên camera hay giờ. Mất khoá là mất toàn bộ video trên S3: tải bản sao khoá ở Cài đặt → Ghi hình → Lưu trữ S3.

Mỗi object: MAGIC (4) + mã khoá (4) + nonce (12) + AES-GCM( độ dài đường dẫn (2) + "camera/ngày/tên.mp4" + MP4 ).
Đường dẫn nằm trong phần mã hoá: mất máy chủ vẫn khôi phục được bằng scripts/s3_restore.py chỉ với khoá + bucket.
"""
import base64
import hashlib
import hmac
import os
import re
import secrets
import sqlite3
import struct
import threading
import time
from pathlib import Path

from common import BASE_DIR

S3_DIR = Path(os.environ.get("LPR_S3_DIR", BASE_DIR / "data" / "s3"))  # ổ hệ thống, không phải ổ video đang bận
KEY_FILE = Path(os.environ.get("LPR_S3_KEY_FILE", S3_DIR / "s3.key"))
INDEX_DB = S3_DIR / "index.db"
CACHE_DIR = S3_DIR / "cache"
CACHE_MAX = int(float(os.environ.get("LPR_S3_CACHE_GB", "3")) * 1e9)  # video đã tải về để xem lại
PREFIX = "rec/"
MAGIC = b"CAI1"
DEFAULT_REGION = "ap-southeast-1"  # Singapore, gần Việt Nam nhất
DEFAULT_MAX_GB = 900
DEFAULT_RESERVE_GB = 20  # vùng dự phòng trên máy khi mất mạng: ~5 giờ ghi của 5 camera (~3,5 GB/giờ)
GB = 1e9


class S3Error(Exception):
    pass


def config(settings: dict, need_enabled: bool = False) -> dict | None:
    """Cấu hình S3 từ bảng settings; None nếu chưa đủ (chưa nhập bucket / key) hoặc chưa bật (need_enabled)."""
    c = {"endpoint": (settings.get("s3_endpoint") or "").strip(),
         "region": (settings.get("s3_region") or DEFAULT_REGION).strip(),
         "bucket": (settings.get("s3_bucket") or "").strip(),
         "access_key": (settings.get("s3_access_key") or "").strip(),
         "secret_key": (settings.get("s3_secret_key") or "").strip(),
         "enabled": settings.get("s3_enabled") == "1"}
    try:
        c["max_gb"] = float(settings.get("s3_max_gb") or DEFAULT_MAX_GB)
    except ValueError:
        c["max_gb"] = DEFAULT_MAX_GB
    try:
        c["reserve_gb"] = float(settings.get("s3_reserve_gb") or DEFAULT_RESERVE_GB)
    except ValueError:
        c["reserve_gb"] = DEFAULT_RESERVE_GB
    if not (c["bucket"] and c["access_key"] and c["secret_key"]):
        return None
    if need_enabled and not c["enabled"]:
        return None
    return c


_clients: dict[tuple, object] = {}


def client(c: dict):
    k = (c["endpoint"], c["region"], c["access_key"], c["secret_key"])
    if k not in _clients:
        try:
            import boto3
            from botocore.config import Config
        except ImportError:
            raise S3Error("Thiếu thư viện boto3: chạy lại deploy/install.sh để cài") from None
        cfg = Config(retries={"max_attempts": 5, "mode": "standard"}, connect_timeout=10, read_timeout=120,
                     # R2 / B2 / MinIO chưa hỗ trợ hết kiểu checksum mới mặc định của boto3
                     request_checksum_calculation="when_required", response_checksum_validation="when_required")
        _clients.clear()
        _clients[k] = boto3.client("s3", endpoint_url=c["endpoint"] or None, region_name=c["region"],
                                   aws_access_key_id=c["access_key"], aws_secret_access_key=c["secret_key"], config=cfg)
    return _clients[k]


# ---------- khoá mã hoá ----------
_key: bytes | None = None


def load_key(create: bool = False) -> bytes:
    """Khoá 32 byte. Chỉ tạo mới khi chưa có khoá VÀ chưa có video nào trên S3 (tạo lại khoá = mất video cũ)."""
    global _key
    if _key:
        return _key
    try:
        raw = base64.b64decode(KEY_FILE.read_text().strip())
        if len(raw) != 32:
            raise S3Error(f"Khoá {KEY_FILE} hỏng (không đủ 32 byte)")
        _key = raw
        return raw
    except FileNotFoundError:
        pass
    if not create:
        raise S3Error("Chưa có khoá giải mã S3 trên máy chủ")
    if count()[1]:
        raise S3Error(f"Mất khoá {KEY_FILE} trong khi S3 vẫn còn video mã hoá bằng nó: chép lại file khoá đã sao lưu "
                      "vào đúng chỗ đó. Không tự tạo khoá mới (video cũ sẽ không mở được nữa).")
    S3_DIR.mkdir(parents=True, exist_ok=True)
    tmp = KEY_FILE.with_suffix(".tmp")
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as f:
        f.write(base64.b64encode(secrets.token_bytes(32)).decode() + "\n")
    os.replace(tmp, KEY_FILE)
    print(f"[s3] đã tạo khoá mã hoá mới {KEY_FILE} — nhớ tải bản sao lưu ở trang Cài đặt", flush=True)
    return load_key()


def key_id(key: bytes) -> bytes:
    return hashlib.sha256(b"key-id:" + key).digest()[:4]


def object_name(key: bytes, rel: str) -> str:
    return PREFIX + hmac.new(key, b"name:" + rel.encode(), hashlib.sha256).hexdigest()[:40]


def encrypt(key: bytes, rel: str, data: bytes) -> bytes:
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    nonce = secrets.token_bytes(12)
    r = rel.encode()
    head = MAGIC + key_id(key)
    return head + nonce + AESGCM(key).encrypt(nonce, struct.pack(">H", len(r)) + r + data, head)


def decrypt(key: bytes, blob: bytes) -> tuple[str, bytes]:
    from cryptography.exceptions import InvalidTag
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    if blob[:4] != MAGIC:
        raise S3Error("Object không phải video do hệ thống này mã hoá")
    if blob[4:8] != key_id(key):
        raise S3Error("Video được mã hoá bằng khoá khác với khoá đang có trên máy chủ")
    try:
        plain = AESGCM(key).decrypt(blob[8:20], blob[20:], blob[:8])
    except InvalidTag:
        raise S3Error("Giải mã thất bại: dữ liệu trên S3 bị sửa hoặc hỏng") from None
    n = struct.unpack(">H", plain[:2])[0]
    return plain[2:2 + n].decode(), plain[2 + n:]


# ---------- chỉ mục: phút nào đang nằm trên S3 ----------
_db: sqlite3.Connection | None = None
_db_lock = threading.Lock()


def db() -> sqlite3.Connection:
    global _db
    if _db is None:
        S3_DIR.mkdir(parents=True, exist_ok=True)
        conn = sqlite3.connect(INDEX_DB, timeout=30, check_same_thread=False, isolation_level=None)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        conn.execute("""CREATE TABLE IF NOT EXISTS segs (
            cam TEXT NOT NULL, day TEXT NOT NULL, name TEXT NOT NULL,
            obj TEXT NOT NULL, size INTEGER NOT NULL, dur REAL, at REAL NOT NULL,
            PRIMARY KEY (cam, day, name))""")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_segs_time ON segs(day, name)")
        _db = conn
    return _db


def q(sql: str, args=()) -> list:
    with _db_lock:
        return db().execute(sql, args).fetchall()


def count() -> tuple[int, int]:
    """(tổng byte, số phút) trên S3."""
    b, n = q("SELECT COALESCE(SUM(size), 0), COUNT(*) FROM segs")[0]
    return b, n


def day_segs(cam: str, day: str) -> dict[str, float | None]:
    """{tên file: độ dài} các phút của camera trong ngày đang nằm trên S3."""
    return dict(q("SELECT name, dur FROM segs WHERE cam = ? AND day = ?", (cam, day)))


def days(cam: str) -> dict[str, int]:
    return dict(q("SELECT day, COUNT(*) FROM segs WHERE cam = ? GROUP BY day", (cam,)))


def has_day(cam: str, day: str) -> bool:
    return bool(q("SELECT 1 FROM segs WHERE cam = ? AND day = ? LIMIT 1", (cam, day)))


def per_cam() -> dict[str, dict]:
    return {cam: {"bytes": b, "files": n, "oldest": k0, "newest": k1}
            for cam, b, n, k0, k1 in q("SELECT cam, SUM(size), COUNT(*), MIN(day || '/' || name),"
                                       " MAX(day || '/' || name) FROM segs GROUP BY cam")}


# ---------- đẩy / tải / xoá ----------
def upload(c: dict, cam: str, day: str, name: str, path: Path, dur: float | None) -> int:
    """Mã hoá rồi đẩy một phút video lên S3, ghi vào chỉ mục. Trả về số byte của file gốc."""
    key = load_key(create=True)
    rel = f"{cam}/{day}/{name}"
    data = path.read_bytes()
    obj = object_name(key, rel)
    try:
        client(c).put_object(Bucket=c["bucket"], Key=obj, Body=encrypt(key, rel, data),
                             ContentType="application/octet-stream")
    except S3Error:
        raise
    except Exception as e:
        raise S3Error(short_error(e)) from None
    with _db_lock:
        db().execute("INSERT OR REPLACE INTO segs(cam, day, name, obj, size, dur, at) VALUES (?, ?, ?, ?, ?, ?, ?)",
                     (cam, day, name, obj, len(data), dur, time.time()))
    return len(data)


_fetch_locks: dict[str, threading.Lock] = {}
_fetch_guard = threading.Lock()


def fetch(c: dict, cam: str, day: str, name: str) -> Path:
    """Đường dẫn file MP4 đã giải mã trong bộ đệm (tải từ S3 nếu chưa có). Nhiều yêu cầu cùng lúc chỉ tải một lần."""
    rows = q("SELECT obj FROM segs WHERE cam = ? AND day = ? AND name = ?", (cam, day, name))
    if not rows:
        raise FileNotFoundError(name)
    obj = rows[0][0]
    out = CACHE_DIR / f"{obj[len(PREFIX):]}.mp4"
    with _fetch_guard:
        lock = _fetch_locks.setdefault(obj, threading.Lock())
    with lock:
        if out.exists():
            os.utime(out)
            return out
        key = load_key()
        try:
            blob = client(c).get_object(Bucket=c["bucket"], Key=obj)["Body"].read()
        except Exception as e:
            raise S3Error(short_error(e)) from None
        rel, data = decrypt(key, blob)
        if rel != f"{cam}/{day}/{name}":
            raise S3Error("Object trên S3 không khớp với phút video cần xem")
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        tmp = out.with_suffix(f".{threading.get_ident()}.tmp")
        tmp.write_bytes(data)
        os.replace(tmp, out)
    with _fetch_guard:
        _fetch_locks.pop(obj, None)
    trim_cache()
    return out


def trim_cache():
    try:
        files = [(f.stat().st_mtime, f.stat().st_size, f.path) for f in os.scandir(CACHE_DIR) if f.name.endswith(".mp4")]
    except OSError:
        return
    total = sum(f[1] for f in files)
    for _, size, path in sorted(files):
        if total <= CACHE_MAX:
            break
        try:
            os.remove(path)
            total -= size
        except OSError:
            pass


def delete(c: dict, rows: list[tuple[str, str, str]]) -> int:
    """Xoá các phút (camera, ngày, tên) khỏi S3 và chỉ mục. Trả về số byte đã xoá."""
    if not rows:
        return 0
    found = []
    for cam, day, name in rows:
        r = q("SELECT obj, size FROM segs WHERE cam = ? AND day = ? AND name = ?", (cam, day, name))
        if r:
            found.append((cam, day, name, r[0][0], r[0][1]))
    freed = 0
    for i in range(0, len(found), 1000):
        part = found[i:i + 1000]
        try:
            res = client(c).delete_objects(Bucket=c["bucket"],
                                           Delete={"Objects": [{"Key": f[3]} for f in part], "Quiet": True})
        except Exception as e:
            raise S3Error(short_error(e)) from None
        failed = {e["Key"] for e in res.get("Errors", [])}
        with _db_lock:
            for cam, day, name, obj, size in part:
                if obj in failed:
                    continue
                db().execute("DELETE FROM segs WHERE cam = ? AND day = ? AND name = ?", (cam, day, name))
                freed += size
                try:
                    os.remove(CACHE_DIR / f"{obj[len(PREFIX):]}.mp4")
                except OSError:
                    pass
        if failed:
            raise S3Error(f"S3 không xoá được {len(failed)} object")
    return freed


def oldest(limit: int) -> list[tuple[str, str, str, int]]:
    """Các phút cũ nhất trên S3 (mọi camera): (camera, ngày, tên, byte)."""
    return q("SELECT cam, day, name, size FROM segs ORDER BY day, name LIMIT ?", (limit,))


BUCKET_RE = re.compile(r"^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$")


def bucket_status(c: dict) -> tuple[str, str]:
    """("mine" | "free" | "taken", vùng của bucket nếu biết). Tên bucket là duy nhất trên toàn AWS:
    "taken" = bucket đã có và thuộc tài khoản khác (key đủ quyền mà vẫn bị từ chối)."""
    from botocore.exceptions import ClientError
    try:
        r = client(c).head_bucket(Bucket=c["bucket"])
        return "mine", r.get("ResponseMetadata", {}).get("HTTPHeaders", {}).get("x-amz-bucket-region", c["region"])
    except ClientError as e:
        code = str(e.response.get("Error", {}).get("Code"))
        region = e.response.get("ResponseMetadata", {}).get("HTTPHeaders", {}).get("x-amz-bucket-region", "")
        if code in ("404", "NoSuchBucket", "NotFound"):
            return "free", ""
        if code in ("403", "AccessDenied", "Forbidden"):
            return "taken", region
        raise S3Error(short_error(e)) from None
    except Exception as e:
        raise S3Error(short_error(e)) from None


def ensure_bucket(c: dict) -> bool:
    """Tạo bucket nếu tên còn trống (chặn truy cập công khai). True nếu vừa tạo; bucket của mình đã có thì để nguyên."""
    from botocore.exceptions import ClientError
    status, region = bucket_status(c)
    if status == "mine":
        if region and region != c["region"] and not c["endpoint"]:
            raise S3Error(f"Bucket “{c['bucket']}” nằm ở vùng {region}: sửa ô Vùng thành {region}")
        return False
    if status == "taken":
        raise S3Error(f"Tên bucket “{c['bucket']}” đã có người khác dùng (tên là duy nhất trên toàn AWS): chọn tên khác")
    s3 = client(c)
    args = {"Bucket": c["bucket"]}
    if c["region"] not in ("us-east-1", "auto", ""):
        args["CreateBucketConfiguration"] = {"LocationConstraint": c["region"]}
    try:
        s3.create_bucket(**args)
    except ClientError as e:
        code = e.response.get("Error", {}).get("Code")
        if code == "BucketAlreadyOwnedByYou":
            return False
        if code == "BucketAlreadyExists":
            raise S3Error(f"Tên bucket “{c['bucket']}” đã có người khác dùng: chọn tên khác") from None
        raise S3Error(short_error(e)) from None
    if not c["endpoint"]:  # Amazon S3: chặn hẳn mọi cách mở công khai (bucket mới mặc định đã chặn, đặt lại cho chắc)
        try:
            s3.put_public_access_block(Bucket=c["bucket"], PublicAccessBlockConfiguration={
                "BlockPublicAcls": True, "IgnorePublicAcls": True, "BlockPublicPolicy": True,
                "RestrictPublicBuckets": True})
        except Exception:
            pass
    print(f"[s3] đã tạo bucket {c['bucket']} ({c['region']})", flush=True)
    return True


def test(c: dict) -> dict:
    """Thử ghi / đọc / xoá một object 8 MB đã mã hoá, đo tốc độ đẩy lên."""
    key = load_key(create=True)
    data = secrets.token_bytes(8 * 2**20)
    rel = f"_test/{secrets.token_hex(4)}"
    obj = PREFIX + "_test-" + secrets.token_hex(8)
    s3 = client(c)
    try:
        t = time.time()
        s3.put_object(Bucket=c["bucket"], Key=obj, Body=encrypt(key, rel, data))
        up = time.time() - t
        t = time.time()
        blob = s3.get_object(Bucket=c["bucket"], Key=obj)["Body"].read()
        down = time.time() - t
        s3.delete_object(Bucket=c["bucket"], Key=obj)
    except Exception as e:
        raise S3Error(short_error(e)) from None
    if decrypt(key, blob) != (rel, data):
        raise S3Error("Đọc lại không khớp dữ liệu đã ghi")
    return {"up_mbps": round(len(blob) * 8 / up / 1e6, 1), "down_mbps": round(len(blob) * 8 / down / 1e6, 1)}


def short_error(e: Exception) -> str:
    """Lỗi boto3 dễ đọc, không kèm khoá truy cập."""
    code = getattr(e, "response", {}).get("Error", {}).get("Code") if hasattr(e, "response") else None
    hints = {"NoSuchBucket": "Không có bucket này (kiểm tra tên bucket và vùng)",
             "InvalidAccessKeyId": "Access key không đúng",
             "SignatureDoesNotMatch": "Secret key không đúng",
             "AccessDenied": "Key không có quyền với bucket này (cần PutObject, GetObject, DeleteObject)",
             "PermanentRedirect": "Bucket nằm ở vùng khác: sửa ô Vùng (region)",
             "AuthorizationHeaderMalformed": "Sai vùng (region) của bucket"}
    if code:
        return hints.get(code, f"S3 báo lỗi {code}")
    return f"{type(e).__name__}: {str(e)[:200]}"
