# JEJAK Matematik

A bilingual (Bahasa Melayu and English) web app for teaching and learning KSSM Mathematics (SPM 1449),
Form 4 and Form 5. Static pages, no login, no pupil data, nothing loaded from another site.

**Status, 14 Dec 2026: a draft pilot.** One chapter is built, Form 4 Chapter 1 (Quadratic Functions and
Equations in One Variable). It has not been reviewed by the author line by line, by an SPM teacher, or
tried in a class. See "Not yet verified" below before showing it to pupils.

It lives in the same repository as JEJAK Sejarah (the files at the root) and shares no code with it.

## What is here

| Page | File | What it does |
| --- | --- | --- |
| Course home | `index.html` | Form 4 and Form 5 chapter lists with progress, notes for teachers, the planned SPM hub |
| Form 4 Chapter 1 | `t4/bab-01/index.html` | eight tabs: Start · Notes · Slides · Examples · Exercises · Explorer · Glossary · Feedback, with the scripted guide (Dr RJ) beside them |
| Slides of the chapter | `t4/bab-01/slides/deck.html` | 12 slides, 1920 × 1080 |
| Quadratic Explorer | `labs/quad.html` | sliders a, b, c; graph, readouts, six tasks; also opens on its own |

For a teacher in class: slides and the Explorer in full screen, a **set code** (for example `4A1`) that
gives the whole class the same generated questions, a timer, a printable worksheet and answer key from
the same code, DSKP learning standards (SP) on every section, and a pencil for writing on the screen.

For a pupil on a phone: short notes with quick checks, examples revealed step by step, exercises with
hints before the solution and new numbers on request, a can-do checklist by performance level (TP), and
progress kept in the browser only.

## Build

Needs Python 3 (standard library only) and Node.js; the first run installs MathJax into `src/eq/`
(build tool only).

```bash
src/tools/build.sh
```

```bash
src/tools/build.sh --pages
```

The first command draws the figures, renders the equations, writes the chapter page, the slides, the
Explorer and the home page, and runs the generator tests. With `--pages` it also runs the browser checks
(Playwright with Chromium must be installed).

The built pages are committed, because GitHub Pages serves them as they are. Never edit a built page:
edit the sources and build again.

| To change | Edit |
| --- | --- |
| Notes, examples, fixed questions, glossary, guide script, DSKP map of Chapter 1 | `src/tools/content_t4b01.py` |
| Slides | `src/tools/deck_t4b01.py` |
| Generated exercises | `shared/generators/t4b01.js` (then `node src/tests/test_generators.js`) |
| Figures | `src/figs/figs_t4b01.py` |
| Explorer | `src/labs/quad.html` (task texts come from `LAB_TASKS` in the content file) |
| Header, footer, guide panel, screen guide | `src/tools/sitelib.py` |
| Behaviour of every page | `shared/course.js`, `shared/course.css`, `shared/guide.js` |

A new chapter needs `content_<id>.py`, `deck_<id>.py`, `figs_<id>.py`, a generator file and, if it has an
Explorer, a file in `src/labs/`; `build.sh` picks up every `content_*.py`.

## Tests

```bash
node src/tests/test_generators.js
```

```bash
node src/tests/check_pages.cjs
```

| Test | Result on 14 Dec 2026 | What it covers |
| --- | --- | --- |
| `test_generators.js` | pass, 1,284,028 assertions | 3,000 seeds for each of the eight exercises: reference answers satisfy the question, wrong answers are rejected, both languages are well formed, frozen seeds give frozen questions |
| `check_pages.cjs` | pass, 268 checks | chapter page, home and Explorer at 1440 px and 390 px, light and dark, BM and EN: no page error, no request to another site, no sideways overflow, buttons 30 × 30; then one walk through progress, the set code, all eight exercises, the worksheet, the Explorer's tasks, the guide, text size, search and routes; storage blocked; opened from a file |

Not tested: Safari and Firefox, a real phone, a real projector, printing on paper, a screen reader, and
whether a question is pitched right for SPM.

## Not yet verified

| Item | Who must check it |
| --- | --- |
| Marks beside the steps (K, N, P) and on the exercises | an experienced SPM teacher |
| DSKP codes and the paraphrased wording of each learning standard | against the official DSKP |
| The Malay text, drafted with AI assistance | the author and a Mathematics teacher |
| The mathematics and its level, section by section | the author |
| Chapter titles in the other language, for the 17 chapters not yet built | against the official editions |
| Use of UTM's name as a holder on a public site | UTM ICC, before release |

Every one of these is labelled on the pages ("unverified" / "belum disahkan").

## Privacy

No login, no names, no analytics, no cookies, no server. Answers and progress are stored in the
browser's `localStorage` under keys that start with `jejakmat-`, and can be erased from the Start tab of
a chapter or from the home page. A set code is a seed for the question generator: it is not a secret and
identifies nobody. The guide follows a fixed script; no AI service is called.

## Sources

The KSSM Mathematics textbooks (Form 4, Sasbadi 2019; Form 5, Penerbitan Pelangi 2020) were a reference
for scope and sequence only and are not in this repository. Nothing is copied from them or from
examination papers: the notes are written from the mathematics, the figures are original SVG, and the
questions are written for this site or produced by the generators.

This is an independent resource. It is not published or endorsed by Kementerian Pendidikan Malaysia.

## Records

[`DESIGN.md`](DESIGN.md) · [`DECISIONS.md`](DECISIONS.md) · [`AI_USAGE.md`](AI_USAGE.md) ·
[`THIRD_PARTY_LICENSES.md`](THIRD_PARTY_LICENSES.md) · [`CITATION.cff`](CITATION.cff)

## Licence

Code: MIT ([`LICENSE`](LICENSE)). Content: CC BY-NC-SA 4.0, with the Dr RJ avatar excepted
([`LICENSE.md`](LICENSE.md)). Copyright © 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi
Malaysia.

## How it was made

Designed and directed by the author; drafted with an AI assistant (Claude, Anthropic) and recorded item
by item in [`AI_USAGE.md`](AI_USAGE.md). The author is responsible for the content.
