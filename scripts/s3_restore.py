"""Tải và giải mã video đã chuyển lên S3 khi không còn máy chủ cũ (chỉ cần file khoá đã sao lưu + quyền đọc bucket).

    AWS_ACCESS_KEY_ID=... AWS_SECRET_ACCESS_KEY=... \\
      .venv/bin/python scripts/s3_restore.py --key camera-ai-s3.key --bucket <bucket> --out ./khoi-phuc \\
      [--region ap-southeast-1] [--endpoint https://...] [--camera cam1] [--day 2026-11-20]

Video ra đúng cấu trúc <out>/<camera>/<ngày>/<giờ>.mp4, file đã có thì bỏ qua. Không cần chỉ mục của máy chủ cũ:
đường dẫn gốc nằm trong phần đã mã hoá của từng object.
"""
import argparse
import base64
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import boto3  # noqa: E402

import s3store  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--key", required=True, help="file khoá tải ở Cài đặt → Lưu trữ S3")
    ap.add_argument("--bucket", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--region", default=s3store.DEFAULT_REGION)
    ap.add_argument("--endpoint", default=None, help="R2 / B2 / MinIO; bỏ trống với Amazon S3")
    ap.add_argument("--camera", help="chỉ lấy camera này")
    ap.add_argument("--day", help="chỉ lấy ngày này (YYYY-MM-DD)")
    a = ap.parse_args()
    key = base64.b64decode(Path(a.key).read_text().strip())
    if len(key) != 32:
        sys.exit("File khoá không đúng")
    s3 = boto3.client("s3", region_name=a.region, endpoint_url=a.endpoint)
    out = Path(a.out)
    n = skipped = failed = 0
    for page in s3.get_paginator("list_objects_v2").paginate(Bucket=a.bucket, Prefix=s3store.PREFIX):
        for o in page.get("Contents", []):
            if "/_test-" in o["Key"]:
                continue
            blob = s3.get_object(Bucket=a.bucket, Key=o["Key"])["Body"].read()
            try:
                rel, data = s3store.decrypt(key, blob)
            except s3store.S3Error as e:
                print(f"{o['Key']}: {e}")
                failed += 1
                continue
            cam, day, _ = rel.split("/")
            if (a.camera and cam != a.camera) or (a.day and day != a.day):
                continue
            dst = out / rel
            if dst.exists():
                skipped += 1
                continue
            dst.parent.mkdir(parents=True, exist_ok=True)
            tmp = dst.with_suffix(".tmp")
            tmp.write_bytes(data)
            os.replace(tmp, dst)
            n += 1
            if n % 50 == 0:
                print(f"đã giải mã {n} phút...")
    print(f"Xong: {n} phút mới, {skipped} đã có, {failed} lỗi → {out}")


if __name__ == "__main__":
    main()
