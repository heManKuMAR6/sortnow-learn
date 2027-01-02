# Reel v4: post kit

Files: `language-tokens-v4.mp4` (57.4 s, 1080×1920, captions burned in), `cover-v4.jpg`.

## Post caption
```
Same sentence. In Telugu, an older AI tokenizer used 6× more tokens.

English: 7 tokens
Telugu: 41 tokens (older GPT-4 tokenizer)
Telugu: 9 tokens (newer GPT-4o tokenizer)
That's 6× on the old one, and the gap is closing.

Not because Telugu is weaker. Because of what AI learned from.
The real question isn't which language AI speaks. It's what we point it at.

Comment TOKEN + your language and I'll reply with your language's token count.

Part 2: embeddings, where those tokens turn into meaning.

#AIDecoded #Tokens #Telugu #IndianLanguages #GenAI
```

## Pinned comment
```
Same sentence, token counts. Sentence: "This book is in my house."

Language    | older GPT-4 tokenizer | newer GPT-4o tokenizer
English     | 7                     | 7
Telugu      | 41                    | 9
Hindi       | 23                    | 7
Tamil       | __                    | __
Kannada     | __                    | __
Malayalam   | __                    | __
Bengali     | __                    | __
Marathi     | __                    | __

Your language missing? Comment TOKEN + your language.
```
The English, Telugu and Hindi counts were measured with OpenAI's cl100k_base and o200k_base tokenizers (see `../token-counts.json`). Fill in the blanks only with measured counts of a native-checked translation of the same sentence.

## Changelog vs the previous cut (v3, 58.0 s → v4, 57.4 s)
| Time (v4) | Change |
|---|---|
| Whole video | All text moved inside Instagram safe zones: content x 60–960 (clear of the right rail), captions at y 1300–1430 (above the bottom 20%). Captions are capped at 4 words (1–2 lines), and keywords light up coral as they're spoken. |
| Whole video | Series tag added top-left: "AI, DECODED · #1 TOKENS · @encode.decode.ai". |
| Whole video | All scene, caption and sound timings now come from one voiceover timing file (`timing.js`), so they can be re-synced to the real voice. |
| 0.0–1.6 | The hook is on screen from frame 0, with no fade-in. English counts to 7 by 0.55 s and Telugu to 41 by 1.5 s, with a tick per token and a soft thud on 41. |
| 1.6–3.4 | 6× stamps in at 1.6 s. "OLDER GPT-4 TOKENIZER" sits next to the 41 at a readable size. The Telugu sentence is bigger (58 px). The voice line is past tense: "used". |
| 3.6–8.5 | "Not because Telugu is weaker / Because of what AI learned from" is kept. "learned from" gets the underline highlight on the spoken word and holds about 0.8 s past the line. |
| 7.4–8.5 | New open-loop tease sticker: "But the newer model changed this… ↓". |
| 8.6–16.7 | Native-language question kept. "native language" now highlights as it's spoken, so the screen changes at least every 2–3 s. |
| 16.7–21.9 | Big vs tiny pieces tightened (chips come in faster, about 2 s shorter). |
| 22.0–24.2 | New language strip: "What about your language?" with हिन्दी, தமிழ், ಕನ್ನಡ, മലയാളം, বাংলা, मराठी (native scripts, no numbers). |
| 24.2–26.7 | On-screen text is now honest: "Same thought. More tokens. / Less room for the answer, and it can cost more." |
| 26.8–35.0 | Twist kept. Labels now read "OLDER GPT-4 TOKENIZER" and "NEWER GPT-4o TOKENIZER". The 41 → 9 shrink runs exactly from "forty-one" to "nine". |
| 38.8–40.1 | Pattern interrupt: the full screen floods coral, "WRONG QUESTION." stamps in white with a shake, stamp + thud + whoosh, and the music dips. |
| 49.35–49.8 | True silence beat (music and effects both muted, measured at -inf dB). |
| 49.8–52.2 | "Build that." gets the strongest treatment: big, a yellow highlight bar wipes across, a glow pulse, stamp + swipe + chime. |
| 52.2–56.1 | End card replaced. The one action is "Comment TOKEN + your language", with "I'll reply with your language's token count". A sample comment types "TOKEN" + native language names. "Follow @encode.decode.ai · Part 2: Embeddings" is small, and sortNow Learn is a small "made with" mark. |
| 56.1–57.4 | The end card shatters and the opening sentence card returns in the exact frame-0 layout, so a replay loops seamlessly. |
