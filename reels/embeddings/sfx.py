# Synthesizes every sound effect from cues.json (written by `node render.cjs --cues`)
# and mixes them into sfx.wav. All sounds are generated here, so there are no licensing questions.
# Usage: python3 sfx.py [cues.json] [seconds]. Needs numpy.
# A cue whose name ends in '!' is mixed after the silent windows, so it can sound inside one.
import json, sys, wave
import numpy as np

SR = 48000
rng = np.random.default_rng(7)


def tt(d):
    return np.arange(int(d * SR)) / SR


def band(x, lo, hi):
    """FFT band-pass (good enough for short one-shots)."""
    f = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR)
    f[(fr < lo) | (fr > hi)] = 0
    return np.fft.irfft(f, len(x))


def sweep_noise(d, f0, f1, width=.6):
    """Noise whose pass band glides from f0 to f1, built from short overlapping slices."""
    n = int(d * SR); out = np.zeros(n); hop = 1024; win = np.hanning(hop * 2)
    noise = rng.standard_normal(n + hop * 2)
    for s in range(0, n, hop):
        p = s / n; fc = f0 * (f1 / f0) ** p
        seg = band(noise[s:s + hop * 2], fc * (1 - width / 2), fc * (1 + width / 2)) * win
        e = min(n, s + hop * 2); out[s:e] += seg[:e - s]
    return out / (np.abs(out).max() + 1e-9)


def env(n, a, r):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / r)


def norm(x, g=1):
    return x / (np.abs(x).max() + 1e-9) * g


def whoosh():
    d = .55; x = sweep_noise(d, 400, 3000, .9); n = len(x)
    return norm(x * np.sin(np.pi * np.arange(n) / n) ** 2, .7)


def air():
    d = .9; x = sweep_noise(d, 5000, 1500, 1.0); n = len(x)
    return norm(x * np.sin(np.pi * np.arange(n) / n) ** 1.5, .35)


def swipe():
    d = .28; x = sweep_noise(d, 1500, 7000, .7); n = len(x)
    return norm(x * np.sin(np.pi * np.arange(n) / n), .45)


def pop(f=None):
    f = f or 700 + rng.random() * 250; t = tt(.09)
    ph = 2 * np.pi * np.cumsum(f * (1 + 1.2 * np.exp(-t / .012))) / SR
    return norm(np.sin(ph) * env(len(t), .002, .03), .6)


def tick():
    t = tt(.025); f = 2600 + rng.random() * 2000
    x = np.sin(2 * np.pi * f * t) * env(len(t), .0005, .006) + .3 * rng.standard_normal(len(t)) * env(len(t), 0, .002)
    return norm(x, .35)


def stamp():
    t = tt(.9); ph = 2 * np.pi * np.cumsum(55 + 90 * np.exp(-t / .05)) / SR
    boom = np.sin(ph) * env(len(t), .003, .28)
    hit = band(rng.standard_normal(len(t)), 300, 4000) * env(len(t), 0, .02)
    return norm(boom + .5 * norm(hit), .95)


def thud():
    t = tt(.5); ph = 2 * np.pi * np.cumsum(70 + 60 * np.exp(-t / .04)) / SR
    return norm(np.sin(ph) * env(len(t), .004, .12) + .2 * band(rng.standard_normal(len(t)), 100, 900) * env(len(t), 0, .015), .8)


def chop():
    t = tt(.12); hit = band(rng.standard_normal(len(t)), 1500, 8000) * env(len(t), 0, .012)
    ping = np.sin(2 * np.pi * (1200 + rng.random() * 400) * t) * env(len(t), .001, .04)
    return norm(norm(hit) + .6 * ping, .5)


def grains(d, density, fmin, fmax, decay):
    n = int(d * SR); out = np.zeros(n); t = 0.0
    while t < d:
        k = int(t * SR); g = tick() if rng.random() < .6 else pop(fmin + rng.random() * (fmax - fmin)) * .4
        a = np.exp(-t / decay); e = min(n, k + len(g)); out[k:e] += g[:e - k] * a
        t += rng.exponential(1 / density)
    return out


def shatter():
    d = .75; x = grains(d, 160, 2500, 6000, .22)
    glass = sum(np.sin(2 * np.pi * f * tt(d)) * env(int(d * SR), .002, .18 + i * .05) for i, f in enumerate([3150, 4410, 5230]))
    return norm(x + .15 * glass, .55)


def dissolve():
    d = 1.0; x = grains(d, 120, 1800, 5000, .35)
    hiss = sweep_noise(d, 6000, 2500, .8) * np.sin(np.pi * np.arange(int(d * SR)) / int(d * SR))
    return norm(x + .5 * hiss, .5)


def digits():
    d = 1.8; n = int(d * SR); out = np.zeros(n); t = 0.0
    while t < d - .05:
        f = 900 + 150 * rng.integers(0, 8); b = tt(.035)
        s = np.sin(2 * np.pi * f * b) * env(len(b), .002, .012)
        k = int(t * SR); out[k:k + len(s)] += s * (1 - t / d)
        t += .04 + rng.random() * .05
    return norm(out, .35)


def rise():
    t = tt(.8); ph = 2 * np.pi * np.cumsum(300 * 3 ** (t / .8)) / SR
    return norm(np.sin(ph) * np.sin(np.pi * t / .8) + .3 * sweep_noise(.8, 800, 4000), .35)


def fall():
    t = tt(1.6); ph = 2 * np.pi * np.cumsum(900 * (1 / 3.6) ** (t / 1.6)) / SR
    return norm(np.sin(ph) * np.sin(np.pi * t / 1.6) ** .7, .35)


def scratch():
    d = .55; x = sweep_noise(d, 900, 2600, .8); t = tt(d)
    rough = .55 + .45 * np.sign(np.sin(2 * np.pi * 38 * t))
    return norm(x * rough * np.sin(np.pi * t / d) ** .5, .55)


def bell(f, d=1.4):
    t = tt(d)
    return sum(a * np.sin(2 * np.pi * f * m * t) * env(len(t), .002, d / (1 + 2 * i))
               for i, (m, a) in enumerate([(1, 1), (2.76, .35), (5.4, .15)]))


def chime():
    out = np.zeros(int(1.8 * SR))
    for i, f in enumerate([1046.5, 1318.5, 1568, 2093]):
        b = bell(f, 1.2); k = int(i * .09 * SR); out[k:k + len(b)] += b * .8
    return norm(out, .45)


def click():
    t = tt(.06); x = band(rng.standard_normal(len(t)), 2000, 9000) * env(len(t), 0, .003) + np.sin(2 * np.pi * 180 * t) * env(len(t), .001, .015)
    return norm(x, .6)


def ding():
    return norm(bell(1318.5, 1.3), .45)


def glitch():
    d = .32; n = int(d * SR); out = np.zeros(n); k = 0
    while k < n:
        L = int((.012 + rng.random() * .03) * SR); f = 200 + rng.random() * 3000; t = np.arange(min(L, n - k)) / SR
        out[k:k + len(t)] = np.sign(np.sin(2 * np.pi * f * t)) * (.3 + .7 * rng.random()); k += L
    out = band(out, 300, 6000) * env(n, .002, .14)
    return norm(out, .4)


def ping():
    x = bell(1760, .9); x[:int(.6 * SR)] += .4 * bell(2637, .6); return norm(x, .4)


def buzz():
    out = np.zeros(int(.42 * SR))
    for k0 in (0, .2):
        t = tt(.14); x = band(np.sign(np.sin(2 * np.pi * 170 * t)), 100, 2500) * env(len(t), .004, .07)
        out[int(k0 * SR):int(k0 * SR) + len(x)] += x
    return norm(out, .45)


def stretch():
    d = 1.25; t = tt(d); f = 260 * (4.5 ** (t / d)) * (1 + .012 * np.sin(2 * np.pi * 7 * t))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** .6
    return norm(x + .25 * sweep_noise(d, 600, 5000, .6), .38)


def warm():
    d = 2.4; t = tt(d); x = sum(np.sin(2 * np.pi * f * t) * a for f, a in [(261.6, 1), (329.6, .7), (392, .6), (523.3, .35)])
    return norm(x * np.minimum(1, t / .9) * np.exp(-np.maximum(0, t - .9) / .9), .3)


SOUNDS = dict(whoosh=whoosh, air=air, swipe=swipe, pop=pop, tick=tick, stamp=stamp, chop=chop, shatter=shatter,
              dissolve=dissolve, digits=digits, rise=rise, fall=fall, scratch=scratch, chime=chime, click=click, ding=ding, thud=thud,
              glitch=glitch, ping=ping, buzz=buzz, stretch=stretch, warm=warm)

cues = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'cues.json'))
T = float(sys.argv[2]) if len(sys.argv) > 2 else 58.0
out = np.zeros((int(T * SR) + SR * 2, 2))
mutes = [(t, gain) for t, name, gain, pan in cues if name == 'mute']
late = [c for c in cues if c[1].endswith('!')]
cues = [c for c in cues if c[1] != 'mute' and not c[1].endswith('!')]
for t, name, gain, pan in cues:
    x = SOUNDS[name]() * gain; k = int(t * SR); e = min(len(out), k + len(x))
    l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    out[k:e, 0] += x[:e - k] * l * 1.41; out[k:e, 1] += x[:e - k] * r * 1.41
# small room: a short decaying-noise reverb so the sounds sit together
ir = rng.standard_normal(int(.7 * SR)) * np.exp(-np.arange(int(.7 * SR)) / (.15 * SR)); ir /= np.abs(ir).sum() / 6
for c in range(2):
    wet = np.fft.irfft(np.fft.rfft(out[:, c], len(out) + len(ir)) * np.fft.rfft(ir, len(out) + len(ir)))[:len(out)]
    out[:, c] += .18 * wet
out = out[:int(T * SR)]
for t0, d in mutes:                         # silent beats (e.g. right before "Build that")
    k0, k1, f = int(t0 * SR), int((t0 + d) * SR), int(.03 * SR)
    out[k0:k1] *= 0; out[k0 - f:k0] *= np.linspace(1, 0, f)[:, None]; out[k1:k1 + f] *= np.linspace(0, 1, f)[:, None]
for t, name, gain, pan in late:              # mixed after the silences
    x = SOUNDS[name[:-1]]() * gain; k = int(t * SR); e = min(len(out), k + len(x))
    out[k:e, 0] += x[:e - k] * np.sqrt((1 - pan) / 2) * 1.41; out[k:e, 1] += x[:e - k] * np.sqrt((1 + pan) / 2) * 1.41
json.dump([[t, d] for t, d in mutes], open('mutes.json', 'w'))
out /= max(1, np.abs(out).max() / .95)
w = wave.open('sfx.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print('sfx.wav', len(cues), 'cues')
