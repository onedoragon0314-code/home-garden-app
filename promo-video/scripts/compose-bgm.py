"""家庭菜園ノート紹介動画用のオリジナルBGMを合成する（120BPM・4/4・16小節＋余韻）。

構成（小節番号は0始まり）:
  0-1   イントロ   マリンバ＋パッドのみ（2小節目末にライザー）
  2-3   ビルド     キック＋ハイハット
  4-14  メイン     フルグルーヴ（4・7・9・11・13小節頭にクラッシュ）
  15    エンド     最後の和音を鳴らして余韻

使い方: python scripts/compose-bgm.py public/bgm/bgm.wav
"""
import sys

import numpy as np
import soundfile as sf

SR = 44100
BPM = 120
BEAT = 60 / BPM
BAR = BEAT * 4
BARS = 16
TAIL = 2.0
N = int((BARS * BAR + TAIL) * SR)
rng = np.random.default_rng(7)
mix = np.zeros((N, 2))


def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i] * gain
    mix[i : i + len(sig), 0] += sig * (1 - pan) / 2 * 2 ** 0.5
    mix[i : i + len(sig), 1] += sig * (1 + pan) / 2 * 2 ** 0.5


def env(n, attack, decay):
    t = np.arange(n) / SR
    return np.minimum(t / max(attack, 1e-4), 1) * np.exp(-t / decay)


def hz(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def onepole_hp(x, a=0.9):
    y = np.zeros_like(x)
    prev_x = prev_y = 0.0
    for i, v in enumerate(x):
        prev_y = a * (prev_y + v - prev_x)
        prev_x = v
        y[i] = prev_y
    return y


# ---- 音色 ----
def kick():
    n = int(0.45 * SR)
    t = np.arange(n) / SR
    f = 45 + 95 * np.exp(-t / 0.04)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(n, 0.001, 0.16) + 0.3 * rng.standard_normal(n) * env(n, 0.0005, 0.004)


HAT_SRC = onepole_hp(rng.standard_normal(int(0.08 * SR)), 0.6)


def hat(open_=False):
    n = int((0.25 if open_ else 0.06) * SR)
    src = onepole_hp(rng.standard_normal(n), 0.6)
    return src * env(n, 0.0005, 0.07 if open_ else 0.015)


def clap():
    n = int(0.3 * SR)
    noise = onepole_hp(rng.standard_normal(n), 0.85)
    e = np.zeros(n)
    for k, off in enumerate([0, 0.01, 0.02]):
        i = int(off * SR)
        e[i:] += env(n - i, 0.0005, 0.012 if k < 2 else 0.09)
    return noise * e * 0.8


def marimba(m, dur=0.5):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = hz(m)
    s = np.sin(2 * np.pi * f * t) * env(n, 0.002, 0.28)
    s += 0.35 * np.sin(2 * np.pi * f * 4 * t) * env(n, 0.001, 0.05)
    s += 0.15 * np.sin(2 * np.pi * f * 10 * t) * env(n, 0.0005, 0.012)
    return s


def bass(m, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = hz(m)
    s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t) + 0.1 * np.sin(2 * np.pi * 3 * f * t)
    return s * env(n, 0.005, dur * 0.7)


def pad(notes, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for m in notes:
        for det in (-0.08, 0.08):
            s += np.sin(2 * np.pi * hz(m + det) * t)
    a = np.minimum(t / 0.4, 1) * np.minimum((dur - t) / 0.4, 1)
    return s / len(notes) * np.clip(a, 0, 1)


def crash():
    n = int(2.2 * SR)
    return onepole_hp(rng.standard_normal(n), 0.5) * env(n, 0.001, 0.7)


def riser(dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = onepole_hp(rng.standard_normal(n), 0.7)
    return noise * (t / dur) ** 2.5


# ---- 進行（C - G - Am - F） ----
CHORDS = [
    (48, [60, 64, 67, 72]),  # C
    (43, [59, 62, 67, 71]),  # G
    (45, [60, 64, 69, 72]),  # Am
    (41, [60, 65, 69, 72]),  # F
]
ARP = [0, 1, 2, 3, 2, 1, 2, 3]
CRASH_BARS = {4, 7, 9, 11, 13}

for bar in range(BARS):
    t0 = bar * BAR
    root, notes = CHORDS[bar % 4]
    last = bar == BARS - 1

    if last:
        # 最後の和音
        for m in notes:
            add(marimba(m, 2.5), t0, 0.22)
        add(pad(notes, BAR + TAIL), t0, 0.10)
        add(bass(root, 2.5), t0, 0.45)
        add(kick(), t0, 0.9)
        add(crash(), t0, 0.20)
        continue

    add(pad(notes, BAR), t0, 0.07)
    for i, deg in enumerate(ARP):
        add(marimba(notes[deg] + (12 if bar >= 4 and i % 4 == 3 else 0)), t0 + i * BEAT / 2, 0.16, pan=-0.3 + 0.6 * (i % 2))

    if bar >= 2:
        for i in range(8):
            add(hat(open_=(bar >= 4 and i % 2 == 1)), t0 + i * BEAT / 2, 0.10 if i % 2 else 0.06, pan=0.4)
        kicks = [0, 2] if bar < 4 else [0, 1, 2, 3]
        for b in kicks:
            add(kick(), t0 + b * BEAT, 0.85)
    if bar >= 4:
        for b in (1, 3):
            add(clap(), t0 + b * BEAT, 0.35)
        for i in range(8):
            if i in (0, 3, 4, 6):
                add(bass(root + (12 if i == 6 else 0), BEAT / 2), t0 + i * BEAT / 2, 0.38)
    if bar in CRASH_BARS:
        add(crash(), t0, 0.16)
    if bar == 1:
        add(riser(BAR), t0, 0.10)
    if bar == 3:
        add(riser(BAR), t0, 0.08)

# マスター：軽いサチュレーション＋ノーマライズ
mix = np.tanh(mix * 1.4)
mix /= np.max(np.abs(mix)) / 0.89
fade = int(1.0 * SR)
mix[-fade:] *= np.linspace(1, 0, fade)[:, None]

out = sys.argv[1] if len(sys.argv) > 1 else "public/bgm/bgm.wav"
sf.write(out, mix, SR)
print(f"wrote {out}: {N / SR:.2f}s, {BPM}BPM, {BARS} bars")
