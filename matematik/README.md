# JEJAK Matematik SPM

Bilingual (BM/EN) KSSM Mathematics SPM (1449) practice for Form 4 and Form 5. The pilot covers Form 4 Chapter 1
(Quadratic Functions and Equations in One Variable).

| Path | What it is |
| --- | --- |
| `index.html` | the opening page: links to the two players |
| `app/` | the players, built from one content pack: **Kelas** (`app/kelas.html`, projector, a teacher-led 40-minute lesson with team scores and printed sheets) and **Murid** (`app/index.html`, phone, a pupil's 10-minute session with spaced reviews, Cikgu and an offline Tanya button). Their README, design, decisions, AI-use record, licences and tests are in that folder. |
| `t4/bab-01/`, `t4/bab-01/slides/deck.html`, `labs/quad.html` | small pages that send old links and QR codes on to the players |

**Status: draft pilot, not released.** The author reviews the content first; no SPM teacher has reviewed it, and
neither player has been tried in a class or by a pupil. See `app/README.md` and `app/RELEASE_CHECK.md`.

The players replaced the earlier tabbed page of this folder (one chapter page with eight tabs and the Dr RJ guide,
a course home, slides and the quadratic lab) on the author's decision A2 of 21 Dec 2026. That page, its build in
`src/` and its records are in the git history before that change.

Licence: code MIT, content CC BY-NC-SA 4.0 (`app/LICENSE`, `app/content/LICENSE.md`).
Copyright (c) 2026 Ahmad Razin Zainal Abidin.

The players share no files with the JEJAK Sejarah app at the root of this repository: `app/js/lib/engine.js` is a
copy of its `engine.js`, and the 15 Cikgu pictures in `app/img/` are unchanged copies of its `img/cikgu-*.webp`
(the author's own art; decisions D3, D4 and D9 of 21 Dec 2026). Each app has its own service worker: the players' caches are named `mspm-…`, Sejarah's
`jejak-…`, and each deletes only its own old caches.
