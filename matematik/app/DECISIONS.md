# Decisions

Two kinds of entry. "Decided by the author" records a choice Dr Ahmad Razin made. "Proposed while building"
records a reading of the pack or the design doc that Claude made so that the players could be built; its Status
line says whether the author has adopted it. To adopt or change a proposal, edit its Status line.

## Decided by the author

### 2026-12-21 The open-decisions register: 47 choices
Decision: the author chose one option for each of the 47 rows of the register of 21 Dec 2026 (full list in
`decisions/owner-decisions-2026-12-21.md` in the project files). He took the recommended option in 41 rows and
another option in six: A2, A3, A4, B3, B4, B5. A tap on "accept all 47 recommendations" came 27 seconds before
his typed list; the list is later and specific, so it stands. For the players:
- Code goes to the `jejak` repository by pull request, folder `matematik/app/` (A1). The new players replace the
  existing `matematik/` page (A2, not the recommendation, which was to keep both during the pilot).
- Holder line for this project: personal only, "Copyright (c) 2026 Ahmad Razin Zainal Abidin" (A4, not the
  recommendation; it replaces the standing line of 2026-11-02 for this project). Applied on 21 Dec 2026 to
  LICENSE, README, every SPDX header, CITATION.cff, package.json and RELEASE_CHECK. Basis to be recorded by the
  author: whether the work was made outside his UTM duties (Copyright Act 1987 s.26(2) deems a work made in the
  course of employment transferred to the employer unless agreed otherwise). Author's sentence: (to be added).
- Content licence CC BY-NC-SA 4.0; code stays MIT (A5). Later the same day (23:56 MYT, decision card in the
  content thread) the author decided that the two item-family files, which hold the wording of every item, are
  content too: `content/prereq/families.js` and `content/t4-b01/families.js` carry CC BY-NC-SA 4.0, and `lib/`
  stays MIT. The build gives `content/packs.js` its own SPDX header and writes `content/LICENSE.md` from the
  pack's `provenance` and each copied file's SPDX header.
- XP with badges (B3, not the recommendation, which was XP for first attempts only). No individual leaderboard
  was asked for. The badge list was decided the same day: option A of the proposal (see P18).
- Mastery names "Dikuasai" (secured today) and "Mahir" (B4; see P2).
- After a known misconception: show the full correct step and skip the retry (B5; see P3).
- P1 and P4 to P17 adopted as proposed. Review by skill. Cikgu avatar from JEJAK (female by default, the pupil
  can change it; existing poses reused; neutral poses only in Kelas). A "Tanya" button inside each task; the
  centre tab stays Latih. GURU online only by a parent PIN on each device; no AI in the pilot. Indigo accent for
  Form 5. The name stays "JEJAK Matematik SPM".
- Content review: the author reviews first himself (A3, not the recommendation, which was two SPM teachers).
Decided by: Ahmad Razin Zainal Abidin (message in the project thread, 21 Dec 2026, 23:16 MYT)

### 2026-12-14 Build both players before any trial
Decision: build the Kelas projector player (no pupil phones in school, team score) and the Murid phone player
for Form 4 Chapter 1 at the same time, from the same content source, before any trial.
Alternatives: Kelas first, or Murid first.
Decided by: Ahmad Razin Zainal Abidin (decision card in the project thread)

### 2026-12-14 Target learner
Decision: design for pupils of intermediate Mathematics skill and low interest, who learn fast when the screen
is attractive and easy to start and understand.
Decided by: Ahmad Razin Zainal Abidin (project thread on the UI mockup)

### 2026-11-06 Settings buttons
Decision: language, theme, text size (AA, four steps) and screen guide, as in the author's standard settings
buttons (reference implementation: IMPAK Technovation Park). Preferences in one key per player
(`mspm.prefs`, `mspm.kelas.prefs`); theme follows the device until chosen.
Decided by: Ahmad Razin Zainal Abidin (standing decision)

### 2026-11-02 Licence and holder line
Decision: MIT; "Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia".
Decided by: Ahmad Razin Zainal Abidin (standing decision)
Status: replaced for this project by A4 of 2026-12-21 (personal holder line, above). The standing line still
applies to his other projects.

## Proposed while building (decided by the author on 2026-12-21: P2 and P3 changed, the rest adopted; P18 proposed and decided the same day; P19 proposed on 2026-12-22 and decided on 2026-12-25)

### P1 Rules and numbers from the pack's v0.4 policies
Proposal: the players take every rule and number from the pack (secured today = 3 first-try unhinted R2 answers
in a row, 5 for choice-only skills; reviews at 2, 7, 21, 45, 90 days then every 75; hints 5 s per level; Kelas
segments 8/12/15/5 minutes; d1 > 1 in 3, d2 < 4 in 5; teams of four). Changing the pack changes the players.
Rationale: one source for both players; the content thread can tune numbers without code changes.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread). The numbers stay starting values, to be re-estimated from the pilot logs.

### P2 Names of the two mastery states
Proposal: "Sudah boleh" (secured today) and "Mahir" (mastered); EN "Secured" and "Mastered".
Alternatives: "Dikuasai", "Lulus", a star count.
Rationale: plain words a low-interest pupil reads at once; "Mahir" keeps the stronger word for the later state.
Status: changed by the author on 2026-12-21: "Dikuasai" (secured today) and "Mahir" (mastered); EN "Secured"
and "Mastered". Built on 21 Dec 2026: the pack carries the names (`mastery.secured_today.name`,
`mastery.mastered.name`) and both players read them from there, so no screen hard-codes them.

### P3 Feedback after a known misconception does not give the retry away
Proposal: the pack says "one sentence naming the misconception, then the correct step". Because the pupil then
retries the same item, the correct step is shown only as far as it does not contain the answer: the step in
full if it is safe, else its goal or rule sentence, else the steps before it. The full worked solution comes
after the retry.
Alternatives: show the full correct step and skip the retry; or a new item for the retry.
Rationale: showing the full step turned the retry into copying (seen in the visual review).
Status: changed by the author on 2026-12-21 to the first alternative: show the full correct step and skip the retry.
Built on 21 Dec 2026, following the pack's new `feedback.wrong_known`: the misconception sentence, then the
step where that error happens written in full with the item's numbers, then the answer. The item ends, does not
count toward the streak and earns no XP. In a Mula or Latih ladder an isomorph (same family and rung, new
seed) is queued next; an item that is itself an isomorph queues no further one, and checks, reviews and
relearning items queue none (they are one try anyway). An error the pack does not know still opens the first
hint and allows one retry (`feedback.wrong_unknown`).

### P4 Hints, attempts and what counts
Proposal: hints are per item; the first level opens at any time and each next level at least 5 s after the last;
an error the pack does not know opens the first level by itself and allows the one retry (a known
misconception ends the item instead; see P3). Any hint, the retry, a known misconception or
the bottom-out step makes the item not count toward the streak and breaks the run, with no XP penalty. XP is for
first attempts only. Checks, reviews and relearning items are one try; prerequisite checks show no hints. Relearning starts only when a review item's
first attempt is wrong. Very fast answers (under 5 s) and a hint opened within 2 s of the item appearing are counted as
flags in the teacher summary.
Rationale: the pack's mastery and hint policies; "first try" for reviews.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P5 Bottom-out step and the isomorph
Proposal: after a genuine wrong attempt that the pack does not know (a known misconception already shows its
step in full; see P3) the pupil may open the last step; entering the last line then finishes the
item, which never counts, and an isomorphic item is queued at once. A Latih set of 5 items can therefore show 6.
The open last line shows its goal, else its rule sentence; when that sentence states the whole answer, the player
shows "Complete the last line" instead. The content now gives f07's last line a goal, so no item needs this today;
the guard stays for later content. The same rule applies to the line a Cari Silap asks the pupil to rewrite.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P6 After the relearning cap, and session order
Proposal: after 3 relearning items in one review the skill is no longer secured and rests for the rest of that day;
one Mula item for it opens the next session, before the remedy items and the due reviews. A prerequisite check that
needed Baiki, or that the pupil skipped, is asked again on another day.
Rationale: the pack's "one R1 item opens the next session".
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P7 Which module runs where
Proposal: Murid follows the Kelas plan order (card, lesson) for new skills. Engsel, Pasukan and the decision points
are Kelas only. In Murid the variants (Cari Silap, Skrip Belum Lengkap, Apa Diminta) appear in the session's one
variant step and in Latih, only for secured skills. A variant that a family cannot build is skipped; f10 has no Skrip
Belum Lengkap by the pack's design (`variants.unfinished.not_for`). Cari Silap asks the pupil to rewrite the line the
pack names (`fixLine`: the planted line or a later carried line) with the pack's prompt (`fixPrompt`); Kelas shows
that prompt after the first reveal, and the printed key gives the correct version of that line.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P8 Kelas class size, teams and decision screens
Proposal: class size default 32 (4 to 50); teams of four, balanced (30 pupils → 6 teams of 4 and 2 of 3). Semak
Asas second attempts are their own screens. d2 is prefilled from the hinge's Kira Kelas tally. At d4 the teacher
marks skills to carry; each carried skill opens the next lesson's Ulang as one R2 item. The decision screens show
the count against the threshold; the teacher decides.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P9 Team score
Proposal: a team's score is the percentage of its members right over the Pasukan items, shown beside the same
team's score from its last lesson, with "Rekod baharu pasukan" when it beats that score. No ranking, no ordering by
score, no speed bonus. Scores appear on the end screen only when the teacher entered marks.
Rationale: the pack's team policy (recognition for beating the team's own previous score; no individual ranking).
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P10 What Kelas stores and prints
Proposal: the laptop stores the class's place, set code, class size, carried skills, the teams' last scores and
class tallies per item (counts only); tallies leave the laptop only when the teacher exports them. The printed key
lists every item in screen order, including second attempts and carried items; screens added at a decision point
(Baiki, second hinge, solve together) show their answers on screen and are not in the key.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P11 Projector screens
Proposal: no scrolling before a reveal; a long screen shrinks to fit; main item text at least 28 px at 1280 × 720
(the pack's `min_body_px`), teacher notes and labels smaller.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P12 Equations without a library
Proposal: a small TeX-subset renderer (`js/core/tex.js`) with STIX Two Text, instead of KaTeX (suggested in the UI
notes). The packs use only fractions, square roots, powers and a few symbols; the renderer has no dependency and
gives every formula a plain-text label.
Alternatives: KaTeX self-hosted (MIT), MathJax (Apache-2.0).
Rationale: smaller and offline with nothing to update; revisit if Form 5 needs more notation.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P13 Not built in the pilot
Proposal: catalogue module types that no pilot plan uses (for example Konteks Sepunya, Cabaran) are not built.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P14 "Kenapa?" prompts (content v0.4.1)
Proposal: a prompt is one tap among three reasons from the pack's principles, never scored and never a reason to
hold a pupil back. The step's maths shows; its explanation stays hidden until a reason is chosen; then the
explanation shows, with the misconception sentence when a wrong reason names one. Murid asks it on the first
worked example of a family that a plan marks `explain`, and after the bottom-out line of a Biasa item where the
pack gives one. Murid keeps counts only (times asked, times right, which rules were chosen) per family and step,
as the pack's logging policy lists. Kelas: pairs write A, B or C on a mini whiteboard, Kira Kelas may tally the
reasons, and the next reveal shows the right one. The printed key gives the right reason.
Alternatives: free-text self-explanation (cannot be checked offline); scoring the prompt.
Rationale: the pack's explain policy (one rule and two true foils, never scored; the evidence is mixed).
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P15 Simple first worked example
Proposal: in Murid, the first worked example of every skill is the pack's simple item (the plainest kind, the
smallest numbers of 40 draws), whether or not a plan flags it; later worked examples are ordinary draws. Kelas
uses the plan's `simple` flag on the plan item's first worked example.
Rationale: the pack's "first R0 of each skill simple"; a Murid pupil may meet a skill before or after the lesson.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P16 Where the two-language exam layout appears
Proposal: only in the Gaya SPM modules: Murid Gaya SPM (R3a and R3b), the Kelas Gaya SPM K2 screen and the Cetak
Paper 2 page. R3a items inside Kelas Engsel, Pasukan, Campur, the exit ticket and the exit slips stay in one
language. On the projector the English line keeps the full text size (italic), to meet `min_body_px`.
Alternatives: every R3a item everywhere (the pack's wording can be read this way).
Rationale: the exception to one language per screen is for exam practice; two languages double the reading load
on a projector screen.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread). The layout itself stays provisional in the pack until the teacher review (teacher decision 8).

### P17 Marks for multi-part Paper 2 items
Proposal: one try per part. A part whose check lines are all right earns all its marks; otherwise the right check
lines earn theirs and the pupil may claim the other marked lines by ticking them against the shown answer. The
next part opens only after the last one is marked, starting from its confirmed answer. A paper-only part (the
sketch) is drawn on paper and self-marked against the expected sketch. In Kelas each part takes two reveals
(question, then answer and scheme). Cetak gives each part working space in proportion to its marks (20 mm per
mark, at least 30 mm; 80 mm for a sketch).
Rationale: the pack's part structure (`check`, `paperOnly`, `confirm`); claims keep method marks the keypad cannot
see.
Status: adopted by the author on 2026-12-21 (his list of 47 choices in the project thread).

### P18 Badges (B3)
Proposal: 13 badges in Murid, each earned once with its date and never taken back. Asas sedia: all 8
prerequisite checks done, right at once or after Baiki. Kad 1 to 4 Dikuasai and Bab 1 Dikuasai: every skill of
the card or chapter secured at least once. Kad 1 to 4 Mahir and Bab 1 Mahir: every skill mastered. Ingat
semula: a first review right on the first try, on a later day than the day its skill was secured. Belajar dari
silap: after a known misconception, the similar item that follows right on the first try. In Kelas, "Rekod
baharu pasukan" (a team beats its own last score), kept with the team scores. No badge for speed, number of
items, daily streaks or ranking; badges give no XP. Names are player strings (BM/EN); the rules read the pack's
cards, skills and prerequisites, so the pack needs no new fields.
Alternatives: B, the mastery badges only (11 badges); C, one badge per skill and state (29 badges).
Rationale: badges only for evidence of learning, with two early wins for a low-interest pupil. Competition
between teams, each against its own record, is the one gamification contrast with support (Sailer and Homner
2020, in research report 1). Main risk: badges live in the phone's browser storage with the progress, so clearing
it or sharing one phone loses or mixes them.
Status: decided by the author on 2026-12-21 (option A on the decision card in the project thread, 23:55 MYT).
Built on 21 Dec 2026 in `js/core/badges.js`, with these readings, for the author's review. A badge's date is the
day its record was met (the latest check, securing or review date it rests on), so a pupil whose progress already
met a rule gets the badge with that earlier date. A badge stays earned when a skill later falls back. Saya shows
the badges earned, the next two to aim for (the current card's Dikuasai first, then the others in the order a
pupil usually meets them) and all 13 with their rules; Rehat lists the session's new badges; a new badge shows a
short message, joined to one already showing. With the pilot's plans Asas sedia comes during card 3, where the
last prerequisite checks open, so the early wins are Kad 1 Dikuasai, Belajar dari silap and Ingat semula at the
first review (two days after a skill is secured). In Kelas each team's records are counted with its last score
(number and date): the end screen shows "Rekod baharu pasukan (kali ke-n)", and the set-up screen one line with
each team's count. A team with no marks in a lesson keeps its last score. The pack has no badge field.

### P19 Cikgu and Tanya Cikgu offline (D3, D4, D5, D9)
Proposal: how the avatar decisions are read, and one rule the author should decide.
- Pictures (D3, D4): JEJAK's own, copied unchanged; Cikgu perempuan by default, lelaki by choice (Saya in Murid,
  the set-up screen in Kelas; the choice survives "Padam semua data"). Fifteen of the twenty are shipped. Left out
  of a Math app: both reading poses (the male book reads "HISTORY"; the female's ornate book can look like a mushaf),
  the male whiteboard (Sejarah monuments) and both card poses (the female card has a crescent and star). The male set therefore has no prayer pose: he waves at the session's start and
  claps at the day's end.
- Murid (D9): Cikgu points to today's work on Utama (claps when the chapter is done); a face beside feedback
  (thumbs up when right, thinking when wrong or on a misconception); "Bismillah. Jom mula." with the doa pose at
  the day's first session, Malay only ("Let's begin." in English); Rehat claps with "Syabas!", or at the day's end
  the doa pose with "Alhamdulillah." ("All done." in English); the Tanya sheet greets with "Assalamualaikum." in
  Malay ("Hello." in English), as in the mockup. These three phrases are written in Latin script; there is no
  Arabic script and no verse.
- Kelas (D9): neutral poses only (tunjuk, fikir, tulis, satu, tepuk), on the segment cards and the end screen only,
  never on an item screen, and no religious phrase.
- Tanya (D5), offline: notes, rules, slips and terms only, given the skill and family and never the item; nothing
  typed is kept or sent. In one-try work (Semak Asas and check items, reviews, relearning, Gaya SPM Kertas 1 and 2)
  Tanya opens once the item is answered.
- Rule, decided by the author: in other work (practice, the ladder's Mula and Biasa) Tanya opens at any time, and a note or rule read
  before the first attempt counts as help, as a hint does: that item does not count towards Dikuasai (the counted
  streak) or the Belajar dari silap badge. Opening the sheet without reading an answer does not count.
Alternatives: (a) Tanya never counts as help (more use of Tanya; Dikuasai may then rest on answers the pupil read
up just before); (b) Tanya only after the first attempt everywhere, like the bottom-out step (cleanest evidence,
but no help before trying).
Rationale: the adopted rule B1 counts first-try answers without a hint; the family's rules and slips are help of
the same kind, so the proposal keeps Dikuasai as evidence of answers made without help, while Tanya stays open for
a pupil who wants it. Both alternatives are one-line changes in `js/murid.js` (`tanya`, `tqLockFor`).
Status: decided by the author on 2026-12-25 (the proposal, option A on the decision card in the project thread, 00:56
MYT), so the build stays as it is. Built on 22 Dec 2026 in `js/core/cikgu.js`,
`js/core/tanya.js`, `js/murid.js` and `js/kelas.js`, with the pictures in `img/`. GURU-AI online is not part of it
(E1: after the pilot trial, its own Worker entry).
