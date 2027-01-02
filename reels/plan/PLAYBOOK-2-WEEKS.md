# AI, Decoded: 2-week playbook (reels #3–#12), approved

**Approved with Muse's grading:**
- The internals arc runs first, as one story where each reel teases the next.
- After that comes the broader arc: Instagram feed, AI images, jobs, deepfakes, books.
- A broader reel can take a rest day only if news breaks.

**Calendar:**
- Embeddings posts Fri Jan 1. The arc runs Sat Jan 2 – Thu Jan 14, 2027.
- **Every post goes out at 8:00am CT (7:30pm IST)**, the same as Tokens.

> Axiom alignment is still pending: the course is behind a Google sign-in. Send the module list and I'll match the order.

## Rules for every script
- **About 90 words**, which is 30–45 s at your slow pace. Trimming cuts explanation lines, never the stakes or the proof.
- **Story Ladder check** before recording: stakes first, one "a little more than reality" line, a save asset, and the fingerprint.
- **The save asset must exist before the post goes live.** Each reel's asset lives in `reels/plan/assets/`.
- **Bold** = the punch word, which becomes a big caption word. `( … )` = a pause you leave on purpose.
- Avoid tongue-twisters: say "words around it", not "neighbours".

## Daily routine (America/Chicago)

| When | Who | What |
|---|---|---|
| Day before | Hemanth | Read the script aloud twice, then record one quiet take (about 2 min). |
| Same day | Claude | Edit, mix, captions, final video, and build or check the save asset. |
| Post day, 8:00am CT | Hemanth | Post, pin the comment, and send the save asset to every keyword commenter in the first hour. |
| Rest days | Hemanth | Record 2 scripts ahead. |

## Calendar

| # | Post (8:00am CT) | Topic | Keyword | Save asset | Level / grade |
|---|---|---|---|---|---|
| 2 | Fri Jan 1 | Embeddings (final ready) | EMBED | your language in numbers | 6 beginning |
| 3 | Sat Jan 2 | Attention: AI misreads you | BANK | 3-line context trick (**built**) | 5 |
| 4 | Sun Jan 3 | Prediction: a guess in uniform | GUESS | AI's top-5 guesses for their half-sentence | 4→5 |
| 5 | Mon Jan 4 | Temperature: the spice dial | SPICE | spice-level cheat sheet | 4→5 |
| – | Tue Jan 5 | *rest / record #6, #7* | | | |
| 6 | Wed Jan 6 | Hallucination: Srinivasan on Mars | TRUTH | 3-step fact check | 5, strongest |
| 7 | Thu Jan 7 | Context window: it forgets you first | MEMORY | their chat's token count | 5 |
| 8 | Fri Jan 8 | Training data: AI read millions of books | BOOKS | what's inside AI's library | 4 |
| – | Sat Jan 9 | *rest / record #9, #10* | | | |
| 9 | Sun Jan 10 | Parameters: the knobs | SIZE | knob counts of popular models | 4 |
| 10 | Mon Jan 11 | The Chinchilla law | CHINCHILLA | the one graph | 5 |
| – | Tue Jan 12 | *rest / record #11, #12* | | | |
| 11 | Wed Jan 13 | Fine-tuning: the coaching centre | TUNE | what a fine-tuning example looks like | 4 |
| 12 | Thu Jan 14 | RAG: your notes know, AI doesn't | NOTES | build-your-own notes bot steps | 5 |

**Sources:**
- Proof was measured on open models: `measure-*.py`, with results in `measurements-*.json`.
- Models: bert-base-uncased (#3), GPT-2 (#4–#7, #9), paraphrase-multilingual-mpnet-base-v2 (#12).
- #10 cites Hoffmann et al., 2022 (DeepMind). #8 cites Radford et al., 2019.
- Show the model name or paper in tiny text on every frame with a number.

---

## #3 Attention: "AI misreads you" (BANK)

> You send AI a message… and it **misreads** you. ( … ) Why?
> AI doesn't read every word equally. It decides where to look. **Attention.**
> "I went to the bank." No clues. AI decides: **money.** 0.92 sure.
> "I went to the bank to **fish.**" River or money? Almost a tie. **0.73** versus **0.69.**
> Add "river", "water", and the meaning flips.
> So when AI gets *you* wrong, it's not stupid. Your sentence didn't give it the **words around it.**
> అర్థం context లోనే ఉంది.
> Comment **BANK** for my 3-line context trick.
> Next: AI doesn't think. It **guesses.**

**Proof:** "I went to the bank." money 0.92 / river 0.51; "…to fish." river 0.73 / money 0.69 (bert-base-uncased).
**Visuals:**
- The sentence card shows "bank" pulsing, then a two-way gauge (river ↔ money) whose needle moves to the measured values.
- Light lines run from "bank" to "fish", "river" and "water".

## #4 Prediction: "a guess wearing a uniform" (GUESS)

> Finish this. "My mother made biryani for…" ( … )
> You said **"me"**, right? So did AI.
> AI doesn't know answers. It **guesses the next word.** "Me": **28%.** "Her": 10. "Us": 9.
> Picks one. Adds it. Guesses again. Every AI reply is built like this.
> So your exam answer from AI? It's a **guess wearing a uniform.**
> Confident. Neat. Still a guess.
> Comment **GUESS** with half a sentence and I'll show you AI's top five guesses.
> Next: why your friend got a **different answer.**

**Proof (GPT-2):** me 28.4 / her 10.3 / us 9.4 / my 5.8 / the 4.8.
**Visuals:** the sentence types out, a bar chart shows the guesses, "me" drops in, and the next bar chart appears as a loop.

## #5 Temperature: "the spice dial" (SPICE)

> Same AI, same question. Your friend got a **different answer.** ( … ) Who's right?
> Neither. It's **temperature.** The spice level of the answer.
> "Hyderabad is famous for its…"
> Low spice: the top guess takes **51%**. Safe. "Many restaurants, shops and bars."
> High spice: small guesses get a chance. "Open riverbed, there was…" Creative. Also… **weird.**
> Low spice for exams and code. High spice for stories.
> Comment **SPICE** for my spice-level cheat sheet.
> Next: when it goes wrong. AI **lies** with full confidence.

**Proof (GPT-2):** top word 50.9% at T=0.2; real samples at 0.2 and 1.5.
**Visuals:** a chilli dial turns while the bars flatten; the two real completions type out.

## #6 Hallucination: "Srinivasan on Mars" (TRUTH)

> Who was the first **Telugu** person on **Mars**? ( … )
> Nobody. No human has walked on Mars.
> I asked an AI. It said: "a man named **Srinivasan.**" Full confidence.
> First person on Mars? "**John Glenn.**" Real astronaut. Never went to Mars.
> AI only guesses the next likely word. After "was", a name sounds likely. So it gives you a name.
> It will invent your history too. Same confidence.
> Comment **TRUTH** for my 3-step fact check.
> Next: why AI **forgets you** first.

**Proof (GPT-2, greedy):** "…walk on Mars was a man named Srinivasan." / "…a man named John Glenn."
On screen, in tiny text: "small open model; bigger models do this less, but still do".

## #7 Context window: "it forgets you first" (MEMORY)

> Long chat… and AI **forgets** your name. Why?
> **Context window.** Its short-term memory. Only so many tokens fit.
> This model sees **1,024** tokens. My whole Embeddings reel was **124.**
> Long chats, PDFs, notes keep adding tokens. When it's full, the oldest part falls out. Like the classroom whiteboard.
> And remember Part 1? Telugu costs more tokens.
> So Telugu **fills its memory faster.** It forgets you **first.**
> Comment **MEMORY** and I'll count your chat's tokens.
> Next: where did AI learn all this? **Books.**

**Proof:** GPT-2 window 1,024; the Embeddings transcript is 124 GPT-2 tokens; Telugu token cost from Part 1.
**Visuals:** a whiteboard fills with token blocks, the oldest row wipes off, and a counter reads 124 / 1,024.

## #8 Training data: "AI read millions of books" (BOOKS)

> How did AI learn language? Same as you. **Reading.** Just… a lot more.
> GPT-2, an old small model, read **40 GB** of web text. **Eight million** pages.
> One novel is about **[X]** tokens. New models read trillions. That's **[Y] million** books.
> And what it reads, it becomes. Lots of English, strong English.
> Little Telugu, weak Telugu.
> Your language is only as strong as what AI **read** in it.
> Comment **BOOKS** and I'll show you what's inside AI's library.
> Next: **70 billion** parameters. What is that?

**Before recording:** measure X and Y the day before from a real public-domain novel. Nothing gets guessed.
**Visuals:** a library shelf zooms out until the books become pixels.

## #9 Parameters: "the knobs" (SIZE)

> "**70 billion parameters.**" Sounds big. What is one?
> A tiny **knob.** AI guesses the next word, checks if it was wrong, turns its knobs a little. Billions of times.
> I counted GPT-2's knobs: **124,439,808.**
> More knobs, more patterns. Grammar, facts, Telugu, code.
> But a huge brain that read nothing knows **nothing.**
> So what wins: more knobs, or more books?
> Comment **SIZE** for the knob counts of popular models.
> Next: the **Chinchilla** law. Why the smaller AI won.

**Proof:** parameters summed in code (GPT-2).
**Visuals:** a mixing desk zooms out into a wall of knobs while the number counts up.

## #10 The Chinchilla law (CHINCHILLA)

> Bigger AI is always better? ( … ) DeepMind, 2022: **no.**
> **Gopher:** 280 billion parameters, 300 billion tokens.
> **Chinchilla:** four times smaller, but **1.4 trillion** tokens. Nearly five times more reading.
> The small one **won.**
> The rule: about **20 tokens** of reading per parameter.
> అమీర్‌పేట్‌లో course join అయ్యి చదవకపోతే… **waste.**
> Not the size of the brain. How much it **reads.**
> Comment **CHINCHILLA** for the graph that changed AI.
> Next: teach AI one new skill. **Fine-tuning.**

**Proof (Hoffmann et al., 2022):**
- Gopher was 280B parameters on 300B tokens; Chinchilla was 70B on 1.4T, with the same compute.
- Chinchilla outperformed Gopher. 1.4T ÷ 70B = 20.

**Visuals:** two brains on a scale, a huge one with a thin stack of books against a small one with a tall stack. The scale tips, then "20 : 1" stamps in.

## #11 Fine-tuning: "the coaching centre" (TUNE)

> You don't need a new AI to teach it a new skill. ( … ) You **fine-tune** it.
> First it reads trillions of tokens. That's your **degree.**
> Fine-tuning is the **coaching centre** after.
> Show it a few thousand examples of one job. Answer like a doctor. Reply in Telugu.
> It nudges its knobs. Same brain, new **skill.**
> That's how one AI becomes a tutor, a coder, a support bot.
> Comment **TUNE** and I'll show you what one training example looks like.
> Next: your notes know your exam date. **AI doesn't.**

**Proof:** a concept reel, with no invented prices.
**Visuals:** a graduation cap becomes a generic coaching-centre board, example cards feed into the brain, and a few knobs light up.

## #12 RAG: "your notes know, AI doesn't" (NOTES)

> Your notes know your exam date. **AI doesn't.** ( … ) Fix that.
> **RAG.** Find first, then answer.
> Turn your notes into numbers. Remember Part 2?
> Ask: "When is my **database** exam?"
> Closest note: "DBMS exam, Monday 10am", **0.66.** Python lab: 0.43. Passport photos: 0.15.
> I said "database". It says "DBMS". Different words. **Same meaning.**
> AI reads that note, then answers. Less guessing.
> Comment **NOTES** and I'll show you how to build one.
> Next: AI that **does the work.** Agents.

**Proof (paraphrase-multilingual-mpnet-base-v2):** 0.66 / 0.43 / 0.15.
**Visuals:** sticky notes become dots on the meaning map, the question dot lands next to the DBMS note, then the answer types out.

---

## Next arc (broader, after #12)
Instagram feed, AI images (noise → biryani), Will AI take my job?, deepfake checks, Book in 45 seconds (*Why Machines Learn*), Agents.
