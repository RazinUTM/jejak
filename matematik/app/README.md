# Matematik SPM: Kelas and Murid players (pilot, Form 4 Chapter 1)

Two players for the bilingual (BM/EN) KSSM Mathematics SPM (1449) app, built from one content source: the
content pack for Form 4 Chapter 1 (Quadratic Functions and Equations in One Variable; schema id `mspm.pack/0.4`,
content v0.4.1 with the author's decisions of 21 Dec 2026) and its eight Form 1–2 prerequisite checks. The pack
source (`content-design/`) is kept with the project's content design, outside the players; the build copies it
into `content/`, and only that generated `content/` is committed with the players.

- **Kelas** (`kelas.html`), the projector mode. A teacher runs one 40-minute lesson of a card from the pack's
  plan: four segments (Ulang 8, Ajar 12, Latih 15, Semak 5 minutes, advisory) and four decision points (d1–d4).
  Pupils answer alone on mini whiteboards, paper or A–D cards, so no pupil needs a phone. Routines: Semua Jawab,
  Kira Kelas (the teacher taps how many chose A–D and sees the misconception behind each wrong choice) and
  Pasukan (teams of four; a team's score is the number of members right; "Rekod baharu pasukan" when a team
  beats its own last score, with a count of its records; no ranking, no speed bonus). Where the plan marks a worked example, the class first answers a
  "Kenapa?" prompt in pairs (which of three true rules makes this step right; not scored). A multi-part Paper 2
  item opens one part at a time, and the next part starts from the confirmed answer of the last. Cikgu, the
  character of JEJAK Sejarah, appears in neutral poses on the segment and end screens only (female or male,
  chosen on the set-up screen).
- **Murid** (`index.html`), the phone mode. A pupil works alone for about 10 minutes: Ulang kaji (reviews due),
  Sambung (the next rung: worked example, faded example, Biasa, Gaya SPM), one variant (Cari Silap, Skrip Belum
  Lengkap or Apa Diminta) and Rehat. Hints on demand. A known misconception gets its sentence and the full
  correct step, with no retry, and a similar item follows; an unknown error gets the first hint and one retry.
  A skill is "Dikuasai" (secured today) after a run of first-try answers and "Mahir" (mastered) after two later
  reviews; reviews come at 2, 7, 21, 45 and 90 days, then every 75 days. Each skill's first worked example uses its plainest numbers. "Kenapa?"
  prompts (pick the rule that makes a step right, never scored) appear on the worked examples a plan marks and
  after a bottom-out line. Gaya SPM items show the exam layout (Malay stem, English beneath, marks in both
  languages), and a multi-part Paper 2 item is done one part at a time, with paper-only parts self-marked.
  Thirteen badges mark evidence of learning only (prerequisites ready; each card and the chapter Dikuasai and
  Mahir; a review remembered on a later day; learning from a known misconception), each earned once with its
  date; they give no XP, and none is for speed, streaks or rank. Cikgu from JEJAK Sejarah (female by default,
  male by choice in Saya) points the way on Utama, reacts beside the feedback and closes the session. A Tanya
  button in every task opens Tanya Cikgu, which works offline: it answers from the card's notes, the rules and
  common slips of the question's family and the glossary, never from the item itself, and keeps nothing the
  pupil types. In checks, reviews and Gaya SPM it opens once the item is answered.
- **Cetak** (`cetak.html`), the printed worksheet, Paper 2 item, exit slips and answer key of one Kelas lesson.
  The same set code gives the same items on the projector, the paper and the key. The Paper 2 page uses the
  exam layout with working space per part; the key gives each part's answer and marked lines, and the right
  reason of each "Kenapa?" prompt.

**Status: draft pilot, not released.** The author reviews the content first; no SPM teacher has reviewed it yet,
and neither player has been tried in a class or by a pupil. The learning rules and their numbers (streaks, review
days, hint delays, decision thresholds) are the content pack's v0.4 values, which the author adopted on 21 Dec
2026 as starting values for the pilot. The exam layout (Malay stem with English beneath) appears on Gaya SPM
screens only, as the author decided; the real SPM paper layout still needs an SPM teacher. See `DECISIONS.md`.

## Run

The players are static files with no build step beyond copying the content and writing the service worker.

```
node tools/build.cjs [pack]           # copy the pack into content/ and write sw.js (default: ../pack or ../content-design)
node tools/build.cjs --check [pack]   # writes nothing; fails if content/ or sw.js is out of date
node tests/serve.cjs 8765      # local server; then open http://127.0.0.1:8765/ (Murid) or /kelas.html (Kelas)
```

Any static host works (for example GitHub Pages). After the first visit both players work offline. The service
worker uses caches named `mspm-<hash>` and never deletes another app's caches (`jejak-…`), so it can share an
origin with JEJAK Sejarah.

Kelas keys: Right, Space or PageDown reveal the next part or go on; Left or PageUp go back; R reveals all; P opens
the teacher panel; T Kira Kelas; S team scores; F full screen; Esc closes a panel.

## Tests

```
node tests/unit.test.cjs       # Node only, about 6 s
node tests/e2e.cjs             # headless Chrome via Playwright, about 90 s; env CHROME=/path/to/chrome if needed
node tests/e2e.cjs kelas       # one section: murid, kelas, cetak, prefs, robust or cikgu
```

Latest results (22 Dec 2026, content v0.4.1 with the author's decisions, badges, Cikgu and Tanya included): unit 1,145,136
checks, 0 failures (200 seeds per family and rung); browser 697 checks, 0 failures; build check up to date (58 files). The project files copy gives the same results;
its cache name differs from a local build only because that store adds provenance metadata to image files.

What the tests cover, in short (each test file's header lists its sections):

- `tests/unit.test.cjs`: every generated item renders (all families, rungs and bottom-out steps); the variants are
  well formed; the ladder (R0 → R1 → R2, secured after 3 first-try unhinted answers in a row, 5 for choice-only
  skills; hints, retries and bottom-out never count); reviews (offsets, pass, hold, fail, mastered, relearning
  cap); the Murid route through all 13 skills and 8 prerequisites; a pupil who keeps missing still gets there;
  Kelas plans (segments, set-code determinism, decision points, exit tickets, carried skills); the v0.4.1 fields:
  "Kenapa?" prompts (three distinct reasons from the pack's principles, one right, the step's maths shown), the
  plan's simple and explain flags (one or two prompts per lesson, the first worked example of each skill
  simple), exam marks in both languages, and multi-part Paper 2 items (parts exactly where the pack lists them,
  marks that add up, each step in one part, part marks for right, wrong and self-claimed lines); every graph's point
  labels at phone, projector and print sizes inside the figure and clear of each other and of the points; the 13
  badges (each rule, the dates, kept after a skill falls back, the next badges to aim for); the Cikgu pictures
  (format, 360 px tall, the widths the markup states, no missing male pose asked for) and what Tanya may show for
  every skill and family, with typed questions in both languages.
- `tests/e2e.cjs`: a quick pupil, reviews over the following weeks, a struggling pupil with a running clock (with
  the badges each earns, their dates, the Rehat card and the message), all six Kelas lessons at 1280 × 720 with
  every decision point and the team records, "Kenapa?" prompts (the say held until a reason is
  chosen, the tally of reasons), Paper 2 parts opened one at a time, the exam layout, printed sheets against the
  projector, graph labels measured with the real fonts, the settings buttons, blocked storage, phone and projector screen sizes, and offline use;
  Cikgu and Tanya (the default and the choice, the pose on each screen, Tanya closed until the answer in one-try work and
  counted as help before a first attempt, the same texts for any numbers of an item, nothing typed stored, English
  without the Malay greetings, and on the projector neutral poses on the segment and end screens only). Every page is watched for page
  errors, console errors, answers shown before the reveal, and any request that leaves the local server.

## Layout

| Path | What it is |
| --- | --- |
| `index.html`, `js/murid.js`, `css/app.css` | Murid, the phone player (tabs Utama, Bab, Latih, Formula, Saya) |
| `kelas.html`, `js/kelas.js`, `css/kelas.css` | Kelas, the projector player |
| `cetak.html`, `js/cetak.js`, `css/cetak.css` | the printable pages of one Kelas lesson (A4) |
| `js/core/items.js` | the link between the packs and the players: look-ups, policies, items, variants, plans, answers |
| `js/core/ladder.js` | Murid learning rules as pure functions: ladder, securing, reviews, relearning, mastery |
| `js/core/session.js` | the 10-minute Murid session: review plan, next activity, variant, remedy items |
| `js/core/badges.js` | the 13 Murid badges as pure functions: catalogue, rules, dates, the next badges to aim for |
| `js/core/cikgu.js` | Cikgu for both players: the two sets, the poses shipped, faces, the neutral poses for Kelas |
| `js/core/tanya.js` | Tanya Cikgu offline: what it may show for a task, and the word search over it |
| `js/core/lesson.js` | one Kelas lesson as a list of screens, shared by the projector and the print page |
| `js/core/tex.js`, `js/core/fig.js` | the small TeX subset the packs use, rendered to HTML; parabola figures in SVG |
| `js/core/widgets.js`, `js/core/explorer.js` | steps, options, keypad slots and number chips; the Teroka graph |
| `js/core/ui.js` | storage that survives blocked localStorage, the settings buttons, strings, toast, sheet |
| `js/lib/engine.js` | date and level helpers, an unchanged copy from JEJAK Sejarah |
| `content/` | generated by `tools/build.cjs` from the pack; do not edit. `content/LICENSE.md` says which licence covers which file |
| `fonts/` | Poppins, Inter and STIX Two Text (latin subsets, woff2) with their OFL licence texts |
| `img/` | 15 Cikgu pictures from JEJAK Sejarah (the author's own art, unchanged) |
| `tests/`, `tools/` | the tests above, the local server, the build and the icon renderer |

## Privacy and safety

The players are for pupils under 18, so they collect nothing and send nothing:

- No account, no name, no AI, no analytics and no network request after the files load (the browser tests fail on
  any request that leaves the local server).
- Tanya Cikgu works offline: it searches the notes already on the phone, keeps nothing the pupil types and sends
  nothing. Cikgu online (GURU-AI) is not part of the pilot.
- Murid keeps progress and badges in that browser only (`localStorage` keys `mspm.murid.v1` and `mspm.prefs`). The "Untuk
  guru" summary and the counts file the pupil may save hold counts only, with no name field.
- Kelas keeps the class's place, the set code, the class size, carried skills, the teams' last scores and record
  counts, and class tallies per item (counts only) on the teacher's laptop (`mspm.kelas.v1`, `mspm.kelas.prefs`). Nothing about a
  pupil is stored. Tallies leave the laptop only when the teacher exports them.
- No Quranic text, hadith or Arabic script; no third-party textbook or exam material (items are generated by the
  pack's families). By the author's decision D9, Murid in Malay uses three everyday expressions in Latin script:
  "Bismillah" at the day's first session, "Alhamdulillah" when the day's work is done and "Assalamualaikum" as
  Tanya's greeting. English uses none, and neither does Kelas.

## Validation status

Verified by the tests above: every item of every family renders at every rung over 200 seeds; answers are not
shown before the attempt or the reveal; the ladder, review and Kelas rules behave as the pack's v0.4 policies
state; a "Kenapa?" prompt never shows the step's explanation before a reason is chosen, and a later Paper 2
part never opens before the one before it is answered; Tanya Cikgu shows the same texts for any numbers of an item;
the printed sheets match the projector for a set code; both players work at 320–390 px phone widths and
1024–1920 px projector widths, in both languages and themes, with storage blocked and offline.

Not verified: the mathematics and Malay of the content beyond the pack's own tests (no teacher review yet), the
Paper 2 mark schemes and part marks, whether "Kenapa?" prompts help these pupils (the evidence is mixed), whether
the two-language exam layout reads well, the classroom timing of a 40-minute lesson, whether a pupil can finish a 10-minute session
alone, and readability from the back of a real classroom. These are the pilot's gate (a teacher runs one lesson
without help; a pupil finishes a session alone).

## Licence

Code (HTML, CSS, JavaScript, tests, tools): MIT, Copyright (c) 2026 Ahmad Razin Zainal Abidin. See `LICENSE`.

Content: CC BY-NC-SA 4.0, by the same holder. That covers the generated `content/packs.js` (lessons, items,
worked examples, hints, feedback and the glossary) and the two item-family files `content/prereq/families.js`
and `content/t4-b01/families.js`, which are JavaScript but hold the wording of every item. The engine in
`content/lib/` is MIT. See `content/LICENSE.md`. The licences and the holder line follow the author's decisions
of 21 Dec 2026 in `DECISIONS.md`.

## Authorship

Designed and directed by Ahmad Razin Zainal Abidin. No other contributors.

## AI-assisted development

The players were written with Claude (Anthropic, Claude Opus 5.5) from the author's design decisions, the
project's content design doc and the content pack. `AI_USAGE.md` lists each component, how it was made and how it
was checked; `DECISIONS.md` separates the author's decisions from proposals that still await the author's review.

## Third-party components

Fonts under the SIL Open Font License 1.1 (licence texts in `fonts/`). The Cikgu pictures are the author's own,
from JEJAK Sejarah (MIT). No runtime library. Playwright is used only
to run the tests. Details in `THIRD_PARTY_LICENSES.md`.

## Disclaimer

Draft teaching software provided as is. The items, mark schemes and feedback have not yet been reviewed by an SPM
teacher; check them before use in a class or for assessment. This is not an official KPM or Lembaga Peperiksaan
product.

## How to cite

See `CITATION.cff`.
