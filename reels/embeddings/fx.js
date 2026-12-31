// Transitions (shatter, numbers flying into a dot) and the sound-cue list, all timed from the edited voice.
// render.cjs writes window.CUES to cues.json; sfx.py turns the cues into audio.
(() => {
const base = window.base, T = window.T, W = window.W, s = i => W[i][0], e = i => W[i][1];
const cv = document.getElementById('fx'), g = cv.getContext('2d');
const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const PAL = ['#1F6F8B', '#2A8CAE', '#8FDDE7', '#FF6F61', '#FFD166'];

// scene exits: these elements break into small pieces and drift away
const SH = [
  { t: T.AMMA - .3, ids: ['score'] },
  { t: T.DIFF - .25, ids: ['home'] },
  { t: T.SO, ids: ['stA', 'stM', 'p94'] },
  { t: T.MEANING - .3, ids: ['nl'] },
  { t: T.CTA - .25, ids: ['ym', 'bigDot'] },
  { t: T.LOOP, ids: ['hT', 'hS', 'hC', 'hV', 'hF', 'hN', 'hM'] },
];
const LIFE = 1.2, boxes = {};
function measure(ev) {
  if (boxes[ev.t]) return boxes[ev.t];
  base(ev.t - .02);
  boxes[ev.t] = ev.ids.map(id => document.getElementById(id).getBoundingClientRect())
    .filter(r => r.width > 0).map(r => ({ x: Math.max(0, r.left), y: r.top, w: Math.min(1080, r.width), h: Math.min(1000, r.height) }));
  return boxes[ev.t];
}
function shatter(t) {
  SH.forEach((ev, ei) => {
    const dt = t - ev.t; if (dt < 0 || dt > LIFE) return;
    measure(ev).forEach((b, bi) => {
      const n = Math.min(90, Math.round(b.w * b.h / 6000)), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      for (let k = 0; k < n; k++) {
        const sd = ei * 1000 + bi * 300 + k, r = i => rnd(sd * 7 + i);
        const x0 = b.x + r(1) * b.w, y0 = b.y + r(2) * b.h, d = dt - (x0 - b.x) / b.w * .2; if (d < 0) continue;
        const vx = (x0 - cx) / b.w * 260 + (r(3) - .5) * 220, vy = -120 - r(4) * 240 + (y0 - cy) * .6;
        const x = x0 + vx * d, y = y0 + vy * d + 520 * d * d, sz = (4 + r(5) * 12) * (1 - .5 * d / LIFE), a = Math.max(0, 1 - d / (LIFE - .2));
        g.globalAlpha = a * a * Math.min(1, Math.max(0, (window.END - .08 - t) / .35)); g.fillStyle = PAL[Math.floor(r(6) * PAL.length)];
        g.save(); g.translate(x, y); g.rotate(d * (r(7) - .5) * 9); g.fillRect(-sz / 2, -sz / 2, sz, sz); g.restore();
      }
    });
  });
}
function hideBroken(t) {
  SH.forEach(ev => {
    if (t < ev.t || t > ev.t + 3) return;
    const k = Math.min(1, (t - ev.t) / .3);
    ev.ids.forEach(id => { const el = document.getElementById(id);
      el.style.opacity = (parseFloat(el.style.opacity) || 0) * (1 - k); if (k > 0) el.style.filter = `blur(${8 * k}px)`; });
  });
}
// "It only sees numbers. On a map.": the numbers fly out of both messages into one dot
const VALS = window.EMB.vec.biryani.concat(window.EMB.vec['అమ్మ']).slice(0, 40).map(v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(3));
function numFly(t) {
  const a = T.MAPDOT - .05, d = t - a, L = Math.max(.7, e(15) - .1 - a); if (d < 0 || d > L + .1) return;
  g.font = '600 40px Inter';
  VALS.slice(0, 18).forEach((v, i) => {
    const top = i < 9, x0 = (top ? 150 : 370) + rnd(i) * 480, y0 = (top ? 610 : 850) + rnd(i + 50) * 60;
    const k = Math.min(1, Math.max(0, (d - rnd(i + 9) * .25) / (L - .25))), q = k * k * (3 - 2 * k);
    const sw = Math.sin(q * Math.PI) * (rnd(i + 3) - .5) * 260;
    const x = x0 + (540 - x0) * q + sw, y = y0 + (780 - y0) * q - Math.sin(q * Math.PI) * 120;
    g.globalAlpha = Math.min(1, d * 6) * (1 - q * .9); g.fillStyle = i % 3 ? '#1F6F8B' : '#FF6F61';
    g.save(); g.translate(x, y); g.scale(1 - .7 * q, 1 - .7 * q); g.fillText(v, -60, 0); g.restore();
  });
}
SH.forEach(measure);                       // measure every exit once, before any frame is drawn
window.setT = t => { base(t); hideBroken(t); g.clearRect(0, 0, 1080, 1920); g.globalAlpha = 1; numFly(t); shatter(t); };

// ---- sound cues: [time, sound, gain, pan(-1..1)]; 'mute' = [time, 'mute', seconds, 0]; names ending '!' play through mutes ----
const C = [], q = (t, n, gain = 1, pan = 0) => C.push([+t.toFixed(3), n, gain, pan]);
// 1. hook
q(s(1) - .02, 'glitch', .75, -.3); q(s(4) - .15, 'pop', .5, .3); q(s(5) - .02, 'glitch', .75, .3);
q(s(11), 'dissolve', .55); q(s(11) + .1, 'digits', .4);
q(T.MAPDOT, 'whoosh', .5); q(e(15) - .15, 'ping', .75);
// 2. the map joke
q(T.CITY, 'swipe', .5); q(T.CITY + .3, 'thud', .45);
q(T.X, 'buzz', .55); q(T.X + .01, 'stamp', .7);
q(T.THIS, 'whoosh', .7); q(T.THIS + .1, 'air', .5); q(s(20) + .1, 'chime', .35);
// 3. a word becomes numbers
q(T.BIR, 'whoosh', .5); q(s(22), 'pop', .55); q(s(23), 'swipe', .45);
for (let i = 0; i < 12; i++) q(s(25) + i * .05, 'tick', .35, (i % 3 - 1) * .5);
q(s(26) + .3, 'pop', .35); q(T.ONLY, 'air', .45); for (let i = 0; i < 12; i++) q(T.ONLY + .1 + i * .04, 'tick', .3, (i % 3 - 1) * .5);
// 4. Now listen: everything goes quiet except one tick
q(T.LISTEN, 'mute', T.SIM - .05 - T.LISTEN); q(s(29) + .02, 'click!', .7);
// 5–7. the meaning map
q(T.SIM, 'whoosh', .5);
['f', 't', 'm'].forEach((c, k) => { for (let j = 0; j < 4; j++) q(T.SIM + .15 + k * .45 + j * .08, 'pop', .3, (k - 1) * .5); });
q(s(36) - .1, 'pop', .6, -.2); q(s(36) + .45, 'click', .4); q(s(38) - .1, 'pop', .6, .1); q(s(38) + .45, 'click', .4);
q(s(39) - .1, 'swipe', .45); q(s(39) + .25, 'ding', .4);
q(s(43) - .1, 'pop', .6, .4); q(s(43) + .45, 'click', .4); q(s(44), 'stretch', .6, .2); q(e(46) - .1, 'thud', .45); q(e(46), 'pop', .5);
q(s(52) - .2, 'chime', .35); q(s(54) + .05, 'ping', .45);
// 8. అమ్మ / mother
q(T.AMMA, 'warm', .8); q(s(55) - .1, 'pop', .45, -.4); q(s(58) - .15, 'pop', .45, .4);
q(T.DIFF, 'whoosh', .45); q(T.DIFF + .1, 'digits', .28); q(s(64), 'rise', .35); q(s(66), 'click', .5); q(s(66) + .05, 'pop', .7); q(s(66) + .1, 'ding', .45);
// 9. not your language → your meaning
for (let k = 0; k < 3; k++) q(T.NOT + .05 + k * .1, 'pop', .4, k - 1);
q(s(71) - .15, 'swipe', .4); q(s(74) - .05, 'scratch', .5); q(s(74) + .05, 'fall', .35);
q(s(77) - .2, 'whoosh', .5); q(s(79) - .05, 'stamp', .9); q(s(79), 'swipe', .5); q(s(79) + .12, 'chime', .55);
// 10. end card, typing, loop back to the street
q(T.CTA + .1, 'pop', .8); q(T.CTA + .15, 'whoosh', .4);
for (let k = 0; k < 11; k++) q(s(81) + .15 + k * .11, 'click', .28);
q(s(85) - .2, 'pop', .35); q(s(85) + .2, 'pop', .35); q(s(88) - .2, 'digits', .3); q(e(90) - .3, 'pop', .3);
q(T.LOOP + .05, 'whoosh', .55);
SH.forEach(ev => { q(ev.t, 'shatter', .55); q(ev.t + .05, 'air', .4); });
window.CUES = C.sort((a, b) => a[0] - b[0]);
})();
