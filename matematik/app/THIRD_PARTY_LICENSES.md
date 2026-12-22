# Third-party licences

Runtime: no library. The players load only their own files, the content generated from the pack, and the fonts
below.

| Component | Version | Licence (SPDX) | How used | Obligation / notice | Source |
| --- | --- | --- | --- | --- | --- |
| Inter (font) | @fontsource/inter 5.3.2, latin subset, weights 400, 500, 600 (woff2) | OFL-1.1 | bundled in `fonts/` | keep `fonts/OFL-inter.txt` with the font files; do not sell the fonts on their own | fontsource.org/fonts/inter; github.com/rsms/inter |
| Poppins (font) | @fontsource/poppins 5.3.1, latin subset, weights 500, 600, 700 (woff2) | OFL-1.1 | bundled in `fonts/` | keep `fonts/OFL-poppins.txt` with the font files; do not sell the fonts on their own | fontsource.org/fonts/poppins; github.com/itfoundry/Poppins |
| STIX Two Text (font) | @fontsource/stix-two-text 5.3.1, latin subset, 400, 400 italic, 600 (woff2) | OFL-1.1 | bundled in `fonts/`, for equations | keep `fonts/OFL-stix-two-text.txt` with the font files; do not sell the fonts on their own | fontsource.org/fonts/stix-two-text; github.com/stipub/stixfonts |
| `img/cikgu-*.webp` (15 pictures) | RazinUTM/jejak, main branch at 4f8b617 (byte-identical copies, 22 Dec 2026): 8 female poses (tunjuk, tepuk, bagus, fikir, doa, phone, satu, tulis) and 7 male poses (the same less doa) | MIT | the Cikgu character in both players (decisions D3, D4, D9) | the author's own art, cut for JEJAK from his character sheets (JEJAK's LICENSE: Copyright (c) 2026 Ahmad Razin Zainal Abidin); no further notice | github.com/RazinUTM/jejak |
| `js/lib/engine.js` | RazinUTM/jejak, main branch (byte-identical copy, checked 14 Dec 2026) | MIT | date and level helpers | the author's own code (JEJAK's LICENSE: Copyright (c) 2026 Ahmad Razin Zainal Abidin); no further notice | github.com/RazinUTM/jejak |
| `content/` | content v0.4.1 with the author's decisions, schema id `mspm.pack/0.4` (21 Dec 2026) | `packs.js`, `prereq/families.js`, `t4-b01/families.js`: CC-BY-NC-SA-4.0; `lib/`: MIT | generated from the pack by `tools/build.cjs` | the same project and holder; `content/LICENSE.md` says which licence covers which file | the project's `content-design/` |
| Playwright | 1.63.0 | Apache-2.0 | test tool only (`tests/e2e.cjs`, `tools/icons.cjs`); not distributed | none, not distributed | playwright.dev |
| Google Chrome for Testing | 158 | proprietary (Chromium parts BSD-3-Clause) | external program that runs the browser tests; not distributed | none, not distributed | developer.chrome.com |

The font files are the unmodified files of the Fontsource packages named above (byte-identical, checked 14 Dec 2026).
None of the three fonts declares a Reserved Font Name.
