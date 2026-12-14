# Third-party material · JEJAK Matematik

Checked on 14 Dec 2026 against the licence files and package metadata of the installed versions.
The published pages load nothing from another site: fonts, scripts and figures are all in this folder.

## Shipped with the pages

| Item | Where | Version | Licence | Obligation, and how it is met |
| --- | --- | --- | --- | --- |
| IBM Plex Sans (latin subset, 5 files) | `shared/fonts/ibm-plex-sans-*.woff2` | as published by Fontsource `@fontsource/ibm-plex-sans` 5.3.x, unmodified | SIL Open Font License 1.1 | keep the licence with the fonts: `shared/fonts/OFL-ibm-plex-sans.txt` |
| Source Serif 4 (latin subset, 3 files) | `shared/fonts/source-serif-4-*.woff2` | Fontsource `@fontsource/source-serif-4` 5.3.x, unmodified | SIL Open Font License 1.1 | `shared/fonts/OFL-source-serif-4.txt` |
| JetBrains Mono (latin subset, 3 files) | `shared/fonts/jetbrains-mono-*.woff2` | Fontsource `@fontsource/jetbrains-mono` 5.3.x, unmodified | SIL Open Font License 1.1 | `shared/fonts/OFL-jetbrains-mono.txt` |
| QR Code Generator for JavaScript, Kazuhiko Arase | embedded unmodified between the markers in `shared/rz-share.js`, and so in every built page | `qrcode-generator` 2.0.4, `dist/qrcode.js` | MIT, Copyright (c) 2009 Kazuhiko Arase | copyright and licence notice kept in the file; "QR Code" is a registered trademark of DENSO WAVE INCORPORATED |
| Equation outlines drawn by MathJax | inline SVG in the built pages (glyph paths of the MathJax TeX fonts) | produced by `mathjax-full` 3.2.1 | Apache-2.0 | attribution in this file; MathJax itself is not shipped |

## Build and test tools (not shipped, not in the repository)

Installed by `npm install` in `src/eq/` (see `src/eq/package-lock.json`) or already on the machine.

| Tool | Version | Licence | Use |
| --- | --- | --- | --- |
| mathjax-full | 3.2.1 | Apache-2.0 | renders the LaTeX of the notes to SVG at build time (`src/eq/render_eq.js`) |
| mhchemparser | 4.2.1 | Apache-2.0 | dependency of mathjax-full |
| mj-context-menu | 0.6.1 | Apache-2.0 | dependency of mathjax-full |
| speech-rule-engine | 4.1.5 | Apache-2.0 | dependency of mathjax-full |
| commander | 13.1.0 | MIT | dependency of speech-rule-engine |
| wicked-good-xpath | 1.3.0 | MIT | dependency of speech-rule-engine |
| @xmldom/xmldom | 0.9.12 | MIT | dependency of speech-rule-engine |
| esm | 3.2.25 | MIT | dependency of mathjax-full |
| Node.js | 22.23 | MIT | runs the equation renderer and the tests |
| Python 3 | 3.13 (earlier versions not tested) | PSF-2.0 | runs the build scripts (standard library only) |
| Playwright with Chromium | 1.63.0, as installed on the build machine | Apache-2.0 (Playwright), BSD-3-Clause and others (Chromium) | browser checks in `src/tests/check_pages.cjs` |

## The owner's own earlier work, reused here

These are not third-party: they are by the same author, under the same holders and the MIT licence.
They are listed so that the origin of each file is on record.

| File here | Brought over from | Changes |
| --- | --- | --- |
| `shared/course.js`, `shared/course.css` | `RazinUTM/My_Lectures`, `SEAA4243-FEM/shared/` (7 Dec 2026) | course-specific parts removed (Pyodide panel, code zip); added: class set code, printable worksheet and answer key, DSKP tags, Part A and Part C question types, events for the guide, slides read from the page itself |
| `shared/annotate.js` | `RazinUTM/My_Lectures`, `SEAA4243-FEM/shared/annotate.js` | none (a copy; the source of record stays in My_Lectures) |
| `shared/rz-share.js` | `RazinUTM/My_Lectures`, `SEAA4243-FEM/shared/rz-share.js` 1.0 | one change: the site's name and published address can be set by the page (`window.RZ_SHARE`); to be offered back to the source of record |
| `src/eq/eqlib.py`, `src/eq/render_eq.js` | `RazinUTM/My_Lectures`, `SEAA4243-FEM/src/mj/` | none |
| `src/tools/sitelib.py`, `build_chapter.py`, `build_home.py` | `RazinUTM/My_Lectures`, `SEAA4243-FEM/src/tools/` (`sitelib.py`, `build_part.py`, `build_home.py`) | rewritten for a school chapter page |
| `shared/guide.js` | written for this site, after the scripted activity of `RazinUTM/impak-techpark` (`src/uikit.js`: `createActivity`, `createNarrator`) | new file; no code copied |
| `shared/avatar/*.webp` | the owner's avatar sheet, as used in My_Lectures | none; excepted from the content licence (see `LICENSE.md`) |

## Not used

No textbook page, examination paper, stock image, icon set, analytics script, web font service or CDN.
