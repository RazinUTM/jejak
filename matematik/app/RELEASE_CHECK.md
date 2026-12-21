# Pre-release check, 14 Dec 2026, re-run 15 and 21 Dec 2026 (draft pilot, not released)

Last run 21 Dec 2026 on the `app/` folder (ScanCode over its 59 files) after the changes for the author's decisions of
that day (mastery names from the pack, the feedback after a known misconception, the personal holder line, the
content licence, the item-family files under the content licence) and the content fixes of that evening (ten
misconception texts without fixed example numbers, no internal paths in the pack), the fix that applies a saved
language to the first screen, and the badges of decision B3 (option A, P18; one new file, `js/core/badges.js`):
build cache `mspm-f5c9b05c0f`. Earlier runs: 14 Dec (`mspm-3acaa8a3c7`, then `mspm-b9defc138e`)
15 Dec after content v0.4.1 (`mspm-7388e2c8a6`), and 21 Dec before the badges (`mspm-9adc700141`, then
`mspm-e0456c72c9` with the language fix). The project files copy differs from a local build only by the
provenance metadata that store adds to the icons.

| Gate | Status | Action |
| --- | --- | --- |
| Boundaries (B1–B8) | B4 applies (pupils under 18); the rest none | B4 handled by design: no account, name, AI, analytics or network request; progress stays on the device; exports are counts only and only by a person's choice. No Arabic script in any file (grep for U+0600–06FF, U+0750–077F, U+FB50–FDFF, U+FE70–FEFF, including Quranic marks and harakat: no hits, 21 Dec). |
| Dependency licences | pass | No runtime dependency. Dev only: Playwright 1.63.0, Apache-2.0 (installed metadata). |
| Repo file scan (ScanCode toolkit mini) | pass | 31 files MIT with the holder line "Copyright (c) 2026 Ahmad Razin Zainal Abidin"; `content/packs.js`, `content/prereq/families.js` and `content/t4-b01/families.js` CC-BY-NC-SA-4.0 with the same holder (the content licence, decision A5, and the item-family decision of the same day); 3 OFL-1.1 font licence texts; the other hits are licence names mentioned in the records and in `tools/build.cjs` (which writes the content header and `content/LICENSE.md`). The only other holder string is the 2026-11-02 standing line quoted in `DECISIONS.md`, marked as replaced. URLs: the font projects, the CC licence deed, three research papers cited as misconception evidence inside the pack (links only), and the font CDN in `tools/preview-launcher.html`, which is used only to stage the private preview and is not part of the app. `js/lib/engine.js` has no header: the author's own file from JEJAK (MIT), kept byte-identical. `manifest.webmanifest` is JSON and cannot carry a header. |
| Red-flag grep | pass | Hits are the author's own history ("Ported from the v0.2.0 Explorer tasks" in the generated family file, "adapted from the v0.2.0 build (same author)" in the pack), a misconception name ("Root sign copied from the bracket"), the app's statement that no item is copied from a textbook or SPM paper, and the records. |
| Non-code material | pass (21 Dec) | Fonts OFL-1.1 (unmodified Fontsource files, licence texts kept). Icons drawn for this app. No PDF, image or dataset from others. The two content-pack points of 15 Dec are closed by decision A6: the SP and TP descriptions are now the content team's own short wording with the DSKP codes, and the Lembaga Peperiksaan reports are cited by title and year without links. |
| Accounts and data | n/a | No accounts, no server, no endpoints, no secrets. |
| Records | complete | README, DESIGN (AI-drafted, awaiting the author's review), DECISIONS (the author's 47 choices of 21 Dec; all 18 proposals decided, P18 built), AI_USAGE, THIRD_PARTY_LICENSES, LICENSE (MIT, personal holder), `content/LICENSE.md` (generated), CITATION.cff (valid, cffconvert, schema 1.2.0, no affiliation). Git authorship: commit as the author with the `Assisted-by` trailer. |
| Validation | pass (automated) | Unit 1,144,957 checks and browser 634 checks, 0 failures (21 Dec, badges included). Not yet: the author's review of the content, a teacher's review of the examiner conventions, a think-aloud with pupils, a class trial. |
| Institution | open | Holder line personal by the author's decision A4 (21 Dec 2026). Still the author's to do: record the basis (made outside his UTM duties; the Copyright Act 1987 s.26(2) deems a work made in the course of employment transferred to the employer unless agreed otherwise) in `DECISIONS.md`, and, recommended before a public release, one written query to ICC. Does not block a draft or a trial. |
| Patent triage | none | Teaching software built on published methods (worked examples with fading, spaced review, mastery streaks). |
| Tag + DOI | not yet | Repository decided (A1: `RazinUTM/jejak`, folder `matematik/app/`, by pull request). After release: tag, GitHub release, Zenodo DOI, then add it to README and CITATION.cff. |

Blocking: nothing for a private preview or a trial. Before a public release: the author's review of the code and
the content, his sentence on the basis for the holder line, and ideally the ICC query.
