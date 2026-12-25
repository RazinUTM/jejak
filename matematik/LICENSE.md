# Licence · JEJAK Matematik

Copyright © 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia. The short notice at the
foot of every page refers to this file.

JEJAK Matematik is an independent learning resource that follows the KSSM Mathematics syllabus (SPM
subject code 1449). It is not published, reviewed or endorsed by Kementerian Pendidikan Malaysia or
Lembaga Peperiksaan.

## Content

The notes, slides, worked examples, exercises and the questions their generators produce, the task
texts of the Explorers, the glossary, the guide's script, the figures and the brief `BRIEF_T4B02.md` in this folder are licensed,
except where stated otherwise, under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0
International licence (CC BY-NC-SA 4.0): <https://creativecommons.org/licenses/by-nc-sa/4.0/>.

You may share and adapt the material for non-commercial teaching and learning, provided that you
credit "JEJAK Matematik, Ahmad Razin Zainal Abidin, Universiti Teknologi Malaysia", link to this
licence, say what you changed, and distribute your adaptation under the same licence.

In the source, the content files carry `SPDX-License-Identifier: CC-BY-NC-SA-4.0`
(`src/tools/content_*.py`, `src/tools/deck_*.py`). A page built from them (the home page, a chapter
page, its slides) holds both content and code, and says so in its first comment. The Explorers are
set out under Code below.

### Exception: the avatar

The illustrated portrait in `shared/avatar/` ("Dr RJ", Dr Razin Junior), wherever it appears on the
pages, is a likeness of Ahmad Razin Zainal Abidin. All rights reserved: it is not covered by the
CC BY-NC-SA licence above and may not be reused, adapted or used to front another product.

### What is not in this folder

- The KSSM Mathematics textbooks (Form 4, Sasbadi 2019; Form 5, Penerbitan Pelangi 2020) are
  © Kementerian Pendidikan Malaysia. They were used as a reference for scope and sequence only. No
  text, worked example, exercise, answer or figure from them is reproduced here.
- No question is taken from an SPM paper or a trial paper. Every question is written for this site or
  produced by a generator in `shared/generators/`.
- The Dokumen Standard Kurikulum dan Pentaksiran (DSKP) is © Kementerian Pendidikan Malaysia. The
  pages cite its codes (for example SP 1.1.3) and paraphrase each learning standard in their own
  words; the paraphrases are marked "unverified" until they are checked against the official document.

## Code

The JavaScript, CSS, Python and shell files (the engine in `shared/`, the generators, the build tools
in `src/tools/`, `src/figs/`, `src/eq/` and the tests in `src/tests/`) are licensed under the MIT
licence: see [`LICENSE`](LICENSE).

The Explorers (`src/labs/*.html`) are code as well, under the MIT licence, as their SPDX headers say.
Their task texts are not: the build writes them in from the chapter's content file (`LAB_TASKS` in
`src/tools/content_*.py`), and they stay under CC BY-NC-SA 4.0 with the rest of the content. A built
Explorer (`labs/*.html`) holds both, and says so in its first comment.

## Third-party material

The fonts (SIL Open Font License 1.1), the QR code generator embedded in `shared/rz-share.js` (MIT)
and the build-time tools keep their own licences: see
[`THIRD_PARTY_LICENSES.md`](THIRD_PARTY_LICENSES.md).

## No warranty for examination use

The suggested marks beside the steps of a model answer (K, N, P) and on the exercises, and the
suggested performance levels (TP), have not yet been checked by an experienced SPM teacher, and are
labelled "unverified" on the pages. Do not treat them as an official marking scheme.
