# JEJAK · SPM Sejarah web app (MVP)

> This repository also holds **JEJAK Matematik SPM** (KSSM Mathematics) in [`matematik/`](matematik/README.md): the Kelas
> (projector) and Murid (phone) players of the Form 4 Chapter 1 pilot, in `matematik/app/`, with their own build,
> records, licence files and service worker. They share no code with the Sejarah app. The service worker below leaves
> every request under `matematik/` alone and deletes only its own `jejak-…` caches, so the players' `mspm-…` caches stay.

Build of *JEJAK design proposal v1.0* (MVP scope, Section 8.3). Static, local-first PWA: no backend, no account, no analytics.
State and images live in IndexedDB on the device; data leaves only through the manual backup file.

## Files
- `index.html`, `style.css`, `app.js` — UI (Peta · Hari Ini · Galeri · Saya · Ibu bapa behind PIN)
- `engine.js` — scheduler (6.3), XP rules (6.4), levels (6.5); pure functions
- `content/t4-b01.json` … `content/t4-b10.json` — Tingkatan 4 content packs, Bab 1–10 (3 cards × 12 facts each; Bab 3 and Bab 4 have a fourth card). Every fact carries the KSSM Sejarah T4 textbook page it comes from (`page`); a parent can correct a page in the parent view. Pages were matched against an OCR of the textbook, so spot-check before relying on them.
- `content/t5-b01.json` … `content/t5-b10.json` — Tingkatan 5 content packs, Bab 1–10 (3 cards × 12 facts each, 360 facts). Pages come from an OCR of the KSSM Sejarah T5 textbook, with chapter start pages checked by eye. Where the textbook contradicts itself (e.g. the Singapore separation motion: 7 Ogos 1965 on p. 31, 9 Ogos 1965 on p. 120), the card avoids the disputed detail. GURU-AI parts for T5 are named `t5b01` … `t5b10`; T4 keeps `b01` … `b10`.
- `img/cikgu-*.webp` — Cikgu, the face of GURU-AI: ten poses (tunjuk, fikir, doa, tepuk, bagus, satu, baca, phone, tulis, kad) cut from the two character sheets the owner supplied, background cleaned, 360 px tall. The app picks a pose by context: pointing on Home, praying before the day's modules, thinking on a wrong answer or a clue, thumbs up or clapping on a good result, phone in GURU-AI, book in Baca, clipboard in Jawab, card in Main and Kilat.
- `img/cikgu-l-*.webp` — Cikgu lelaki, the same ten pose names cut from the owner's male sheets, chosen under Profil (`S.profile.cikgu`: `p` perempuan, the default, or `l` lelaki). The male sheet has no doa pose, so the pose names map to the nearest male pose: satu = lambai, fikir = dengar, doa = papan putih, kad = trofi bintang. Face crops (`.cface`, `.gface`) are set per pose in style.css.
- `fonts/*.woff2` — Poppins (400–700) for all text and MonteCarlo for a few short warm phrases (greeting, Bismillah, Syabas, Alhamdulillah, Tahniah). Both are SIL OFL 1.1 and self-hosted (Latin subset), so the app makes no request to a font CDN and the fonts work offline. MonteCarlo is never used for facts, questions or controls.
- `vendor/qrcodegen.js` — Project Nayuki QR Code generator (MIT License, licence header kept in the file), compiled from its TypeScript source without changes. It draws the QR code behind the header button (top right) in the browser, so the code works offline and the address is never sent to a QR service. The code encodes the published address (razinutm.github.io/jejak) plus the current screen, or the start of the app.
- `img/ic-*.webp` — nine sculpted icons cut from the owner's own icon sheets (112 px, about 53 KB in total): `lvl`, `kad`, `wilayah` on the Home stat tiles; `lvl`, `hari`, `kad`, `jejak` on the performance strip; `hari`, `kilat`, `peta`, `galeri`, `boss` on Explore. The rest of the sheets are deliberately unused to keep the screens calm and the app light.
- Performance strip (`#perf` in the header, built in `refreshChip()`): always visible; level with XP bar, today's modules, cards opened, active days this week. Each item is a symbol, a number and a small bar, with a full-sentence `aria-label`.
- `sw.js`, `manifest.webmanifest`, `icon.svg` — offline / installable when served over HTTPS (e.g. GitHub Pages)
- `test_engine.js` — `node test_engine.js` reproduces the worked example (70, 130, 0, 0, 100 XP)

## Acceptance (8.3) status, 6 Dec 2026
| Criterion | Status |
| --- | --- |
| Status green → amber → grey per 6.3 | Pass (engine test + parent "date test mode") |
| Hari Ini: due first, ≤1 new card, total minutes | Pass |
| Lukis: hard timer stops input; drawing saved and shown on map | Pass |
| Susun: adjacent-pair score, dates revealed | Pass |
| Ingat: checklist locked until photo | Pass |
| Worked example 70/130/0/0/100 | Pass (node test and browser E2E) |
| Export → import → export byte-identical | Pass (browser E2E) |
| All facts carry a textbook page | **Done** for T4 and T5 (from OCR; spot-check, correct via Ibu bapa → Semakan fakta) |

## Build decisions not in the proposal
- A review before the due date earns no XP **and does not move the schedule**.
- Jawab and Boss give XP only for marks above the previous best (anti-farming).
- Boss marks are saved only after the parent PIN is entered ("marked with the parent").
- Susun uses tap-to-place instead of drag (more reliable on phones).

## Work that is not lost, and fair credit (8 Dec 2026)

First group of the owner's improvement brief: things that could discourage the pupil.

- **Drafts.** A half-finished Jawab answer, Finale essay or drawing survives leaving the screen, closing the app and reloading.
  - Jawab and Finale text (with the clues already used and the Finale photo) is kept in `S.drafts` under `jawab:<card>` and `boss:<chapter>`.
  - Drawing strokes are large, so they live under their own IndexedDB key `draft:lukis:<card>`; `S.drafts` only indexes them. The fact ticks and the remaining drawing time were already in the state, so drawing, ticks and clock come back together.
  - The scheme screen shows **Jawapan saya** above each part, with a way back to edit. Best mark, XP and the study day change only at a valid submission ("Kira markah", or the parent's PIN for the Finale); the draft is cleared then. Submitted text is kept in the log (`ans`).
  - The backup file carries drawing drafts under `drafts` only when there are any, so the export → import → export round trip stays byte-identical.
- **Ingat is stable.** One attempt has one clock and one set of ticks: opening a clue or changing the photo no longer resets them.
  - *No camera?* The pupil may type what he remembers instead; the text (at least 30 characters) opens the checklist, is saved as `typed` on the attempt in place of `photoId`, and appears in the parent's verification list marked "tanpa foto". This relaxes the proposal's photo gate; remove the `#nocam` button to restore it.
- **Study days.** `activeDays()` now counts a date once when any activity was finished on it: objective practice, a game, Kilat, Lukis, Susun, Ingat, Jawab or the Finale (`S.days`). For records written before this change it also reads every dated record they already hold (attempts, Jawab and Finale logs, Kilat, the XP ledger). Spaced review and XP are untouched.
- **Practice results lead somewhere.** The result names at most two cards to read again ("Baca kad ini" opens that card and returns to the same result) and offers "Cuba soalan yang tersilap". Missed card and question ids are logged once in `S.practice`; a retry adds no second record. A perfect score offers the next activity.
- **Fair counts and dates.**
  - Card counts come from the pack (Lukis "Kad 1/4", Finale and Peta texts for the four-card chapters).
  - A date is only as precise as what is shown (`span()`): "1946" covers the year, "Apr 1946" the month, "abad ke-15" the century. The games (Susun Masa, Padan Tarikh) only draw events that can be told apart by the date shown; Susun inside a card accepts either order for two events whose shown dates overlap.

## First session and coming back (8 Dec 2026)

Second group of the owner's improvement brief.

- **First story** (new profile, Home): one suggested chapter (the first pack), a "Tukar bab" choice, and the guess question already in that chapter's `hook.scenes`. Answering reveals the explanation and offers the full module with its time. A preview only: it marks no card, gives no XP and no study day. The start chapter is set when the pupil takes the full module.
- **Coming back** (`nextAction()`): the Home button names one specific step, in this order: a half-finished drawing, answer or Finale ("Sambung lukisan"); one card whose review is due, saying how many facts slipped last time and in which part (from `missed`, never the facts themselves); then the next new card. "Senarai Hari Ini" stays one tap away.
- **Current chapter** card on Home, with a link to the two radial charts. The charts now say what they count: the share of cards learned, not memory status (that is the fog on the Map).
- **Baca** ends with an activity for the card just read: the review if it is due, free recall if it is learned, the day's module if it is next, otherwise five free questions on that card (free practice marks nothing and logs nothing).
- **Galeri** shows the pupil's drawings first and the undrawn cards below.
- **GURU-AI in context** (`openGuru()`): from a practice question, a wrong answer or the structured answer, the card travels with the question and "Kembali" returns to the task where it was (the draft is kept by the task). Offline, a hint names the card, the part and the page instead of giving the fact; a search puts the chosen chapter first, shows pages and labels results from other chapters. Online, the card id is sent as `where.anchor` (see "GURU-AI online" below).
- **Objective explanations.** 187 of the questions whose explanation was only a page number now quote the card fact that supports the right answer, with its page. Only a fact containing every significant word of the right answer was used. The other 35 (counted as 34 at first, because one gave a page range) were written on 14 Dec 2026 from the sentence on the cited textbook page, with the owner's approval; see "Explanations written from the textbook" below.
- **Malam Arkib** (parents): one of the child's own drawings each week, an opening question and a follow-up about one part of the card (a part with facts missed in the last recall, when there is one). The longer list only covers chapters he has started.

## v3 (7 Dec 2026): modern look and GURU-AI

- **Look**: light-first (dark one tap away), a gradient hero on the new Home tab with search across the cards, today's mission card, a carousel of territory cards, round gradient icon tiles, and a bottom bar of five with a raised GURU-AI button in the middle. The map, flows, scheduler and XP are unchanged; acceptance 8.3 still passes (70/130 XP, backup round trip, no page errors).
- **GURU-AI** (`#guru`): a chat for Sejarah questions.
  - Off by default. While off, or when the Worker cannot be reached, it searches the cards on the device and offers "Open card" buttons; nothing leaves the device.
  - On only when a parent ticks it under Ibu bapa (behind the PIN) and enters the Worker address and the GURU-AI code. The child sees a one-time notice before the first question.
  - Only the typed or picked question, the chapter id, the card of the task on the screen (when GURU-AI is opened from a task) and a random session id are sent, and the KBAT Draft 2 when a comment is asked for; drawings, marks and records are not. **This is the one exception to "no child data leaves the device"**, and it exists only after the parent switches it on. A copy of each question and reply stays on the device for the parent to read (see "GURU-AI chat log for parents" below).
  - The API key never enters the app. It lives in the owner's Cloudflare Worker (`RazinUTM/rz-tutor-worker`, branch `jejak-guru-ai`: app `jejak`, prompt `prompts/guru-ai-sejarah.txt`, golden set `examples/jejak/golden.jsonl`).
- **Tutor files** for the Worker: `python3 tools/build_tutor.py` writes `tutor/course.json` and `bab/<chapter>/tutor/{manifest,blocks-*}.json` from the content packs. They carry the facts, time lines and opening stories, never the Jawab or Boss answer schemes or MCQ keys.
- **Go-live order for GURU-AI**: publish the app on GitHub Pages (`https://razinutm.github.io/jejak/`, the address in `apps.json`) → Console workspace with a spend limit and a key → Worker secrets `ANTHROPIC_KEY_JEJAK`, `CODE_JEJAK` (leave `AI_JEJAK` unset) → golden set → set `AI_JEJAK=on` → in the app, Ibu bapa → GURU-AI: tick, Worker address, code, "Simpan dan uji".

## GURU-AI online (14 Dec 2026)

- **Address:** `GURU_DEFAULT_ENDPOINT` is `https://rz-tutor.arazin.workers.dev`, so a parent only ticks GURU-AI on and types the family code. Nothing is sent before that tick, and the chat stays on the cards until the Worker's `/v1/health?app=jejak` says the AI is on.
- **Family code:** the Worker refuses JEJAK without `CODE_JEJAK` (`code_required` in its `apps.json`), because the page is public and the key is the parent's. "Simpan dan uji" checks the code with `/v1/code` (no question to the model) and says whether the AI is on and the code is right. After 10 wrong codes from one network in a 10-minute window, every try from it waits until the window ends, the right code too (at most 10 minutes).
- **Card context:** from a task, the card goes as `where.anchor` only while its chapter is the chosen one; the view is `jawab`, `hari-ini` or `kbat`. The Worker names the card to the model as the current section.
- **KBAT comment:** the message is the question and Draf 2 only (`[KBAT] Soalan (n markah): …` / `Draf 2 saya: …`, the draft up to 1,500 characters); how to comment is in the Worker's rules. The first card in the item's `asas` goes as `where.anchor`.
- **When the AI does not answer**, the chat answers from the cards and says why: not switched on (by the parent, or at the Worker), today's limit, an answer the Worker could not check against the cards, an answer cut off, or no connection. The service worker no longer caches anything from another origin, so a Worker answer is never served from the app's cache (`sw.js`, cache `jejak-v33`).
- **Checked** locally with the Worker under `wrangler dev`, a stand-in for the model (`tools/mock_anthropic.mjs` of the Worker) and the app in headless Chromium at 390 × 844: see the pull request for the list. The golden set against the real model runs before `AI_JEJAK` is set.

## GURU-AI chat log for parents (21 Dec 2026)

The owner's decision E2: before `AI_JEJAK` is switched on, a parent can read what the child sent to GURU-AI online and what came back, on the device and behind the PIN. The Worker still logs counts only, never the text.

- **What is kept:** every question that went to the Worker, a chat question or a KBAT comment (the question and Draf 2 exactly as sent), with the reply the child saw: the AI's answer, or the app's own reply when the AI did not answer (wrong code, today's limit, no connection). Each row also has the time, the chapter, where it was asked (chat, from Jawab, from Hari Ini, KBAT comment) and the card. Offline searches of the cards are not kept, because nothing was sent.
- **Where:** the IndexedDB key `guru:log` on the device, at most 300 rows (the oldest go first), each text cut at 2,000 characters. It is never sent, and the backup file leaves it out: it is a record of this device, not progress. A restore keeps it; "Padam semua" and the new "Padam sejarah chat" button erase it.
- **Reading it:** Ibu bapa → GURU-AI → "Chat GURU-AI di device ini", newest first, 30 at a time.
- **The child is told:** the notice before the first question now also says that what is sent, and its reply, is kept on this device and that a parent can read it under Ibu bapa. The notice has a version (`GURU_NOTICE = 2` in `app.js`), so anyone who agreed to the earlier text sees the new one once.

## Daily modules (7 Dec 2026)

The day is split into short modules of at most about 15 minutes: a warm-up (Kilat and reviews), then the new card in three modules (Hook + Lukis, Susun + Ingat, Jawab). After each module a calm break screen offers "Sambung" or "Rehat dulu"; stopping costs nothing, and the work is saved. The Boss is an optional bonus outside the modules. To fit one module, the drawing timer is now 12 minutes (was 14 for Form 4, 18 for Form 5). Kilat appears only from cards learned before today, so the modules do not change once the day has started. The scheduler, XP and spaced retrieval are unchanged.

## Guided learning and moods (7 Dec 2026)

- **Guidance level** follows the level (a parent can fix it under Ibu bapa): Level 1–3 *Panduan penuh*, 4–6 *separa*, 7+ *ringan*.
  - **Lukis:** a drawing plan, faint boxes per part of the card with a time line drawn on the pad, and an icon idea under every fact (full). Partial keeps the boxes and puts the icon ideas behind a tap; light starts blank, with the plan one tap away. Each card carries `guide.panels` and `guide.sketch` in its content pack.
  - **Ingat:** a recall frame (parts and fact numbers). Tapping a number gives that fact's icon idea as a clue. Free clues: 3 / 1 / 0, plus 1 with the L3 Petunjuk power. Beyond those, a clue is a lifeline: that fact counts half (`c` may be fractional, e.g. 3.5/12).
  - **Jawab:** how many points each part needs and a sentence starter (full). Clues reveal the start of a scheme point: free 2 / 1 / 0, then −1 mark in that part.
- **Ikut mood** on Home:
  - **Baca:** story, time line and an infographic of each card's parts, with icon ideas.
  - **Jawab:** untimed objective practice with explanations (no XP), and the structured items of learned cards (the usual Jawab XP rule).
  - **Main:** *Susun Masa* and *Padan Tarikh*, with no XP and only a best record.

## KBAT module (8 Dec 2026)

Guided practice for the higher-order (KBAT) questions of Kertas 2, at `#kbat` (Jawab → "KBAT · bina hujah", and as an optional bonus on Hari Ini). It follows the owner's teaching note of 8 Dec 2026: the F-H-C-I scaffold (Fakta/isi, Huraian, Contoh, Implikasi) and "one question, two drafts".

- **Files:** `kbat.js` (the module, loaded before `app.js`, which exposes its helpers as `window.JEJAK`), `content/kbat-t4.json` and `content/kbat-t5.json` (20 items, one per chapter: 14 of 4 marks, 6 of 8 marks; task words Mengapakah, Bagaimanakah, Sejauh manakah), and a `KBAT` block at the end of `style.css`.
- **Six steps:** (1) Baca: pick the task word, see the target of the question; (2) Point: the learner writes the points he remembers, one per line (Draf 1); (3) Hint: the points are matched to the guide by keyword, own points are kept as "accepted if it answers the question", and each missing point has three hint levels (guiding question, first words, the point); (4) Bina ayat: one follow-up question each for H, C and I; (5) Draf 2: the app joins the pieces into sentences with discourse markers and the learner edits; (6) Skema: a sample answer with the elements highlighted, the other acceptable points, a self-check, and Draf 1 beside Draf 2.
- **Marks and XP:** a practice rubric of one mark per element, capped at the item's marks; a real paper follows its own scheme. The guiding question is always free; further clues use the same allowance as Jawab (2 / 1 / 0 by guidance level) and then cost one mark each. XP follows the Jawab rule (5 per mark, only above the previous best), recorded as `kbat` in the ledger. Attempts are kept in `S.kbat` (best mark and the last three attempts with both drafts) and travel with the backup file.
- **Guidance fades with the level:** sentence starters at full guidance, questions only at partial, questions behind a tap at light.
- **Offline first:** nothing leaves the device. When a parent has switched GURU-AI on, Draf 2 has a "Minta komen GURU-AI" button (at most two per attempt). It sends the question and the draft through the same Worker (`/v1/chat`, `where.view = "kbat"`); no audio, drawings or records. The Worker's GURU-AI rules have a KBAT COMMENTS section (14 Dec 2026): what is already good, the missing F-H-C-I element, one question, one sentence tidied, and a wrong date or name put right from the card.
- **Item bank rules:** `asas` points to facts in the content packs, so textbook pages are never typed twice; `isi` is a guide and never a closed list; `model` is one sample answer tagged F, H, C, I. `node tools/test_kbat.js` checks all of this.
- **Voice:** not built. The Point step reminds the learner that the keyboard's microphone can dictate into the box; that needs no code and no new data path.

## Detektif Sejarah pilot and the answer scaffold (14 Dec 2026)

Group 3 of the owner's brief of 8 Dec 2026: one "Detektif Sejarah" case in T4 Bab 1, and the existing Fakta-Huraian-Contoh joined to an Implikasi option, with the scaffold chosen by what the question asks. It is a pilot: one case, to be tried with one learner before any other chapter gets a case.

- **Where:** `#detektif`; Jawab shows a "Detektif Sejarah · rintis" row (the chapter's own case, otherwise the pilot case), and Hari Ini offers the case as an optional bonus once card T4 Bab 1 k2 is learned and the case is untried.
- **The case, "Dua surat, satu titah":** two letters reach the Syahbandar at the port of Melaka, both claiming to carry the sultan's order; only one does. One labelled illustration (`img/detektif-t4-b01-1.svg`, drawn for this case: no real script, seal inscription or face, and marked ILUSTRASI in the picture and in the caption), one clue (the list of lambang kebesaran, textbook p. 7) and one question: "Apa bukti kamu?". The story is invented and says so; every fact and model sentence comes from the T4 textbook (pp. 7, 9, 10), checked against the page images. Telaga Batu was not used because the first story on Home already asks about it.
- **Four steps:** (1) Siasat: read the case, look at labels A–D, decide which letter is genuine; (2) Bukti: pick one or two labels as evidence (on the picture or the list), open the clue if needed, write the reason; (3) Semak: what was right and why, a model reasoning (decision, evidence, reason), a self-check of the reason, and "Tahukah kamu?" (Fasal 4 and the words only a ruler may use, p. 10); (4) Kertas 2: the same reasoning as an exam answer. The colours carry over: decision = F, reason = H, evidence = C.
- **Labels have roles** (`content/detektif-t4.json`): `kunci` decides (the seal on letter 1), `sokong` supports it (the empty space on letter 2), `sama` is on both letters so decides nothing (the word "titah"), `umpan` looks convincing and proves nothing (the decorated frame).
- **Marks and the retry rule:** 3 marks a try: the right decision; with it, a decisive or supporting label; and the pupil's own tick that the reason says why. XP follows the Jawab rule (5 per mark, only above the best), recorded as `detektif`. Records, best mark and XP follow the first try; "Baiki jawapan saya" lets the pupil put it right, stored as `fixed` and shown as "Dibetulkan". A sent report cannot be reopened for editing as a first try.
- **Answer scaffold (perancah), `JE.perancah(q)` in `engine.js`:** F (Nyatakan, Namakan, Apakah …), F-H-C (Jelaskan, Huraikan, Mengapakah … about the past, the default) or F-H-C-I (a view, a lesson or a link to today: pendapat anda, pandangan anda, iktibar, pengajaran, Bincangkan, Sejauh manakah, cadangkan, anda, hari ini, "Mengapakah … perlu", "Bagaimanakah … boleh"). It returns the cue that decided, so the app can say why. It classifies all 246 question parts in the packs as expected: the 186 Jawab parts as (a) F, (b) F-H-C, (c) F-H-C-I, and the 60 Finale parts as (a) and (b) F-H-C, (c) F-H-C-I. "Mengikut pandangan tokoh" is not the pupil's view and stays F-H-C. One KBAT item ("Mengapakah … penting untuk kesejahteraan rakyat?") would read as F-H-C, but KBAT items always use F-H-C-I in their own module.
- **Finale:** each part shows the scaffold it asks for (with a one-line reason at full and partial guidance). Parts that ask for a view or a lesson get a fourth box, Implikasi; the draft, "Jawapan saya" and the saved answer carry it. Marking is unchanged (fact + explanation per scheme point); the scheme notes that a sound implication can count as the explanation.
- **In Kertas 2 of the case** the pupil first picks the scaffold (F, F-H-C or F-H-C-I) for "Pada pendapat anda, mengapakah lambang kebesaran seperti cap mohor penting kepada Kesultanan Melayu Melaka?" (a wrong pick is crossed out, the first pick is kept), sees it against the card's points-only question "Nyatakan dua lambang kebesaran Kesultanan Melayu Melaka", builds F, H, C and I with one guiding question each, and the app joins them with the KBAT module's sentence joiner. The sample answer uses textbook sentences (p. 7) and Fasal 4 (p. 10) for the implication.
- **For the parent (Ibu bapa → Detektif Sejarah (rintis)):** date, time taken, first-try decision, evidence and reason, whether the clue was opened, the corrected version, the scaffold picks, the Paper 2 paragraph, the pupil's own rating (Seronok, Biasa, Susah) and a question to talk about. That is the record to decide whether to write cases for other chapters.
- **State:** `S.detektif[caseId] = { best, log, k2, rasa }`, created on the first saved try (looking at the list creates nothing) and carried by the backup; a case in progress is a draft under `S.drafts["detektif:" + id]`, so leaving half-way loses nothing. Nothing leaves the device.
- **Checks:** `node tools/test_detektif.js` checks the case bank (one decisive label, markers in the picture where the labels say, facts and pages that resolve to the content packs, tagged model answers, a Paper 2 question that really asks for F-H-C-I), the marking, and the scaffold over every Jawab and Finale part.

## Drawing tools and putting answers right (9 Dec 2026)
- **Lukis, two ways in:** each card asks once whether to draw on the device or on paper and photograph it (camera or gallery). The choice is kept per card (`flow.lukisMode`) and can be switched with the toggle above the page. A paper photo replaces device strokes only after a confirm.
- **Device tools:** full screen and back (a fixed layer on every phone, plus the Fullscreen API where allowed; the page keeps 4:3 so strokes never stretch), a Text tool (tap, type, Enter; sizes follow S/M/L) and three highlighters (yellow, green, pink; drawn with multiply so writing under them stays readable). Text and highlight marks are saved in the draft like strokes.
- **Try again until right:** in objective practice, Kilat and the Hook prediction a wrong pick is crossed out and the pupil picks again (or asks to see the answer); Susun and Susun Masa offer "Betulkan susunan"; Jawab and KBAT offer one more improved draft after the scheme; Ingat offers "Betulkan fakta yang terlepas". Scores, best marks, XP, the schedule and game records always follow the **first try**; what was put right is stored beside it (`fixed`) and counted in the parent view.
- **Parent PIN:** "Tukar PIN" in the parent view (typed twice). The PIN is friction, not security: it is stored in plain text on the device and in backups.

## Explanations written from the textbook (14 Dec 2026)
- **Objective questions:** the 35 whose explanation was only a page number now explain the right answer with the sentence on the cited page of the KSSM textbook, trimmed to one or two clauses, with the scanning errors put right. Every sentence was checked against the page image, not only the scanned text (the T5 scan cuts off words at the right edge). Where the textbook contradicts itself (the date of the Singapore amendment, see Files), the sentence leaves the disputed detail out, as the cards do.
- **Opening-story guesses** (`hook.scenes[].ask.w`): the 73 whose explanation was only a page number now explain the answer the same way, from the sentence on the cited page, checked against the page image. No question, option or page reference changed. Every explanation of an objective question and of an opening-story guess now says why the answer is right; none is a bare page number.
- **Weak objective explanations (15 Dec 2026):** 85 more explanations that were only a date, a name or a fragment (for example "Jun 1944 (hlm. 63)."), or that gave no page at all (most of T4 Bab 4 and Bab 6), now say why the right answer is right, from the sentence on the textbook page, with names and numbers checked against 15 page images where the scan was unclear (the T5 scan cuts words, the T4 scan has OCR noise). Two that only explained the wrong options now explain the right one first. One page reference was widened: the Japanese landing at Pantai Kuala Pak Amat is told on hlm. 69, beside the map timeline on hlm. 67. No question, option or card fact changed.
- **Three card facts corrected after the same check:** the Reid Commission had five members (Hakim B. Malik was missing; Lord Reid is now marked as chairman, and B. Malik is also accepted in the Jawab scheme); the first settlers at Felda Lurah Bilut included 47 Indians beside 400 Malays and 169 Chinese; and 31 Ogos 1963 is the date the Malaysia Agreement set, not the day Malaysia was formed (it was proclaimed on 16 September 1963). The GURU-AI tutor files were rebuilt with `python3 tools/build_tutor.py`.

## Mock papers, Buku Silap and fairer options (24 Dec 2026)
- **Simulasi** (`#uji`, `uji.js`; Jawab → "Simulasi Kertas 1 dan 2"): papers in the format of SPM Sejarah 1249, checked against published papers on 24 Dec 2026. No XP, no hints. Not a grade forecast, and the screen says so.
  - **Kertas 1:** 40 questions, 1 hour, spread evenly over the chapters of the chosen scope (cards learned, once they hold 40 questions; Form 4; Form 5; both). Answers can be changed, questions can be marked, and nothing is revealed until the paper is handed in or the hour ends. The clock runs only while the paper is open; pauses are counted and shown. The result gives marks by chapter, up to three cards to read again and every miss with its explanation. The next paper avoids the last paper's questions while others are left.
  - **Kertas 2:** 4 structured questions (40 marks) and 5 essays, 3 chosen (60 marks), from nine different chapters, 2 hours 30 minutes. It uses each card's Jawab item and each chapter's Finale essay, so a chapter's Finale may appear here before it is unlocked. Written on paper; the clock follows real time, with a "Jeda" button that hides the questions. Marked by ticking the scheme (one tick, one mark, capped by part), best with a parent.
  - A paper in progress is a draft (`S.drafts["uji:k1"]`, `["uji:k2"]`); results are in `S.uji` and in the parent view.
- **Buku Silap** (`S.silap`, `JE.silapMark` in `engine.js`): an objective question missed on the first try in practice, Kilat or Kertas 1 comes back the next day, then after 3 and 7 days when answered right first time, and then leaves the book; a new miss starts it again. The gaps are a choice, not a measured optimum. The book starts from misses already logged. It is opened from Jawab or the Hari Ini bonus list, and Kilat takes up to 8 of its 15 questions from it (learned cards only).
- **Options that gave the answer away:** the right option was the longest one in 132 of 309 objective questions (43%; chance is about 25%). The wrong options of the 41 clearest cases were rewritten to a similar length and to be plausible; it is now 106 (34%). No question, right answer or explanation changed.
- **Map labels** wrap to two lines instead of running off a phone screen.
- **Checks:** `node tools/test_uji.js`.
