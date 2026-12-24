#!/usr/bin/env bash
# 書き出した動画の「映像の切り替わり」がBGMのビートに乗っているか確認する。
# 使い方: bash scripts/qa-sync.sh out/plant-care-card-intro.mp4
set -euo pipefail
VIDEO="$1"
TMP="$(mktemp -d)"
ffmpeg -v error -y -i "$VIDEO" -vn -ac 1 -ar 22050 "$TMP/a.wav"
.venv/bin/python scripts/detect-beats.py "$TMP/a.wav" "$TMP/beats.json" >/dev/null
ffmpeg -v info -i "$VIDEO" -vf "scdet=threshold=2" -an -f null - 2>&1 \
  | grep -o "lavfi.scd.time: [0-9.]*" | awk '{print $2}' > "$TMP/cuts.txt"
python3 - "$TMP/beats.json" "$TMP/cuts.txt" <<'PY'
import json, sys
beats = [b["t"] for b in json.load(open(sys.argv[1]))["beats"]]
cuts = [float(x) for x in open(sys.argv[2]).read().split()]
frame = 1000 / 30
bad = 0
for c in cuts:
    off = min(abs(c - t) for t in beats) * 1000
    ok = off <= frame * 1.5
    bad += not ok
    print(f"{c:7.3f}s  ビートとのずれ {off:5.1f}ms  {'OK' if ok else 'NG'}")
print(f"{len(cuts)} 箇所中 NG {bad} 箇所")
sys.exit(1 if bad else 0)
PY
ffmpeg -v info -i "$VIDEO" -af volumedetect -vn -f null - 2>&1 | grep -E "max_volume|mean_volume" | sed 's/.*\] //'
rm -rf "$TMP"
