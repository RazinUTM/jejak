# AI use record · JEJAK Matematik

The assistant is Claude (Anthropic), used through Claude Code on the web. The model of each session is
named in the `Assisted-by:` trailer of the commits, not in this file. Generative AI is not an author of
this work: the author decides what is built, reviews it and answers for it.

What "review pending" means here: the item was produced in a session the author directed through a
written handover and four decisions, but he has not yet read the result line by line. Nothing in this
folder should be shown to pupils as finished until the "Human review" column says otherwise.

| Item | How it was made | Human review | Checks |
| --- | --- | --- | --- |
| Product concept, constraints, content map, phased plan (`DESIGN.md` §1–5, 8) | Written by the author with AI assistance in a planning conversation (23 Nov – 7 Dec 2026) and carried here from his handover note; `DESIGN.md` itself drafted by AI from that note | author to review and amend (the line at the top of `DESIGN.md`) | sections that describe what was built were checked against the code on 23 Dec 2026 |
| Engine `shared/course.js`, `shared/course.css` | The author's own template engine (My_Lectures, SEAA 4243), itself AI-assisted; adapted by AI for this site: set code, worksheet and answer key, DSKP tags, Part A and Part C, events for the guide, slides read from the page; for Chapter 2 the flagged answer reader (numerals with their base, thousands commas, powers), lab messages checked by origin, search snippets with subscripts | review pending | `src/tests/check_pages.cjs` (787 checks on 23 Dec 2026) |
| `shared/guide.js` (scripted guide) | AI-generated for this site from the template's description of the guide panel; no code copied from `impak-techpark` | review pending | browser test: step advances on the page's state, Go to, Hint, Skip, survives a reload, text stays inside the bubble |
| `shared/generators/core.js`, `shared/generators/t4b01.js` (seeded random numbers, set code, eight exercises) | AI-generated from the mathematics of the chapter; question wording written for this site | review pending; the marks (K, N, P) and their totals need an SPM teacher | `src/tests/test_generators.js`: 3,000 seeds per exercise, 1,284,028 assertions; the reference roots are substituted back into the equation |
| Notes, quick checks, four worked examples, Part A and Part C questions, glossary, short notes, guide script (`src/tools/content_t4b01.py`), in English and Malay | AI-generated from the mathematics and the DSKP learning standards; the textbook was not open and nothing was copied from it | review pending: mathematics, level, wording, and all of the Malay | every SP served by a section or an exercise (build check); the fixed questions (recall, quick checks, Part A, Part C) are not machine-checked |
| Slides (`src/tools/deck_t4b01.py`, 12 slides) | AI-generated from the notes | review pending | each slide rendered and looked at in both languages; no overflow of the 1920 × 1080 canvas |
| Figures (`src/figs/figlib.py`, `figs_t4b01.py`, 7 figures) | AI-generated Python that plots the functions and writes SVG; original drawings | review pending | plotted from the same functions as the text; looked at on the built pages |
| Explorer (`src/labs/quad.html`) | AI-generated | review pending | browser test: the six tasks are reached by slider input and reported to the chapter page |
| Build tools (`src/tools/sitelib.py`, `build_chapter.py`, `build_home.py`, `build.sh`) | Adapted by AI from the author's My_Lectures build scripts | review pending | the build itself; placement checks |
| Form 4 Chapter 2: generators (`shared/generators/t4b02.js`, eight exercises) | AI-generated from the mathematics of number bases; question wording written for this site | review pending; the marks (K, N, P) and the TP levels need an SPM teacher | `test_generators.js`: 3,000 seeds per exercise; keys checked against JavaScript's own base conversion; each question read back from its text |
| Form 4 Chapter 2: notes, quick checks, four worked examples, Part A and Part C, glossary, short notes, guide script (`src/tools/content_t4b02.py`), in English and Malay | AI-generated from the mathematics and the DSKP learning standards; the textbook was not open and nothing was copied from it | review pending: mathematics, level, wording, and all of the Malay | every SP served (build check); the arithmetic of the fixed questions was checked by the AI review below, not by a person |
| Form 4 Chapter 2: slides (`src/tools/deck_t4b02.py`, 12 slides), figures (`src/figs/figs_t4b02.py`, 6 figures, each with a narrow drawing), Explorer (`src/labs/bases.html`) | AI-generated; original drawings | review pending | slides rendered and looked at; the figures assert their own arithmetic when drawn; browser test: the six tasks done with the Explorer's own controls |
| Review of Chapter 2 (21 Dec 2026) | Six AI reviewers, each on one area (mathematics, generators, Malay, compliance, use, teaching), tried to break the chapter and gave evidence for each finding: 89 findings. AI fixers then changed the files in two lanes that touched different files, and a last AI check re-ran each reviewer's evidence (details and decisions in `DECISIONS.md`) | the author has not yet read the findings or the fixes | clean build, all tests pass; screenshots looked at by the AI |
| Tests (`src/tests/test_generators.js`, `check_pages.cjs`) | AI-generated | review pending | run on 23 Dec 2026: all pass (5,389,000 assertions; 787 checks) |
| Malay text throughout | Drafted by AI together with the English, then read once more by AI against the owner's Malay style rules (natural Malay, KSSM terms, *anda / saya / kita*, no slang) | **not yet read by a person**; a Mathematics teacher should check the terms | none beyond that reading; DBP's PRPM could not be reached from the session, so no word was checked against it (see `DECISIONS.md`, "Malay wording") |
| DSKP codes and the paraphrase of each learning standard | Codes from the public DSKP; wording paraphrased by AI, checked against a secondary source for SP 1.1.1 only; for Chapter 2 paraphrased from public secondary sources, the official text not reached | to be checked against the official document | marked "unverified" on the page |
| Records (`README.md`, `LICENSE.md`, `DECISIONS.md`, `THIRD_PARTY_LICENSES.md`, `CITATION.cff`, this file) | Drafted by AI; updated for Chapter 2 on 23 Dec 2026 | author to review | versions and licences read from the installed packages on 14 Dec 2026; no new package since |

## What was not given to the AI

No pupil data exists. The textbook PDFs were not uploaded to the session and are not in the repository.

## What the AI is not used for

The published pages call no AI service. Dr RJ follows a fixed script in each chapter's content file
(`content_t4b01.py`, `content_t4b02.py`).
