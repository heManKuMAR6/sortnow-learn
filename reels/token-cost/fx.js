// Transitions (shatter into pieces, number rain) and the sound-effect cue list.
// Both use the scene times from reel.html (which come from timing.js), so sounds land on what you see.
// render.cjs writes window.CUES to cues.json; sfx.py turns the cues into audio.
(() => {
const base = window.setT, S = window.S, wordAt = window.wordAt;
const cv = document.getElementById('fx'), g = cv.getContext('2d');
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const PAL = ['#1F6F8B', '#2A8CAE', '#8FDDE7', '#FF6F61', '#FFD166'];

// grapheme-safe typing for the Indic language names in the comment box
const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' }), hl = document.getElementById('hLang');
const typeFix = () => { const full = ["తెలుగు","தமிழ்","हिन्दी","ಕನ್ನಡ","മലയാളം","বাংলা"].find(x => x.startsWith(hl.textContent) && hl.textContent);
  if (!full) return; const gs = [...seg.segment(full)].map(s => s.segment); let acc = '', out = '';
  for (const s of gs) { if ((acc + s).length > hl.textContent.length) break; acc += s; } out = acc || gs[0]; hl.textContent = out; };

// scene exits: these elements break into small pieces and drift away
const SH = [
  { t: S.B - .4, ids: ['aC', 'aX', 'aEb'] },
  { t: S.C - .35, ids: ['b1t', 'b2t', 'bTease'] },
  { t: S.C2 - .3, ids: ['cQ', 'cEb'] },
  { t: S.D - .35, ids: ['cH', 'cIds'] },
  { t: S.D3 - .05, ids: ['dH', 'dEn', 'dTe'] },
  { t: S.D4 - .3, ids: ['dLh', 'dLs'] },
  { t: S.E - .35, ids: ['dH2', 'dS2'] },
  { t: S.F - .35, ids: ['eEb', 'eP', 'eH'] },
  { t: S.G - .35, ids: ['fW2', 'fL'] },
  { t: S.GB - 1.05, ids: ['gEb', 'g1', 'g2'] },
  { t: S.H - .3, ids: ['g3', 'g4'] },
  { t: S.LOOP - .6, ids: ['hT', 'hS', 'hC', 'hF', 'hM'] },
];
const LIFE = 1.3, boxes = {};
function measure(ev) {
  if (boxes[ev.t]) return boxes[ev.t];
  base(ev.t);
  boxes[ev.t] = ev.ids.map(id => document.getElementById(id).getBoundingClientRect())
    .filter(r => r.width > 0).map(r => ({ x: r.left, y: r.top, w: r.width, h: r.height }));
  return boxes[ev.t];
}
function shatter(t) {
  SH.forEach((ev, ei) => {
    const dt = t - ev.t; if (dt < 0 || dt > LIFE) return;
    measure(ev).forEach((b, bi) => {
      const n = Math.min(240, Math.round(b.w * b.h / 2400)), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      for (let k = 0; k < n; k++) {
        const s = ei * 1000 + bi * 300 + k, r = i => rnd(s * 7 + i);
        const x0 = b.x + r(1) * b.w, y0 = b.y + r(2) * b.h, d = dt - (x0 - b.x) / b.w * .22; if (d < 0) continue;
        const vx = (x0 - cx) / b.w * 260 + (r(3) - .5) * 220, vy = -120 - r(4) * 260 + (y0 - cy) * .6;
        const x = x0 + vx * d, y = y0 + vy * d + 520 * d * d;
        const sz = (4 + r(5) * 12) * (1 - .5 * d / LIFE), a = Math.max(0, 1 - d / (LIFE - .2));
        g.globalAlpha = a * a; g.fillStyle = PAL[Math.floor(r(6) * PAL.length)];
        g.save(); g.translate(x, y); g.rotate(d * (r(7) - .5) * 9); g.fillRect(-sz / 2, -sz / 2, sz, sz); g.restore();
      }
    });
  });
}
function hideBroken(t) {
  SH.forEach(ev => {
    if (t < ev.t || t > ev.t + 3) return;
    const k = Math.min(1, (t - ev.t) / .3);
    ev.ids.forEach(id => { const e = document.getElementById(id);
      e.style.opacity = (parseFloat(e.style.opacity) || 0) * (1 - k); e.style.filter = k > 0 ? `blur(${8 * k}px)` : ''; });
  });
}
function numRain(t) {
  const a = S.C2 + 1.6, d = t - a; if (d < 0 || d > 2.2) return;
  g.font = '600 34px Courier New';
  for (let i = 0; i < 70; i++) {
    const col = i % 3, x = [200, 500, 790][col] + (rnd(i) - .5) * 200, y = 690 + rnd(i + 99) * 140 + d * (200 + rnd(i + 7) * 200);
    const fade = Math.min(1, d * 3) * Math.max(0, 1 - d / 2.2) * Math.max(0, 1 - (y - 690) / 600);
    if (fade <= 0) continue;
    g.globalAlpha = fade; g.fillStyle = i % 4 ? '#2A8CAE' : '#FF6F61';
    g.fillText(String(Math.floor(rnd(i * 3 + Math.floor(d * 10)) * 99999)), x - 50, y);
  }
}
window.setT = t => { base(t); typeFix(); hideBroken(t); g.clearRect(0, 0, 1080, 1920); g.globalAlpha = 1; numRain(t); shatter(t); };

// ---- sound cues: [time, sound, gain, pan(-1..1)]; 'mute' = [time, 'mute', seconds, 0] silences everything ----
const C = [], q = (t, s, gain = 1, pan = 0) => C.push([+t.toFixed(3), s, gain, pan]);
// A: one tick per counted token, a soft thud when Telugu lands on 41
for (let i = 0; i < 7; i++) q(.05 + i * .07, 'pop', .5, -.4 + i * .12);
for (let i = 0; i < 41; i++) q(.45 + i * .025, 'tick', .38, (i % 7 - 3) / 4);
q(1.5, 'thud', .9); q(1.6, 'pop', .6); q(1.9, 'swipe', .5);
// B + open loop
q(S.B, 'whoosh', .6); q(window.Ln[2][0] - .1, 'whoosh', .45); q(wordAt(2, /^learned/), 'swipe', .55);
q(S.TEASE, 'pop', .7); q(S.TEASE + .05, 'rise', .3);
// C
q(S.C, 'whoosh', .6); q(wordAt(3, /^native/), 'swipe', .5); q(S.C2, 'whoosh', .5);
for (let i = 0; i < 3; i++) q(S.C2 + .3 + i * .25, 'pop', .55, -.6 + i * .6);
q(S.C2 + 1.6, 'dissolve', .8); q(S.C2 + 1.6, 'digits', .45); q(S.C2 + 2.0, 'whoosh', .35); q(wordAt(4, /^numbers/), 'swipe', .5);
// D
q(S.D, 'whoosh', .6); for (let i = 0; i < 7; i++) q(S.D + .7 + i * .15, 'chop', .5, -.5 + i * .16);
q(S.D2, 'whoosh', .55); for (let i = 0; i < 41; i++) q(S.D2 + .5 + i * .035, 'tick', .35, ((i * 37) % 9 - 4) / 5);
q(S.D3 + .15, 'whoosh', .5); for (let i = 0; i < 6; i++) q(S.D3 + .3 + i * .2, 'pop', .55, i % 2 ? .45 : -.45);
q(S.D4, 'whoosh', .55);
// E
q(S.E, 'whoosh', .6); q(S.E + .8, 'rise', .45); q(S.E + 1.3, 'rise', .4);
q(S.SH0, 'fall', .55); for (let i = 0; i < 32; i++) q(S.SH0 + Math.max(.6, S.SH1 - S.SH0) * (i / 32) ** .7, 'tick', .28);
q(S.SH1, 'pop', .8); q(S.E2, 'whoosh', .45); q(wordAt(9, /^closing/), 'swipe', .5);
// F: the biggest hit in the video
q(S.F, 'whoosh', .6); q(S.FW - .45, 'scratch', .7); q(S.FW - .08, 'whoosh', .9); q(S.FW, 'stamp', 1.2); q(S.FW + .02, 'thud', .8);
q(S.F2 - .1, 'whoosh', .5); q(wordAt(12, /^input/), 'swipe', .45);
// G: reframe, ~0.4 s of silence, then BUILD THAT
q(S.G, 'whoosh', .6); q(wordAt(13, /^point/), 'swipe', .5); q(S.G2, 'whoosh', .4);
q(S.GB - .45, 'mute', .45, 0);
q(S.GB, 'stamp', 1.1); q(S.GB + .15, 'swipe', .7); q(S.GB + .3, 'chime', .5); q(S.GL, 'pop', .5);
// H: CTA, typing, loop back to the card
q(S.H, 'whoosh', .6); q(S.H + .5, 'pop', .8); q(S.H + .6, 'whoosh', .35); q(S.H + 1.0, 'pop', .5);
for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) { const tt = S.H + 1.4 + k * .85 + j * .09; if (tt < S.LOOP - .35) q(tt, 'click', .3); }
q(S.H + 1.6, 'whoosh', .3); q(S.LOOP, 'whoosh', .5);
SH.forEach(ev => { if (ev.t > S.GB - 1.2 && ev.t < S.GB) { q(ev.t, 'shatter', .45); return; } q(ev.t, 'shatter', .65); q(ev.t + .05, 'air', .45); });
window.CUES = C.sort((a, b) => a[0] - b[0]);
})();
