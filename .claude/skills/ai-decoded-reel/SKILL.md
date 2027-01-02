---
name: ai-decoded-reel
description: Make the next "AI, Decoded" Instagram reel for @encode.decode.ai (sortNow Learn) — pick the topic, measure real numbers, write the voice script, build the HTML motion-graphics edit around the creator's recorded voice, mix, caption, render, and prepare the post kit. Use for any new reel in the series, for a daily reel run, or to revise an existing reel in reels/.
---

# AI, Decoded — reel playbook

Learned from the first two reels: `reels/token-cost/` (#1 Tokens) and `reels/embeddings/` (#2 Embeddings).
**Copy `reels/embeddings/` as the template for every new reel** — it has the latest pipeline (voice edit, EQ, captions, tortoise bar, photo slots).

## Who and what
- Account: **@encode.decode.ai**, brand sortNow Learn. Audience: Telugu/English-speaking students and young professionals in Hyderabad (Ameerpet coaching-centre crowd).
- Series: **"AI, Decoded"**, one concept per reel, ~45 s, seamless loop, one keyword CTA.
- Each reel: a callback to the previous one (e.g. "remember Part 1?"), and a teaser line for the next on the end card.
- Topic backlog and status: `reels/TOPICS.md`, the one shared list. Mark a topic `in progress` when the voice arrives and `done` at the final.

## House rules (from the creator — never break)
- **Voice is the creator's own, recorded by them. No face, no AI presenter, no AI man lip-syncing, no synthetic voice standing in for theirs in a final.**
- The creator writes/approves the script and records. Claude transcribes word by word and builds the edit around the voice: keep their nuances and pauses, never speed the voice up; only trim dead gaps.
- **One CTA, one keyword** ("Comment EMBED…"). No second CTA, no second keyword, no "link in bio".
- **Never invent numbers, prices, token counts or model claims.** Every number on screen is measured, and the model name appears in tiny text on the frames that show it. Record measurements in `MEASUREMENTS.md`.
- Do not mock Telugu, Sanskrit or any language. Telugu script is shown with respect, correctly spelled.
- Series tag ("AI, DECODED #N TOPIC · @encode.decode.ai") only on the hook and the end card.
- End card: "Comment KEYWORD", the one-line promise, "Follow @encode.decode.ai", "Next: …" teaser.
- No on-screen working labels in finals ("stand-in", "illustrated · …", "real shot", etc.). Grep `reel.html` for `class="real"` before exporting.
- Spend nothing without asking: no paid generation (Higgsfield or other) unless the creator approves prompts and cost first. Default to free tools.

## Story Ladder check (before any script is recorded)
Kallaway's 6 levels: 1 Reporter (just facts), 2 Illusionist (hook, curiosity), 3 Champion (stakes, someone to root for), 4 Architect (arcs, loops), 5 Translator (clarity anyone follows), 6 Maestro (unmistakable fingerprint).
For every script, write down: **which level is it, and what one element moves it up one.** A Level 1 script is not recorded.
Every script must have:
- **Stakes first, concept second.** Open on a relatable scene or problem the viewer has, then name the concept.
- **One "a little more than reality" line.** The measured number, plus what it means for *them* personally (identity, language, exam, family). This is the share trigger.
- **One save asset**, gated by the keyword (a checklist, a prompt, their own measurement). **Build it before the post goes live**, in `reels/plan/assets/`.
- **About 90 words** (30–45 s at the creator's slow pace). Trim explanation lines, never the stakes or the proof. Avoid tongue-twisters (say "words around it", not "neighbours").
- **Fingerprint:** the same opening move, series tag, tortoise bar, the creator's voice, and one Hyderabad/Telugu example.

## Look
- Pastel light background with drifting blobs (teal #8FDDE7, coral #FF6F61, yellow #FFD66B), deep teal text #1F6F8B, near-black #1D1D1F. Fonts from `reels/token-cost/fonts` (Outfit, Inter, Telugu).
- Opening like the Tokens reel: big white word cards, crossed out / glitched, turning into real numbers. **No chat bubbles or cartoon street scenes.**
- Diagrams (maps, charts, number grids) stay clean and minimal; real photos sit inside them as cards or round cut-outs, so the two contrast.
- Places drawn as polished illustrated maps (e.g. the full Hyderabad map with ORR, Hussain Sagar, Musi, area pins) — never a tiny grid.
- Calm effects: small shatter exits, few particles. Nothing "weird".
- Photos: photorealistic, no readable text/signs/logos; all text is overlay.

## Pipeline (in order)
1. **Topic + measurement.** Measure the claim with real models (ONNX/Xenova or sentence-transformers via Hugging Face; huggingface.co and us.aws.cdn.hf.co are allowed). Prefer measurements that tell the story clearly and honestly; if a model gives misleading numbers, switch models and say why in MEASUREMENTS.md.
2. **Script draft for the creator** (`SCRIPT.md`): ~110–130 spoken words, hook in first 2 s, Telugu/English mix in the creator's style (short sentences, "Not this map. This map." rhythm), callback, the measured numbers, the keyword CTA, next-reel teaser. Include a beat sheet. The creator rewrites and records — their recording is the source of truth.
3. **Animatic before voice** (optional, when no voice yet): build the visuals timed to an estimated read, captions from the script, render a silent preview so the creator can see it.
4. **Voice in.** Transcribe with faster-whisper (medium.en, word timestamps) → `transcript-takeN.json`. Hand-fix word starts that whisper gets wrong.
5. **Voice edit** (`editvoice.py`): cut only dead gaps at lowest-energy windows with 15 ms crossfades; writes `voice-edit-raw.wav` and `timing.js` (`window.VOICE_END`, `window.W=[[start,end,word],…]`). Target 44–45 s.
6. **Voice EQ** (the raw voice is bassy — proximity effect):
   `highpass=f=110:poles=2,equalizer=f=180:t=q:w=1.2:g=-7,equalizer=f=350:t=q:w=1.4:g=-4,equalizer=f=3000:t=q:w=1.2:g=4,equalizer=f=5500:t=q:w=1.5:g=3,lowpass=f=15000,afftdn=nf=-45:nr=8,acompressor=threshold=-22dB:ratio=3:attack=8:release=120:makeup=3,loudnorm=I=-15:TP=-1.5:LRA=7` → `voice-edit.wav` at −15 LUFS.
7. **Edit** in `reel.html` (1080×1920, deterministic `setT(t)`; scene times keyed to word indices in `W`). Plan nuances in `EDIT-PLAN.md` (which word gets a hit, where silence goes, e.g. music mute on "Now listen").
8. **Captions**: the exact spoken words, chunk-and-punch 2–4 words (`CH` list of word ranges + emphasis index), emphasis word 1.25× in coral, unspoken words at 45 % opacity, white pill, Outfit 600 58 px, above the bottom 20 %. Max 2 lines. A one-word chunk is fine for a deliberate beat ("So,").
9. **Tortoise progress bar**: full width along the very bottom edge (top ≈1854 px, 6 px track), cute SVG tortoise from left edge at 0 s to right edge at the last frame, constant speed. Doesn't cover captions or visuals.
10. **Photos** (free): SDXL-Turbo on CPU via diffusers (`stabilityai/sdxl-turbo`, 4 steps, guidance 0, ~6 s/image; install torch from PyPI — download.pytorch.org is blocked; set `HF_HUB_DISABLE_XET=1`). Make 2 candidates per shot, inspect for text/artifacts, save picks to `shots/`. Add motion in HTML (slow push-in, overlay steam etc.).
11. **Sound**: `sfx.py` (numpy-synthesised cues from `cues.json`), `music.py` pad (silent on mute cues, swell in the key pause).
12. **Render**: `node render.cjs --cues`, `python3 sfx.py cues.json END`, `python3 music.py`, then 4 parallel chunks `node render.cjs <frames> 30 a b`, then `./compose.sh <frames> out.mp4`.
13. **Mix check (voice in front always)**: music sidechain-ducked (threshold 0.006, ratio 12), **≥17 dB under the voice on every word** — measure per word, not just overall. Final loudnorm −14 LUFS.
14. **QA**: stills at key beats; loop frame matches frame 0 (blobs/drift periodic over END, particles faded); no label overlaps; sound-off test — a first-time viewer must follow from captions + visuals alone (add tiny legends like "closer dots = more similar meaning" where needed); no working labels on screen. State honestly what wasn't checked (e.g. audio not heard by ear).
15. **Deliver**: `draft/…-vN.mp4` for reviews (gitignored), `final/<topic>-final.mp4` committed. Then the post kit `final/POST.md`: cover frame, caption (hook line, 3–5 lines of value, the keyword CTA, a few hashtags), pinned comment, changelog. Model `reels/token-cost/final/POST.md`.

## Daily pipeline: roles
The creator (Hemanth) is in **Plano, America/Chicago**: use CT for any times. Post at 8:00am CT (7:30pm IST), the same time as Tokens.
1. **Claude writes the scripts**, planned in `reels/plan/PLAYBOOK-2-WEEKS.md` (measured numbers in `reels/plan/measurements-*.json`). Fill any `[X]` placeholders by measuring the day before recording, and extend the plan before it runs out.
2. **Hemanth** records the voice (about 2 minutes) and sends the MP3 to a Claude session.
3. **Claude** takes over at the voice step: steps 4–14, edit, mix, captions, final video, post kit.
4. Topic order should follow the Axiom course (axiom.theschoolofai.in, sign-in only) when Hemanth shares where he is.
Never post to Instagram or anywhere else without the creator's explicit go-ahead for that specific post.

## Git
Work on the session's designated `claude/…` branch of `sortnow-learn`; commit per milestone; no PR unless asked. No model identifiers in commits or files.
