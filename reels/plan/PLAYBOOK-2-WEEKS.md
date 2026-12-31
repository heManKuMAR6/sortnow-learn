# AI, Decoded: 2-week playbook (reels #3–#12)

**10 reels in 14 days**, Fri Jan 1 – Wed Jan 13, 2027.
One story arc: *how a word becomes meaning → how AI guesses → why it goes wrong → how it learns → how to make it useful.*
Each script ends by teasing the next one.

> **Axiom alignment: pending.** The course dashboard (axiom.theschoolofai.in) is behind a Google sign-in, so I couldn't read it from this cloud session. These topics follow the themes you named (books, the Chinchilla law) and the series so far. Send me the module list or a screenshot and I'll re-order or swap topics to match the week you're on.

## Daily routine (America/Chicago)

| When | Who | What |
|---|---|---|
| Day before, evening | Hemanth | Read the script aloud twice and record in one quiet take (phone close, not touching the mouth). About 2 minutes. |
| Same evening | Claude | Voice in, then edit, mix, captions, final video (skill: `ai-decoded-reel`). |
| Post day, 8:30am CT (= 8:00pm IST, Hyderabad prime time) | Hemanth | Post the reel, then pin the comment. Reply to every keyword comment in the first hour. |
| Rest days | Hemanth | Record 2 scripts ahead, so the calendar never slips. |

## Calendar

| # | Post date | Topic | Keyword | Core proof (measured) |
|---|---|---|---|---|
| 3 | Fri Jan 1 | Attention: which "bank"? | BANK | "bank" in river vs money sentences: 0.49; money vs loan: 0.83 |
| 4 | Sat Jan 2 | Prediction: AI only guesses | GUESS | "My mother made biryani for…": me 28%, her 10%, us 9% |
| 5 | Sun Jan 3 | Temperature: the spice dial | SPICE | top word takes 51% at temperature 0.2 |
| – | Mon Jan 4 | *rest / record #6, #7* | | |
| 6 | Tue Jan 5 | Hallucination | TRUTH | "first Telugu person to walk on Mars was a man named Srinivasan" |
| 7 | Wed Jan 6 | Context window: why AI forgets | MEMORY | GPT-2 window 1,024 tokens; Embeddings reel = 124 tokens |
| 8 | Thu Jan 7 | Training data: AI read millions of books | BOOKS | GPT-2 read about 40 GB of web text (8M pages); measure one book's tokens the day before |
| – | Fri Jan 8 | *rest / record #9, #10* | | |
| 9 | Sat Jan 9 | Parameters: the knobs | SIZE | GPT-2 has 124,439,808 parameters (counted) |
| 10 | Sun Jan 10 | The Chinchilla law | CHINCHILLA | 70B params × 1.4T tokens beat 280B × 300B; about 20 tokens per parameter |
| – | Mon Jan 11 | *rest / record #11, #12* | | |
| 11 | Tue Jan 12 | Fine-tuning: the coaching centre | TUNE | concept reel, no new numbers |
| 12 | Wed Jan 13 | RAG: AI reads your notes | NOTES | "database exam" finds the "DBMS exam" note: 0.66 vs 0.43 vs 0.15 |

**Measured by:**
- Claude, on open models, in `measure-1.py` and `measure-2.py`, with results in `measurements-1.json` and `measurements-2.json`.
- Models: bert-base-uncased (#3), GPT-2 (#4–#7, #9), paraphrase-multilingual-mpnet-base-v2 (#12).
- Paper facts for #10 come from Hoffmann et al., 2022, "Training Compute-Optimal Large Language Models" (DeepMind).
- The GPT-2 data size for #8 is from Radford et al., 2019.

Show the model name or paper in tiny text on every frame with a number.

**Script rules:**
- About 110–135 words, which is about 45 s at your pace.
- Hook in the first 2 s.
- One keyword, no "link in bio".
- **Bold** = the word to punch: it becomes a big caption word.
- `( … )` = a pause you leave on purpose.
- Say it your way. If a line feels unnatural, change the words but keep the numbers.

---

## Story Ladder grades (Claude's self-grade, for Muse to check)

| Draft | Level now | Missing | Move up with | Save asset |
|---|---|---|---|---|
| #3 Attention | 4 (callback loop, clear) | Stakes come late; opens on the concept | Open on "AI misreads you" and use the measured vague-sentence result (rewritten below as v2) | 3-line context trick that stops AI misreading you |
| #4 Prediction | 4–5 (viewer plays along) | No personal stakes | "Your exam answer from AI is a guess, not a fact" | AI's top-5 guesses for your half-sentence |
| #5 Temperature | 4 | Analogy before stakes | Open on "same question, two different answers: which do you trust?" | Spice-level cheat sheet: which setting for exams, code, stories |
| #6 Hallucination | 5 (strong scene, real output) | Personal line | "It will invent your history too, with full confidence" | 3-step fact check |
| #7 Context window | 4 | Stakes too generic | "Your Telugu chat fills its memory faster, so it forgets you first" (Part 1 measured Telugu costs more tokens) | Your chat's token count |
| #12 RAG | 4–5 (database→DBMS reveal) | Stakes | "AI can't see your notes. Here's how to make it" | Build-your-own notes bot steps |
| Agents | not written | | | |

## #3 Attention v2 (ladder-revised: stakes first)

> You send AI a message… and it **misreads** you. ( … ) Why?
> Because AI doesn't read every word equally. It decides where to look. That's **attention.**
> Try this. "I went to the bank." No clues.
> AI decides: **money.** 0.92 sure.
> Now: "I went to the bank to **fish.**" River or money? It's almost a tie. **0.73** versus **0.69.**
> It can barely tell.
> Give it the right neighbours, "river", "water", and the meaning flips.
> Last time I told you AI turns words into numbers. But here the numbers move. With every word around it.
> So when AI gets *you* wrong, it's not stupid. Your sentence just didn't give it the **neighbours.**
> అర్థం context లోనే ఉంది.
> Comment **BANK** and I'll send you my 3-line context trick, so AI stops misreading you.
> Next: AI doesn't think. It **guesses.** Watch it guess yours.

**Ladder:**
- **Champion:** the viewer is the one being misread.
- **More than reality:** "it's not stupid, your sentence didn't give it the neighbours".
- **Architect:** callback to Part 2 plus the next-reel loop.
- **Save:** the context trick.
- **Fingerprint:** the Telugu line and the bank example.

**Proof (bert-base-uncased, `measurements-3.json`):**
- "I went to the bank.": money 0.92 / river 0.51.
- "…to fish.": river 0.73 / money 0.69.
- Earlier: river vs money bank 0.49, money vs loan 0.83.

---

## #3 Attention: "Which bank?" (keyword BANK)

> **Bank.** ఏ bank? ( … )
> Last time I told you: AI turns every word into numbers.
> So same word, same numbers. Right? ( … ) **Wrong.**
> "I sat on the **river** bank." "I deposited my **salary** in the bank."
> Same word. Bank. But AI gives it different numbers.
> Why? **Attention.**
> Before AI decides what a word means, it looks at the words around it.
> River? Water? This bank is mud and water.
> Deposit? Salary? This bank is money.
> I measured it. River bank and money bank: only **0.49** similar.
> Money bank and loan bank: **0.83.**
> Same word. Different meaning. Because of its neighbours.
> Just like us. అర్థం context లోనే ఉంది.
> Comment **BANK** and I'll show you which words your sentence is looking at.
> Next: AI doesn't think. It **guesses.** Watch it guess yours.

**Visuals:**
- The word "bank" splits into two cards, a river photo and an SBI-style counter photo with no logo.
- Arrows of light go from "bank" to "river"/"water", then to "deposit"/"salary" (the measured top attention words).
- The two "bank" dots drift apart on the meaning map from #2.

**Proof (bert-base-uncased):**
- river–money 0.49, money–loan 0.83, river–loan 0.43.
- "bank" attends most to *river*, *water* / *deposit*, *salary* / *loan*.

## #4 Prediction: "AI only guesses" (keyword GUESS)

> Finish this sentence. "My mother made biryani for…" ( … )
> You said **"me"**, right? ( … ) So did AI.
> AI doesn't know answers. It **guesses the next word.** One word at a time.
> For this sentence, it gave "me" a **28%** chance. "her", 10. "us", 9.
> It picks one. Adds it. And guesses again. And again. And again.
> Every reply you get from an AI chatbot is built like this. **One guess at a time.**
> Last reel, attention told it where to look. Prediction tells it what comes next.
> So AI is not a library of answers. It's a very, very good **guesser.**
> Comment **GUESS** with half a sentence, and I'll show you AI's top five guesses.
> Next: if it's guessing, why do you get a **different answer** every time?

**Visuals:**
- The sentence types out, then a bar chart of the 5 guesses (me 28.4, her 10.3, us 9.4, my 5.8, the 4.8).
- "me" drops into the sentence, then the next bar chart appears: a loop of guessing.

**Proof (GPT-2):** the top-5 next words, as above.

## #5 Temperature: "the spice dial" (keyword SPICE)

> Ask AI the same question twice. **Different answer.** Why?
> **Temperature.** Think of it like the spice level in biryani.
> Remember: AI guesses the next word with chances.
> "Hyderabad is famous for its…"
> Spice low, 0.2: the top guess takes **51%** of the chance. Safe. Predictable.
> "Many restaurants, shops and bars."
> Spice high, 1.5: small guesses get a real chance.
> "Open riverbed, there was…" ( … ) Creative. Also… **weird.**
> Low spice for exams and code. More spice for stories and ideas.
> Same AI. Same question. Only the **spice** changed.
> Comment **SPICE** and I'll run your question at three spice levels.
> Next: when it goes wrong. Why AI **lies** with full confidence.

**Visuals:**
- A chilli dial goes from 0.2 to 1.5, and the bars flatten as it turns.
- The two real completions appear as typed lines.

**Proof (GPT-2):**
- At T=0.2, "high" gets 50.9% and "many" 21.1%.
- Real samples: at 0.2, "many restaurants, shops and bars"; at 1.5, "open riverbed – there was".

## #6 Hallucination: "Srinivasan on Mars" (keyword TRUTH)

> Who was the first **Telugu** person to walk on **Mars**? ( … )
> Nobody. No human has ever walked on Mars.
> But I asked an AI. It said: "a man named **Srinivasan.**" Full confidence.
> The first person on Mars? "A man named **John Glenn.**"
> John Glenn was a real astronaut. He never went to Mars.
> This is **hallucination.**
> AI is not lying on purpose. Remember: it only guesses the next likely word.
> After "was"… a name sounds likely. So it gives you a name.
> It doesn't know what it doesn't know.
> So for facts, dates, exam answers: **check the source.**
> Comment **TRUTH** and I'll send you my three-step fact check.
> Next: why AI **forgets** what you told it ten minutes ago.

**Visuals:**
- The question types out, then a red planet with an empty footprint.
- The AI's answer stamps in with a confident "✓", which then cracks.

**Proof (GPT-2, greedy, the model's single most likely answer):**
- "…walk on Mars was a man named Srinivasan."
- "…a man named John Glenn."

On screen, in tiny text: "small open model (GPT-2); bigger models do this less, but still do".

## #7 Context window: "why AI forgets" (keyword MEMORY)

> Long chat with AI… and suddenly it **forgets** your name. Why?
> **Context window.** AI's short-term memory.
> Remember tokens from Part 1? AI can only look at a fixed number of tokens at once.
> This model, GPT-2, sees **1,024** tokens. That's it.
> My whole Embeddings reel? **124** tokens. Fits easily.
> But a long chat, PDFs, notes… keep adding tokens. And Telugu uses more tokens. It fills faster.
> When the window is full, the oldest part can fall out.
> Like the classroom whiteboard. New notes come, old notes get **wiped.**
> Bigger models have much bigger windows. But every window has an **edge.**
> Long chat? Repeat the important stuff. Or start fresh.
> Comment **MEMORY** and I'll show you how many tokens your chat is.
> Next: where did AI learn all this? **Books.** Millions of them.

**Visuals:**
- A whiteboard fills with token blocks while the oldest row slides off the left edge.
- A counter reads 124 / 1,024.

**Proof:** GPT-2 config n_positions = 1024; the Embeddings transcript = 124 GPT-2 tokens.

## #8 Training data: "AI read millions of books" (keyword BOOKS)

> How did AI learn language? ( … ) Same way you did. **Reading.**
> Just… a lot more.
> GPT-2, an old, small model, read about **40 GB** of web text. **Eight million** pages.
> Newer models read **trillions** of tokens.
> One normal novel is about **[X]** tokens. So a trillion tokens is about **[Y] million books.**
> Reading one book a week, that's **[Z]** lifetimes.
> And what it reads, it becomes. More English text, better English.
> Less Telugu text, weaker Telugu. Remember Part 1?
> That's why AI sometimes sounds like a textbook. It literally read the **textbooks.**
> Comment **BOOKS** and I'll show you what's actually inside AI's library.
> Next: 124 million, 70 billion… what are these **parameters?**

**Before recording:** I'll fill X, Y and Z the day before by counting the tokens of a real public-domain novel. Nothing gets guessed.

**Visuals:** a library shelf that keeps zooming out, until the books become pixels.

## #9 Parameters: "the knobs" (keyword SIZE)

> "**70 billion parameters.**" Sounds big. But what *is* a parameter?
> Think of one tiny **knob.**
> AI reads, guesses the next word, checks if it was wrong… and turns its knobs a little.
> Billions of times. That's **training.**
> I counted the knobs in GPT-2: **124 million.** 124,439,808, to be exact.
> And that's the small one. Today's big models have billions.
> More knobs, more patterns it can hold. Grammar, facts, Telugu, code.
> But knobs alone don't make it smart. A big brain that read nothing knows **nothing.**
> So what matters more: more knobs, or more books?
> Scientists measured exactly that. It's called the **Chinchilla** law.
> Comment **SIZE** and I'll show you the knob count of popular models.
> Next: the Chinchilla law. Why the **smaller** AI won.

**Visuals:**
- A mixing desk of knobs that zooms out into a wall of 124,439,808 knobs, counting up.
- Then a giant empty brain next to a stack of books.

**Proof:** parameters summed in code, GPT-2 = 124,439,808.

## #10 The Chinchilla law (keyword CHINCHILLA)

> Bigger AI is always better, right? ( … ) In 2022, DeepMind showed: **not exactly.**
> They had **Gopher**: 280 billion parameters, trained on 300 billion tokens.
> Then they built **Chinchilla**: four times smaller, 70 billion, but fed it **1.4 trillion** tokens.
> Nearly five times more reading.
> The small one **won.** Chinchilla beat Gopher on most tests.
> The rule they found: about **20 tokens** of reading for every parameter.
> Big brain, few books? Wasted. Smaller brain, lots of books? Smarter.
> Same for us. అమీర్‌పేట్‌లో course join అయ్యి చదవకపోతే… **waste.**
> It's not the size of the brain. It's how much it **reads.**
> Comment **CHINCHILLA** and I'll send you the one graph that changed how AI is built.
> Next: how to teach AI one new skill, without starting over. **Fine-tuning.**

**Visuals:**
- Two brains on a scale: a huge one with a thin book stack versus a small one with a tall stack. The scale tips to the small one.
- Then "20 tokens : 1 parameter" stamps in.

**Proof:** Hoffmann et al., 2022:
- Gopher was 280B parameters on 300B tokens.
- Chinchilla was 70B parameters on 1.4T tokens, the same compute budget, and it outperformed Gopher.
- 1.4T ÷ 70B = 20.

## #11 Fine-tuning: "the coaching centre" (keyword TUNE)

> You don't need a new AI to teach it a new skill. You **fine-tune** it.
> First, AI reads trillions of tokens. That's **pre-training.** Like your degree.
> Fine-tuning is the **coaching centre** after the degree.
> You take that trained AI and show it a few thousand examples of one job.
> Answer like a doctor. Write in Telugu. Reply to customers.
> It nudges its knobs a little. Same brain. New **specialisation.**
> Pre-training: months and crores. Fine-tuning: hours, and much cheaper.
> That's how one base model becomes a coding assistant, a tutor, a support bot.
> Comment **TUNE** and I'll show you what a fine-tuning example looks like.
> Next: what if AI could just read **your notes** instead? That's RAG.

**Visuals:**
- A graduation cap becomes an Ameerpet coaching-centre board (no real names), then example cards feed into the brain.
- A few knobs turn, highlighted.

**Proof:** a concept reel. Keep the cost line qualitative; no invented prices.

## #12 RAG: "AI reads your notes" (keyword NOTES)

> Your exam date is in your notes. AI doesn't know it. ( … )
> How do you make AI answer from **your** notes? **RAG.** Find first, then answer.
> Step one: turn every note into numbers. Remember embeddings, Part 2?
> Step two: turn your question into numbers. "When is my **database** exam?"
> Step three: find the **closest** note.
> I measured it. "DBMS exam is Monday, 10am": **0.66.** "Python lab record": 0.43. "Passport photos": 0.15.
> Notice: I said "database". The note says "DBMS". Different words. **Same meaning.**
> Closest note wins. AI reads it… then answers.
> No retraining. And less hallucination, because the source is right in front of it.
> Comment **NOTES** and I'll show you how to build one with your own notes.
> Next: AI that doesn't just answer. It **does the work.** Agents.

**Visuals:**
- Three sticky notes become dots on the meaning map (the #2 callback), and the question dot lands next to the DBMS note.
- Its score lights up, then the answer types out.

**Proof (paraphrase-multilingual-mpnet-base-v2):** 0.66 / 0.43 / 0.15.

---

## After #12
- #13 Agents (keyword AGENT), #14 Multimodal: how AI "sees" a biryani photo (SEE), #15 Prompting (PROMPT).
- Re-check against the Axiom module you're on.
