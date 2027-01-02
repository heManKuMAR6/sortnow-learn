# Soft music floor for the Embeddings reel (voice always in front; the mix ducks this further under the voice).
# Warm pad + light pulse at 80 bpm; silent during "Now listen."; swells in the pause after "meaning." Needs numpy.
import wave, json, re, os, numpy as np
W = json.loads(re.search(r'window\.W = (\[.*\]);', open('timing.js').read()).group(1))
VEND = float(re.search(r'VOICE_END = ([\d.]+)', open('timing.js').read()).group(1))
SR, T = 48000, VEND + 1.1
n = int(SR * T); out = np.zeros((n, 2)); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
chords = [[41, 48, 57, 60, 64], [45, 52, 55, 60, 64], [38, 45, 53, 57, 64], [48, 55, 59, 62, 67]]
L = 6.0
for i in range(int(T / L) + 1):
    ch = chords[i % 4]; s, e = int(i * L * SR), min(n, int(((i + 1) * L + 1.5) * SR)); tt = np.arange(e - s) / SR
    env = np.minimum(1, tt / 1.5) * np.minimum(1, np.maximum(0, (e - s) / SR - tt) / 1.5)
    for k, m in enumerate(ch):
        f = hz(m); v = (np.sin(2 * np.pi * f * tt) + .4 * np.sin(2 * np.pi * f * 1.004 * tt + 1)) * env * .045
        pan = .3 + .4 * k / len(ch); out[s:e, 0] += v * (1 - pan); out[s:e, 1] += v * pan
    for b in range(8):                                   # soft pluck on every beat
        t0 = i * L + b * .75
        if t0 >= T - 1: break
        f = hz(ch[[1, 3, 2, 4][b % 4]] + 12); s2 = int(t0 * SR); e2 = min(n, s2 + int(.6 * SR)); t2 = np.arange(e2 - s2) / SR
        v = np.sin(2 * np.pi * f * t2) * np.exp(-t2 * 6) * np.minimum(1, t2 / .004) * .05
        out[s2:e2, 0] += v * (.4 if b % 2 else .6); out[s2:e2, 1] += v * (.6 if b % 2 else .4)
for dl, g in [(.27, .3), (.41, .2)]:
    d = int(dl * SR); out[d:, 0] += out[:-d, 1] * g; out[d:, 1] += out[:-d, 0] * g
tt = np.arange(n) / SR; gain = np.ones(n)
a, b = W[79][1] + .2, W[80][0]                                  # swell in the silence after "meaning."
gain *= 1 + 1.2 * np.clip((tt - a) / .3, 0, 1) * np.clip((b + .2 - tt) / .4, 0, 1)
if os.path.exists('mutes.json'):
    for t0, d in json.load(open('mutes.json')):
        gain *= 1 - np.clip((tt - t0 + .05) / .05, 0, 1) * np.clip((t0 + d + .25 - tt) / .25, 0, 1)
out *= gain[:, None]
f = int(1.0 * SR); out[-f:] *= np.linspace(1, .6, f)[:, None]
out /= np.abs(out).max() * 1.12
w = wave.open('music.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close(); print('music.wav', round(T, 2), 's')
