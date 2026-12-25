# Music bed for the 57.4 s reel: low cinematic pulse (Am9, Fmaj7, Cmaj7, G6) at 90 bpm,
# dipping to near-silence for the 'Wrong question' (38.8-40 s) and resolving under the CTA. Needs numpy.
import wave, numpy as np
SR, T = 48000, 57.4
n = int(SR*T); out = np.zeros((n, 2))
hz = lambda m: 440*2**((m-69)/12)
chords = [[45,52,60,64,71],[41,48,57,60,64],[48,55,59,64,67],[43,50,59,64,69]]
L = 8.0
for i in range(8):
    ch = chords[i % 4]; s, e = int(i*L*SR), min(n, int(((i+1)*L+1.5)*SR)); tt = np.arange(e-s)/SR
    env = np.minimum(1, tt/1.8)*np.minimum(1, np.maximum(0, (e-s)/SR-tt)/1.5)
    for k, m in enumerate(ch):
        f = hz(m); v = (np.sin(2*np.pi*f*tt)+.5*np.sin(2*np.pi*f*1.003*tt+1))*env*.05
        pan = .3+.4*k/len(ch); out[s:e,0] += v*(1-pan); out[s:e,1] += v*pan
    bass = hz(ch[0]-12)
    for b in range(16):                       # pulse on every beat
        t0 = i*L+b*60/90
        if t0 >= T-1: break
        s2 = int(t0*SR); e2 = min(n, s2+int(.5*SR)); tt2 = np.arange(e2-s2)/SR
        v = np.sin(2*np.pi*bass*tt2)*np.exp(-tt2*7)*np.minimum(1, tt2/.005)*(.16 if b % 2 == 0 else .09)
        out[s2:e2] += v[:, None]
for dl, g in [(.23,.3),(.37,.2)]:
    d = int(dl*SR); out[d:,0] += out[:-d,1]*g; out[d:,1] += out[:-d,0]*g
tt = np.arange(n)/SR
gain = 1-.85*np.clip((tt-38.6)/.3,0,1)*np.clip((40.4-tt)/.5,0,1)   # dip under 'Wrong question'
import json, os
if os.path.exists('mutes.json'):            # same silent beats as the sound effects (before "Build that")
    for t0, d in json.load(open('mutes.json')):
        gain *= 1 - np.clip((tt-t0+.03)/.03,0,1)*np.clip((t0+d+.03-tt)/.03,0,1)
out *= gain[:, None]
f = int(2.5*SR); out[-f:] *= np.linspace(1,0,f)[:,None]; out[:int(.6*SR)] *= np.linspace(0,1,int(.6*SR))[:,None]
out /= np.abs(out).max()*1.12
w = wave.open('music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
