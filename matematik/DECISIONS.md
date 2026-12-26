# Decisions · JEJAK Matematik

The owner's decisions come first. The second table lists choices the builder (an AI assistant) made while
building the pilot, between 7 and 14 Dec 2026, and Form 4 Chapter 2, between 14 and 23 Dec 2026, and the brief for the players on 25 Dec 2026; each stands
until the owner confirms or changes it.

## The owner's decisions

| Date | Decision | Why |
| --- | --- | --- |
| 7 Dec 2026 | A new product for SPM Mathematics (1449), separate from JEJAK Sejarah: "repo jejak tu stakat ni utk SEJARAH SPM.. yg ini saya nak buat MATEMATIK SPM". | The handover note of 7 Dec 2026 (planning since 23 Nov 2026). |
| 7 Dec 2026 | Place: the folder `matematik/` inside `RazinUTM/jejak`, not a new repository. | One address for the JEJAK family; the two apps share no code. |
| 7 Dec 2026 | Name: JEJAK Matematik. | Same family name as the Sejarah app. |
| 7 Dec 2026 | Owner: the author with UTM. Copyright line "Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia"; the Dr RJ avatar fronts the guide; breadcrumbs lead back to "For My Students". | The owner's standing rule for work made in the course of employment (Copyright Act 1987 s.26(2)). |
| 7 Dec 2026 | Pilot: Form 4 Chapter 1, Quadratic Functions and Equations in One Variable, end to end before any other chapter. | First chapter of the school year and a clear Explorer; one finished chapter can be tested, 18 shells cannot. |
| 7 Dec 2026 (handover) | Scripted guide only, no AI chat; no login, no names, nothing stored outside the browser. | The pupils are under 18. |
| 7 Dec 2026 (handover) | Nothing is copied from the textbooks or from examination papers; questions come from generators. | The textbooks are © Kementerian Pendidikan Malaysia, all rights reserved. |
| 7 Dec 2026 (handover) | K/N/P marks stay "unverified" until an experienced SPM teacher has checked them. | A wrong marking scheme misleads pupils. |
| 14 Dec 2026 | Carry on: "update saya status terkini dan teruskan lagi". | The builder read this as the next chapter in teaching order (handover §7, Phase 3); see the builder's choices of 21 Dec 2026. |
| 25 Dec 2026 | Form 4 Chapter 2 goes to the Kelas and Murid players as a brief for the players' content thread, not as a port of this branch: "Brief Bab 2". This branch stays as the archive of the tabbed site and is not merged into `main`. | `main` replaced the tabbed pages with the players (decision A2 of 21 Dec 2026, in `matematik/app/DECISIONS.md` on `main`); a merge would conflict in 22 files and undo A2. |
| 26 Dec 2026 | Q1 and Q2 of `BRIEF_T4B02.md`, as the brief recommends: "Setuju Q1 Q2". Q1: Chapter 2 is authored now, and its engine work (G1 and G6, then G5 and G7) is built on a branch and merged after the Chapter 1 trial. Q2: files carried from this branch take the personal holder line of A4 on `main` once A4's basis sentence is recorded, with a provenance line naming this branch and commit 1dbbf01. Q3 to Q13 stay open. | Authoring touches no player file, and the trial runs on unchanged code (brief §2, Q1). The holder line follows A4; its basis (work made outside the author's UTM duties, Copyright Act 1987 s.26(2)) is the owner's to record (brief §2, Q2). |

Still open from the handover: whether there is an SPM teacher to verify the marks and try the pilot in a
class.

## The builder's choices, to be confirmed

| Date | Choice | Why | What changes if the owner says otherwise |
| --- | --- | --- | --- |
| 7 Dec 2026 | **Malay mathematical terms follow KSSM usage** (punca, pekali, pemalar, paksi simetri, pintasan-y, titik minimum, pemfaktoran, bentuk am). Product words stay in English (Explorer, Slides). The glossary gives both. | Pupils in the Malay stream meet these words in the paper. This departs from the rule for the owner's university pages, where technical terms stay in English. | The Malay strings in `content_t4b01.py`, `deck_t4b01.py`, the generators and the Explorer are rewritten; no code changes. |
| 7 Dec 2026 | Malay is shown first; EN is one click away and the choice is remembered. | The primary user teaches in a national school. | One word in `build_chapter.py` (`lang`). |
| 7 Dec 2026 | The header keeps the owner's UTM email address, as on the owner's other pages. The Feedback tab says it is for teachers and parents; it asks pupils for nothing. | The template promises that the author can be reached. | Remove `CONTACT` from `sitelib.py`, or point it elsewhere. |
| 7 Dec 2026 | Fonts are in the repository (IBM Plex Sans, Source Serif 4, JetBrains Mono; OFL-1.1). The university pages load them from a font service. | A page for pupils should make no request to a third party, and must work on poor Wi-Fi. | None needed. |
| 7 Dec 2026 | `shared/rz-share.js` is the owner's QR module 1.0 with one change: the site's name and address come from `window.RZ_SHARE`. | The original is written for My_Lectures addresses. | Offer the change to the source of record; then this copy is a plain copy again. |
| 7 Dec 2026 | The notes give the axis of symmetry as x = −b/(2a), and also as the midpoint of the two roots. | It is the quickest route to the turning point and is used in the sketching steps. | If a teacher says Form 4 pupils should not quote it, §3 and §6 keep only the midpoint method, and B2, B3 and B7 are reworded. |
| 7 Dec 2026 | The AI model is named in the commit trailers only (`Assisted-by:`), not in the files. | The files outlive the session; the commit is the record of who helped with what. | `AI_USAGE.md` gets a model column. |
| 7 Dec 2026 | Set code: seed = FNV-1a of `CODE` + chapter + exercise id; codes are 1–10 letters and digits, case ignored. While a code is on, "New numbers" is hidden; applying or clearing a code clears the Part B answers. | Same numbers for the whole class with no server and no account. A code is not a secret and identifies nobody. | Changing the hash changes every published worksheet: do it only before a class has used a code. |
| 7 Dec 2026 | Marks are "suggested, unverified": Part A 6 × 1, Part B 30, Part C 2, 38 in all; pace 1.5 minutes a mark, target 60 minutes. | Gives the timer something to compare with; the figures are placeholders for a teacher's judgement. | Numbers in `t4b01.js` and `content_t4b01.py`. |
| 7 Dec 2026 | The Feedback tab collects nothing. It offers an email link for teachers and parents and lists what is not yet verified. | A form would be an endpoint that stores what children write. | A form may be added for teachers only, off the pupil pages. |
| 7 Dec 2026 | The slides are also inlined in the chapter page (`<template id="svdeck">`), besides `slides/deck.html`. | A page opened from a file cannot fetch the deck. | Costs about 95 KB a page. |
| 7 Dec 2026 | The home page has no export or import of progress yet. | A backup file is a new place where a pupil's record lives; it needs the owner's decision. | Add the template's export/import to `build_home.py`. |
| 7 Dec 2026 | The Explorer's source is `src/labs/quad.html`; the build injects the task texts from `LAB_TASKS` in the content file, and the notes boxes read the same texts. A task is ticked only by what the pupil does with the controls. | One source for the task text; a preset button must not tick a task for the pupil. | None. |
| 7 Dec 2026 | Wording "no real root / tiada punca nyata" when the graph does not meet the x-axis. | Correct, and leaves room for what Form 5 Additional Mathematics says later. | One string in the notes, the generators and the Explorer. |
| 7 Dec 2026 | Storage keys: `jejakmat-prefs`, `jejakmat-<chapter>-v1`, `jejakmat-lab-<id>`, `jejakmat-home-v1`. | Cannot collide with the Sejarah app on the same address, which uses IndexedDB (`jejak`) and keys that start with `jejak.` (checked in its `app.js`). | A rename loses the progress pupils have stored. |
| 14 Dec 2026 | The guide's text flows round the avatar: a float of the avatar's size sits at the bottom-right corner of the bubble and `guide.js` sets the height of the spacer above it. | With CSS alone (a percentage height inside a flex item) the text spilled out of the bubble on a phone when a hint was open. | None. |
| 14 Dec 2026 | The root `sw.js` of the Sejarah app leaves every request under `matematik/` alone. | Its cache-first rule would otherwise keep serving the first copy of a Matematik page for good. | One line in `sw.js`; the Sejarah app is unchanged otherwise. |
| 14 Dec 2026 | Intermediate build output (`src/eq/out`, `src/figs/out`) is not committed; the built pages are. | GitHub Pages serves the built pages; the intermediates are written again by `build.sh`. | Remove the two lines from `.gitignore`. |
| 21 Dec 2026 | **Form 4 Chapter 2 was built before the class trial**, in teaching order. The template is therefore not frozen. | The handover says "stay one chapter ahead of the class"; no teacher was available for Phase 2. | Whatever the trial changes in the shell must be applied to both chapters. |
| 21 Dec 2026 | Chapter 2 was reviewed by AI reviewers who tried to break it: 89 findings (2 blocker, 23 major, 45 minor, 19 nit) in maths, generators, Malay, compliance, use and teaching. 84 were fixed, 2 rejected (below), 1 kept by decision (U8, below), and 2 fixed in part (the Explorer frame's name, fixed on 23 Dec; the Explorer view's heading levels, left as in the template). | A second reader catches what the writer cannot; the findings and their evidence were checked before anything was changed. | None: it adds to, and does not replace, the author's and a teacher's review. |
| 21 Dec 2026 | **How a numeral is read** (Chapter 2): the digits with or without the field's own base (`1015`, `1015₆`, `1015_6`, `1015(6)`, `1015 asas 6`). Refused, with the reason: a digit too big for the base ("6 bukan digit dalam asas 6"), another base written after it, a sign, a point or a fraction. Whole-number fields accept commas between thousands (`2,193`); place-value fields accept a power (`6^2`, `6**2`, `6²`); "k = 4" is read as 4; full-width digits are read. Chapter 1's fields are read as before. | The first draft marked `6²` wrong although its own hint wrote "6²", and read `2,193` as 2.193. A refusal that names the digit teaches; a silent "wrong" does not. | The flags `base`, `int` and `pow` on a field in `t4b02.js`, read by `readField()` in `course.js`. |
| 21 Dec 2026 | Answer fields keep the text keyboard (`inputmode="text"`), not the numeric keypad (review finding U8, not taken). | A numeric keypad has no `_`, `^` or letters, and on an iPhone no comma or space: it could not type `1015_6`, `6^2` or `2,193`, which the checker accepts. | `inputmode` in `course.js`; then the accepted forms shrink to digits only. |
| 21 Dec 2026 | Figures of Chapter 2 have a narrow drawing for phones (`<name>-narrow`, shown at 600 px and below); Chapter 1 keeps its rule that a wide figure scrolls sideways. | On a phone the wide drawings shrank until the results ("= 32") could not be read. | Chapter 1's three wide figures can get the same treatment, one drawing each in `figs_t4b01.py`. |
| 21 Dec 2026 | Accessible names: every figure is named in the page's language; numerals are read digit by digit with their base ("1 0 1 5 base six"); a numeral's subscript holds a visually hidden word (" base " / " asas "). | A screen reader said "10156" for 1015₆, which is another number. | The hidden word is in `sub()` of `t4b02.js` and `N()` of `content_t4b02.py`. |
| 21 Dec 2026 | Explorer tasks of Chapter 2 use numbers for which the usual wrong method gives a wrong answer: 44 → 101100₂ (read downward it gives 1101₂ = 13) and 1011100₂ → 134₈ (grouped from the left it gives 560₈ = 368). The notes keep 45 → 101101₂ → 55₈ as their worked example. | The first draft used palindromes, which give the right answer by the wrong method. | The task texts in `LAB_TASKS` and the milestones in `bases.html`. |
| 21 Dec 2026 | Part A of Chapter 2 has four options, A to D, each wrong option a named mistake. Chapter 1 keeps three. | SPM Paper 1 has four options. | Chapter 1's Part A can be given a fourth option. |
| 21 Dec 2026 | Performance levels (TP) are labelled "suggested, unverified" wherever they appear; the can-do levels of Chapter 2 follow the Part B items that practise them (B1 TP2, B2–B6 TP3, B7 TP4, B8 TP5). | A TP is a teacher's judgement, like a mark. | The `tp` of each generator and the `TP()` calls in the content file. |
| 21 Dec 2026 | The in-class plan of Chapter 2 fits one lesson of about 65 minutes (slides 1–8, Explorer tab 1, B1 and B3 with a set code, the exit question); slides 9–11 and B6–B8 go to the next lesson or after class. | The first plan needed about two lessons. | `INCLASS` in `content_t4b02.py`. |
| 21 Dec 2026 | Every page carries `<meta name="robots" content="noindex">` while the site is a draft. | Draft marks and unverified TP levels should not be found by search engines before the release. | Remove `NOINDEX` in `sitelib.py` and the line in the two Explorer sources at the release. |
| 21 Dec 2026 | Rejected finding C3: the Stack Overflow address in `shared/rz-share.js` stays. | It is a comment inside the vendored qrcode-generator (MIT, Kazuhiko Arase), recorded in `THIRD_PARTY_LICENSES.md`; the module is the owner's and copies are not edited. | None. |
| 21 Dec 2026 | Rejected finding C6: the "Adapted from" headers stay. | They name the owner's own template, truthfully. | None. |
| 21 Dec 2026 | `shared/course.js` now differs from the template it was adapted from: the download block written for the template's hosted-artifact form is removed (it was dead code here), lab messages are taken only from the page's own Explorer frame or the tab it opened, and the flagged answer reader is added. | The page runs only on GitHub Pages or from a file; a message from any other window must not tick a task. | Offer the changes to the template's source of record. |
| 21 Dec 2026 | `LICENSE.md` states that an Explorer page is code (MIT) holding content (its task texts, CC BY-NC-SA 4.0), and the Explorer's first comment says the same. | The task texts are written into the Explorer by the build. | None. |
| 23 Dec 2026 | Search snippets show a numeral's base as a subscript character (`1011100₂`, not `10111002`), label the options of a Part A item `(a)` to `(d)`, and leave out the feedback of a question, which is hidden until it is answered and explains the answer. The Explorer frame is named in the page's language. | Found in the final check of Chapter 2; the feedback leak was also in Chapter 1. | `biText()` in `course.js`; `name_ms` of `PART["lab"]`. |
| 25 Dec 2026 | The brief `BRIEF_T4B02.md` recommends an answer to each of its 13 questions (Q1 to Q13, its §2); the pack it describes follows those answers until the owner decides. Its line citations are pinned to commits 1dbbf01 (this branch) and 1819cbd (`main`). | The players' content thread needs an answer to start; Q1 (timing) and Q2 (the holder line of anything carried from this branch) come first. | §2 of the brief says, for each question, which sections change. |
| 26 Dec 2026 | Q2's rule covers the brief's own strings: `BRIEF_T4B02.md` is a file of this branch, under its `LICENSE.md`, so its strings reach `main` with the A4 line only once A4's basis sentence is recorded. Drafts in `content-design/`, which is kept outside the players, may be written before that. | Q2 asks which holder line files carried from this branch take, and the brief became one of them on 25 Dec 2026. | The owner may rule that the brief's strings are new for `main` and take the A4 line at once; the brief's §1, §2 and §11.2 then change. |

## Malay wording (audit of 14 Dec 2026)

Audience: school pupils and their teachers. Register: formal-neutral, *anda*; the guide speaks as
*saya* and *kita*. The whole Malay text was read once by the AI assistant against the owner's Malay
style rules; about a hundred strings were changed. **DBP's PRPM could not be reached from the build
session, so no spelling or term below was checked against it**; a person still has to read the text.

| English | Malay used | Note |
| --- | --- | --- |
| root, coefficient, constant, variable, unknown | punca, pekali, pemalar, pemboleh ubah, anu | KSSM usage |
| general form, factorisation, expand, factorise | bentuk am, pemfaktoran, kembangkan, faktorkan | KSSM usage |
| axis of symmetry, y-intercept, x-intercept | paksi simetri, pintasan-y, pintasan-x | KSSM usage |
| maximum / minimum / turning point | titik maksimum / titik minimum / titik pusingan | KSSM usage |
| many-to-one relation | hubungan banyak kepada satu | KSSM usage |
| vertical / horizontal line, origin | garis mencancang / garis mengufuk, asalan | KSSM usage |
| no real root | tiada punca nyata | the builder's choice (see above) |
| zero-product rule | petua hasil darab sifar | descriptive; no fixed KSSM name known to the builder |
| Explorer, Slides | Explorer, Slides | product words, kept in English |
| set code | kod set | product word |
| quick check · not graded | Semak pantas · tiada markah | "bergred" avoided |
| can-do checklist | senarai semak kendiri | "boleh-buat" avoided |
| hint ladder | petunjuk berperingkat | |
| ticks itself | ditandakan secara automatik | "ditanda sendiri" was ambiguous |
| untick | buang tanda | "nyahtanda" avoided |
| slider | not named: "seret a", "mengubah sebarang nilai" | gelangsar / gelongsor not settled without PRPM |
| tour (screen guide) | lawatan berpandu | the university pages keep "tour" |
| scripted guide | mengikut skrip yang tetap; bukan ruang sembang | |
| question generator | penjana soalan | |
| performance level, learning standard, content standard | tahap penguasaan (TP), standard pembelajaran (SP), standard kandungan (SK) | DSKP usage |

### Chapter 2 (Number Bases), 21 Dec 2026

Same audience, register and caveat: drafted and reviewed by AI, not checked against PRPM, not yet read by a
person.

| English | Malay used | Note |
| --- | --- | --- |
| number base, numeral, digit | asas nombor, angka, digit | KSSM usage; *angka* is the written form, *digit* one symbol of it |
| place value, digit value, number value | nilai tempat, nilai digit, nilai nombor | KSSM usage |
| collection process | proses pengumpulan | KSSM usage |
| repeated division, remainder, quotient | pembahagian berulang, baki, hasil bahagi | KSSM usage |
| regroup (carry, borrow) | mengumpul semula; "1 dikumpul semula" | one verb for both directions, as in KSSM |
| column form | bentuk lazim | KSSM usage |
| expanded form | bentuk cerakinan | introduced once, as the name of the sum of the digit values, with a glossary entry |
| group the digits in threes / in twos | kumpulkan tiga-tiga digit / dua-dua digit | word order of the distributive numeral fixed everywhere |
| ones place | sa (*lajur sa*, *tempat sa*) | KSSM usage; the fives and twenty-fives columns are *lajur lima*, *lajur dua puluh lima* |
| unit block, rod, flat, cube | unit, batang, kepingan, kubus | the Explorer's blocks; *unit* is the block, *sa* the place |
| from 0 to 7 (a range) | dari 0 hingga 7 | one form for every range |
| digit by digit; "four three base five" | digit demi digit; "empat tiga asas lima" | how a numeral is read aloud, never "empat puluh tiga" |
