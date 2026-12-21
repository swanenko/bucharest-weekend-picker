#!/usr/bin/env python3
"""Optional helper to download place photos locally into assets/images/
and update data/places.json to point at the local files (zero external hotlink risk).

Usage:
    python3 scripts/download_images.py           # download & rewrite data/places.json
    python3 scripts/download_images.py --dry-run # preview only
"""
import argparse
import json
import mimetypes
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLACES_PATH = ROOT / "data" / "places.json"
IMAGES_DIR = ROOT / "assets" / "images"

EXT_BY_CT = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
}

def download_one(url, out_stem):
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; BucharestPickerFetcher/1.0)"}
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        ct = resp.headers.get("Content-Type", "").split(";")[0].strip().lower()
        ext = EXT_BY_CT.get(ct) or mimetypes.guess_extension(ct) or ".jpg"
        data = resp.read()
        target = IMAGES_DIR / f"{out_stem}{ext}"
        target.write_bytes(data)
        return target.name

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    places = json.loads(PLACES_PATH.read_text(encoding="utf-8"))
    ok = 0
    failed = []

    for place in places:
        pid = place["id"]
        urls = [u for u in (place.get("image"), place.get("imageFallback")) if u and u.startswith("http")]
        if not urls:
            print(f"[skip] {pid} (already local or empty)")
            continue
        if args.dry_run:
            print(f"[dry-run] {pid} <- {urls[0]}")
            continue

        downloaded = None
        for u in urls:
            try:
                downloaded = download_one(u, pid)
                break
            except Exception as e:
                print(f"  [warn] {pid} failed from {u}: {e}", file=sys.stderr)

        if downloaded:
            # Bare filename resolves via config.json -> imagesBasePath ("assets/images/")
            place["image"] = downloaded
            ok += 1
            print(f"[ok]   {pid} -> assets/images/{downloaded}")
        else:
            failed.append(pid)

    if not args.dry_run:
        PLACES_PATH.write_text(json.dumps(places, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"\nDone: {ok} downloaded, {len(failed)} kept remote.")
        if failed:
            print("Failed IDs:", ", ".join(failed))

if __name__ == "__main__":
    main()
