#!/usr/bin/env python3
"""«GTA 6 миымызды қалай алдайды?» — original synthesized score + SFX + mix under the user's voice.
Recipe from deni-2d-3d sound.py (synth instruments, ducking under words, -14 LUFS); score here is a bright synth-pop bed
(no samples, no copyrighted music). Run: python3 -I sound.py VOICE.wav OUT.wav"""
import json, os, re, subprocess, sys, numpy as np

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
VOICE, OUT = sys.argv[1], sys.argv[2]
WORDS = json.load(open(os.path.join(HERE, "words.json"), encoding="utf-8"))
TL = json.loads(re.search(r"=(\{.*\})", open(os.path.join(HERE, "timeline.js"), encoding="utf-8").read(), re.S).group(1))
SH = TL["shots"]; DUR = TL["duration"]; N = int(round(DUR * SR))
R = np.random.default_rng(6)
t_ = lambda s: int(round(s * SR))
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
def lp(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X /= (1 + (f / fc) ** 4) ** 0.5
    return np.fft.irfft(X, len(x))
def bp(x, f0, q):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (q * (f / f0 - f0 / np.maximum(f, 1))) ** 2) ** 0.5
    return np.fft.irfft(X, len(x))
def m2f(m): return 440 * 2 ** ((m - 69) / 12)
NOTE = {n: i for i, n in enumerate(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"])}
def nm(s): return 12 * (int(s[-1]) + 1) + NOTE[s[:-1]]
def noise(n): return R.standard_normal(n)

# ---------------- instruments ----------------
_c = {}
def pluck(m, dur=.35, bright=.6):          # bright synth pluck (detuned saw, fast decay)
    k = (m, dur, bright)
    if k in _c: return _c[k]
    n = int(dur * SR); tl = np.arange(n) / SR; f = m2f(m); y = np.zeros(n)
    for d in (-.006, 0, .006):
        ph = (f * (1 + d) * tl) % 1; y += 2 * ph - 1
    y = lp(y, 900 + 3500 * bright) * np.exp(-tl * 9) * env(n, .004, .05)
    _c[k] = y / (np.abs(y).max() + 1e-9); return _c[k]
def bass(m, dur):
    n = int(dur * SR); tl = np.arange(n) / SR; ph = (m2f(m) * tl) % 1
    y = lp(np.sign(np.sin(2 * np.pi * ph)) * .6 + (2 * ph - 1) * .4, 500) * env(n, .005, .08)
    return y / (np.abs(y).max() + 1e-9)
def pad(ms, dur):
    n = int(dur * SR); tl = np.arange(n) / SR; y = np.zeros(n)
    for m in ms:
        for d in (-.004, .004):
            ph = (m2f(m) * (1 + d) * tl) % 1; y += 2 * ph - 1
    y = lp(y, 1400) * env(n, 1.2, 1.5)
    return y / (np.abs(y).max() + 1e-9)
def kick():
    n = t_(.35); tl = np.arange(n) / SR
    return np.sin(2 * np.pi * (50 + 120 * np.exp(-tl * 30)) * tl) * np.exp(-tl * 9)
def hat():
    n = t_(.06); tl = np.arange(n) / SR
    return bp(noise(n), 8000, 1.2) * np.exp(-tl * 60)
def snare():
    n = t_(.2); tl = np.arange(n) / SR
    return bp(noise(n), 1800, .7) * np.exp(-tl * 22) * .8 + np.sin(2 * np.pi * 190 * tl) * np.exp(-tl * 30) * .5
def dombra(m, dur=.9):                      # Karplus-Strong plucked string for the history part
    k = ('d', m)
    if k in _c: return _c[k]
    n = int(dur * SR); p = max(2, int(SR / m2f(m))); b = lp(R.random(p * 4) * 2 - 1, 3000)[:p].copy()
    y = np.zeros(n); j = 0
    for i in range(n):
        y[i] = b[j]; nj = (j + 1) % p; b[j] = .996 * .5 * (b[j] + b[nj]); j = nj
    y = (y + bp(y, 230, 3) * .35) * env(n, .002, .3); _c[k] = y / (np.abs(y).max() + 1e-9); return _c[k]
KICK, HAT, SNARE = kick(), hat(), snare()

MUS = np.zeros((N, 2))
PROG = {  # bars of 4 beats: (bass root, chord tones)
 'pop':   [("A2", ("A3", "C4", "E4")), ("F2", ("F3", "A3", "C4")), ("C3", ("C4", "E4", "G4")), ("G2", ("G3", "B3", "D4"))],
 'tense': [("D2", ("D3", "F3", "A3")), ("D2", ("D3", "F3", "A3")), ("A#1", ("A#2", "D3", "F3")), ("C2", ("C3", "E3", "G3"))],
 'hope':  [("F2", ("F3", "A3", "C4")), ("C3", ("C4", "E4", "G4")), ("D2", ("D3", "F3", "A3")), ("A#1", ("A#2", "D3", "F3"))],
}
def section(t0, t1, bpm, prog, g=1.0, drums=True, arp=True, hats=True):
    beat = 60 / bpm; t = t0; k = 0; P = PROG[prog]
    while t < t1 - .05:
        bar = (k // 4) % len(P); root, ch = P[bar]
        fade = min(1, (t - t0) / 1.5 + .2, (t1 - t) / 1.5)
        if k % 4 == 0: put(MUS, pad([nm(x) for x in ch], min(4 * beat, t1 - t) + .4), t, .18 * g * fade)
        put(MUS, bass(nm(root), beat * .9), t, .32 * g * fade, 0)
        put(MUS, bass(nm(root) + 12, beat * .4), t + beat / 2, .16 * g * fade, 0)
        if drums:
            if k % 2 == 0: put(MUS, KICK, t, .55 * g * fade)
            else: put(MUS, SNARE, t, .25 * g * fade)
        if hats: put(MUS, HAT, t + beat / 2, .18 * g * fade, .3)
        if arp:
            seq = [nm(ch[0]) + 12, nm(ch[1]) + 12, nm(ch[2]) + 12, nm(ch[1]) + 12]
            for s in range(4): put(MUS, pluck(seq[s]), t + s * beat / 4, .11 * g * fade, -.3 + .2 * s)
        k += 1; t += beat
def dombra_sec(t0, t1, bpm=110, g=1.0):
    e8 = 60 / bpm / 2; t = t0; k = 0; ch = [("D3", "A3"), ("D3", "A3"), ("C3", "G3"), ("D3", "A3")]; pat = [1, .45, .7, .45, 1, .45, .7, .5]
    while t < t1:
        lo, hi = ch[(k // 8) % 4]; v = pat[k % 8]; fade = min(1, (t - t0) / 1.5 + .2, (t1 - t) / 1.5)
        put(MUS, dombra(nm(lo)), t, .28 * v * g * fade, -.25); put(MUS, dombra(nm(hi)), t + .008, .28 * v * g * fade, .25)
        k += 1; t += e8
def S(scene): return next(s["start"] for s in SH if s["scene"] == scene)
def E(scene): return next(s["end"] for s in SH[::-1] if s["scene"] == scene)

# score map (follows the story)
section(0, S("wait"), 112, 'tense', .8, drums=False)                       # hook: odd quiet day
section(S("wait"), S("launch"), 112, 'tense', .9, arp=False)              # countdown builds
section(S("launch"), S("bio"), 118, 'pop', 1.0)                            # launch! bright synth-pop
section(S("bio"), S("psy"), 108, 'pop', .75, drums=False)                  # biology: lighter
section(S("psy"), S("history"), 104, 'tense', .8, hats=True)               # psychology: tension, adrenaline
dombra_sec(S("history"), S("lab"), 110, .9)                                # history: old-time dombra
section(S("lab"), DUR, 116, 'hope', .95)                                   # conclusion: warm, upbeat

# ---------------- SFX ----------------
SFX = np.zeros((N, 2))
def whoosh(t0, g=.35):
    n = t_(.5); tl = np.arange(n) / SR; e = np.sin(np.pi * tl / .5) ** 2
    y = bp(noise(n), 1000 + 800 * R.random(), .6) * e; put(SFX, y / (np.abs(y).max() + 1e-9) * .5, t0 - .25, g, R.uniform(-.4, .4))
def popfx(t0, g=.5):
    n = t_(.12); tl = np.arange(n) / SR; put(SFX, np.sin(2 * np.pi * (500 + 900 * tl / .12) * tl) * np.exp(-tl * 30) * .4, t0, g)
def boom(t0, g=1.0):
    n = t_(1.4); tl = np.arange(n) / SR
    put(SFX, np.sin(2 * np.pi * (40 + 60 * np.exp(-tl * 8)) * tl) * np.exp(-tl * 3) * .7 + lp(noise(n), 400) * np.exp(-tl * 4) * .2, t0, g)
def tick(t0, g=1.0):
    n = t_(.03); tl = np.arange(n) / SR; put(SFX, np.sin(2 * np.pi * 3000 * tl) * np.exp(-tl * 250) * .25, t0, g, .2)
def coin(t0, g=1.0):
    n = t_(.25); tl = np.arange(n) / SR; put(SFX, (np.sin(2 * np.pi * 2600 * tl) + np.sin(2 * np.pi * 3900 * tl) * .6) * np.exp(-tl * 14) * .15, t0, g, R.uniform(-.5, .5))
def siren(t0, dur, g=1.0):
    n = t_(dur); tl = np.arange(n) / SR; f = 700 + 250 * np.sin(2 * np.pi * 1.2 * tl)
    put(SFX, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .2, .3) * .08, t0, g, .3)
def heart(t0, g=1.0):
    for dt in (0, .22):
        n = t_(.15); tl = np.arange(n) / SR; put(SFX, np.sin(2 * np.pi * 55 * tl) * np.exp(-tl * 25) * .6, t0 + dt, g)
def engine(t0, dur, g=1.0):
    n = t_(dur); tl = np.arange(n) / SR; f = 60 + 40 * np.clip(tl / 1.5, 0, 1)
    y = lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) + noise(n) * .2, 600) * env(n, .2, .5); put(SFX, y * .08, t0, g)
def crackle(t0, dur, g=1.0):
    n = t_(dur); y = lp(noise(n), 500) * .03
    for _ in range(int(dur * 9)):
        i = R.integers(0, n - 600); y[i:i + 400] += noise(400) * np.exp(-np.arange(400) / 60) * .15
    put(SFX, y * env(n, .3, .3), t0, g)
def bell(t0, g=1.0):
    n = t_(1.2); tl = np.arange(n) / SR
    put(SFX, sum(np.sin(2 * np.pi * f * tl) * a for f, a in ((880, 1), (1320, .5), (2200, .3))) * np.exp(-tl * 4) * .15, t0, g, .3)
def thump(t0, g=1.0):
    n = t_(.25); tl = np.arange(n) / SR; put(SFX, np.sin(2 * np.pi * 80 * tl) * np.exp(-tl * 20) * .5 + lp(noise(n), 800) * np.exp(-tl * 40) * .3, t0, g)

for i, s in enumerate(SH[1:], 1):
    if s["scene"] != SH[i - 1]["scene"]: whoosh(s["start"], .3)
popfx(.1); popfx(.5)                                            # calendar
for k in range(7): coin(S("econ") + .4 + k * .3)                # falling coins
boom(S("launch") + .4, .9)                                      # GTA 6 reveal
for k in range(int((E("rewards") - S("rewards")) / .5)): tick(S("rewards") + k * .5, .8)
for d in (.3, 1.6, 3.2): popfx(S("rewards") + d, .6)
engine(S("vice"), E("vice") - S("vice"), 1.0)
for k in range(6): heart(S("adrenaline") + k * .75, .9)
boom(S("shadow") + .8, .8)                                      # «ГҮРС!»
siren(S("doctors"), E("doctors") - S("doctors"), .9)
for k in range(10): thump(S("press") + k * .8, .7)              # printing press
for d in (.6, 1.4): popfx(S("newspaper") + d, .7)
crackle(S("campfire"), E("campfire") - S("campfire"), 1.0)
for d in (.3, .6, 2.9, 4.2): popfx(S("media") + d, .6)
bell(S("subscribe") + 1.4); bell(S("subscribe") + 2.0)

# ---------------- mix ----------------
def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def wav(path, x):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", path], input=np.clip(x, -1, 1).astype(np.float32).tobytes())
def ff_lufs(x):
    tmp = OUT + ".meas.wav"; wav(tmp, x)
    o = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", tmp, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    os.remove(tmp); return float([l for l in o.splitlines() if l.strip().startswith("I:")][-1].split()[1])
v = load(VOICE)[:N]; v = np.pad(v, ((0, N - len(v)), (0, 0)))
duck = np.ones(N)
for w in WORDS: duck[max(0, t_(w["s"] - .1)):t_(w["e"] + .2)] = db(-6)
k = np.ones(t_(.12)) / t_(.12); duck = np.convolve(duck, k, "same")
Lv = ff_lufs(v); Lm = ff_lufs(MUS); Ls = ff_lufs(SFX)
gm = db((Lv - 13) - Lm); gs = db((Lv - 16) - Ls)
mix = v + MUS * gm * duck[:, None] + SFX * gs
def ceil(x, c=db(-1.3)):
    kk = db(-4.0); a = np.abs(x); over = a > kk; y = x.copy()
    y[over] = np.sign(x[over]) * (kk + (c - kk) * np.tanh((a[over] - kk) / (c - kk))); return y
g = 1.0
for _ in range(3): g *= db(-14.0 - ff_lufs(ceil(mix * g)))
mix = ceil(mix * g); wav(OUT, mix)
print(f"voice {Lv:.1f} music {Lm:.1f}->{Lm+20*np.log10(gm):.1f} sfx {Ls:.1f}->{Ls+20*np.log10(gs):.1f} | mix {ff_lufs(mix):.1f} LUFS peak {20*np.log10(np.abs(mix).max()):.1f} dBFS len {len(mix)/SR:.2f}s")
