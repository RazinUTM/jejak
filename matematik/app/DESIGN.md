# Design: Kelas and Murid players

Drafted by AI from the author's description - reviewed and amended by: ___ on ___

Sources: the author's decisions in the project thread (14 Dec 2026), the project doc "Matematik SPM: module content
design and pilot chapter" (v0.4.1, sections on the learning ladder, lesson and session templates, Kelas mode,
"Changes in v0.4" and "Changes in v0.4.1"), the content pack in `../pack` (schema `mspm.pack/0.4`, content
v0.4.1), the phone mockup canvas, and the author's JEJAK Sejarah app as the house style.

## 1. Goal and gate

One renderer turns a content pack into projector screens with printed, set-coded worksheets (Kelas) and into
phone screens (Murid). Gate for the pilot: a teacher runs one 40-minute lesson from it without help, and a pupil
finishes a 10-minute phone session alone. The author chose to build both players for Form 4 Chapter 1 before
any trial (14 Dec 2026).

The learner the author set: intermediate skill in Mathematics, low interest, learns fast when the screen is
attractive and easy to start and understand. Hence short screens, one action per screen, a keypad instead of
free typing, and no marks on first guesses.

## 2. One content source, two players

```
 ../pack (schema 0.4)                       tools/build.cjs                app/content/
 prereq/pack.json, t4-b01/pack.json  ----->  copy + packs.js + sw.js -----> packs.js, lib/, families
 lib/mathlib.js, lib/familylib.js                                             |
 */families.js                                                                v
                                       js/core/items.js (CT): look-ups, policies, items, variants, plans
                                          |                         |                          |
                             js/core/ladder.js (LD)        js/core/lesson.js (LS)      tex.js, fig.js,
                             js/core/session.js (SS)          |            |           widgets.js, explorer.js
                             js/core/badges.js (BG)           |            |           (shared rendering)
                             js/core/tanya.js (TQ)            |            |           cikgu.js (CK: Murid, Kelas)
                                          |                  kelas.js    cetak.js
                                       murid.js            (projector)   (A4 print)
                                       (phone)
```

Everything the players decide comes from the pack: the ladder and fading, mastery, hints, feedback, schedule,
variants, Kelas plans and decision points, bilingual frames and logging. A change of a number in the pack
changes both players with no code change. Items are generated from seeded families, so the same seed (Murid)
or set code (Kelas) always gives the same item.

## 3. Murid (phone)

Tabs: Utama (the next card, "Mula 10 minit", a tap-once guess), Bab (cards, lessons and the prerequisite
checks), Latih (practice and the variants for secured skills), Formula, Saya (progress, badges, coming reviews,
the choice of Cikgu, a summary for the teacher, the counts file).

A session of about 10 minutes: Ulang kaji (about 4 minutes: a fallen skill's Mula item first, remedy items,
then at most 4 due skills, mixed), Sambung (the next rung of the current skill until the budget is spent), one
variant, then Rehat. The budget is checked only between activities, so no item is cut short; "5 minit lagi"
adds five minutes.

Ladder per skill: R0 Contoh berlangkah (worked example) → R1 Mula (faded example, backward fading) → R2 Biasa →
R3a Gaya SPM Kertas 1. Secured today ("Dikuasai", the pack's `mastery.secured_today.name`) after 3 first-try,
unhinted R2 answers in a row (5 for the choice-only skills); then one R3a item, and reviews start that day; two
later reviews on different days, an R3a among them, make the skill "Mahir" (`mastery.mastered.name`). Hints come
on demand, one level at least 5 seconds after the last; the bottom-out step appears only after a genuine attempt.
A hinted, retried or bottom-out answer never counts and has no XP penalty. A known misconception (the author's
decision B5, 21 Dec 2026) gets its own sentence, then the step where that error happens written in full with the
item's numbers, then the answer; the item ends without a retry and does not count, and in a ladder a similar
item (same family and rung, new seed) follows at once. An unknown error gets the first hint and one retry; after
the retry, the full worked solution.

Each skill's first worked example is the simplest of 40 draws of its family (the pack's `simpleOk` kind, smallest
numbers), whatever the plan says. "Kenapa?" prompts (content v0.4.1): on a worked example whose family a plan marks
`explain`, one step shows its maths and asks why it is right, with three rules from the pack's principles (one
right, two true but beside the point). The step's explanation stays hidden until the pupil taps a reason; then it
shows, with the misconception sentence if a wrong reason names one. The same prompt follows the bottom-out line of
a Biasa item where the pack gives one. One tap, never scored, never a reason to hold the pupil back; only the
counts are kept on the device.

Gaya SPM uses the exam layout: the Malay stem with the English beneath, options and marks in both languages (the
pack's provisional exception to one language per screen). A multi-part Paper 2 item (Latih R3b for f10, f12a and
f12c) opens one part at a time: Semak marks the part, then its confirmed answer opens the next. A part done on
paper (the sketch) is self-marked: the pupil ticks the marked lines against the expected sketch. A part that is
right earns all its marks; otherwise the right check lines earn theirs and the pupil may claim the other marked
lines.

Tanya Cikgu (decision D5; offline in the pilot, since GURU-AI for Math comes after the trial, E1): a Tanya button
at the top of every task opens a sheet with where the pupil came from, "Luar talian", and up to three ready
questions: what to remember from the card (its notes), which rules are used (the family's principles) and the
common slips (its misconceptions: name, what the pupil does, the general feedback), or the skill's glossary terms
when one of those is missing. A typed question is matched by its words against the same texts in both languages;
the best three are shown, or Cikgu says nothing was found and suggests a Maths word or the teacher. Tanya is given
the skill and family, never the item, so no number, hint, step or answer of the question on screen reaches it.
In one-try work (Semak Asas and check items, reviews, relearning, Gaya SPM) Tanya opens once the item is answered;
elsewhere it opens at any time, and a note read before the first attempt counts as help, as a hint does, so that
item does not count towards Dikuasai (P19, decided by the author on 25 Dec 2026).

Badges (the author's decision B3, option A; P18): thirteen, for evidence of learning only, each earned once with
its date and kept when a skill later falls back. Asas sedia: every prerequisite check done, right at once or after
Baiki. Kad 1 to 4 Dikuasai and Bab 1 Dikuasai: every skill of the card or chapter secured at least once. Kad 1 to 4
Mahir and Bab 1 Mahir: every skill of it Mahir at the same time. Ingat semula: a review right on the first try, on
a later day than the day its skill was secured. Belajar dari silap: after a known misconception, the similar item
right on the first try. Badges give no XP, and none is for speed, item counts, daily streaks or rank. Saya shows
the badges earned, the next two to aim for and all thirteen with their rules; Rehat lists the session's new ones,
and a new badge shows a short message. The rules read the pack's cards, skills and prerequisites; the pack has no
badge field.

Cikgu (the author's decisions D3, D4 and D9 of 21 Dec 2026): the character of JEJAK Sejarah, female by default and
male by choice (Saya in Murid, the set-up screen in Kelas), in JEJAK's own pictures until Math poses exist (D4).
Fifteen of JEJAK's twenty pictures are used. Both reading poses (a "HISTORY" book, and an ornate book that can
look like a mushaf), the male whiteboard with Sejarah monuments and both card poses are left out, so the male set has no prayer pose and waves or claps in its place.
Murid: Cikgu points to today's work on Utama and claps once the chapter is done; a thumbs-up face beside a right
answer and a thinking face beside a wrong one or a misconception; at the day's first session "Bismillah. Jom
mula." (Malay only, the doa pose); at Rehat she claps ("Syabas!"), or, when the day's work is done, the doa pose
with "Alhamdulillah." ("All done." in English). Kelas (D9): neutral poses only, and only on the segment cards
(Ulang thinking, Ajar pointing, Latih writing, Semak one finger up) and the end screen (clapping); no religious
phrase on the projector. The pictures are decorative (empty alt): the text beside them carries the meaning.

## 4. Kelas (projector)

Set-up screen: card, lesson, set code, class size (teams of four from it), team score on or off, Cikgu on screen
(perempuan or lelaki), the plan table, the print link, and each team's count of new team records so far. Then the lesson's screens in the plan's order, segment by segment, with a segment card between
segments showing the advisory minutes.

Every item screen shows the question first; parts are revealed by the teacher (Right or Space). Semua Jawab:
everyone commits before the reveal. Kira Kelas: the teacher enters how many chose each option and the screen
shows the misconception behind each wrong one. Decision points: d1 after Semak Asas (more than 1 in 3 still wrong
after the second attempt → a 5-minute Baiki), d2 after Engsel (fewer than 4 in 5 right → another worked example
and a second hinge), d3 after Biasa (a misconception on many boards → solve it together), d4 after Tiket Keluar
(pupils wrong on the exit ticket → that skill goes into the next lesson's Ulang). The teacher always decides; the screen only shows the
count against the threshold.

On a worked example with a "Kenapa?" prompt, the screen shows the step's maths and three reasons; pairs write A, B
or C on a mini whiteboard (Kira Kelas may tally them), and the next reveal shows the right reason and the
explanation. A multi-part Paper 2 item keeps the stem and figure on the left and one part at a time on the right:
each reveal gives the part's answer and mark scheme, then the next part with the confirmed answer. The Gaya SPM K2
screen uses the exam layout; R3a items in Engsel, Pasukan, Campur and the exit ticket stay in one language, to
keep the reading load low at projector size.

Team score (when on): on each Pasukan item the teacher taps how many members of each team are right (S). The end
screen shows each team's percentage, in team order, beside the same team's score from its last lesson, with
"Rekod baharu pasukan" and the team's count of records (kali ke-n) when it beats it (P9, P18). No ranking, no
speed bonus.

Projector rules: no scrolling before a reveal; long screens shrink to fit; main text is sized for the back row;
keyboard and clicker keys only.

## 5. Cetak (print)

From the same set code as the projector: the Biasa worksheet, the Paper 2 item with working space and marks, the
exit slips (two per A4 page, with a confidence scale), and the teacher's key for every item of the lesson in screen
order, including Semak Asas second attempts and items carried from the last exit ticket on that laptop. The Paper 2
page uses the exam layout, with working space in proportion to each part's marks (80 mm for a sketch); the key
gives each part's answer and marked lines, and the right reason of each "Kenapa?" prompt.

## 6. Data, privacy and offline

Pupils are under 18: no account, no name, no AI, no analytics, no network request. Murid progress and badges stay in
the pupil's browser; Kelas keeps only class-level counts, with each team's last score and record count, on the
teacher's laptop. Tanya Cikgu keeps nothing the pupil types and sends nothing. Exports are counts only and happen
only when a person chooses. The service worker caches every file, so both players work offline after the first
visit.

## 7. Look and controls

House style from JEJAK Sejarah: Poppins headings, Inter text, STIX Two Text for equations, teal accent, 16 px
radius, light first with a dark theme. Settings buttons follow the author's standard (language, theme, text
size AA with four steps, screen guide). Nothing depends on dragging, timing or colour alone: sliders have − and +
buttons, answers come from a per-question keypad or number chips, and every formula has a plain-text label. Graph
labels are placed together so that none covers another label, a point or the edge of the figure, and they keep
clear of the curve where they can.

## 8. Not built in this pilot

Catalogue module types that no pilot plan uses (for example Konteks Sepunya and Cabaran); Form 5 content; the
GURU-AI tutor (Tanya Cikgu online: a separate thread, after the pilot trial, with its own Worker entry, E1; switched
on by a parent PIN on each device, D6); Math poses for Cikgu (only if the author supplies a character sheet, D4);
any sharing or syncing between devices.
