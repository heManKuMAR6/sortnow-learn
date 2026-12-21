// Transitions (shatter into pieces, number rain) and the sound-effect cue list.
// Both are driven by the same times, so sounds land exactly on what you see.
// render.cjs writes window.CUES to cues.json; sfx.py turns the cues into audio.
(() => {
const base = window.setT, S = window.S;
const cv = document.getElementById('fx'), g = cv.getContext('2d');
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const PAL = ['#1F6F8B', '#2A8CAE', '#8FDDE7', '#FF6F61', '#FFD166'];

// scene exits: these elements break into small pieces and drift away
const SH = [
  { t: 3.5, ids: ['aC', 'aX', 'aEb'] },
  { t: 8.5, ids: ['b1t', 'b2t'] },
  { t: 12.1, ids: ['cQ', 'cEb'] },
  { t: 16.5, ids: ['cH', 'cIds'] },
  { t: 27.5, ids: ['dH2', 'dEn', 'dTe'] },
  { t: 35.5, ids: ['eEb', 'eP', 'eH'] },
  { t: 44.5, ids: ['fEb', 'fQ', 'fW', 'fL'] },
  { t: 52.5, ids: ['gEb', 'g1', 'g2', 'g3', 'g4'] },
];
const LIFE = 1.4, boxes = {};
function measure(ev) {                       // element boxes as they look at the moment they break
  if (boxes[ev.t]) return boxes[ev.t];
  base(ev.t);
  boxes[ev.t] = ev.ids.map(id => document.getElementById(id).getBoundingClientRect())
    .filter(r => r.width > 0).map(r => ({ x: r.left, y: r.top, w: r.width, h: r.height }));
  return boxes[ev.t];
}
function shatter(t) {
  SH.forEach((ev, ei) => {
    const dt = t - ev.t;
    if (dt < 0 || dt > LIFE) return;
    const bx = measure(ev);
    bx.forEach((b, bi) => {
      const n = Math.min(260, Math.round(b.w * b.h / 2200)), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      for (let k = 0; k < n; k++) {
        const s = ei * 1000 + bi * 300 + k, r = i => rnd(s * 7 + i);
        const x0 = b.x + r(1) * b.w, y0 = b.y + r(2) * b.h;
        const delay = (x0 - b.x) / b.w * .25;            // breaks left to right
        const d = dt - delay; if (d < 0) continue;
        const vx = (x0 - cx) / b.w * 260 + (r(3) - .5) * 220, vy = -120 - r(4) * 260 + (y0 - cy) * .6;
        const x = x0 + vx * d, y = y0 + vy * d + 520 * d * d;
        const sz = (4 + r(5) * 12) * (1 - .5 * d / LIFE), a = Math.max(0, 1 - d / (LIFE - .25));
        g.globalAlpha = a * a; g.fillStyle = PAL[Math.floor(r(6) * PAL.length)];
        g.save(); g.translate(x, y); g.rotate(d * (r(7) - .5) * 9); g.fillRect(-sz / 2, -sz / 2, sz, sz); g.restore();
      }
    });
  });
}
function hideBroken(t) {                    // the real text fades and blurs as its pieces fly off
  SH.forEach(ev => {
    if (t < ev.t) return;
    const k = Math.min(1, (t - ev.t) / .3);
    ev.ids.forEach(id => { const e = document.getElementById(id);
      e.style.opacity = (parseFloat(e.style.opacity) || 0) * (1 - k);
      e.style.filter = `blur(${8 * k}px)`; });
  });
}
// scene C: the language pills dissolve into falling numbers
function numRain(t) {
  const a = S.C2 + 2.2, d = t - a; if (d < 0 || d > 2.4) return;
  g.font = '600 34px Courier New';
  for (let i = 0; i < 70; i++) {
    const col = i % 3, x = [230, 530, 830][col] + (rnd(i) - .5) * 220, y = 760 + rnd(i + 99) * 140 + d * (200 + rnd(i + 7) * 200);
    const fade = Math.min(1, d * 3) * Math.max(0, 1 - d / 2.4) * Math.max(0, 1 - (y - 780) / 650);
    if (fade <= 0) continue;
    g.globalAlpha = fade; g.fillStyle = i % 4 ? '#2A8CAE' : '#FF6F61';
    g.fillText(String(Math.floor(rnd(i * 3 + Math.floor(d * 10)) * 99999)), x - 50, y);
  }
}
window.setT = t => { base(t); hideBroken(t); g.clearRect(0, 0, 1080, 1920); g.globalAlpha = 1; numRain(t); shatter(t); };

// ---- sound cues: [time, sound, gain, pan(-1..1)] ----
const C = [];
const q = (t, s, gain = 1, pan = 0) => C.push([+t.toFixed(3), s, gain, pan]);
// A: hook
q(.1, 'whoosh', .8); for (let i = 0; i < 7; i++) q(.6 + i * .1, 'pop', .55, -.4 + i * .12);
for (let i = 0; i < 41; i++) q(1.3 + i * .03, 'tick', .35, (i % 7 - 3) / 4);
q(2.7, 'stamp', 1); q(3.1, 'swipe', .6);
// B
q(S.B + .05, 'whoosh', .7); q(S.B + 1.95, 'whoosh', .5); q(S.B + 2.8, 'swipe', .6);
// C
q(S.C, 'whoosh', .7); q(S.C + .2, 'pop', .5);
for (let i = 0; i < 3; i++) q(S.C2 + .5 + i * .35, 'pop', .6, -.6 + i * .6);
q(S.C2 + .1, 'whoosh', .5); q(S.C2 + 2.2, 'dissolve', .8); q(S.C2 + 2.2, 'digits', .5);
q(S.C2 + 2.6, 'whoosh', .4); q(S.C2 + 2.6, 'swipe', .55);
// D
q(S.D, 'whoosh', .7); q(S.D + 1.0, 'swipe', .55);
for (let i = 0; i < 7; i++) q(S.D + 1.8 + i * .25, 'chop', .6, -.5 + i * .16);
q(S.D2, 'whoosh', .7);
for (let i = 0; i < 41; i++) q(S.D2 + .9 + i * .06, 'tick', .4, ((i * 37) % 9 - 4) / 5);
q(S.D3 + .1, 'whoosh', .6);
// E
q(S.E, 'whoosh', .7); q(S.E + 1.0, 'rise', .6); q(S.E + 1.6, 'rise', .5);
q(S.E + 4.0, 'fall', .6); for (let i = 0; i < 32; i++) q(S.E + 4.0 + 1.6 * (i / 32) ** .7, 'tick', .3);
q(S.E + 5.6, 'pop', .8); q(S.E + 5.4, 'whoosh', .5); q(S.E + 6.2, 'swipe', .55);
// F
q(S.F, 'whoosh', .7); q(S.F + 3.2, 'scratch', .8); q(S.F + 3.4, 'stamp', 1.1); q(S.F + 4.4, 'whoosh', .4);
// G
q(S.G, 'whoosh', .7); q(S.G + 1.8, 'swipe', .55); q(S.G + 2.0, 'whoosh', .4);
q(S.G2 - .2, 'whoosh', .5); q(S.G2 + 1.0, 'stamp', 1); q(S.G2 + 2.2, 'pop', .5);
// H: end card
q(S.H + .2, 'chime', .8); q(S.H + .2, 'whoosh', .6); q(S.H + .8, 'whoosh', .4); q(S.H + 1.6, 'pop', .5);
q(S.H + 3.0, 'click', .9); q(S.H + 3.25, 'ding', .7);
// scene exits
SH.forEach(ev => { q(ev.t, 'shatter', .7); q(ev.t + .05, 'air', .5); });
window.CUES = C.sort((a, b) => a[0] - b[0]);
})();
