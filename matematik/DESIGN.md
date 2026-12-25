# Design · JEJAK Matematik

> **Archived, 25 Dec 2026.** This file describes the tabbed site of this archive branch. On `main` the site
> is the Kelas and Murid players (decision A2 of 21 Dec 2026); Form 4 Chapter 2 goes to them as a brief,
> [`BRIEF_T4B02.md`](BRIEF_T4B02.md).

> Drafted by AI from the author's description (the handover note of 7 Dec 2026 and the author's answers of the
> same day) - reviewed and amended by: ___ on ___
>
> Until that line is filled in, read this file as a proposal. Where it describes what was built, it was
> checked against the code on 23 Dec 2026.

## 1. What it is

A bilingual (Bahasa Melayu and English) static web app for teaching and learning KSSM Mathematics (SPM
subject code 1449), Form 4 and Form 5, on the owner's four-region teaching template: header · contents ·
guide panel · footer. One HTML file per chapter, no framework, nothing loaded from another site at run
time.

| Item | Decision | Status |
| --- | --- | --- |
| Subject | Mathematics 1449, not Additional Mathematics | owner, 7 Dec 2026 ("MATEMATIK SPM") |
| Name | JEJAK Matematik | owner, 7 Dec 2026 |
| Place | `matematik/` in the repository `RazinUTM/jejak`, beside the Sejarah app | owner, 7 Dec 2026 |
| Holder | Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia | owner, 7 Dec 2026 |
| Pilot | Form 4 Chapter 1, Quadratic Functions and Equations in One Variable | owner, 7 Dec 2026 |
| Second chapter | Form 4 Chapter 2, Number Bases, drafted before the class trial | builder's choice, 21 Dec 2026, on the owner's "teruskan" and the handover's teaching order |
| Primary user | a teacher in class (PdP), with a projector | assumed in the handover; not yet confirmed |
| Secondary user | a pupil revising on a phone | assumed in the handover; not yet confirmed |
| Languages | BM and EN on every page; Malay shown first | BM/EN from the handover; "Malay first" is the builder's choice |
| Tutor | scripted guide only, no AI chat | fixed: the pupils are under 18 |
| Accounts and data | none; progress lives in the pupil's own browser | fixed |

It shares a repository with JEJAK Sejarah but no code: the Sejarah app is a single-page PWA with its own
engine, and this folder is a set of static pages built by Python scripts.

## 2. Constraints that are not negotiable

1. **Textbook copyright.** The KSSM textbooks are © Kementerian Pendidikan Malaysia. They are a reference
   for scope and sequence only: no text, worked example, exercise, answer or figure is copied, and the same
   holds for SPM and trial papers. Notes are written from the mathematics, figures are drawn as original
   SVG, questions come from generators. The textbook files are never committed (`.gitignore`).
2. **Pupils under 18.** No login, no names, no endpoint that stores or lists pupil data, nothing sent to
   any AI service. Progress is stored in `localStorage` only and is described on the page as the pupil's
   own record, not a gradebook.
3. **Marking conventions.** The K/N/P marks of a model answer must be checked by an experienced SPM
   teacher before release. Until then every mark on the pages carries the label "unverified".
4. **Records from the first commit**, an SPDX header on every source file, commits in the owner's name.

## 3. Known weak points

- **Content, not code, is the bottleneck.** 18 chapters × 7 views × 2 languages. The handover estimates
  3–4 working days per chapter including review. Two chapters do not calibrate that figure: both were
  drafted by an AI assistant, and the cost that matters, the author's and a teacher's review time, has not
  been spent yet.
- **The template is not frozen.** The handover freezes it after the class trial (Phase 2); Chapter 2 was
  built before any trial, so what a trial changes must be applied to both chapters.
- **An AI review is not a human review.** Chapter 2 was checked by AI reviewers who tried to break it (89
  findings, all fixed or decided). That catches wrong arithmetic, contradictions and broken pages; it says
  nothing about whether a Form 4 class understands the notes or whether the marks match SPM practice.
- **SPM examines Form 1 to Form 5.** A Form 4–5 app cannot claim complete SPM preparation. It is
  positioned as "PdP Form 4–5", says so on its home page, and needs a Form 1–3 refresher layer later.
- **Curriculum shelf life.** Kurikulum Persekolahan 2027 starts with Form 1 in 2027 and Form 2 in 2028. By
  extrapolation (not a KPM statement) Form 4 changes around 2030 and Form 5 around 2031.
- **Taxation chapter (Form 5 Chapter 4).** Rates and reliefs change by year of assessment: they must live
  in a data table labelled with the year, never in the notes.
- **No teacher has seen it.** There is no SPM teacher yet to check the marks, the DSKP wording or the Malay,
  or to try it in a class (Phase 2).
- **The Malay was drafted with AI assistance.** It follows KSSM terminology as far as the builder knows it;
  it has not been read by the author or a Mathematics teacher.

## 4. Product concept

**Class mode (teacher, projector)**
- Slides (1920 × 1080, full screen) and a full-screen Explorer.
- A set code: a short code the teacher gives the class, so that everyone gets the same generated
  questions without accounts.
- A timer, and a printable worksheet with an answer key made from the same code.
- Every section, example and exercise tagged with its DSKP learning standard (SP), and the exercises
  with a performance level (TP), for lesson records.
- An annotation toolbar for writing on any screen while teaching (the owner's `annotate.js`).

**Pupil mode (phone)**
- Short notes, examples in answer-scheme form (given · required · steps · check), exercises with a hint
  ladder before the solution, new numbers on request.
- Progress, and a can-do checklist by performance level (TP), stored in the browser only.
- A scripted guide (Dr RJ) that leads through the chapter one step at a time.

**SPM hub (planned, not built)**
- Paper 1 simulator: 40 objective questions, 1 hour 30 minutes, 40 marks.
- Paper 2 drill, 100 marks: Section A 10 questions (40 marks), Section B 5 questions (45 marks),
  Section C 1 of 2 (15 marks). To be confirmed against the official examination format before building.
- Common mistakes per topic.

The exercise generators are the most valuable component: they remove the copying risk, give unlimited
practice and make the set code possible.

## 5. Content map

Chapter titles follow the contents pages of the textbooks; titles in the other language are to be
confirmed against the official editions. Form 4 Chapters 1 and 2 are drafted.

| Form | Ch | Title (EN / BM) | Explorer idea | Status |
| --- | --- | --- | --- | --- |
| 4 | 1 | Quadratic Functions and Equations in One Variable / Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah | sliders a, b, c → shape, axis of symmetry, roots | **pilot, drafted** |
| 4 | 2 | Number Bases / Asas Nombor | blocks grouped in base b; conversion step by step; addition and subtraction in column form | **drafted** |
| 4 | 3 | Logical Reasoning / Penaakulan Logik | converse, inverse, contrapositive builder; argument check | planned |
| 4 | 4 | Operations on Sets / Operasi Set | click Venn regions to shade | planned |
| 4 | 5 | Network in Graph Theory / Rangkaian dalam Teori Graf | draw a graph, sum of degrees, shortest path, tree | planned |
| 4 | 6 | Linear Inequalities in Two Variables / Ketaksamaan Linear dalam Dua Pemboleh Ubah | shade a region, test a point | planned |
| 4 | 7 | Graphs of Motion / Graf Gerakan | moving object tied to both graphs, area under the graph | planned |
| 4 | 8 | Measures of Dispersion for Ungrouped Data / Sukatan Serakan Data Tak Terkumpul | drag data points → range, IQR, variance, box plot | planned |
| 4 | 9 | Probability of Combined Events / Kebarangkalian Peristiwa Bergabung | tree diagram builder, dice and coin simulation | planned |
| 4 | 10 | Consumer Mathematics: Financial Management / Matematik Pengguna: Pengurusan Kewangan | budget planner, cash flow, SMART goals | planned |
| 5 | 1 | Variation / Ubahan | table ↔ graph, find the constant k | planned |
| 5 | 2 | Matrices / Matriks | step-by-step operations, inverse, simultaneous equations | planned |
| 5 | 3 | Consumer Mathematics: Insurance / Matematik Pengguna: Insurans | premium, deductible, co-insurance calculator | planned |
| 5 | 4 | Consumer Mathematics: Taxation / Matematik Pengguna: Percukaian | tax calculator driven by a year-labelled rate table | planned |
| 5 | 5 | Congruency, Enlargement and Combined Transformations / Kekongruenan, Pembesaran dan Gabungan Transformasi | transformation sandbox, scale factor, tessellation | planned |
| 5 | 6 | Ratios and Graphs of Trigonometric Functions / Nisbah dan Graf Fungsi Trigonometri | unit circle ↔ sine, cosine, tangent graphs | planned |
| 5 | 7 | Measures of Dispersion for Grouped Data / Sukatan Serakan Data Terkumpul | histogram, ogive, quartiles, percentiles | planned |
| 5 | 8 | Mathematical Modelling / Pemodelan Matematik | walk through the modelling cycle on one case | planned |

### The pilot chapter against the DSKP

Content standard 1.1, learning standards 1.1.1 to 1.1.8. The codes are from the public DSKP; the wording
on the pages is a paraphrase, checked against a secondary source for 1.1.1 only, and marked
"unverified" for the rest.

| SP | In short | Notes | Examples | Exercises | Explorer |
| --- | --- | --- | --- | --- | --- |
| 1.1.1 | recognise a quadratic expression in one variable | §1 | 1 | A1, B1 | |
| 1.1.2 | a quadratic function as a many-to-one relation | §2 | | A2, B2 | task 1 |
| 1.1.3 | what a, b and c do to the graph | §3 | | A3, A4, B3 | tasks 2–4 |
| 1.1.4 | form a quadratic function or equation from a situation | §4 | 4 | B8 | |
| 1.1.5 | what a root is | §5 | | A5, B6 | tasks 5–6 |
| 1.1.6 | roots by factorisation | §5 | 2 | A6, B4, B5, C1 | |
| 1.1.7 | sketch a graph | §6 | 3 | B7 | |
| 1.1.8 | solve a problem | §6 | 4 | B8 | |

The same map is on the Start tab of the chapter page ("DSKP map"), written by the build from
`DSKP` in `src/tools/content_t4b01.py`.

### Chapter 2 against the DSKP

Content standard 2.1, learning standards 2.1.1 to 2.1.4. The codes are from the public DSKP; the wording on
the pages is a paraphrase from public secondary sources (the official text could not be reached) and is
marked "unverified".

| SP | In short | Notes | Examples | Exercises | Explorer |
| --- | --- | --- | --- | --- | --- |
| 2.1.1 | numerals, place values, digit values and number values, from the collection process | §1, §2 | 1 | A1, A2, B1, B2 | tasks 1–2 (tab 1) |
| 2.1.2 | convert from one base to another by various methods | §3, §4 | 2 | A3, A4, A6, B3, B4, B5, C1 | tasks 3–4 (tab 2) |
| 2.1.3 | add and subtract in the same base | §5 | 3 | A5, B6 | tasks 5–6 (tab 3) |
| 2.1.4 | solve problems involving number bases | §6 | 4 | B7, B8 | |

Written from `DSKP` in `src/tools/content_t4b02.py`. The chapter uses bases 2 to 10 and whole numbers only.

## 6. Architecture

```
matematik/
  index.html                 course home: Form 4 | Form 5 | SPM hub (planned)       [built]
  t4/bab-01/index.html       one page per chapter, eight tabs                        [built: bab-01, bab-02]
  t4/bab-01/slides/deck.html the chapter's slides on their own                       [built: bab-01, bab-02]
  labs/quad.html             Explorer of Chapter 1, also usable on its own           [built]
  labs/bases.html            Explorer of Chapter 2: Blocks · Convert · Add and subtract [built]
  shared/
    course.js  course.css    the engine: tabs, routes, progress, slides, exercises, search, worksheet
    guide.js                 the scripted guide (Dr RJ)
    generators/core.js       seeded random numbers, the set code, number formatting, answer checking
    generators/t4b01.js      the eight generated exercises of Form 4 Chapter 1
    generators/t4b02.js      the eight generated exercises of Form 4 Chapter 2
    annotate.js  rz-share.js teaching toolbar and QR button (the owner's modules)
    fonts/  avatar/
  src/
    tools/   sitelib.py · build_chapter.py · build_home.py · build.sh
             content_t4b0N.py · deck_t4b0N.py   one pair per chapter
    figs/    figlib.py · figs_t4b0N.py          figures as SVG, written by Python
    eq/      eqlib.py · render_eq.js            equations as SVG, rendered by MathJax at build time
    labs/    quad.html · bases.html             sources of the Explorers; the tasks are injected by the build
    tests/   test_generators.js · check_pages.cjs
```

A page is one self-contained HTML file: the engine, the generators, the guide's script, the figures and
the equations are inlined by the build, so the page works from a file, in a hall with poor Wi-Fi, and when
printed. Only the fonts, the avatar images, the slide deck's own copy and the Explorer are separate files.

**Four regions.** Header (breadcrumbs back to "For My Students", contact line, title, search, Short notes,
QR, BM/EN · theme · AA · ⓘ, tab bar with `done/total` badges, progress bar) · contents · guide panel
(below the contents at ≤ 900 px, with a round button that scrolls to it) · footer (course line,
independence statement, privacy statement, licence line).

**Eight views.** Start · Notes · Slides · Examples · Exercises · Explorer · Glossary · Feedback, one
`<section class="view" data-view="…">` each; hash routes `#view` or `#view-anchor`; internal links use
`data-goto="view/anchor"`.

**Bilingual text.** Paired spans `<span class="en">…</span><span class="ms">…</span>`; CSS shows one.
In Malay the mathematical terms follow KSSM usage (punca, pekali, paksi simetri, pemfaktoran): this is a
deliberate departure from the owner's university pages, where technical terms stay in English, because the
pupils sit the paper in the language of their stream. Product words (Explorer, Slides) stay in English.
The glossary gives every term in both languages.

**Equations and figures.** Equations are rendered to SVG at build time, with the LaTeX kept in
`data-tex`. Figures are drawn by Python as SVG with both languages inside, and named for a screen reader in
the page's language. A figure too wide for a phone may have a second, narrow drawing (`<name>-narrow`),
shown at 600 px and below; Chapter 2's six figures have one, Chapter 1's do not yet.

**Numerals in a base.** A numeral is written with its base as a subscript, `1015₆`. Inside the subscript
a visually hidden word (" base " / " asas ") makes a screen reader say "1015 base 6" rather than
"10156"; figures read the digits one by one ("1 0 1 5 base six").

**Exercises.** `EX.specs[id] = { sp, tp, marks, title, gen(rng) → P, text(P), fields[], hints[],
solution(P) }`. A field has a reference value `fn(P)` and a tolerance; answers may be typed as `3`, `-3`,
`0.5`, `0,5` or `3/2`; the two roots of an equation are accepted in either order. A field may carry flags
that change how it is read (Chapter 2): `base(P)` for a numeral, which may be typed with or without its own
base (`1015`, `1015_6`, `1015 asas 6`) and is refused, with the reason, if a digit is too big for the base
or another base is written; `int` for a whole number, which may have commas between thousands (`2,193`);
`pow` for a place value, which may be typed as a power (`6^2`, `6**2`, `6²`). Enter checks; editing a
field clears the old result. Part A is one-try
multiple choice, Part B is generated calculation, Part C is spot-the-error. Before checking, the pupil
says "Sure" or "Not sure", and the summary compares that with the result.

**Set code.** The seed of an exercise is FNV-1a of `CODE | chapter | exercise id`, so a code such as `4A1`
gives every pupil the same numbers in every exercise, with no server. While a code is on, "New numbers" is
hidden. The worksheet and the answer key are made from the same code. Frozen seeds are tested in Node,
and the browser test checks that the page and Node agree.

**Progress.** One versioned `localStorage` key per chapter (`jejakmat-t4b01-v1`, `jejakmat-t4b02-v1`), one
for the preferences of the whole site (`jejakmat-prefs`), one for the home page (`jejakmat-home-v1`), one per
Explorer (`jejakmat-lab-quad`, `jejakmat-lab-bases`); every access in try/catch;
the page works with storage blocked. The progress bar is the mean of six parts: Notes read, Slides seen,
Examples revealed to the end, Exercises answered, Explorer tasks done, can-do checklist rated.

**Explorer.** A stand-alone page with six tasks: in Chapter 1, sliders a, b, c, a graph and readouts; in
Chapter 2, three tabs (blocks grouped in a base, conversion one step at a time with a question before each
step, column addition and subtraction). A task is ticked only by what the pupil does with the controls, and
is reported to the chapter page through the Explorer's own storage key and a message to the parent page;
the page accepts that message only from its own Explorer frame or the tab it opened. A task is chosen so
that the usual wrong method gives a wrong answer (44 → 101100₂, which read the wrong way is 1101₂ = 13). The same six tasks appear in "Try it yourself" boxes in
the notes, each before the Key points of the section it practises; the build fails unless every task is
placed exactly once.

**Guide.** Fixed steps `{id, pose, go, target, text, hint, need}`; a step is done when its `need` is met
by the page's state (for example "section 3 is marked as read"). Go to · Hint · Skip, and a list of all
steps to jump back. It reads the state of the page and writes only its own position: nothing leaves the
browser. Voice: *anda / saya / kita*, courteous, no slang.

## 7. Checks

| Check | Command | What it shows | What it does not show |
| --- | --- | --- | --- |
| Generators | `node src/tests/test_generators.js` (5,389,000 assertions on 23 Dec 2026) | for 3,000 seeds per exercise, both chapters: the reference answers satisfy the question, wrong answers are rejected, texts in both languages are well formed, frozen seeds give frozen questions; in Chapter 2 the keys agree with JavaScript's own base conversion, and each question read back from its text names the numbers and base of its parameters and shows no answer | that a question is well pitched for SPM, or that its marks are right |
| Pages | `node src/tests/check_pages.cjs` (787 checks on 23 Dec 2026) | at 1440 px and 390 px, light and dark, BM and EN, both chapters: no page error, no request to another site, no sideways overflow, buttons 30 × 30, figures and the Explorer frame named in the page's language, narrow figures on a phone; one walk per chapter through progress, set code, every exercise, worksheet, Explorer, guide, text size, search, routes; Chapter 2's typed numerals in every accepted and refused form; storage blocked; opened from a file | how it reads on a real phone or projector, Safari and Firefox, a screen reader, print layout on paper |
| Build | `src/tools/build.sh` | every Explorer task is placed once, every SP is served by a section or an exercise | |

## 8. Phased plan (from the handover)

| Phase | Output | Status |
| --- | --- | --- |
| 0 Setup | folder, records, this file, DSKP mapping of each chapter | done for Chapters 1 and 2; the mapping of the other 16 chapters is open |
| 1 Pilot | one complete chapter plus the shared shell | drafted, awaiting the owner's review |
| 2 Class trial | 1–2 teachers use it, feedback, template frozen | blocked: no teacher yet |
| 3 Scale | Form 4 in teaching order, then Form 5 | started: Form 4 Chapter 2 drafted, ahead of the trial (see §3) |
| 4 SPM hub | simulators, Form 1–3 refresher | not started |
| 5 Release | licence scan, BM audit, ICC clearance | not started |

Chosen approach: pilot one chapter end to end, with its generators, then scale. Rejected: 18 empty shells
first (nothing testable), and a drill bank alone (does not serve classroom teaching).

## 9. Open questions for the owner

1. Is there an SPM teacher to check the marks and try the pilot in a class?
2. Should mathematical terms in the Malay pages follow KSSM usage (as built), or stay in English as on
   the university pages?
3. Should the header carry the owner's UTM email address on a site for school pupils, or a separate
   contact?
4. Is "Malay first" the right default?
5. Should the vertex shortcut x = −b/(2a) stay in the notes? It is standard in the chapter, but a teacher
   should say whether Form 4 pupils are expected to quote it.
6. ICC clearance before the site is made public, since UTM is named as a holder.
7. The performance level (TP) beside each can-do item and exercise is the builder's suggestion: which
   levels does the school use for these items?
8. Should Chapter 1's three wide figures get narrow drawings for phones, as Chapter 2's have?
9. The engine (`shared/course.js`) now differs from the template it was adapted from: no download block,
   lab messages checked by origin, the flagged answer reader. Offer these changes back to the template's
   source of record?
10. Every page carries `noindex` while it is a draft. Remove it at the release (`NOINDEX` in
    `src/tools/sitelib.py`, and the two Explorer sources)?
