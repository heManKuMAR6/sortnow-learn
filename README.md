# Sortnow Learn

Short notes and two lesson tracks (Beginner and Manager) from Sortnow. This is not the company homepage. sortnow.co stays the consulting site for sortNow & Company (software, ML, and cloud engineering). This app is meant to be served at learn.sortnow.co.

## What this is

An AI learning platform: short lessons, daily challenges, a streak and points, public profiles with a portfolio, a jobs board, and gated "reel drops" for Instagram. Architecture and data model: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Go live (free)

The app runs with no setup in a labeled preview mode, but accounts there are temporary. To make it real:

1. Create a free project at supabase.com.
2. In the SQL editor, run `supabase/schema.sql` (safe to re-run). If your database was updated through the Supabase connector instead, also run `supabase/one-time-steps.sql` once (it holds the two statements the connector asks a person to confirm: the activity-log constraint and `delete_my_account`).
3. In Vercel, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Project Settings, API) and redeploy.
4. Supabase, Authentication, URL Configuration: set Site URL to `https://sortnow-learn.vercel.app` and add `https://sortnow-learn.vercel.app/auth/callback` to Redirect URLs.
5. Google and GitHub sign-in (optional): Supabase, Authentication, Providers. For Google create an OAuth client in Google Cloud Console; for GitHub create an OAuth App in GitHub Developer settings. Paste each client ID and secret into Supabase, and add the callback URL Supabase shows (`https://<project-ref>.supabase.co/auth/v1/callback`) to the Google client / GitHub app. Then set `NEXT_PUBLIC_AUTH_PROVIDERS=google,github` (only the ones you enabled) in Vercel; a button never shows until it is listed there. Email sign-up works without any of this.
6. Email sign-up: Supabase's built-in mailer only sends a few emails an hour, so while testing turn "Confirm email" off (Authentication, Providers, Email). Turn it back on, with your own SMTP, before real traffic.
7. Set `APP_SECRET` in Vercel to a long random value (`openssl rand -hex 32`). It signs the cookies that unlock reel drops, so without it they are easy to forge.
8. Become an admin (so you can manage jobs): sign up on the site first, then run the `insert into public.admins ...` line from the table below with your own login email.
9. Open `/status` on the site to check that every table from `schema.sql` exists.

Where things live:

| Want to | Do this |
| --- | --- |
| Post, edit, close or delete a job | Sign in as an admin and open `/admin/jobs` (admins see a "Manage jobs" button on `/jobs`) |
| Make someone an admin | Supabase SQL editor: `insert into public.admins (user_id) select id from auth.users where email = 'their-login-email' on conflict do nothing;` Run it after they have signed up once |
| Publish a reel drop | Append to `src/lib/ig-posts.ts`; link the reel to `/ig/<slug>`. Add `gate: "member"` to require a free account, and `file` for a skill file people can copy or download (sent only after unlock) |
| Add a challenge or lesson | Edit `src/lib/challenges.ts` or `src/lib/content.ts`, run `npm run gen:catalog`, then paste `supabase/schema.sql` into the Supabase SQL editor again. Points and grading live in the database and must be regenerated |
| See leads, job applicants, newsletter signups | Supabase table editor: `leads`, `job_applications`, `newsletter_subscribers` |

## Who sees what, and consent

| Area | Who can open it |
| --- | --- |
| Home, `/privacy`, `/unsubscribe`, `/newsletter`, public profiles `/u/...`, sign-in pages | Anyone |
| Reel drops `/ig/<slug>` | Only after name, email **and phone** plus the agreement box. The drop is absent from the HTML until then |
| Members-only reel drops (`gate: "member"`, e.g. `/ig/break`) | Signed-in members only. Sign-up and sign-in return to the drop. A lead cookie does not unlock them. The unlocked page offers the newsletter (unticked agreement box) |
| Notes (`/notes`, `/posts/...`, `/week`) | Members, or anyone who left name, email, phone and agreed |
| Lessons, challenges, jobs, dashboard, settings, activity | Signed-in members only (sent to sign in, then straight back) |
| `/admin`, `/admin/jobs`, CSV exports | Admins only (404 for everyone else) |

Every form that collects details has an unticked agreement box. The server saves the exact words (with a version, `src/lib/consent.ts`) and the time next to the details. Leads and subscribers made before consent was collected are kept but flagged `consent = false` and are left out of the newsletter export. Each subscriber has an unsubscribe token; the link is `/unsubscribe?t=<token>` and the admin newsletter export includes it per row.

`/admin` shows leads, subscribers, members and where members go (page views, time on page, scroll depth, referrers), with CSV exports. **Only signed-in members are tracked.** A visitor who opens a reel drop and never fills the form is not recorded at all (the events table refuses anonymous rows).

**Link tags.** Add `?src=<tag>` to a link you share, for example `https://learn.sortnow.co/week?src=ig-week-41`. The tag is kept for the visit and saved with the lead, so `/admin` and the handy queries show which post or newsletter each person came from. Tags are letters, numbers, `-` and `_`, up to 40 characters.

**Newsletter.** `/admin/newsletter` lets an admin write an issue, send a test to themselves, then send to everyone who agreed and has not unsubscribed (type SEND to confirm). It sends through Resend in batches with a one-click unsubscribe header and link on every email, records who got it, and a second click carries on or retries only the failures. Without `RESEND_API_KEY` and `NEWSLETTER_FROM` the page explains the setup and sending is off.

**Spam.** The lead and newsletter forms have a hidden field that only scripts fill, and each address is limited to 15 lead submissions per 10 minutes.

Handy checks you can paste into the Supabase SQL editor are in `docs/handy-queries.sql`.

## Streak rules

Checking in gives +1 point once a day and does not move the streak. The streak moves only when you **pass today's featured challenge** (3 of 4). There are 14 challenges, so the featured one repeats every 14 days. Each challenge allows 3 tries a day and its answers are shown only after a pass or the third try. Lessons and other challenges pay points once but do not count toward the streak.

## Signing out after inactivity

Members are signed out after **3 hours without using the site**, then sent to the sign-in page with a message and the way back to where they were. Supabase itself keeps sessions alive indefinitely on the free plan, so this is done in the app and needs no database change.

- **The server decides.** A signed "last active" cookie (`sortnow_active`, HttpOnly) is checked on every request in `src/middleware.ts`. Past the limit the session is ended on the server: members pages redirect to `/login?reason=idle`, API calls get a 401 marked `idle`, and public pages just clear the stale session. This holds even if the browser was closed and reopened the next day.
- **The browser warns first.** `IdleGuard` counts real use only (clicks, keys, scrolling, touch). Five minutes before the limit it shows "Still there?" with a countdown and a *Stay signed in* button. It tells the server about real activity at most every 4 minutes. Background calls (the daily check-in, activity pings) deliberately do **not** count, so an abandoned open tab cannot keep a session alive. Several tabs share one clock.
- **Change the limit** with `NEXT_PUBLIC_SESSION_IDLE_MINUTES` (default 180, allowed 1 to 1440).
- Set `APP_SECRET` in Vercel: it signs the activity cookie (without it a weaker fallback key is used, and `/status` says so).
- Watching a long video without touching the page counts as quiet, since the video plays in its own frame. The warning appears first and one click keeps the session.

## Challenges and lessons: how they play

Challenges open on a short story, then mix five question formats: **pick one**, **spot it** (tap the odd line in a chat bubble or plan), **sort it** (cards into buckets), **put in order** (drag, or use the arrow buttons), and **fill the gaps**. Each challenge has 3 tries a day, shown as hearts. Answers stay hidden until you pass or use the last try. A pass triggers confetti, a counting-up score, the streak flame when the day counts, and a share button. Sound is off until the learner turns it on, and every effect respects "reduce motion".

Lessons are a guided flow: a predict-first question, the video, flip cards (idea on the front, analogy on the back), quick checks with instant feedback, then claiming the 5 points. The exact notes from the video stay one click away.

**Writing content.** Challenges are in `src/lib/challenges.ts` and the lesson cards and checks in `src/lib/lesson-quests.ts`. Use the helpers `choice`, `spot`, `sort`, `order` and `fill` from `src/lib/question-types.ts`: you write what is right (which bucket, which order) and the helper turns it into the single number the database grades. Multiple-choice options are shuffled by a fixed recipe, so you can list them in any order. **After editing any question text, run `npm run gen:catalog` and apply the new answers to the database**, because changing a multiple-choice question's text changes its shuffled answer slot. `node tests/unit/content.test.mjs` checks every question is well formed and that no answer leaks to the browser.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

Copy `.env.example` to `.env.local`. Variable names:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `APP_SECRET` (32+ random characters, signs the unlock cookie)
- `NEXT_PUBLIC_SITE_URL` (for example `https://learn.sortnow.co`, used in unsubscribe links)
- Newsletter sending (optional, server-side only): `RESEND_API_KEY`, `NEWSLETTER_FROM` (for example `sortNow Learn <news@learn.sortnow.co>`, the domain must be verified in Resend), and `NEWSLETTER_FOOTER_ADDRESS` (a postal address line for the email footer)

If either is missing, sign-up and sign-in use a labeled local demo session (an httpOnly cookie, also mirrored in localStorage). Events are appended to `data/events.json` (gitignored) and kept in a short in-memory list. `/activity` shows both for the current demo user.

The Supabase service role key is not used. Do not put it in the browser or in a `NEXT_PUBLIC_` variable.

When you have a Supabase project, run `supabase/schema.sql` in the SQL editor. That file includes `lesson_questions` (anyone can read, signed-in users insert their own). Notes and lessons on the site come from `src/lib/content.ts`, so the pages are not empty before any rows exist. With keys set, events insert into the `events` table under the signed-in user.

## Hosting

Free-tier path: a Vercel Hobby project, Supabase free tier (Auth and the tables in `supabase/schema.sql`), and YouTube embeds. No video files are stored in this repo.

The live address is https://sortnow-learn.vercel.app (set `NEXT_PUBLIC_SITE_URL` if you attach a custom domain). To use `learn.sortnow.co`, point a CNAME at the Vercel project. Do not overwrite the apex `sortnow.co` site. That domain already serves the live consulting site. Attaching this app to the apex would replace it. This is not a new domain purchase.

## When AWS is actually worth it

AWS starts to matter when you leave those free tiers or you need to own the video files: storing lessons yourself, running your own transcoding, or serving a private catalog with signed playback. Until then, Vercel Hobby, Supabase free, and public YouTube embeds are enough. This repo does not set up AWS.


## Lesson coach

On each lesson, “Ask while you watch” posts to `POST /api/coach` with the lesson slug and the question. Answers are grounded in that lesson’s key points in `src/lib/content.ts`.

`OPENAI_API_KEY` is optional and server-only. If it is set, the route calls OpenAI chat completions (`gpt-4o-mini`) with those key points as the only context and tells the model to say when the lesson does not cover the question. If the key is absent, the same prompts still get an answer from the notes, and the page says “Answers come from this lesson.” It does not pretend a missing key is a live model. Do not commit the key.

Questions on a lesson go to gitignored `data/questions.json` (plus a short in-memory list) unless Supabase is configured, in which case they go to `lesson_questions`. Anyone can read the thread. Posting needs a session, including the local demo session.


## Instagram weeks

`/ig` lists weeks, newest first. Each reel is its own page at `/ig/[slug]` and stays up. Add a week by appending an entry in `src/lib/ig-posts.ts`. Do not overwrite an older one. ManyChat should link to that week's page. The October 6 reel is `/ig/skills`.

The reel still is `public/ig/<slug>.png`. Until that file is there, the page draws a frame.

`/week` is separate. It links to the newest Instagram note.

Reel drops (`/ig/<slug>`) are gated on the server: until a visitor submits name, email and an optional phone, the page contains only the title, a teaser and the form, none of the prompt or links. After Continue, a cookie unlocks drops on this browser. The rest of the site is open. Leads include `source` (`instagram` on `/ig` paths, otherwise `site`).
