"""BGMのビートと小節頭（ダウンビート）を検出して src/beats.json に書き出す。

使い方:
  python scripts/detect-beats.py public/bgm/bgm.wav src/beats.json [--beats-per-bar 4] [--no-grid]

- librosa でビートを検出し、テンポ一定とみなして等間隔グリッドに整える（--no-grid で生の検出値）。
- 低域（キック帯域）のアタックが最も強い位相を小節頭とみなす。
- BGMを差し替えたら、このスクリプトを再実行するだけで動画のカット・テロップ・ズームが追従する。
"""
import argparse
import json
import os

import librosa
import numpy as np

p = argparse.ArgumentParser()
p.add_argument("audio")
p.add_argument("out")
p.add_argument("--beats-per-bar", type=int, default=4)
p.add_argument("--no-grid", action="store_true")
args = p.parse_args()

y, sr = librosa.load(args.audio, sr=22050, mono=True)
duration = len(y) / sr
hop = 256
onset = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
tempo, frames = librosa.beat.beat_track(onset_envelope=onset, sr=sr, hop_length=hop, units="frames")
tempo = float(np.atleast_1d(tempo)[0])
detected = librosa.frames_to_time(frames, sr=sr, hop_length=hop)
if len(detected) < 8:
    raise SystemExit("ビートをほとんど検出できませんでした")

if args.no_grid:
    beats = detected
else:
    # テンポ一定の等間隔グリッドにフィットし、曲の頭〜終わりまで延長する
    idx = np.arange(len(detected))
    period, offset = np.polyfit(idx, detected, 1)
    k0 = int(np.ceil(-offset / period - 1e-6))
    k1 = int(np.floor((duration - offset) / period))
    beats = offset + period * np.arange(k0, k1 + 1)
    tempo = 60 / period

# 小節頭の位相：キック帯域（〜150Hz）のオンセットが最も強い位相
S = np.abs(librosa.stft(y, hop_length=hop))
freqs = librosa.fft_frequencies(sr=sr)
low = librosa.onset.onset_strength(S=librosa.amplitude_to_db(S[freqs < 150]), sr=sr, hop_length=hop)
bf = np.clip(librosa.time_to_frames(beats, sr=sr, hop_length=hop), 0, len(low) - 1)
strength = np.array([low[max(0, f - 2) : f + 3].max() for f in bf])
bpb = args.beats_per_bar
scores = [strength[ph::bpb].sum() for ph in range(bpb)]
phase = int(np.argmax(scores))

# 小節頭より前に余ったビートはアウフタクト（小節番号 -1）
beat_list = []
for i, t in enumerate(beats):
    rel = i - phase
    beat_list.append(
        {
            "t": round(float(t), 4),
            "bar": rel // bpb,
            "beat": rel % bpb,
            "strength": round(float(strength[i] / (strength.max() or 1)), 3),
        }
    )
downbeats = [b["t"] for b in beat_list if b["beat"] == 0]

result = {
    "source": os.path.basename(args.audio),
    "duration": round(duration, 3),
    "bpm": round(tempo, 2),
    "beatsPerBar": bpb,
    "beats": beat_list,
    "downbeats": downbeats,
    "detected": [round(float(t), 4) for t in detected],
}
with open(args.out, "w") as f:
    json.dump(result, f, ensure_ascii=False, indent=1)
print(f"{args.out}: {tempo:.2f} BPM, {len(beat_list)} beats, {len(downbeats)} bars, first downbeat {downbeats[0]:.3f}s")
