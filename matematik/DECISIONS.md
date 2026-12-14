# Decisions · JEJAK Matematik

The owner's decisions come first. The second table lists choices the builder (an AI assistant) made while
building the pilot, between 7 and 14 Dec 2026; each stands until the owner confirms or changes it.

## The owner's decisions

| Date | Decision | Why |
| --- | --- | --- |
| 7 Dec 2026 | A new product for SPM Mathematics (1449), separate from JEJAK Sejarah: "repo jejak tu stakat ni utk SEJARAH SPM.. yg ini saya nak buat MATEMATIK SPM". | The handover note of 7 Dec 2026 (planning since 23 Nov 2026). |
| 7 Dec 2026 | Place: the folder `matematik/` inside `RazinUTM/jejak`, not a new repository. | One address for the JEJAK family; the two apps share no code. |
| 7 Dec 2026 | Name: JEJAK Matematik. | Same family name as the Sejarah app. |
| 7 Dec 2026 | Owner: himself with UTM. Copyright line "Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia"; the Dr RJ avatar fronts the guide; breadcrumbs lead back to "For My Students". | His standing rule for work made in the course of employment (Copyright Act 1987 s.26(2)). |
| 7 Dec 2026 | Pilot: Form 4 Chapter 1, Quadratic Functions and Equations in One Variable, end to end before any other chapter. | First chapter of the school year and a clear Explorer; one finished chapter can be tested, 18 shells cannot. |
| 7 Dec 2026 (handover) | Scripted guide only, no AI chat; no login, no names, nothing stored outside the browser. | The pupils are under 18. |
| 7 Dec 2026 (handover) | Nothing is copied from the textbooks or from examination papers; questions come from generators. | The textbooks are © Kementerian Pendidikan Malaysia, all rights reserved. |
| 7 Dec 2026 (handover) | K/N/P marks stay "unverified" until an experienced SPM teacher has checked them. | A wrong marking scheme misleads pupils. |

Still open from the handover: whether there is an SPM teacher to verify the marks and try the pilot in a
class.

## The builder's choices, to be confirmed

| Date | Choice | Why | What changes if the owner says otherwise |
| --- | --- | --- | --- |
| 7 Dec 2026 | **Malay mathematical terms follow KSSM usage** (punca, pekali, pemalar, paksi simetri, pintasan-y, titik minimum, pemfaktoran, bentuk am). Product words stay in English (Explorer, Slides). The glossary gives both. | Pupils in the Malay stream meet these words in the paper. This departs from the owner's rule for his university pages, where technical terms stay in English. | The Malay strings in `content_t4b01.py`, `deck_t4b01.py`, the generators and the Explorer are rewritten; no code changes. |
| 7 Dec 2026 | Malay is shown first; EN is one click away and the choice is remembered. | The primary user teaches in a national school. | One word in `build_chapter.py` (`lang`). |
| 7 Dec 2026 | The header keeps the owner's UTM email address, as on his other pages. The Feedback tab says it is for teachers and parents; it asks pupils for nothing. | The template promises that the author can be reached. | Remove `CONTACT` from `sitelib.py`, or point it elsewhere. |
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
| 14 Dec 2026 | The guide's text flows round the avatar: a float of his size sits at the bottom-right corner of the bubble and `guide.js` sets the height of the spacer above it. | With CSS alone (a percentage height inside a flex item) the text spilled out of the bubble on a phone when a hint was open. | None. |
| 14 Dec 2026 | The root `sw.js` of the Sejarah app leaves every request under `matematik/` alone. | Its cache-first rule would otherwise keep serving the first copy of a Matematik page for good. | One line in `sw.js`; the Sejarah app is unchanged otherwise. |
| 14 Dec 2026 | Intermediate build output (`src/eq/out`, `src/figs/out`) is not committed; the built pages are. | GitHub Pages serves the built pages; the intermediates are written again by `build.sh`. | Remove the two lines from `.gitignore`. |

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
