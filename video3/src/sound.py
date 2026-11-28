#!/usr/bin/env python3
"""«Каспий екінші Арал бола ма?» — original score + SFX + mix under the voice.
Built on the deni-2d-3d sound.py recipe (synth dombra / kobyz / drone, synth ambiences, ducking, -14 LUFS),
adapted for an 8-minute documentary: fast FFT filters for long buffers, cues from timeline.js shot starts.
Run: python3 -I sound.py VOICE.wav OUT.wav"""
import json, os, re, subprocess, sys, numpy as np

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
VOICE, OUT = sys.argv[1], sys.argv[2]
WORDS = json.load(open(os.path.join(HERE, "words.json"), encoding="utf-8"))
TL = json.loads(re.search(r"=(\{.*\})", open(os.path.join(HERE, "timeline.js"), encoding="utf-8").read(), re.S).group(1))
SH = TL["shots"]; DUR = TL["duration"]; N = int(round(DUR * SR))
R = np.random.default_rng(2026)
t_ = lambda s: int(round(s * SR))
ST = [s["start"] for s in SH]

def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def put(buf, x, t0, g=1.0, pan=0.0):
    i = t_(t0)
    if x.ndim == 1: x = np.stack([x * np.sqrt(1 - pan), x * np.sqrt(1 + pan)], 1)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), N - i)
    if n > 0: buf[i:i + n] += g * x[:n]
def db(x): return 10 ** (x / 20)
def env(n, a, r):
    e = np.ones(n); A = min(n, int(a * SR)); Rr = min(n - A, int(r * SR))
    if A: e[:A] = np.linspace(0, 1, A)
    if Rr: e[n - Rr:] *= np.linspace(1, 0, Rr) ** 2
    return e
def lp_fast(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X /= (1 + (f / fc) ** 4) ** 0.5
    return np.fft.irfft(X, len(x))
def bp_fast(x, f0, q):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (q * (f / f0 - f0 / np.maximum(f, 1))) ** 2) ** 0.5
    return np.fft.irfft(X, len(x))
def m2f(m): return 440 * 2 ** ((m - 69) / 12)
NOTE = {n: i for i, n in enumerate(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"])}
def nm(s): return 12 * (int(s[-1]) + 1) + NOTE[s[:-1]]
def noise(n): return R.standard_normal(n)

# ---------------- instruments ----------------
_dc = {}
def dombra(f, dur=0.9, bright=0.5):
    k = (round(f, 1), round(bright, 1))
    if k in _dc: return _dc[k]
    n = int(dur * SR); p = max(2, int(SR / f)); b = lp_fast(R.random(p * 4) * 2 - 1, 1500 + 4000 * bright)[:p]
    y = np.zeros(n); d = 0.996 - 0.002 * (f / 400); j = 0
    for i in range(n):
        y[i] = b[j]; nj = (j + 1) % p; b[j] = d * 0.5 * (b[j] + b[nj]); j = nj
    y = (y + bp_fast(y, 230, 3) * 0.35 + bp_fast(y, 480, 4) * 0.2) * env(n, 0.002, 0.3)
    _dc[k] = y / (np.abs(y).max() + 1e-9); return _dc[k]
def kobyz(notes, vib=5.2, breath=0.12):
    end = max(a + d for a, d, *_ in notes) + 0.6; n = int(end * SR); y = np.zeros(n)
    for a, d, m, v in notes:
        i0, nn = int(a * SR), int((d + 0.35) * SR); nn = min(nn, n - i0)
        tl = np.arange(nn) / SR; f = m2f(m) * (1 + 0.006 * np.sin(2 * np.pi * vib * tl) * np.clip(tl / 0.4, 0, 1))
        ph = 2 * np.pi * np.cumsum(f) / SR
        s = sum(np.sin(k * ph) / k ** 1.1 * (1 if k < 6 else 0.6) for k in range(1, 14))
        s += breath * (R.random(nn) * 2 - 1) * (0.6 + 0.4 * np.sin(ph))
        e = np.clip(tl / 0.15, 0, 1) * np.clip((d + 0.35 - tl) / 0.35, 0, 1) ** 1.5
        y[i0:i0 + nn] += v * s * e
    return (bp_fast(y, 900, 0.7) * 0.6 + bp_fast(y, 2600, 2.5) * 0.25 + lp_fast(y, 3500) * 0.35) * 0.18
def drone(dur, midi, vel=1.0):
    n = int(dur * SR); tl = np.arange(n) / SR; y = np.zeros(n)
    for m in midi:
        ph = 2 * np.pi * np.cumsum(m2f(m) * (1 + 0.002 * np.sin(2 * np.pi * 0.21 * tl + m))) / SR
        y += sum(np.sin(k * ph) / k ** 1.4 for k in range(1, 9))
    return lp_fast(y + 0.1 * noise(n), 1200) * vel * 0.07 * env(n, 2.0, 2.5)

MUS = np.zeros((N, 2))
THEME = [(0, .9, "A4", .9), (.9, .45, "G4", .8), (1.35, .45, "F4", .8), (1.8, 1.2, "E4", .85), (3, .6, "D4", .8), (3.6, .6, "F4", .8), (4.2, 1.6, "D4", .9)]
THEME2 = [(0, .6, "D4", .8), (.6, .6, "F4", .8), (1.2, .9, "A4", .9), (2.1, .45, "C5", .85), (2.55, 1.3, "A4", .9), (3.85, .6, "G4", .8), (4.45, 1.8, "A4", .9)]
HOPE = [(0, .6, "F4", .8), (.6, .6, "A4", .8), (1.2, .9, "C5", .9), (2.1, .6, "D5", .85), (2.7, 1.6, "C5", .9)]
def kph(notes, t0, g=1.0, k=1.0, tr=0): put(MUS, kobyz([(a * k, d * k, nm(m) + tr, v) for a, d, m, v in notes]), t0, g, -0.15)
def osti(t0, t1, bpm=112, g=1.0, chords=(("D3", "A3"), ("D3", "A3"), ("C3", "G3"), ("D3", "A3"))):
    e8 = 60 / bpm / 2; t = t0; k = 0; pat = [1, .45, .7, .45, 1, .45, .7, .5]
    while t < t1:
        lo, hi = chords[(k // 8) % len(chords)]; v = pat[k % 8]
        fade = min(1, (t - t0) / 2, (t1 - t) / 2)
        for s, m in enumerate((lo, hi)): put(MUS, dombra(m2f(nm(m)), .9, .35 + .3 * v), t + s * .008, .3 * v * g * fade, -.25 + .5 * s)
        k += 1; t += e8
def pluck(t0, m, v=.6): put(MUS, dombra(m2f(nm(m)), .9, .6), t0, v, .1)
def dro(t0, t1, midi=(38, 45), g=1.0): put(MUS, drone(t1 - t0, midi), t0, g)

# hook: tension, the island appears
dro(0, 37, (38, 45)); kph(THEME, 0.3, .7)
osti(10.5, 36.6, 104, .55)
# Aral teaser + title: low, uneasy
dro(36.6, 49.3, (37, 44), 1.1); kph(THEME2, 38, .55, k=1.3, tr=-12)
# investigation: steady curious dombra
dro(49, 173.5, (38, 45), .7)
osti(54.6, 114.3, 112, .7); kph(THEME2, 83.1, .5); osti(114.3, 173.1, 112, .65, (("D3", "A3"), ("F3", "C4"), ("C3", "G3"), ("D3", "A3")))
kph(THEME, 132.9, .5); kph(THEME2, 158.8, .5, tr=-2)
# experiment: light, ticking clock (SFX)
dro(173.1, 193.6, (45, 52), .5); pluck(182.0, "A4", .7); pluck(182.3, "D5", .6)
osti(193.4, 234.6, 108, .55); kph(THEME, 213.6, .45, k=1.2)
# archive / history: the sea breathes
dro(234.6, 285.2, (38, 45, 50), .8); osti(240.1, 285.1, 118, .6, (("D3", "A3"), ("F3", "C4"), ("G3", "D4"), ("D3", "A3")))
kph(THEME2, 276.8, .7)
# Aral: sad, no ostinato
dro(285.1, 350, (38, 41, 45), 1.0); kph(THEME, 287.7, .7, k=1.35); kph(THEME, 315.8, .6, k=1.5, tr=-12); kph(THEME2, 335.3, .55, k=1.4)
pluck(346.2, "D3", .8); pluck(347.0, "C#3", .7); pluck(347.9, "C3", .7)       # «Бақытсыздығына қарай»: deadpan descent
pluck(350.0, "F4", .7); pluck(350.4, "A4", .6); pluck(350.9, "C5", .6)        # «Бақытына қарай»: bright
# dam + fish: hopeful, F major
dro(350, 376.9, (41, 48), .8); osti(352.8, 376.8, 126, .7, (("F3", "C4"), ("F3", "C4"), ("C3", "G3"), ("F3", "C4"))); kph(HOPE, 369.5, .7)
# lesson + future: tension
dro(376.8, 421.1, (36, 43), 1.0); kph(THEME, 377, .5, k=1.2); kph(THEME2, 400.7, .5, k=1.3, tr=-12)
for t in np.arange(386.3, 421, 2.4): pluck(t, "D3", .45)
# answer + solutions: building
dro(421, 460.8, (38, 45), .8); osti(425.4, 460.7, 116, .7); kph(THEME2, 444.6, .6)
# ending: full theme, open question
dro(460.7, DUR, (38, 45, 50, 57), .9); kph(THEME, 460.9, .9); kph(THEME2, 466, .8); osti(465.5, 479.3, 112, .5); kph(THEME, 479.5, .7, k=1.2)
pluck(DUR - 2.2, "D4", .8); pluck(DUR - 2.18, "A3", .6)

# ---------------- SFX ----------------
SFX = np.zeros((N, 2))
def amb_water(t0, t1, g=1.0):
    n = t_(t1 - t0); tl = np.arange(n) / SR
    y = lp_fast(noise(n), 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.12 * tl)) * 0.05
    for _ in range(int((t1 - t0) * 3)):
        i = R.integers(0, max(1, n - 4000)); f = 400 + 700 * R.random(); tt = np.arange(3000) / SR
        y[i:i + 3000] += np.sin(2 * np.pi * f * tt * (1 + 2 * tt)) * np.exp(-tt * 40) * 0.05
    put(SFX, y * env(n, 1.0, 1.0), t0, g, .1)
def amb_wind(t0, t1, g=1.0, gusty=.6):
    n = t_(t1 - t0); tl = np.arange(n) / SR; x = noise(n)
    gust = .55 + gusty * .45 * (np.sin(2 * np.pi * .13 * tl) * .6 + np.sin(2 * np.pi * .31 * tl + 1) * .4)
    put(SFX, (bp_fast(x, 420, .8) * .6 + bp_fast(x, 1300, 1.5) * .25) * gust * env(n, 1.0, 1.0) * .05, t0, g)
def whoosh(t0, g=.35):
    n = t_(.6); tl = np.arange(n) / SR; e = np.sin(np.pi * tl / .6) ** 2
    y = bp_fast(noise(n), 900 + 600 * R.random(), .6) * e; put(SFX, y / (np.abs(y).max() + 1e-9) * .5, t0 - .3, g, R.uniform(-.4, .4))
def thud(t0, g=1.0, f=70):
    n = t_(.35); tl = np.arange(n) / SR
    put(SFX, (np.sin(2 * np.pi * f * tl * (1 - tl)) * np.exp(-tl * 18) + lp_fast(noise(n), 600) * np.exp(-tl * 40) * .6) * .3, t0, g)
def impact(t0, g=1.0):
    thud(t0, g, 55); n = t_(2.0); tl = np.arange(n) / SR
    put(SFX, lp_fast(noise(n), 300) * np.exp(-tl * 2.5) * .12, t0, g)
def riser(t0, dur, g=1.0):
    n = t_(dur); tl = np.arange(n) / SR; e = (tl / dur) ** 2
    y = bp_fast(noise(n), 1500, .5) * e; put(SFX, y / (np.abs(y).max() + 1e-9) * .25, t0, g)
def tick(t0, g=1.0, hi=True):
    n = t_(.03); tl = np.arange(n) / SR
    put(SFX, np.sin(2 * np.pi * (3200 if hi else 2400) * tl) * np.exp(-tl * 250) * .2, t0, g, .2)
def beep(t0, f=1800, g=1.0):
    n = t_(.12); tl = np.arange(n) / SR; put(SFX, np.sin(2 * np.pi * f * tl) * env(n, .005, .04) * .08, t0, g, -.3)
def horn(t0, g=1.0):
    n = t_(1.8); tl = np.arange(n) / SR; ph = 2 * np.pi * 110 * tl
    y = sum(np.sin(k * ph) / k for k in range(1, 12)); put(SFX, lp_fast(y, 900) * env(n, .15, .6) * .06, t0, g, .3)
def splash(t0, g=1.0):
    n = t_(.4); tl = np.arange(n) / SR
    put(SFX, bp_fast(noise(n), 1800, .8) * np.exp(-tl * 12) * .15 + np.sin(2 * np.pi * 500 * tl * (1 + 3 * tl)) * np.exp(-tl * 30) * .1, t0, g, R.uniform(-.5, .5))
def bubble(t0, g=1.0):
    for k in range(5): splash(t0 + k * .09, g * .3)

# ambiences
amb_water(0, 36.6, 1.0); amb_wind(32.1, 36.6, .8)
amb_wind(36.6, 44.4, 1.0)
amb_water(55.7, 114.3, .5); amb_water(114.3, 152.2, .35)
amb_wind(152.2, 173.1, .5)
amb_wind(196.7, 217.4, .8)
amb_water(240.1, 276.8, .6); amb_water(276.8, 285.1, .9)
amb_wind(304.3, 346.1, 1.1, .9)
amb_water(349.9, 376.8, .7)
amb_wind(400.7, 421.0, 1.2, 1.0)
amb_water(455.1, 471.8, .7); amb_wind(471.8, 479.3, .6)
# cut whooshes (skip the hard-cut hook and same-scene splits)
for i, s in enumerate(SH[1:], 1):
    if s["scene"] != SH[i - 1]["scene"]: whoosh(s["start"], .3)
# events
riser(9.0, 1.6, .8); impact(12.65, .8)                 # the new island
horn(28.9, 1.0)                                        # Aktau port
impact(44.4, .9)                                       # title
thud(54.36, 1.2, 90); thud(54.55, .7, 60)             # «Тергеу басталды» stamp
for t in np.arange(173.4, 186.6, .5): tick(t, .9, int(t * 2) % 2 == 0)   # experiment clock
impact(182.0, .5)
for k in range(6): beep(222.8 + 1.2 + k * .55, 1800 if k % 2 else 2200)  # satellite
impact(253.9, .5)                                      # flood
impact(304.5, .9)                                      # «Шүмек жабылды»
thud(358.85, 1.1, 60); thud(359.2, .8, 50)            # Kokaral dam
for k in range(8): splash(369.8 + k * .7 + R.random() * .2, .9)   # fish return
riser(419.4, 1.6, .7); impact(421.0, .8)               # «Каспий екінші Арал бола ма?»
bubble(486.4, .8)

# ---------------- mix ----------------
def wav(path, x):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", path], input=np.clip(x, -1, 1).astype(np.float32).tobytes())
def ff_lufs(x):
    tmp = OUT + ".meas.wav"; wav(tmp, x)
    o = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", tmp, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    os.remove(tmp); return float([l for l in o.splitlines() if l.strip().startswith("I:")][-1].split()[1])
v = load(VOICE)[:N]; v = np.pad(v, ((0, N - len(v)), (0, 0)))
duck = np.ones(N)
for w in WORDS: duck[max(0, t_(w["s"] - .1)):t_(w["e"] + .2)] = db(-5)
k = np.ones(t_(.12)) / t_(.12); duck = np.convolve(duck, k, "same")   # smooth 120 ms ramps
Lv = ff_lufs(v); Lm = ff_lufs(MUS); Ls = ff_lufs(SFX)
gm = db((Lv - 14) - Lm); gs = db((Lv - 17) - Ls)          # music bed ~14 LU under the voice, SFX ~17 LU under
mix = v + MUS * gm * duck[:, None] + SFX * gs
def ceil(x, c=db(-1.3)):
    kk = db(-4.0); a = np.abs(x); over = a > kk; y = x.copy()
    y[over] = np.sign(x[over]) * (kk + (c - kk) * np.tanh((a[over] - kk) / (c - kk))); return y
g = 1.0
for _ in range(3): g *= db(-14.0 - ff_lufs(ceil(mix * g)))
mix = ceil(mix * g); wav(OUT, mix)
print(f"voice {Lv:.1f} music {Lm:.1f}->{Lm+20*np.log10(gm):.1f} sfx {Ls:.1f}->{Ls+20*np.log10(gs):.1f} | mix {ff_lufs(mix):.1f} LUFS peak {20*np.log10(np.abs(mix).max()):.1f} dBFS len {len(mix)/SR:.2f}s")
