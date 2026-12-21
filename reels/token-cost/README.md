# Reel: "Your language costs more for AI to think in"

A 56-second vertical (9:16) reel for @encode.decode.ai, built in the sortNow Learn visual style.

**Stage 1 (this folder):** the animation draft. It has no Higgsfield shots and no voice. Captions are spread evenly across each line.

## Locked script
| Time | Line |
|---|---|
| 0–3 | Same sentence. AI charges you 6× more to say it in Telugu. |
| 3–7 | Not because Telugu is weaker. Because of who AI learned from. |
| 7–14 | At a conference, someone told me Sanskrit is the perfect language for computers. Truth? Computers understand no language. Not Sanskrit. Not English. Only numbers. |
| 14–26 | Your sentence gets chopped into tokens. The tokenizer learned mostly from English, so English gets big pieces. Hindi and Telugu get shredded into tiny ones. Same thought: more tokens, more money, less room for the answer. |
| 26–33 | That's not a flaw in our languages. It's a design choice. Right now we rent AI from abroad, and pay extra to speak our own language. |
| 33–44 | Can India build its own? Yes. Sarvam has started. But it needs clean Indian-language data, serious GPUs, and researchers we don't lose to four-hundred-thousand-dollar offers abroad. |
| 44–51 | We don't lack brains. We lack the patience to pay for brains before the revenue comes. |
| 51–56 | Comment TOKEN and your language. I'll show you what yours costs. |

## Measured token counts
Measured with OpenAI's tokenizers through `js-tiktoken`. The raw token IDs are in `token-counts.json`.

| Sentence | GPT-4 (cl100k_base) | GPT-4o (o200k_base) |
|---|---|---|
| This book is in my house. | 7 | 7 |
| यह किताब मेरे घर में है। | 23 | 7 |
| ఈ పుస్తకం నా ఇంట్లో ఉంది. | 41 | 9 |

The "6×" in the reel is 41 ÷ 7 on the **GPT-4 tokenizer**, and the reel says so on screen. On the newer GPT-4o tokenizer the gap is much smaller. The "design choice" scene shows that 41 → 9 drop.

## Higgsfield shots (stage 3, not made yet)
Each one is a soft clay 3D scene in the brand colours: teal, coral and yellow. None of them contain any text.
1. **3–7s, clay library:** a giant teal stack of books next to a tiny coral stack, with the camera pulling back.
2. **10–14s, glyphs → numbers:** abstract glyph tiles crumbling into glowing digits.
3. **21.5–23s, token trains:** a short teal train next to a long train of tiny coral carriages.
4. **33–36.5s, GPU racks:** glowing teal racks on a slow dolly.

## Build
```
python3 music.py                       # music.wav (draft pulse, dips at the punchline)
node render.cjs <framesdir> 30 0 56    # frames from reel.html
ffmpeg -framerate 30 -i <framesdir>/f%05d.jpg -i music.wav -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -shortest draft.mp4
```
`node render.cjs --stills <dir> 2.8 16 …` renders single preview frames.
