# Reel: "Your language costs more for AI to think in"

A 58-second vertical (9:16) reel in the sortNow Learn style. It ends on the sortNow Learn mark and "Follow for more like this".

**v4 (current):** `final/language-tokens-v4.mp4`, 57.4 s, plus `final/cover-v4.jpg`. The post caption, pinned comment and changelog are in `final/POST.md`. All timings come from `timing.js` (estimated voice pace); replace those times with the real voiceover's and re-render. Build with `./compose.sh <frames> out.mp4 [voice.wav]`; passing a voice track ducks the music under it.

## Script v4
| Time | Line |
|---|---|
| 0–4 | Same sentence. In Telugu, AI used six times more tokens. |
| 4–9 | Not because Telugu is weaker. Because of what AI learned from. |
| 9–17 | Someone asked me: why can't we just use AI models in our native language? Truth is, computers understand no language. Only numbers. |
| 17–28 | Your sentence gets chopped into tokens. English gets big pieces. Telugu gets tiny ones. Same thought. More tokens. More cost. |
| 28–36 | But look. The newer tokenizer cut the same sentence from forty-one tokens to nine. The gap is closing on its own. |
| 36–45 | So should we build AI in our own language? Wrong question. Language is just the input. The model already speaks it. |
| 45–53 | The real question is: what will we point it at? Problems humans can't solve alone. Build that. In any language. |
| 53–58 | Follow for more like this. |

## Measured token counts
Measured with OpenAI's tokenizers through `js-tiktoken`. The raw token IDs are in `token-counts.json`.

| Sentence | GPT-4 (cl100k_base) | GPT-4o (o200k_base) |
|---|---|---|
| This book is in my house. | 7 | 7 |
| यह किताब मेरे घर में है। | 23 | 7 |
| ఈ పుస్తకం నా ఇంట్లో ఉంది. | 41 | 9 |

The "6×" in the reel is 41 ÷ 7 on the **GPT-4 tokenizer**, and the reel says so on screen. On the newer GPT-4o tokenizer the gap is much smaller. The "design choice" scene shows that 41 → 9 drop.

## Build
```
python3 music.py                       # music.wav (draft pulse, dips under "Wrong question")
node render.cjs --cues                 # cues.json: every sound's time, from fx.js
python3 sfx.py cues.json 58            # sfx.wav: all effects synthesized from the cues
node render.cjs <framesdir> 30 0 58    # frames from reel.html (+ fx.js transitions)
ffmpeg -framerate 30 -i <framesdir>/f%05d.jpg -i music.wav -i sfx.wav -filter_complex "[1:a]volume=0.55[m];[m][2:a]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[a]" -map 0:v -map "[a]" -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -shortest draft.mp4
```
`node render.cjs --stills <dir> 2.8 16 …` renders single preview frames.
