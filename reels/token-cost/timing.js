// Voiceover timing. Every scene, caption and sound effect is placed from these lines.
// The times below are ESTIMATES of a calm read (~2.6 words/s). When the real voiceover
// is recorded, replace them with the measured line times (and optionally window.WORDS
// with measured word times) and re-render: everything re-syncs.
window.LINES = [
  [0.20, 3.40, "Same sentence. In Telugu, AI used six times more tokens."],
  [3.70, 5.40, "Not because Telugu is weaker."],
  [5.60, 7.70, "Because of what AI learned from."],
  [8.70, 13.20, "Someone asked me: why can't we just use AI models in our native language?"],
  [13.40, 16.60, "Truth is, computers understand no language. Only numbers."],
  [16.80, 18.90, "Your sentence gets chopped into tokens."],
  [19.00, 21.90, "English gets big pieces. Telugu gets tiny ones."],
  [24.30, 26.60, "Same thought. More tokens. More cost."],
  [26.90, 31.90, "But look. The newer tokenizer cut the same sentence from forty-one tokens to nine."],
  [32.10, 34.40, "The gap is closing on its own."],
  [35.20, 38.30, "So should we build AI in our own language?"],
  [38.80, 39.80, "Wrong question."],
  [40.20, 43.60, "Language is just the input. The model already speaks it."],
  [44.00, 47.20, "The real question is: what will we point it at?"],
  [47.40, 49.40, "Problems humans can't solve alone."],
  [49.80, 50.70, "Build that."],          // 0.4 s of silence before it
  [50.90, 52.00, "In any language."],
  [52.40, 56.40, "Comment TOKEN plus your language, and I'll reply with your count."],
];
window.END = 57.4;
// Word times: spread across each line in proportion to word length (replaced by measured times later).
window.WORDS = window.WORDS || window.LINES.flatMap(([a, b, s], li) => {
  const w = s.split(' '), wt = w.map(x => x.replace(/[^\w']/g, '').length + 2), tot = wt.reduce((p, c) => p + c, 0);
  let t = a; return w.map((x, i) => { const d = (b - a) * wt[i] / tot, o = { a: t, b: t + d, w: x, line: li }; t += d; return o; });
});
