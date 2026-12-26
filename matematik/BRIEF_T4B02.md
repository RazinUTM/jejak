# Brief: Form 4 Chapter 2, Number Bases, for the Kelas and Murid players

Pack t4b02 · schema mspm.pack/0.4 · PROPOSAL, not yet reviewed by the author

- **Date.** 25 Dec 2026; Q1 and Q2 decided by the owner on 26 Dec 2026 (§2).
- **Drafted by** an AI assistant, from the archive branch claude/intelligent-davinci-iby6yc at commit 1dbbf01 and the players on main at commit 1819cbd.
- **Status.** A proposal. The K/N/P marks are unverified until an experienced SPM teacher checks them. The TP levels are suggested, unverified. The Malay is not checked against PRPM and not yet read by a person.
- **Where it lives.** On the archive branch, as matematik/BRIEF_T4B02.md, with its numbers script at matematik/src/tests/brief_t4b02_numbers.cjs (§10). The branch is kept as the source of record and will not be merged into main (§11.6).
- **Who reads what.** The owner: §1 and §2. The content thread: §3 to §6, §8, §9 and Appendix A. The engine work: §7 and §10. Everyone: §11.
- **Paths.** "ARC <path>:<lines>" is the archive branch at 1dbbf01, with the path relative to matematik/. "APP <path>:<lines>" is main at 1819cbd, with the path relative to matematik/app/, so APP ../README.md is matematik/README.md on main. A path alone means the whole file. A line number without a file, such as ":223", is in the file last cited; §7.7's table, §9 and Appendix A name their own default file. Line numbers are those of the commit named. On the archive branch five records changed after 1dbbf01 (README.md, DESIGN.md, DECISIONS.md, AI_USAGE.md and LICENSE.md, for the archive banner, the brief's licence and the rows of 25 and 26 Dec 2026), so read ARC lines at that commit, with `git show 1dbbf01:matematik/<path>` or at github.com/RazinUTM/jejak/blob/1dbbf01/matematik/<path>, and APP lines at 1819cbd. Main reached 7dd3eb2 on 25 Dec 2026, recording P19 as decided. Under matematik/app/ only four records changed (AI_USAGE.md, DECISIONS.md, DESIGN.md and RELEASE_CHECK.md), so every cited code line reads the same at 7dd3eb2 and no claim of this brief changes; there, the cited lines of AI_USAGE.md sit one line lower, and the Records row, APP RELEASE_CHECK.md:23, gives P19 as decided.
- **Ids.** Q1 to Q13 are the owner's questions (§2). G1 to G25 and N1 to N5 are engine gaps and new needs (§7.2); in a mark scheme, K1, N1 and P1 are SPM marks. A1 to A5, B3 to B5 and P17 are the players' decision and proposal ids (APP DECISIONS.md); B1 to B8 on their own are the archive generators (ARC shared/generators/t4b02.js). Pack ids drop the prefix t4b02. where it is clear: skills s01 to s13, families f01a to f13, misconceptions m01 to m27, principles p01 to p25 and Explorer tasks x1 to x6; k1[0] is the first Kenal screen of card k1, and L1 to L7 are the lessons. R0, R1, R2, R3a and R3b are the rungs Contoh, Mula, Biasa, Gaya SPM Kertas 1 and Gaya SPM Kertas 2.

## Contents

1. [Summary](#1-summary)
2. [Owner decisions needed](#2-owner-decisions-needed)
3. [Scope](#3-scope)
4. [The pack t4b02](#4-the-pack-t4b02)
5. [Item families](#5-item-families)
6. [Misconceptions](#6-misconceptions)
7. [Engine work](#7-engine-work)
8. [Review checklist for the content writer](#8-review-checklist-for-the-content-writer)
9. [Malay terms and wording](#9-malay-terms-and-wording)
10. [How the numbers were checked](#10-how-the-numbers-were-checked)
11. [Licence, holder line, provenance and records](#11-licence-holder-line-provenance-and-records)
12. [Sources](#12-sources)

[Appendix A. Archive wording to reuse](#appendix-a-archive-wording-to-reuse)

## 1. Summary

**The weakest point.** No lesson of t4b02 runs until the players can hold a second chapter (G1), and six of the seven lessons also need an answer slot for a numeral in another base (G6): these are the two Must items that block lessons (§7.1). Until G6 a numeral is typed into a whole-number box, where 01011 passes for 1011, a 2 typed in base two is marked wrong with no reason and no box shows the base, so a family can be tried but not taught with. With G1 and G6 all seven lessons run on fallbacks: the four new prerequisite checks wait for G5, which leaves L1 with no ulang step (§4.10); typed answers stop at six digits until G7; and no figure shows until G14.

**What the pack holds.** t4b02 covers content standard 2.1 and its four learning standards, 2.1.1 to 2.1.4, in 4 cards and 7 lessons of 40 minutes, 280 minutes in all (§3, §4.1). It has 13 skills, 3 of them choice skills, and 18 item families: 16 reach Gaya SPM Kertas 1 (R3a), 6 have a Kertas 2 multi-part rung (R3b), and 11 answer with a numeral, in 15 slots (§5). The cards carry 16 Kenal screens (5, 5, 2 and 4) and 4 hooks; the pack adds 25 principles with 11 Kenapa? prompts, 27 misconceptions (§6) and 17 glossary terms. A lesson holds 23 to 26 items. Six prerequisite checks serve it: two reused from Forms 1 and 2, and four new, three from primary school and one from Form 3 (§4.10). The archive's six Explorer tasks are parked, each with a Kelas alternative, until the players have a Chapter 2 Explorer (G15; §4.14).

**Decisions that block work** (§2). Q1 and Q2 came first; the owner decided both on 26 Dec 2026, as recommended. Under Q2's answer nothing carried from the archive, this brief's strings included, is committed to main before A4's basis sentence is recorded.
- Q1, timing (decided): author now; build the engine work on a branch and merge it after the Chapter 1 trial.
- Q2, holder line (decided): the personal line (A4) on carried material, once its basis sentence is recorded; that sentence, still "(to be added)" (APP DECISIONS.md:16-20), is the owner's legal call.
- Q3, a digit not less than the base: refuse it before marking, after the distractor match, without using the attempt.
- Q4, spoken numerals: digit by digit, then the base in words.
- Q5, answers over six digits: raise the cap for numeral slots (G7).
- Q6, figures and Explorer: five figure kinds (G14); no Chapter 2 Explorer yet.
- Q7, lessons: seven, which changes the players' test that fixes six.
- Q8, prerequisite checks: a list per chapter, with a primary-school origin (G5).
- Q9, a prerequisite from another chapter: N1, with G1.
- Q10, the test on numbers in misconception feedback: keep it.
- Q11, Paper 2 marks of f13: 6.
- Q12, pronoun in the players' Malay: none in pack strings.
- Q13, the TP6 idea: an extension question for k3.

**Order of work.**
1. The owner answers Q1 to Q13 (§2), Q1 and Q2 first. Both were answered on 26 Dec 2026; Q2's answer waits on A4's basis sentence.
2. The content writer writes t4-b02/pack.json and families.js in the project's content-design folder, outside the players (APP README.md:5-7), from §3 to §6 with §8, §9 and Appendix A. Authoring touches no player file. Text carried from the archive, this brief's strings included, reaches main only once A4's basis sentence is recorded (Q2, §11.2).
3. The engine builder does the Must work on a branch: G1 with G2, G3, G4, G17 and G19; then G6 with G10 and G11; then G5 and G7 (§7.1). No archive code is copied before A4's basis sentence is recorded (Q2, G23).
4. Tests: the players' tests with per-chapter constants (§7.7), the checks no players' test makes, and this brief's numbers script (§8.11, §10).
5. The author reviews the pack and the branch (A3); the branch merges after the Chapter 1 trial (Q1).
6. An experienced SPM teacher checks the K/N/P marks and the TP levels, which stay "unverified" until then (§11.5).
7. Release, after the release gate of §8.11 and the players' release check (APP RELEASE_CHECK.md:29-30).

**Decision matrix.**

| Option | Overall rating | Best when | Not suitable when |
| --- | --- | --- | --- |
| A. The pack now; G1 and G6, then G5 and G7, on a branch, merged after the Chapter 1 trial; figures (G14) next; the Explorer (G15) later | High: recommended | The Chapter 1 trial is still to run, and Chapter 2 should follow it soon | Chapter 2 is needed in class before the trial ends |
| B. Everything, figures and a Chapter 2 Explorer included, before any Chapter 2 use | Low | There is no date for Chapter 2, and its first use should have every feature | Chapter 2 is wanted soon: the Explorer is a separate program (Q6), and each change the trial makes must be carried into more engine code |
| C. Kelas only at first, led by the teacher; no Murid until G6 | Medium, as a stopgap | A teacher wants Chapter 2 on the projector early: Kelas takes no typed answer (APP README.md:11), so it needs G1, and G6 matters less | The trial is still running, since G1 changes code the trial uses (APP js/core/items.js:41); or pupils are to practise on their phones |
| D. Wait for the Chapter 1 trial before any Chapter 2 work | Low | The trial may change the players so much that Chapter 2 work would be redone | Chapter 2 should follow soon after the trial: nothing is ready when it ends (Q1) |

**Recommended approach.** Option A, which is Q1's option (a). Authoring touches no player file, so the pack and its families can be written now. The engine work stays on a branch, so the Chapter 1 trial runs on unchanged code: the players take the first chapter pack as the chapter (APP js/core/items.js:41), and G1 changes that shared code. The archive built Chapter 2 before its trial and recorded the cost: every shell change the trial makes must be applied to both chapters (ARC DECISIONS.md:46). G1 and G6 unblock all seven lessons. G5 and G7 then remove the two fallbacks that cost most: L1's missing ulang step (§4.10) and the six-digit cap on six families (§7.1). Figures improve every card but block none, and an Explorer is a separate program (Q6). The owner chose this option on 26 Dec 2026.

**What this brief does not do.** It holds no pack file: t4-b02/pack.json and families.js are still to be written from it. Its K/N/P marks and TP levels are not verified. Its Malay is not checked against PRPM and not yet read by a person (§9). Nothing in it is merged into main: it stays on the archive branch with its numbers script (§10, §11.6).

## 2. Owner decisions needed

Q1 and Q2 came first, and the owner decided both on 26 Dec 2026, as recommended: under Q2's answer nothing carried from the archive, this brief's strings included, is committed to main before A4's basis sentence is recorded. Q3 to Q5 shape typed answers. The brief follows the recommendations; Q3 to Q13 are still open.

| Q | Decision needed | Recommended | Blocks | If the owner chooses otherwise |
| --- | --- | --- | --- | --- |
| Q1 | When work starts | Author now; engine branch merged after the Chapter 1 trial. **Decided** 26 Dec 2026 | §4 to §7 | §7 merge order |
| Q2 | Holder line on archive material | Personal line (A4), after its basis sentence. **Decided** 26 Dec 2026 | carried files (§11) | §5, §6, Appendix A, §11 |
| Q3 | Digit not less than the base | Refuse before marking, after the distractor match; attempt not used | numeral slot (§7), m01 (§6) | §7, §6 m01 |
| Q4 | Spoken numerals | Digit by digit, then the base in words | speech (§7) | §7, §9 |
| Q5 | Answers over six digits | Raise the cap for numeral slots | G7 (§7), draws (§5) | §5 keeps capped draws |
| Q6 | Figures and Explorer | Five figure kinds; no Explorer yet | G14, G15 (§7) | §7, §5 steps |
| Q7 | Lessons | Seven | §4 plans | §4 plans |
| Q8 | Prerequisite checks | A list per chapter; primary origin | G5 (§7), §4 | §4 checks |
| Q9 | Cross-chapter prerequisite | N1, with G1 | s11 (§4), §7 | §7 drops N1 |
| Q10 | Test on numbers in feedback | Keep it | §6 | §6, §7 test line |
| Q11 | Paper 2 marks of f13 | 6 | f13 (§5) | f13 scheme |
| Q12 | Pronoun in Malay | None in pack strings | §4 to §6, §9 | §9 |
| Q13 | The TP6 idea | Extension question for k3 | k3 (§4) | §4, §5, §7 |

### Q1. Timing

**Question.** Does Chapter 2 work start now or after the Chapter 1 trial?

**Evidence.** Both players were built for Chapter 1 before any trial (APP DECISIONS.md:37-41), are untried (APP README.md:40-41), and nothing blocks a trial (APP RELEASE_CHECK.md:29). No trial date is recorded. The archive built Chapter 2 before its trial and noted the cost: every shell change the trial makes must be applied to both chapters (ARC DECISIONS.md:46).

**Options.** (a) Author now; build G1 and G6, then G5 and G7, on a branch; merge after the trial, which runs on unchanged code. (b) Merge as built: the trial runs on shared code changed for another chapter (APP js/core/items.js:41). (c) Wait: nothing is ready when it ends.

**Recommendation.** (a). Authoring touches no player file. **Decided** by the owner on 26 Dec 2026: (a).

**Otherwise.** (b): each merge in §7 waits for the Chapter 1 tests. (c): only §5 and §6 are drafted.

### Q2. Holder line for archive material

**Question.** Which holder line do files carried from the archive take?

**Evidence.** Archive files carry the joint line "Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia" (ARC LICENSE.md:3; SPDX headers such as ARC shared/course.js:1-2), by the owner's decision of 7 Dec 2026 (ARC DECISIONS.md:14). The players carry the personal line (A4), basis sentence "(to be added)" (APP DECISIONS.md:16-20); recording it does not block a draft or a trial (APP RELEASE_CHECK.md:25). The licence changes too: archive generators are MIT code (ARC LICENSE.md:45-47), players' family files content under CC BY-NC-SA 4.0 (APP DECISIONS.md:21-25). t4b01's Kenal screens are already "adapted from the v0.2.0 build (same author)" (APP content/packs.js:6).

**Options.** (a) Carry with the personal line once A4's basis sentence is recorded; provenance names branch claude/intelligent-davinci-iby6yc, commit 1dbbf01. (b) Re-author from this brief, copying no archive file or sentence. (c) Keep the joint line on carried files: two holder lines in one pack.

**Recommendation.** (a), after the basis sentence. The legal call is the owner's: if the work was made in the course of the author's employment at UTM, Copyright Act 1987 s.26(2) applies whatever is chosen. **Decided** by the owner on 26 Dec 2026: (a). The basis sentence is still to be recorded (APP DECISIONS.md:16-20), and the players' release check recommends a written query to ICC before a public release (APP RELEASE_CHECK.md:25).

**Otherwise.** (b): §5, §6 and Appendix A become specifications; §11 drops the provenance line. (c): §11 adds the joint line.

### Q3. A digit not less than the base

**Question.** Should the numeral slot refuse a digit not less than the base before marking, and does that use the attempt?

**Evidence.** The players have no numeral slot (APP content/lib/familylib.js:37) and compare answers as decimals (APP content/lib/familylib.js:237): 1021 for a base-two answer is just wrong; 01011 equals 1011. The only check before marking, "Isi semua petak dahulu." (APP js/core/widgets.js:152-160; APP js/core/ui.js:64), uses no attempt. The archive refused a digit too big, another base, a sign, a point or a fraction, with a spoken reason (ARC shared/course.js:407-409, :414-420, :464), read leading zeros as nothing (ARC shared/course.js:410), and counted a refused Check as an attempt (ARC shared/course.js:484).

**Options.** (a) Refuse before marking, under the box and aloud; no attempt used. (b) Refuse and count the attempt: a typing slip costs the one retry. (c) Grey out keys not less than the base: typed items never show m01, and the keypad gives away the digit range s01 tests. (d) Mark it wrong and name m01.

**Recommendation.** (a), leading zeros read as nothing: "A refusal that names the digit teaches; a silent "wrong" does not." (ARC DECISIONS.md:48). The distractor match runs first: an answer equal to a distractor's value is named as that misconception, and only an answer that names nothing is refused (§7.3). The other order would hide m19, m20, m21 and m26, whose values often hold such a digit (§6.4). Other refusals matter only for a text box: the box takes digit and sign keys only (APP js/core/widgets.js:112-121, :128-141), and the slot drops the sign. The texts follow the archive's (ARC shared/course.js:412-415), with {B} the base in words (§5.1, §9); the archive printed the numeral:

| Case | ms | en |
| --- | --- | --- |
| one digit | {d} bukan digit dalam asas {B}. | {d} is not a digit of base {B}. |
| several, as "8 dan 9" | {list} bukan digit dalam asas {B}. | {list} are not digits of base {B}. |

**Otherwise.** (b), (d): §7's slot marks instead, and §6 gives m01 a typed signature. (c): §7 changes the keypad; §6 keeps m01 for choice items.

### Q4. Spoken numerals

**Question.** How are numerals in a base spoken (screen readers, figure names, Kelas)?

**Evidence.** Spoken labels come from texToText (APP js/core/tex.js:8), which has no subscript rule (APP content/lib/mathlib.js:111-128), so 1011 in base two is read "1011_{2}". The archive read digit by digit with the base in words, after a screen reader said "10156" for 1015 in base six (ARC DECISIONS.md:51; ARC src/tools/content_t4b02.py:86-94); its Malay terms are in §9.

**Options.** (a) "1 0 1 1 asas dua" / "1 0 1 1 base two". (b) "seribu sebelas asas dua", the reading m02 names as wrong.

**Recommendation.** (a), everywhere.

**Otherwise.** §7's speech rule and §9's term change.

### Q5. Answers longer than six digits

**Question.** Should numeral slots take more than six digits, or draws be capped?

**Evidence.** Every typed box stops at six digits (APP js/core/widgets.js:118). On the archive generators, seeds 1 to 3000 as their test runs them (ARC src/tests/test_generators.js:21, :311-312), every key over six digits is a base-two numeral, and B1, B2 and B8 never pass six:

| Generator (family) | Longest key | Over six digits |
| --- | --- | --- |
| B3 (f05) | 8 digits | 313 of 3000 (10.4%) |
| B4 (f06) | 9 | 262 of 3000 (8.7%) |
| B5, eight to two (f07b) | 9 | 820 of 1498 (54.7%) |
| B6 sum (f09, f10c) | 7 | 156 of 3000 (5.2%) |
| B7 (f11a) | 10 | 170 of 1502 (11.3%) |

**Options.** (a) Raise the cap for numeral slots only, to the longest key §5 draws (10 at the archive's ranges), after a layout check at 320 px (APP README.md:147-148). (b) Keep six and cap the draws, as §5's stopgap does: base-two answers stop at 63, and f07b types only two-digit base-eight numerals (77 in base eight is 111111 in base two).

**Recommendation.** (a). Long base-two numerals are ordinary here; a cap cuts over half of f07b's draws.

**Otherwise.** §5's capped draws stay and §7 drops G7.

### Q6. Figures and a Chapter 2 Explorer

**Question.** Which archive figures, and does an Explorer, go into the first release?

**Evidence.** The players draw parabolas only (APP js/core/fig.js:4, :145; APP js/core/widgets.js:14-16; APP tests/unit.test.cjs:82); the Explorer is the quadratic graph (APP js/core/explorer.js:4-5, :35-37). The archive draws six kinds: collection, blocks, place-value chart, division ladder, grouping in threes and column addition (ARC src/figs/figs_t4b02.py:134, :183, :221, :272, :316, :371).

**Options.** (a) Five kinds (G14): all but blocks; no Explorer, tasks x1 to x6 parked with Kelas alternatives (§7). (b) Figures and an Explorer (G14, G15). (c) Neither.

**Recommendation.** (a). The figures are the working §5 shows; an Explorer is a separate program.

**Otherwise.** (b): §7 adds G15, §4 teroka steps. (c): §5 writes steps as lines.

### Q7. Seven lessons

**Question.** Does Chapter 2 get seven lessons, when the players' test fixes six?

**Evidence.** The test asserts six (APP tests/unit.test.cjs:306), t4b01's 1 + 1 + 2 + 2 (APP content/packs.js:6); a lesson has 12 minutes of ajar (APP tests/unit.test.cjs:287). The archive's notes take 43 minutes to read (6 + 7 + 7 + 6 + 9 + 8: ARC src/tools/content_t4b02.py:200), and its class plan fitted only slides 1 to 8, from the collection process to grouping in threes, with B1 and B3, into about 65 minutes (ARC DECISIONS.md:55; ARC src/tools/content_t4b02.py:813-816). Both chapters have 13 skills.

**Options.** (a) Seven: two each for k1, k2 and k4, one for k3; the test's count becomes per chapter (G19). (b) Six: k1, k2 or k4 in one lesson, with three or four skills in 12 minutes of ajar.

**Recommendation.** (a): under two skills a lesson.

**Otherwise.** §4 rewrites the plans and renumbers L1 to L7.

### Q8. Prerequisite checks per chapter

**Question.** Should each chapter have its own check list, and may a check come from primary school?

**Evidence.** The players load one prerequisite pack of eight checks (APP js/core/items.js:42; APP content/packs.js:6). An origin is a form and a chapter, printed "Tingkatan {f}, Bab {c}" (APP js/murid.js:47); a missing value prints as nothing (APP js/core/ui.js:84), giving "Tingkatan , Bab ". Asas sedia needs every check (APP js/core/badges.js:62). Chapter 2 needs six: pre.f1b06.linear and pre.f2b02.factorise from t4b01, pre.f0b00.placevalue, pre.f0b00.divide and pre.f0b00.columns from primary school, pre.f3b01.indices from Form 3.

**Options.** (a) A list per chapter, sharing ids, and an origin "primary" printed "Sekolah rendah" / "Primary school" (G5). (b) One list of 12: a Chapter 1 pupil needs four more checks for Asas sedia. (c) No primary checks; Kelas recalls them in ulang.

**Recommendation.** (a).

**Otherwise.** (b): §4 extends the shared pack; the badge test changes (APP tests/unit.test.cjs:493-495). (c): §4 drops three checks.

### Q9. A prerequisite from another chapter

**Question.** May a skill require another chapter's skill (N1), so that s11 requires t4b01.s09?

**Evidence.** Murid plans prerequisites only from semak-asas steps (APP js/core/ladder.js:201-211); no code reads skills[].prereqs (only APP js/core/items.js:37 uses the word). For example, 213 in base n equal to 58 gives (2n + 11)(n − 5) = 0, so n = 5. In the archive's unknown-base items (ARC shared/generators/t4b02.js:477-492), 909 of 1498 draws (60.7%, seeds 1 to 3000) keep a leading coefficient over 1 after the common factor: factorisation when a ≠ 1, t4b01.s09. The factorising check has a = 1 only (APP content/prereq/families.js:129-138).

**Options.** (a) N1: LD.planPrereqs also reads skills[].cross_prereqs, built with G1; until then Kelas asks one t4b01.f09a R2 item in L6. (b) The Kelas item only. (c) f11b keeps only leading coefficient 1, losing 60.7% of the archive's draws.

**Recommendation.** (a).

**Otherwise.** (b): §7 drops N1. (c): §5 narrows f11b.

### Q10. The test on numbers in misconception feedback

**Question.** Keep the test that misconception feedback holds no item numbers (G18)?

**Evidence.** It rejects any digit 3 to 9 and any number of two digits or more once maths becomes text (APP tests/unit.test.cjs:564; APP content/lib/mathlib.js:129); a superscript power passes, a subscript base does not. Archive feedback fails it: "1 is written 001 and 2 is written 010" (ARC shared/generators/t4b02.js:361), "not 9 as in base ten" (ARC src/tools/content_t4b02.py:508-509).

**Options.** (a) Keep it; §6 rewrites m01, m16, m17, m18 and m21. (b) Allow numbers: a text shown with an item may cite numbers that are not the item's.

**Recommendation.** (a). The brief's script checks the five new texts.

**Otherwise.** §6 keeps archive wording; §7 changes the test.

### Q11. Paper 2 marks of f13

**Question.** Is f13, the packing problem, worth 6 marks or 5?

**Evidence.** The archive's worked Example 4 is this problem in three parts, P1 N1, K1 N1 and K1 N1 (ARC src/tools/content_t4b02.py:680, :683, :685), 6 in all (ARC src/tools/content_t4b02.py:693-696); generator B8 gives 5 (ARC shared/generators/t4b02.js:563). Marks stay unverified until an SPM teacher checks them (ARC DECISIONS.md:18).

**Options.** (a) 6, two a part. (b) 5: one part loses a mark.

**Recommendation.** (a), marked "unverified".

**Otherwise.** §5's f13 scheme drops a mark; the teacher picks which.

### Q12. Pronoun in the players' Malay

**Question.** Which pronoun, if any, do Malay strings use for the pupil?

**Evidence.** 35 interface strings use "kamu": 29 in Murid (such as APP js/murid.js:37 "Tekaan kamu tepat."), three in Kelas (APP js/kelas.js:83, :99), one on the printed sheet (APP js/cetak.js:26), two in the Explorer (APP js/core/explorer.js:19, :21); so do two t4b01 teacher questions (APP content/packs.js:6). Three t4b01 Paper 2 instructions use "anda" (APP content/t4-b01/families.js:777, :1240, :1765), as the archive did (ARC DECISIONS.md:65). The owner's Malay style rule, as the archive records it: formal-neutral, "anda" (ARC DECISIONS.md:65-66; ARC AI_USAGE.md:27).

**Options.** (a) Pack strings use no pronoun; the owner decides separately on the players' 37. (b) "kamu", against the owner's rule. (c) "anda": the players mix pronouns meanwhile.

**Recommendation.** (a): a string without a pronoun suits any later choice; the brief's strings follow it.

**Otherwise.** §9 records the pronoun; no string here changes.

### Q13. A home for the TP6 idea

**Question.** Where does "a numeral minus its reverse is a multiple of b − 1" go?

**Evidence.** It is the archive's quick check q7 (ARC src/tools/content_t4b02.py:564-568), its only TP6 item besides the can-do line (ARC src/tools/content_t4b02.py:253). The pack's skills stop at TP5 (§3). Kelas prints teacher questions as free text (APP js/kelas.js:742-743); no test counts them.

**Options.** (a) An extension question in k3's teacher panel: no skill, no test change. (b) A TP6 skill s14 and family: the G19 counts change.

**Recommendation.** (a):
- ms: "Pilih satu angka tiga digit dalam asas lima tanpa digit 0, contohnya $312_{5}$. Terbalikkan susunan digitnya, kemudian tolak nombor yang lebih kecil daripada nombor yang lebih besar. Mengapakah bezanya sentiasa gandaan bagi 4, iaitu $5 - 1$?"
- en: "Choose a three-digit numeral in base five with no digit 0, for example $312_{5}$. Reverse its digits, then subtract the smaller number from the larger. Why is the difference always a multiple of 4, which is $5 - 1$?"

Worked check: 312 − 213 in base five is 44 in base five (82 − 58 = 24 = 4 × 6); the difference is (3 − 2)(25 − 1), and every place value of base five is 1 more than a multiple of 4.

**Otherwise.** §4, §5 and §7 add s14.

### Already decided

The ids are those of APP DECISIONS.md; its B3 to B5 are decisions, not the archive generators of the same names.

- A1: code by pull request to matematik/app/ (APP DECISIONS.md:14-15), engine work included.
- A3: the author reviews first (APP DECISIONS.md:34), with §8.
- A4: personal holder line (APP DECISIONS.md:16-20); Q2 covers archive material: the A4 line, once its basis sentence is recorded (decided 26 Dec 2026).
- A5: content CC BY-NC-SA 4.0, code MIT, family files content (APP DECISIONS.md:21-25; §11).
- B3: XP with badges (APP DECISIONS.md:26-27); Chapter 2 adds badges (§7).
- B4: "Dikuasai" and "Mahir" (APP DECISIONS.md:28).
- B5: after a known misconception, the full step and no retry (APP DECISIONS.md:29); §6 gives the steps.
- 14 Dec 2026: both players from one source (APP DECISIONS.md:37-41), so each lesson runs in Kelas and Murid; learners of intermediate skill, low interest (APP DECISIONS.md:43-46).

## 3. Scope

Content standard 2.1, learning standards 2.1.1 to 2.1.4: codes from the public DSKP (ARC DESIGN.md:142-144). The archive's map of the standards (ARC src/tools/content_t4b02.py:229-234) keeps close to the DSKP wording, so the brief does not repeat it and the pack does not copy it (§11.5). The table says in the brief's own words what each standard covers here. The pack's SP texts, in §4.2, are adapted from the learning outcomes (ARC src/tools/content_t4b02.py:236-243) and stay "unverified" until checked against the official DSKP.

| SP | In short |
| --- | --- |
| 2.1.1 | numerals in base b from the collection process; place value, digit value and number value |
| 2.1.2 | conversion from base ten and through base ten, conversion by grouping digits between bases two, four and eight, and the choice of method |
| 2.1.3 | addition and subtraction in the same base, in column form |
| 2.1.4 | problems with an unknown digit or base, comparison and packing |

**Outcomes** (ARC src/tools/content_t4b02.py:236-243, Malay there). A pupil can (1) explain from the collection process how a number is written in base b, and its digits; (2) find place value, digit value and the value in base ten; (3) convert from base ten by repeated division or place values; (4) convert through base ten, and between bases two and eight by grouping; (5) add and subtract in column form, regrouping by the base; (6) solve a problem with an unknown digit, base or total, and check it.

**Can-do list** (ARC src/tools/content_t4b02.py:245-253, Malay there). TP is "suggested, unverified" and follows Part B: B1 TP2, B2 to B6 TP3, B7 TP4, B8 TP5 (ARC DECISIONS.md:54). "I can", with the skills that practise it:

- TP1: say which digits base b uses; read a numeral digit by digit (s01).
- TP2: state place value and digit value; find the number value (s02, s03).
- TP3: write a numeral from place values; convert to and from base ten, and between base two and base eight or four; add and subtract in one base (s04 to s10, s12).
- TP4: solve a routine problem with an unknown digit or base; check every digit is less than the base (s11, s12).
- TP5: solve a packing problem of several steps (s13).
- TP6: solve a new kind of problem; explain why a method works; find the mistake in a wrong conversion (no skill: Q13).

**Map** (Paper 1 items are rung R3a, Paper 2 items R3b: §5). s12 also practises SP 2.1.2. In all 13 skills and 18 families: 16 with Paper 1 items, 6 with Paper 2.

| SP | Card | Skills | Families | Paper 1 | Paper 2 |
| --- | --- | --- | --- | --- | --- |
| 2.1.1 | k1 | s01 to s04 | f01a, f01b, f02, f03, f04 | all five | f03 |
| 2.1.2 | k2 | s05 to s08 | f05, f06, f07a, f07b, f08 | all five | f06 |
| 2.1.3 | k3 | s09, s10 | f09, f10a, f10b, f10c | f09, f10a, f10b | f10c |
| 2.1.4 | k4 | s11 to s13 | f11a, f11b, f12, f13 | f11b, f12, f13 | f11a, f11b, f13 |

**Bases.** The archive generators (seeds 1 to 3000) write numerals in bases 2 to 9 and values in base ten. B4 never pairs two with four, two with eight, four with eight or three with nine (ARC shared/generators/t4b02.js:309-314); B5 uses 2, 4 and 8 only; B8 and B7's given base start at 3, B7's unknown base at 4.

**Out of scope**, as in the archive: bases above ten and letters as digits (ARC src/tools/content_t4b02.py:9-10; ARC DESIGN.md:153); numbers that are not whole (ARC DECISIONS.md:48); and any shortcut but grouping among bases two, four and eight (ARC src/tools/content_t4b02.py:440-478, :447), so no item converts between bases three and nine.

**Time.** Seven lessons of 40 minutes, 280 in all, in segments of 8, 12, 15 and 5 minutes (APP tests/unit.test.cjs:287): two each for k1, k2 and k4, one for k3 (Q7; §4). The archive's class plan covered slides 1 to 8 in about 65 minutes (ARC DECISIONS.md:55; ARC src/tools/content_t4b02.py:810-816).

## 4. The pack t4b02

This section designs the pack field by field, in the players' terms; with §5 (families) and §6 (misconceptions and feedback) it is enough to write `t4-b02/pack.json`. The brief's script asserts every number here and re-implements each rule it takes from the players, with its APP line.

The weakest point first. The pack runs as designed only after engine work: a second chapter with its own policies (G1, G2), a numeral slot (G6), prerequisite checks from primary school and Form 3 (G5), and figures (G14). G1 has no fallback: no lesson runs before it, and six of the seven also need G6 (§7.1). The others have fallbacks (§7.1), and one is poor: with the four new prerequisite checks set aside until G5, lesson L1 has no ulang step at all (4.10).

### 4.1 Shape at a glance

| | t4b01 | t4b02 |
|---|---|---|
| SPs | 8 | 4 (2.1.1 to 2.1.4) |
| Cards | 4 | 4, one per SP |
| Lessons | 6 | 7: L1–L7 = k1/1, k1/2, k2/1, k2/2, k3/1, k4/1, k4/2 |
| Skills | 13 | 13 |
| Families | 19 | 18 |
| Choice skills (streak 5) | 2 (s01, s13) | 3 (s01, s08, s12) |
| Kenal screens per card | 3, 3, 4, 2 (12) | 5, 5, 2, 4 (16) |
| Hooks | 4 | 4 |
| Principles | 21 | 25 |
| Misconceptions | 39 | 27 (§6) |
| Glossary terms | 25 | 17 |
| Explorer tasks / teroka steps | 4 / 1 | 6 parked / 0 (4.14) |
| Kenapa? prompts | 10 | 11 |
| Items per lesson | 26, 29, 24, 28, 24, 23 | 26, 23, 24, 25, 25, 23, 23 |
| Paper 2 families in parts | 3 | 6 (4.13) |

**Why seven lessons.** The archive notes take 6 + 7 + 7 + 6 + 9 + 8 = 43 minutes of reading (ARC src/tools/content_t4b02.py:200); a lesson has 12 minutes of ajar (APP tests/unit.test.cjs:287). k1 and k2 carry 13 minutes each, so two lessons each; k3 carries 9, so one; k4 carries 8 but three skills and every kind of problem in the notes (an unknown digit or base, comparing, packing: ARC src/tools/content_t4b02.py:524-525), so two. The archive's class plan of about 65 minutes covers only slides 1 to 8 (ARC src/tools/content_t4b02.py:810-811, :816). Seven lessons keep about two skills a lesson (1.9; t4b01 has 2.2) and take 7 × 40 = 280 minutes against t4b01's 240. The players' test fixes six (APP tests/unit.test.cjs:306): G19, and Q7.

### 4.2 Pack fields

The players read only the first chapter pack's policy (APP js/core/items.js:41-46), so t4b02's policy values take effect with G1; until then t4b02 runs on t4b01's, and four keys would name t4b01 ids (G17): `ladder.paper2.multi_part`, `variants.unfinished.not_for`, `variants.unfinished.misconception` and `explorer.tasks`. Every other policy key copies t4b01's value.

| Key | t4b02 value |
|---|---|
| schema, id, kind, form, chapter | "mspm.pack/0.4", "t4b02", "chapter", 4, 2 |
| title | {ms: "Asas Nombor", en: "Number Bases"} (ARC src/tools/content_t4b02.py:195) |
| status, approval, families_file | "draft"; teacher, date and notes null; "families.js" |
| dskp | sk {id: "2.1", title: {ms: "Asas nombor", en: "Number bases"}}; sp and tp below; verified {codes: "SK and SP codes as the archive build records them; to be checked against the KPM DSKP", wording: as t4b01}. The archive's codes: ARC src/tools/content_t4b02.py:198, :229-234 |
| mastery, hints, schedule, modes, bilingual, logging, misconception_rules, explain | as t4b01 |
| ladder | as t4b01, except `paper2.multi_part` = ["t4b02.f03", "t4b02.f06", "t4b02.f10c", "t4b02.f11a", "t4b02.f11b", "t4b02.f13"] (4.13) |
| feedback | as t4b01, except that `accuracy.source` ends "this chapter's answers are whole numbers or numerals in a base" in place of "… integers or simple fractions" |
| variants | as t4b01, except `unfinished.not_for` = {} and `unfinished.misconception` = null |
| frames | asks, reject, answer and error, with t4b01's texts; quad-yes, quad-no and root are left out |
| prereqs | ["pre.f0b00.placevalue", "pre.f3b01.indices", "pre.f0b00.divide", "pre.f0b00.columns", "pre.f1b06.linear", "pre.f2b02.factorise"] (4.10) |
| cards, skills | 4.3, 4.4 |
| misconceptions | t4b02.m01 to t4b02.m27 (§6) |
| principles | 4.11 |
| explorer | {tasks: []} until G15 (4.14) |
| glossary | 4.12 |
| provenance | below |

**SP texts**, in own words, adapted from the archive's learning outcomes (ARC src/tools/content_t4b02.py:236-243), not from its map of the DSKP (:229-234), which keeps close to the DSKP wording.

- 2.1.1 {ms: "Cara nombor ditulis dalam asas $b$ melalui proses pengumpulan dalam kumpulan $b$; digit asas $b$; nilai tempat, nilai digit dan nilai nombor.", en: "How a number is written in base $b$ through the collection process in groups of $b$; the digits of base $b$; place value, digit value and number value."}
- 2.1.2 {ms: "Menukar nombor antara asas sepuluh dengan asas lain, daripada satu asas kepada asas lain melalui asas sepuluh, dan antara asas dua, empat dan lapan dengan mengumpulkan digit.", en: "Converting numbers between base ten and another base, from one base to another through base ten, and between bases two, four and eight by grouping digits."}
- 2.1.3 {ms: "Menambah dan menolak nombor dalam asas yang sama dalam bentuk lazim, dengan mengumpul semula mengikut asas.", en: "Adding and subtracting numbers in the same base in column form, regrouping by the base."}
- 2.1.4 {ms: "Menyelesaikan masalah yang melibatkan digit atau asas yang tidak diketahui, perbandingan nombor dalam asas berlainan, dan pembungkusan.", en: "Solving problems with an unknown digit or base, comparing numbers in different bases, and packing."}

**TP texts**, suggested and unverified, adapted from the archive's own can-do list (ARC src/tools/content_t4b02.py:247-253):

| TP | ms | en |
|---|---|---|
| 1 | Tahu digit sesuatu asas dan cara membaca angka. | Knows the digits of a base and how to read a numeral. |
| 2 | Faham nilai tempat, nilai digit dan nilai nombor. | Understands place value, digit value and number value. |
| 3 | Menukar nombor antara asas, dan menambah serta menolak dalam asas yang sama. | Converts between bases, and adds and subtracts in the same base. |
| 4 | Menyelesaikan masalah rutin yang melibatkan digit atau asas yang tidak diketahui. | Solves routine problems with an unknown digit or base. |
| 5 | Menyelesaikan masalah pembungkusan yang melibatkan beberapa langkah. | Solves packing problems with several steps. |
| 6 | Menyelesaikan masalah bukan rutin dan menerangkan mengapa sesuatu kaedah betul. | Solves non-routine problems and explains why a method works. |

**Why `unfinished.misconception` is null.** t4b01.m38, stopping before the final answer (a width, a maximum), has the quadratic remedy t4b01.f12a (APP content/packs.js:6). With null, Murid shows and records no misconception after a wrong Skrip Belum Lengkap (APP js/murid.js:1541, :1556, :1560), and Kelas shows none (APP js/kelas.js:531). §6 may name one; m26 (an answer in the wrong base) is the nearest. `not_for` is empty: no t4b02 Paper 2 item ends with a drawing.

**Why four frames.** Kelas gives quad-yes and quad-no to the short id f01, root to f07, and reject and answer to a family with asks (APP js/kelas.js:341-347). Hence the ids f01a and f07a, and f13 gets reject and answer; f11b rejects a root but gets no frame until G16. The teacher panel lists every frame (APP js/kelas.js:745).

**Provenance** (proposed):

| Key | t4b02 value |
|---|---|
| items | as t4b01 |
| copyright | "Copyright (c) 2026 Ahmad Razin Zainal Abidin" (A4, APP DECISIONS.md:16-20), **pending A4's basis sentence** (Q2, decided 26 Dec 2026): the archive files carry the joint line with Universiti Teknologi Malaysia (ARC LICENSE.md:3; ARC shared/generators/t4b02.js:2), which A4 replaced here (APP DECISIONS.md:54-58). |
| licence | content and code as t4b01 (A5, APP DECISIONS.md:21-25); item_wording "CC BY-NC-SA 4.0: t4-b02/families.js and prereq/families.js hold the wording and are content; lib/ is MIT", without t4b01's tools/make_packs.py, which the players' tools/ lacks (§11.3) |
| review | "the author reviews the content first (A3); examiner conventions (marks, the paper layout), the TP levels and the misconceptions seen in scripts still need an SPM teacher", t4b01's, with the TP added and calculator answers left out (APP content/packs.js:6; A3: APP DECISIONS.md:34) |
| kenal_screens | "adapted from the archive's Chapter 2 notes (same author)" |
| source (new; not read by the players) | "ported from the archive build of Form 4 Chapter 2, branch claude/intelligent-davinci-iby6yc at commit 1dbbf01 (not merged): notes in src/tools/content_t4b02.py, generators B1 to B8 in shared/generators/t4b02.js" |
| evidence | "misconception evidence: content-logic for every id (§6.2); the policies are t4b01's, each with its basis" |
| ai_use | t4b01's text (APP content/packs.js:6), with "from the mathematics and the DSKP learning standards" after its first clause, and no model or version (§11.3; ARC DECISIONS.md:34). The archive's record: ARC AI_USAGE.md:22-24. |

The build reads only `t4-b01/pack.json` and takes the holder line from it (APP tools/build.cjs:36-44). A second chapter is G2.

### 4.3 Cards k1–k4

A card holds id, title, sp, skills, lessons, hook (4.5), kenal (4.6), explore, teacher and plans (4.7). `explore` lists the parked Explorer tasks; nothing reads it (G25). `teacher.why` and `teacher.approach` are {ms, en} in t4b01; here they are English gists, for the content thread to write in both languages.

**t4b02.k1** {ms: "Nombor dalam pelbagai asas dan nilainya", en: "Numbers in different bases and their values"}. SP 2.1.1, skills s01–s04, lessons 2, explore [x1, x2].
- why: every later card rests on reading a numeral as groups of b; the collection process explains why each digit is less than b and place values are powers of b. Reading a numeral as base ten (m02, m07) recurs in every card.
- approach: the marble hook, the collection figure, then the place-value chart; Semua Jawab on mini whiteboards for the Kenal checks; the subscript and the spoken form ("empat tiga asas lima") stay on the board. Until G15, 23 counters under the visualiser.
- questions: (1) {ms: "Jika 23 biji guli dikumpulkan empat-empat, angka manakah yang diperoleh dalam asas empat?", en: "If 23 marbles are grouped in fours, which numeral in base four is obtained?"} (113₄); (2) {ms: "Apakah nombor terkecil yang memerlukan empat digit dalam asas tiga?", en: "What is the smallest number that needs four digits in base three?"} (27 = 1000₃, after 26 = 222₃).
- support: {ms: "Sokongan: gunakan carta nilai tempat dan tulis kuasa asas di atas setiap digit sebelum mengira. Lanjutan: cari nombor terbesar yang boleh ditulis dengan tiga digit dalam asas lima, kemudian tulis nombor seterusnya dalam asas lima.", en: "Support: use the place-value chart and write the power of the base above each digit before working out. Extension: find the largest number that can be written with three digits in base five, then write the next number in base five."} (444₅ = 124; 125 = 1000₅.)

**t4b02.k2** {ms: "Penukaran antara asas", en: "Converting between bases"}. SP 2.1.2, skills s05–s08, lessons 2, explore [x3, x4].
- why: conversions are the core of SP 2.1.2 and of every problem in k4. Repeated division is repeated collecting; grouping is a shortcut only between bases two, four and eight.
- approach: 44, not 45, for the division ladder, read upward with an arrow (45 = 101101₂ reads the same both ways and hides the error, ARC DECISIONS.md:52); the place-value method beside it (an SPM teacher to confirm that either earns the marks); pupils predict base-eight digits before grouping and name the method for a pair of bases first.
- questions: (1) {ms: "Jika baki bagi 44 dibaca dari atas ke bawah, nombor manakah yang diperoleh, dan mengapakah nombor itu salah?", en: "If the remainders of 44 are read from the top down, which number is obtained, and why is it wrong?"} (1101₂ = 13); (2) {ms: "Bagi $1011100_{2}$, kumpulkan tiga-tiga digit dari kanan, kemudian dari kiri. Cara manakah yang memberi 92?", en: "Group the digits of $1011100_{2}$ in threes from the right, then from the left. Which way gives 92?"} (134₈ = 92; 560₈ = 368).
- support: {ms: "Sokongan: lukis anak panah ke atas di sebelah baki, dan tulis nilai tempat 4, 2 dan 1 di atas setiap kumpulan tiga digit. Lanjutan: tukarkan $27_{8}$ kepada asas empat melalui asas dua, kemudian semak melalui asas sepuluh.", en: "Support: draw an upward arrow beside the remainders, and write the place values 4, 2 and 1 above each group of three digits. Extension: convert $27_{8}$ to base four through base two, then check through base ten."} (27₈ = 10111₂ = 113₄ = 23. Not 35₈, which Kenal k2[4] works out.)

**t4b02.k3** {ms: "Penambahan dan penolakan", en: "Addition and subtraction"}. SP 2.1.3, skills s09, s10, lessons 1, explore [x5, x6].
- why: the base-ten column method with one change: a regrouped 1 is worth b. The errors m19 to m23 treat that 1 as ten or lose it.
- approach: the egg-box hook; each regrouping column written as 1 × b + r; every answer checked through base ten; subtraction across a 0 worked on the board. Until G15, questions 1 and 2, column by column, with Semua Jawab.
- questions: (1) {ms: "Hitung $243_{5} + 132_{5}$ lajur demi lajur. Dalam lajur manakah 1 dikumpul semula?", en: "Work out $243_{5} + 132_{5}$ column by column. In which columns is a 1 regrouped?"} (430₅; the ones and the fives); (2) {ms: "Hitung $402_{5} - 143_{5}$. Apakah yang berlaku kepada digit 0 apabila 1 dikumpul semula merentasinya?", en: "Work out $402_{5} - 143_{5}$. What happens to the 0 when a 1 is regrouped across it?"} (204₅; the 0 gets 5, passes 1 on and keeps 4); (3), if Q13 takes its option (a), the TP6 question in §2's exact words (312₅ − 213₅ = 44₅, that is 82 − 58 = 24 = 4 × 6).
- support: {ms: "Sokongan: tulis jumlah setiap lajur sebagai $1 \times b + r$ sebelum menulis digitnya. Lanjutan: cari dua nombor dalam asas lima yang hasil tambahnya $430_{5}$ tanpa sebarang pengumpulan semula.", en: "Support: write each column total as $1 \times b + r$ before writing its digit. Extension: find two numbers in base five whose sum is $430_{5}$ with no regrouping at all."} (For example 230₅ + 200₅.)

**t4b02.k4** {ms: "Penyelesaian masalah", en: "Solving problems"}. SP 2.1.4, skills s11–s13, lessons 2, explore [].
- why: problems join the number value to an equation, a comparison or packing. Pupils skip the check that a digit is less than the base and a base is a whole number.
- approach: first ask what is unknown and in which base the answer is wanted; reject impossible roots aloud with the reject frame. The pencil hook shows pack sizes as place values, with an unknown digit.
- questions: (1) {ms: "Dalam $2k3_{5} = 73$, mengapakah $k$ mesti kurang daripada 5?", en: "In $2k3_{5} = 73$, why must $k$ be less than 5?"} (k = 4); (2) {ms: "Dalam $213_{n} = 58$, mengapakah $n = -\frac{11}{2}$ ditolak?", en: "In $213_{n} = 58$, why is $n = -\frac{11}{2}$ rejected?"} (n = 5).
- support: {ms: "Sokongan: jadual empat langkah Faham, Bentuk, Selesai, Tafsir; dalam Tafsir, semak bahawa setiap digit kurang daripada asas. Lanjutan: cipta satu masalah pembungkusan yang jawapannya $205_{6}$.", en: "Support: the four-stage table Faham, Bentuk, Selesai, Tafsir; in Tafsir, check that every digit is less than the base. Extension: create a packing problem whose answer is $205_{6}$."} (205₆ = 77. The four stages are t4b01's, APP content/packs.js:6.)

### 4.4 Skills s01–s13

A skill is secured at R2 after a streak of 3, or 5 for a choice skill (APP js/core/items.js:121-125). Each has an R3a family, the only source of a secured skill's Gaya SPM Kertas 1 item (APP js/core/ladder.js:125). Three options pass t4b01's guess limit at 5 in a row, (1/3)^5 ≈ 0.0041 ≤ 0.02; two would not (0.03125). Skill prereqs and tp are not read (G21); TP is suggested and unverified. "placevalue" stands for pre.f0b00.placevalue, and so on (4.10).

| Skill | Title ms / en | SP | Card | Families | Prereqs | TP | Secure | Confusable | Why |
|---|---|---|---|---|---|---|---|---|---|
| s01 | Digit asas b dan cara membaca angka / The digits of base b and reading a numeral | 2.1.1 | k1 | f01a, f01b | placevalue | 1 | choice 5 | | Only an option can show m01 and m02. |
| s02 | Nilai tempat dan nilai digit / Place value and digit value | 2.1.1 | k1 | f02 | placevalue, indices | 2 | 3 | s03 | m03 to m05 get a skill of their own. |
| s03 | Nilai nombor dalam asas sepuluh / The number value in base ten | 2.1.1 | k1 | f03 | indices | 2 | 3 | s02 | Every later card needs the value. |
| s04 | Daripada nilai tempat kepada angka / From place values to a numeral | 2.1.1 | k1 | f04 | indices | 3 | 3 | | The inverse of s03; m08 to m10. |
| s05 | Daripada asas sepuluh kepada asas lain / From base ten to another base | 2.1.2 | k2 | f05 | divide | 3 | 3 | s06 | Repeated division and the place-value method. |
| s06 | Penukaran melalui asas sepuluh / Converting through base ten | 2.1.2 | k2 | f06 | divide, indices | 3 | 3 | s05 | Two bases not both among 2, 4 and 8. |
| s07 | Asas dua, empat dan lapan / Bases two, four and eight | 2.1.2 | k2 | f07a, f07b | indices | 3 | 3 | s08 | The two directions show different errors (m14 and m17; m16). |
| s08 | Memilih kaedah penukaran / Choosing a conversion method | 2.1.2 | k2 | f08 | indices | 3 | choice 5 | s07 | A choice for m18, as the archive's a4 (ARC src/tools/content_t4b02.py:718-721). |
| s09 | Penambahan dalam asas yang sama / Addition in the same base | 2.1.3 | k3 | f09 | columns | 3 | 3 | s10 | Its errors differ from subtraction's (m19 to m23). |
| s10 | Penolakan dalam asas yang sama / Subtraction in the same base | 2.1.3 | k3 | f10a, f10b, f10c | columns | 3 | 3 | s09 | Across a 0 (m21) has its own family; f10c has no R2, so s10 is secured on subtraction. |
| s11 | Digit atau asas yang tidak diketahui / An unknown digit or base | 2.1.4 | k4 | f11a, f11b | linear, factorise; t4b01.s09 across chapters (N1, Q9) | 4 | 3 | | One skill for both cases (4.15). |
| s12 | Membandingkan nombor dalam asas berlainan / Comparing numbers in different bases | 2.1.2, 2.1.4 | k4 | f12 | indices | 3/4 | choice 5 | | A choice for m25, as the archive's a6 (ARC src/tools/content_t4b02.py:726-729). |
| s13 | Masalah pembungkusan / A packing problem | 2.1.4 | k4 | f13 | divide, indices | 5 | 3 | | The chapter's word problem, with Apa Diminta. |

### 4.5 Hooks

A hook is {prompt, opts (4), ans, reveal}. It gives no marks (Teka).

**k1** prompt {ms: "Sebanyak 23 biji guli dikumpulkan lima-lima. Berapakah bilangan kumpulan yang terbentuk, dan berapakah bilangan guli yang berbaki?", en: "A total of 23 marbles are put into groups of five. How many groups are there, and how many marbles are left over?"} Options: A {ms: "2 kumpulan, baki 3 biji", en: "2 groups, 3 left over"}; **B** {ms: "4 kumpulan, baki 3 biji", en: "4 groups, 3 left over"}; C {ms: "3 kumpulan, baki 8 biji", en: "3 groups, 8 left over"}; D {ms: "5 kumpulan, baki 0 biji", en: "5 groups, 0 left over"}. ans 1. Reveal {ms: "$23 = 4 \times 5 + 3$: 4 kumpulan lima dan baki 3. Dalam asas lima, 23 ditulis $43_{5}$ dan dibaca “empat tiga asas lima”.", en: "$23 = 4 \times 5 + 3$: 4 groups of five and 3 left over. In base five, 23 is written $43_{5}$ and read “four three base five”."}

**k2** prompt {ms: "Setiap suis hanya mempunyai dua keadaan: hidup (1) atau mati (0). Sebaris suis boleh menunjukkan nombor dalam asas dua. Berapakah bilangan suis paling sedikit yang diperlukan untuk menunjukkan 44?", en: "Each switch has only two states: on (1) or off (0). A row of switches can show a number in base two. What is the smallest number of switches needed to show 44?"} Options: A 2; B 4; **C** 6; D 44, the same in both languages. ans 2. Reveal {ms: "$44 = 32 + 8 + 4 = 101100_{2}$: enam digit asas dua, maka enam suis.", en: "$44 = 32 + 8 + 4 = 101100_{2}$: six base-two digits, so six switches."}

**k3** prompt {ms: "Telur dibungkus 5 biji sekotak. Bakul A berisi 2 kotak dan 4 biji telur. Bakul B berisi 1 kotak dan 3 biji telur. Selepas semua telur itu dicampurkan dan dibungkus semula, berapakah bilangan kotak penuh dan berapakah bilangan telur yang berbaki?", en: "Eggs are packed 5 to a box. Basket A holds 2 boxes and 4 eggs. Basket B holds 1 box and 3 eggs. After all the eggs are put together and packed again, how many full boxes are there, and how many eggs are left over?"} Options: A {ms: "3 kotak dan 7 biji", en: "3 boxes and 7 eggs"}; B {ms: "3 kotak dan 2 biji", en: "3 boxes and 2 eggs"}; **C** {ms: "4 kotak dan 2 biji", en: "4 boxes and 2 eggs"}; D {ms: "4 kotak dan 7 biji", en: "4 boxes and 7 eggs"}. ans 2. Reveal {ms: "$4 + 3 = 7 = 1 \times 5 + 2$: satu kotak baharu dan baki 2 biji. Maka $24_{5} + 13_{5} = 42_{5}$, iaitu $14 + 8 = 22$.", en: "$4 + 3 = 7 = 1 \times 5 + 2$: one new box and 2 eggs left over. So $24_{5} + 13_{5} = 42_{5}$, that is $14 + 8 = 22$."}

**k4** prompt {ms: "Pensel dibungkus 8 batang sepaket dan 8 paket sekotak. Sebuah kedai mempunyai 2 kotak, beberapa paket dan 5 batang pensel, iaitu 157 batang semuanya. Berapakah bilangan paket itu?", en: "Pencils are packed 8 to a packet and 8 packets to a box. A shop has 2 boxes, some packets and 5 pencils, 157 pencils in all. How many packets are there?"} Options: A 2; **B** 3; C 4; D 5. ans 1. Reveal {ms: "$2 \times 64 + 3 \times 8 + 5 = 157$, maka 3 paket, dan $157 = 235_{8}$.", en: "$2 \times 64 + 3 \times 8 + 5 = 157$, so 3 packets, and $157 = 235_{8}$."} The hook previews L6's unknown digit.

### 4.6 Kenal screens

A Kenal screen is {title, body, check: {ask, opts (3), ans, why, mis}, figure?}. Murid shows body, figure and check on one screen (APP js/murid.js:1001-1007); Kelas puts the check on a second (APP js/kelas.js:453-463). **So no body or figure may show its own check's answer.** Bodies are English gists with the archive lines to adapt. Each wrong option names one misconception (§6), the key none; keys fall 5, 5 and 6 on A, B and C (t4b01: 6, 3, 3). Figures wait for G14, and each is a §7.5 object; a screen with no figure named has none.

**k1[0]** {ms: "Proses pengumpulan", en: "The collection process"}. Teaches f01a. Figure collect {type: 'collect', n: 23, by: [10, 5]}: the same 23 marbles in tens (23) and in fives (43₅) (ARC src/tools/content_t4b02.py:327-328).
- Body: collect in groups of b, then every b groups into a bigger group; what is left at each level is one digit, so every digit is less than b (the hook's 23 in fives: 43₅). Adapt ARC src/tools/content_t4b02.py:323-331, :335-336; leave out :339-344, whose 23 in base three is this check's answer.
- Check: {ms: "Sebanyak 23 biji guli dikumpulkan tiga-tiga, kemudian setiap tiga kumpulan menjadi satu kumpulan besar. Angka manakah yang diperoleh dalam asas tiga?", en: "A total of 23 marbles are grouped in threes, then every three groups make one big group. Which numeral in base three is obtained?"} A $72_{3}$ (m01); **B $212_{3}$**; C $23_{3}$ (m01). Why {ms: "$23 = 2 \times 9 + 1 \times 3 + 2$: 2 kumpulan besar, 1 kumpulan dan baki 2, maka $212_{3}$. Digit 7 dan 3 tidak wujud dalam asas tiga.", en: "$23 = 2 \times 9 + 1 \times 3 + 2$: 2 big groups, 1 group and 2 left over, so $212_{3}$. There are no digits 7 and 3 in base three."}

**k1[1]** {ms: "Digit asas b dan cara membaca angka", en: "The digits of base b and how to read a numeral"}. Teaches f01a, f01b.
- Body: base b uses the digits 0 to b − 1, and b itself is written 10 in base b. A numeral in another base is read digit by digit, then its base: “empat tiga asas lima”, not “empat puluh tiga”. Adapt ARC src/tools/content_t4b02.py:332-334, :337-338, :347-351.
- Check (not 43₅, which the body reads): {ms: "Bagaimanakah $52_{6}$ dibaca?", en: "How is $52_{6}$ read?"} **A {ms: "lima dua asas enam", en: "five two base six"}**; B {ms: "lima puluh dua", en: "fifty-two"} (m02); C {ms: "lima puluh dua asas enam", en: "fifty-two base six"} (m02). Why {ms: "Angka dalam asas enam dibaca digit demi digit, diikuti asasnya. “Lima puluh” ialah bacaan dalam asas sepuluh.", en: "A numeral in base six is read digit by digit, followed by its base. “Fifty” is a base-ten reading."}

**k1[2]** {ms: "Nilai tempat dan nilai digit", en: "Place value and digit value"}. Teaches f02. Figure placechart {type: 'placechart', s: '2304', b: 5, only: 2}: 2304₅ under 125, 25, 5 and 1, with only the 3, in the 5² place, worked out (3 × 25 = 75); the archive figure works out every digit, the check's 250 included (ARC src/tools/content_t4b02.py:382-384).
- Body: the place values from the right are b⁰ = 1, b¹, b² and so on; a digit value is the digit times its place value (the 3 in 2304₅: 25 and 75). Adapt ARC src/tools/content_t4b02.py:364-380 with the numbers of :391-394; leave out :388-390, the 2's digit value.
- Check: {ms: "Apakah nilai digit bagi digit 2 dalam $2304_{5}$?", en: "What is the digit value of the digit 2 in $2304_{5}$?"} A 2 (m04); **B 250**; C 125 (m03). Why {ms: "Digit 2 berada di tempat $5^{3} = 125$, iaitu nilai tempatnya. Maka nilai digitnya ialah $2 \times 125 = 250$.", en: "The 2 is in the $5^{3} = 125$ place, which is its place value. So its digit value is $2 \times 125 = 250$."}

**k1[3]** {ms: "Nilai nombor dan bentuk cerakinan", en: "Number value and the expanded form"}. Teaches f03.
- Body: the number value is the sum of the digit values, in base ten, written out as the expanded form: 2304₅ = 2 × 5³ + 3 × 5² + 0 × 5 + 4 × 1 = 329. The 0 holds its place (234₅ = 69). Adapt ARC src/tools/content_t4b02.py:385-390, :396-398.
- Check: {ms: "Apakah nilai $312_{4}$ dalam asas sepuluh?", en: "What is the value of $312_{4}$ in base ten?"} **A 54**; B 312 (m07); C 52 (m06). Why {ms: "$3 \times 4^{2} + 1 \times 4 + 2 \times 1 = 48 + 4 + 2 = 54$. Tempat paling kanan bernilai $4^{0} = 1$, bukan 0.", en: "$3 \times 4^{2} + 1 \times 4 + 2 \times 1 = 48 + 4 + 2 = 54$. The place on the far right is worth $4^{0} = 1$, not 0."}

**k1[4]** {ms: "Daripada nilai tempat kepada angka", en: "From place values to a numeral"}. Teaches f04.
- Body: every place from the highest power down to b⁰ gets a digit, 0 where a power is missing; a power alone has the digit 1, and the terms may come in any order: 5³ + 2 × 5 = 1020₅ = 135. Adapt ARC shared/generators/t4b02.js:262-265, :272-278.
- Check: {ms: "Tulis $4 + 3 \times 5^{2}$ sebagai angka dalam asas lima.", en: "Write $4 + 3 \times 5^{2}$ as a numeral in base five."} A $43_{5}$ (m09); **B $304_{5}$**; C $34_{5}$ (m08). Why {ms: "$3 \times 5^{2} + 0 \times 5 + 4 \times 1$: tiada sebutan $5^{1}$, maka digitnya 0. Nilainya 79.", en: "$3 \times 5^{2} + 0 \times 5 + 4 \times 1$: there is no $5^{1}$ term, so its digit is 0. Its value is 79."}

**k2[0]** {ms: "Pembahagian berulang", en: "Repeated division"}. Teaches f05. Figure ladder {type: 'ladder', n: 44, b: 2}: 44 divided by 2 again and again, the remainders read upward to 101100₂ (the archive figure uses 45, ARC src/tools/content_t4b02.py:410-411).
- Body: divide by b again and again; each division is one round of collecting, its remainder one digit. Stop at a quotient of 0 and read the remainders from the bottom up. Adapt ARC src/tools/content_t4b02.py:401-413 with 44 in place of 45.
- Check: {ms: "Tukarkan 30 kepada asas empat.", en: "Convert 30 to base four."} A $231_{4}$ (m11); **B $132_{4}$**; C $32_{4}$ (m12). Why {ms: "$30 = 7 \times 4 + 2$, $7 = 1 \times 4 + 3$ dan $1 = 0 \times 4 + 1$. Baki dibaca dari bawah ke atas: $132_{4}$.", en: "$30 = 7 \times 4 + 2$, $7 = 1 \times 4 + 3$ and $1 = 0 \times 4 + 1$. The remainders are read from the bottom up: $132_{4}$."}

**k2[1]** {ms: "Penukaran menggunakan nilai tempat", en: "Converting by place values"}. Teaches f05.
- Body: list the new base's place values up to the number; from the left, see how often each fits into what is left, with 0 for a place not used: 44 = 32 + 8 + 4 = 101100₂, as k2[0]'s repeated division gives, and 44 = 1 × 27 + 1 × 9 + 2 × 3 + 2 = 1122₃. Adapt ARC src/tools/content_t4b02.py:417-429 with 44 in place of 45 (§8.2), in Malay with "mengandungi" (:427), not "ambil" (:419) or :427's "mengambil"; leave out :430-433, the archive's quick check, which is this check.
- Check: {ms: "Tulis 19 dalam asas tiga.", en: "Write 19 in base three."} A $21_{3}$ (m08); **B $201_{3}$**; C $102_{3}$ (m11). Why {ms: "Nilai tempat asas tiga ialah 9, 3 dan 1, dan $19 = 2 \times 9 + 0 \times 3 + 1$. Maka $201_{3}$, dengan digit 0 di tempat yang bernilai 3.", en: "The place values of base three are 9, 3 and 1, and $19 = 2 \times 9 + 0 \times 3 + 1$. So $201_{3}$, with the digit 0 in the place worth 3."}

**k2[2]** {ms: "Daripada satu asas kepada asas lain melalui asas sepuluh", en: "From one base to another through base ten"}. Teaches f06, f08.
- Body: unless both bases are among two, four and eight, find the number value first, then divide: 352₆ = 140 = 2030₄. Dividing 352 itself gives 11200₄ (= 352); digit by digit gives 3112₄ (= 214). Adapt ARC src/tools/content_t4b02.py:441-448, but not its sentence at :447-448 that allows a shortcut "only when one base is a power of the other", which fails for bases four and eight (§8.1).
- Check: {ms: "Tukarkan $21_{3}$ kepada asas dua.", en: "Convert $21_{3}$ to base two."} A $10101_{2}$ (m07); B $101_{2}$ (m13); **C $111_{2}$**. Why {ms: "$21_{3} = 2 \times 3 + 1 = 7$, dan $7 = 111_{2}$. Nombor 21 bukan nilai $21_{3}$.", en: "$21_{3} = 2 \times 3 + 1 = 7$, and $7 = 111_{2}$. The number 21 is not the value of $21_{3}$."}

**k2[3]** {ms: "Asas dua kepada asas lapan", en: "Base two to base eight"}. Teaches f07a, f08. Figure groups {type: 'groups', s: '1011100', k: 3}: 1011100₂ in threes from the right, with 4, 2, 1 under each group (ARC src/tools/content_t4b02.py:455-456).
- Body: 8 = 2³, so one base-eight digit is three base-two digits. Group from the right, 0s in front of a short group: 1011100₂ = 1 · 011 · 100 = 134₈ (= 92), not 560₈ (= 368) from the left. Adapt ARC src/tools/content_t4b02.py:449-462, leaving out :471-474 (the archive's quick check, which is this check), with 1011100₂ for 101101₂, which gives 55₈ from either end (ARC DECISIONS.md:52).
- Check: {ms: "Tukarkan $11010_{2}$ kepada asas lapan.", en: "Convert $11010_{2}$ to base eight."} **A $32_{8}$**; B $62_{8}$ (m14); C $23_{8}$ (m17). Why {ms: "Dari kanan: 010 memberi 2 dan 011 memberi 3. Maka $32_{8}$, iaitu 26.", en: "From the right: 010 gives 2 and 011 gives 3. So $32_{8}$, which is 26."}

**k2[4]** {ms: "Asas lapan kepada asas dua, dan asas empat", en: "Base eight to base two, and base four"}. Teaches f07a, f07b, f08.
- Body: back to base two, each base-eight digit becomes exactly three base-two digits, 0s kept: 53₈ = 101 · 011 = 101011₂. For base four (4 = 2²), group in twos from the right: 35₈ = 11101₂ = 1 · 11 · 01 = 131₄. Adapt ARC src/tools/content_t4b02.py:463-470.
- Check (not the grouping rule, which the body states): {ms: "Tukarkan $11011_{2}$ kepada asas empat.", en: "Convert $11011_{2}$ to base four."} A $33_{4}$ (m18); B $311_{4}$ (m14); **C $123_{4}$**. Why {ms: "$4 = 2^{2}$, maka kumpulkan dua-dua digit dari kanan: 1, 10 dan 11 memberi 1, 2 dan 3. Maka $123_{4}$, iaitu 27.", en: "$4 = 2^{2}$, so group the digits in twos from the right: 1, 10 and 11 give 1, 2 and 3. So $123_{4}$, which is 27."}

**k3[0]** {ms: "Penambahan dalam asas yang sama", en: "Addition in the same base"}. Teaches f09, f10c. Figure column {type: 'column', a: '243', c: '132', b: 5, op: '+'}: 243₅ + 132₅ in column form, with the regrouped 1s above (ARC src/tools/content_t4b02.py:486-487).
- Body: add from the right; a column total of b or more holds one group of b, so write the total minus b and regroup 1 to the next column: 243₅ + 132₅ = 430₅ (73 + 42 = 115). Adapt ARC src/tools/content_t4b02.py:481-493.
- Check: {ms: "Hitung $3_{4} + 2_{4}$.", en: "Work out $3_{4} + 2_{4}$."} **A $11_{4}$**; B $5_{4}$ (m19); C $12_{4}$ (m23). Why {ms: "$3 + 2 = 5 = 1 \times 4 + 1$: tulis 1 dan kumpul semula 1. Maka $11_{4}$. Digit 5 tidak wujud dalam asas empat.", en: "$3 + 2 = 5 = 1 \times 4 + 1$: write 1 and regroup 1. So $11_{4}$. There is no digit 5 in base four."}

**k3[1]** {ms: "Penolakan dalam asas yang sama", en: "Subtraction in the same base"}. Teaches f10a, f10b, f10c.
- Body: when the top digit is smaller, regroup 1 from the left, worth b here, not ten; across a 0, the 0 gets b, passes 1 on and keeps b − 1: 402₅ − 143₅ = 204₅ (102 − 48 = 54). Adapt ARC src/tools/content_t4b02.py:494-509 and ARC shared/generators/t4b02.js:161-162.
- Check: {ms: "Hitung $40_{6} - 15_{6}$.", en: "Work out $40_{6} - 15_{6}$."} A $25_{6}$ (m19); B $31_{6}$ (m22); **C $21_{6}$**. Why {ms: "Kumpul semula 1 daripada 4: lajur sa menjadi $0 + 6 = 6$, dan $6 - 5 = 1$; kemudian $3 - 1 = 2$. Maka $21_{6}$, iaitu $24 - 11 = 13$.", en: "Regroup 1 from the 4: the ones column becomes $0 + 6 = 6$, and $6 - 5 = 1$; then $3 - 1 = 2$. So $21_{6}$, that is $24 - 11 = 13$."}

**k4[0]** {ms: "Digit yang tidak diketahui", en: "An unknown digit"}. Teaches f11a.
- Body: expand with the unknown digit, solve the linear equation, and check that the digit is less than the base: 2k3₅ = 73 gives 50 + 5k + 3 = 73, so k = 4. A two-digit unknown base works alike: 21ₙ = 13 gives 2n + 1 = 13, so n = 6. Adapt ARC src/tools/content_t4b02.py:526-534.
- Check: {ms: "Diberi $2k_{6} = 17$. Cari nilai $k$.", en: "Given $2k_{6} = 17$, find the value of $k$."} **A 5**; B 15 (m04); C $-3$ (m07). Why {ms: "$2 \times 6 + k = 17$, maka $k = 5$, dan $5 < 6$. Nilai 15 dan $-3$ bukan digit asas enam.", en: "$2 \times 6 + k = 17$, so $k = 5$, and $5 < 6$. The values 15 and $-3$ are not digits of base six."}

**k4[1]** {ms: "Asas yang tidak diketahui", en: "An unknown base"}. Teaches f11b.
- Body: a three-digit numeral gives a quadratic in n: 213ₙ = 58 gives 2n² + n − 55 = 0, that is (2n + 11)(n − 5) = 0. Keep the root that is a whole number greater than every digit, n = 5, and reject n = −11/2. Adapt ARC src/tools/content_t4b02.py:535-539 and ARC shared/generators/t4b02.js:540.
- Check: {ms: "Persamaan $211_{n} = 37$ memberi $(2n + 9)(n - 4) = 0$. Apakah nilai $n$?", en: "The equation $211_{n} = 37$ gives $(2n + 9)(n - 4) = 0$. What is the value of $n$?"} A $-\frac{9}{2}$ (m24); B {ms: "4 dan $-\frac{9}{2}$", en: "4 and $-\frac{9}{2}$"} (m24); **C 4**. Why {ms: "Asas ialah nombor bulat yang lebih besar daripada setiap digitnya, maka $n = 4$, dan $n = -\frac{9}{2}$ ditolak. Semak: $2 \times 16 + 4 + 1 = 37$.", en: "A base is a whole number greater than each of its digits, so $n = 4$, and $n = -\frac{9}{2}$ is rejected. Check: $2 \times 16 + 4 + 1 = 37$."}

**k4[2]** {ms: "Membandingkan nombor dalam asas berlainan", en: "Comparing numbers in different bases"}. Teaches f12.
- Body: numerals in different bases are not compared by their look (the most digits, the largest base, the largest digits). Change each to base ten first: 2012₃, 135₆ and 111011₂ are all 59. Adapt ARC src/tools/content_t4b02.py:540-546.
- Check (the archive's a6 without 22₅, ARC src/tools/content_t4b02.py:726-729): {ms: "Antara yang berikut, nombor manakah yang terbesar?", en: "Which of these numbers is the largest?"} A $1101_{2}$ (m25); B $32_{4}$ (m25); **C $120_{3}$**. Why {ms: "$1101_{2} = 13$, $32_{4} = 14$ dan $120_{3} = 15$. Angka yang mempunyai paling banyak digit tidak semestinya yang terbesar.", en: "$1101_{2} = 13$, $32_{4} = 14$ and $120_{3} = 15$. The numeral with the most digits is not necessarily the largest."}

**k4[3]** {ms: "Masalah pembungkusan", en: "A packing problem"}. Teaches f13.
- Body: each pack size is a place value: with 6 eggs to a box and 6 boxes to a carton, a carton holds 6² = 36 eggs. Write the count in base 6 with 0 for an empty place, add counts in one base only, and answer in the base asked for. Adapt ARC src/tools/content_t4b02.py:547-559 and the steps of Example 4, :674-696.
- Check: {ms: "Telur dibungkus 6 biji sekotak dan 6 kotak sekarton. Terdapat 2 karton, tiada kotak dan 5 biji telur yang belum dibungkus. Berapakah bilangan telur itu?", en: "Eggs are packed 6 to a box and 6 boxes to a carton. There are 2 cartons, no boxes and 5 eggs that are not yet packed. How many eggs is that?"} A 205 (m07); B 17 (m08); **C 77**. Why {ms: "$2 \times 36 + 0 \times 6 + 5 = 77$, iaitu $205_{6}$. Digit 0 mengekalkan tempat kotak.", en: "$2 \times 36 + 0 \times 6 + 5 = 77$, that is $205_{6}$. The 0 holds the place of the boxes."}

### 4.7 Lesson plans L1–L7

Every plan meets the players' tests (APP tests/unit.test.cjs:282-298, :361-362): segments of 8, 12, 15 and 5 minutes, catalogue modules, a 2-item exit ticket, one R3a hinge, a team round of 3 or more R3a items, only the lesson's skills outside ulang, one or two Kenapa? prompts, and a simple first worked example per skill. Semak Asas asks 3 to 5 items (pack pre's rule, APP content/packs.js:6) on exactly the lesson's prerequisites. A card's hook opens its first lesson; each Kenal screen comes once, in order. L1, in the shape of a t4b01 plan:

```json
{"n": 1, "skills": ["t4b02.s01","t4b02.s02"], "segments": [
  {"seg": "ulang", "min": 8, "steps": [
    {"module":"semak-asas","items":[{"family":"pre.f0b00.placevalue","rung":"R2","n":2},{"family":"pre.f3b01.indices","rung":"R2","n":2}]}
  ]},
  {"seg": "ajar", "min": 12, "steps": [
    {"module":"teka","ref":"hook"},
    {"module":"kenal","screens":[0,1,2]},
    {"module":"contoh","items":[{"family":"t4b02.f02","rung":"R0","n":1,"simple":true,"explain":true}]},
    {"module":"mula","items":[{"family":"t4b02.f02","rung":"R1","n":2}]},
    {"module":"engsel","items":[{"family":"t4b02.f02","rung":"R3a","n":1}]}
  ]},
  {"seg": "latih", "min": 15, "steps": [
    {"module":"biasa","items":[{"family":"t4b02.f01a","rung":"R2","n":3},{"family":"t4b02.f01b","rung":"R2","n":2},{"family":"t4b02.f02","rung":"R2","n":5}]},
    {"module":"pasukan","items":[{"family":"t4b02.f01a","rung":"R3a","n":2},{"family":"t4b02.f01b","rung":"R3a","n":1},{"family":"t4b02.f02","rung":"R3a","n":3}]}
  ]},
  {"seg": "semak", "min": 5, "steps": [
    {"module":"tiket-keluar","items":[{"family":"t4b02.f02","rung":"R2","n":1},{"family":"t4b02.f01a","rung":"R3a","n":1}]}
  ]}
]}
```

L1 covers notes section 1 and the first half of section 2. As in t4b01's k1/1, the choice skill s01 has no worked example, and the hinge is on place value. All three Kenal screens precede f02's first item step (4.8).

The other six plans use this notation: "f03 R2×3" is {family: t4b02.f03, rung: R2, n: 3}; "s" and "e" mark simple and explain; "f02 ‹cari-silap›" is a step of its own, {module: cari-silap, items: [{family: t4b02.f02, variant: cari-silap, n: 1}]}, as in t4b01's plans (APP js/core/lesson.js:48-50; APP content/packs.js:6); and a check is named by the last part of its id.

| Lesson | ulang | ajar | latih | semak |
|---|---|---|---|---|
| L2 k1/2: s03, s04 | semak-asas indices R2×3; campur f02 R2, f01a R2; f02 ‹cari-silap› | kenal [3]; contoh f03 R0 s e; mula f03 R1; kenal [4]; contoh f04 R0 s e; engsel f03 R3a | biasa f03 R2×3, f04 R2×4; pasukan f03 R3a×2, f04 R3a; gaya-spm-k2 f03 R3b | tiket-keluar f04 R2, f03 R3a |
| L3 k2/1: s05, s06 | semak-asas divide R2×2, indices R2; campur f03 R2, f04 R2; f03 ‹cari-silap› | teka; kenal [0, 1]; contoh f05 R0 s e; mula f05 R1; kenal [2]; contoh f06 R0 s e; engsel f06 R3a | biasa f05 R2×4, f06 R2×3; pasukan f05 R3a×2, f06 R3a×2; gaya-spm-k2 f06 R3b | tiket-keluar f05 R2, f06 R3a |
| L4 k2/2: s07, s08 | semak-asas indices R2×3; campur f05 R2, f06 R2; f05 ‹cari-silap› | kenal [3, 4]; contoh f07a R0 s e; mula f07a R1; contoh f07b R0 s; engsel f07a R3a | biasa f07a R2×3, f07b R2×3, f08 R2×3; pasukan f08 R3a×2, f07a R3a×2 | tiket-keluar f07b R2, f08 R3a |
| L5 k3/1: s09, s10 | semak-asas columns R2×3; campur f07a R2, f08 R2; f06 ‹skrip-belum-lengkap› | teka; kenal [0]; contoh f09 R0 s e; kenal [1]; contoh f10a R0 s e; mula f10a R1; engsel f09 R3a | biasa f09 R2×3, f10a R2×3, f10b R2×2; pasukan f09 R3a×2, f10a R3a×2; gaya-spm-k2 f10c R3b | tiket-keluar f10a R2, f09 R3a |
| L6 k4/1: s11 | semak-asas linear R2×2, factorise R2×2; campur f09 R2, t4b01.f09a R2; f10a ‹cari-silap› | teka; kenal [0, 1]; contoh f11a R0 s e; mula f11a R1; contoh f11b R0 s e; mula f11b R1; engsel f11b R3a | biasa f11a R2×3, f11b R2×2; pasukan f11b R3a×3; gaya-spm-k2 f11b R3b | tiket-keluar f11a R2, f11b R3a |
| L7 k4/2: s12, s13 | semak-asas indices R2×2, divide R2; campur f11a R2, f11b R2; f11b ‹skrip-belum-lengkap› | kenal [2]; kenal [3]; f13 ‹apa-diminta›; contoh f13 R0 s e; mula f13 R1; engsel f13 R3a | biasa f12 R2×3, f13 R2×3; pasukan f12 R3a×2, f13 R3a×2; gaya-spm-k2 f13 R3b | tiket-keluar f13 R2, f12 R3a |

Why each plan looks as it does:
- **L2**: the rest of notes section 2, the number value both ways; the hinge is on f03, the card's Paper 2 item.
- **L3**: notes section 3 and the start of section 4; Kenal k2[0] and k2[1], the two methods, come before f05's first item.
- **L4**: the rest of section 4. Both grouping screens come first: s07 includes base four, and its whole ladder runs at its first item step (4.8). One Kenapa? prompt, since f07b repeats f07a's rule.
- **L5**: notes section 5 in one lesson, as t4b01's k2 has one; subtraction across a 0 (f10b) is practised in biasa.
- **L6**: the equations of notes section 6. Semak Asas checks linear equations and factorising with a = 1; campur gives one t4b01.f09a item (a ≠ 1) for a second k3 item, so ulang stays at 13 screens, t4b01's most. The test allows it (APP tests/unit.test.cjs:298), but t4b01's families must be loaded beside t4b02's (G1, N1). t4b01.f09a has R0 to R3b and draws a from 2 to 5 (APP content/t4-b01/families.js:1038-1041).
- **L7**: comparing and packing; Apa Diminta comes before the worked example, as in t4b01's k4/2.

### 4.8 Murid route per card

The script walks the route of a pupil who is always right, re-implementing APP js/core/ladder.js:53-127 and :201-243; the walk was checked act for act against the players' `LD.cardStep`. It gives 118 acts (k1 36, k2 35, k3 18, k4 29): 4 Teka, 6 Semak Asas, 16 Kenal, 13 Contoh (R0), 20 Mula (R1), 45 Biasa (R2), 13 Gaya SPM Kertas 1 (R3a) and 1 Apa Diminta. All 13 skills are secured. A skill with an R1 family takes 7 acts (R0, R1 twice, R2 three times, R3a), as does a choice skill (R0, R2 five times, R3a); s13 adds Apa Diminta before its first R2 (APP js/core/ladder.js:85-88). Each act takes the next of the skill's families that have its rung (APP js/core/ladder.js:53-59): s07 runs Contoh f07a, Mula f07b, f07a, Biasa f07b, f07a, f07b, R3a f07a.

- **k1:** Teka; Semak placevalue, indices; Kenal 0, 1, 2; s02; s01; Kenal 3; s03; Kenal 4; s04.
- **k2:** Teka; Semak divide; Kenal 0, 1; s05; Kenal 2; s06; Kenal 3, 4; s07; s08.
- **k3:** Teka; Semak columns; Kenal 0; s09; Kenal 1; s10, on f10a and f10b. f10c, with only R0 and R3b, is met in Kelas, not on this route.
- **k4:** Teka; Semak linear, factorise; Kenal 0, 1; s11, with R3a from f11b; Kenal 2, 3; s13; s12.

**Why the Kenal steps sit where they do.** A card's route (APP js/core/ladder.js:217-243) walks only the ajar steps (:227). An item step hands over to its family's skill (:232-236) until that skill is secured and its R3a item done, so a skill's whole ladder runs at its first item step. A later Kenal step would come only when all the plan's skills are secured, and then the plan is skipped (:223): the screen is never shown, as the script shows with k4[0] and k4[1] placed after f11a's worked example. So each Kenal screen sits before the first item step of every family it teaches; the script checks this for all 16.

### 4.9 Time

Kelas screens per segment follow APP js/core/lesson.js:26-80, checked against the players' `LS.build` on the six t4b01 lessons and the seven t4b02 plans. Latih lines are the solution lines of Latih's R2 and R3a items: n times the number of lines in the family's R2 bottom-out, which shows every line (§5.1). f09, f10a and f10b write one line per column (§5.12 to §5.14), so theirs are means over seeds 1 to 20000 of their own R2 draws: 6.50, 6.04 and 6.09. For t4b01, the lines are the mean length of each family's R2 bottom-out (`it.bottom.steps`) over seeds 1 to 20000, measured with the players' own items.

| Lesson | ulang | ajar | latih | semak | All | Latih lines |
|---|---|---|---|---|---|---|
| L1 k1/1 | 10 | 13 | 20 | 3 | 46 | 40 |
| L2 k1/2 | 11 | 10 | 15 | 3 | 39 | 50 |
| L3 k2/1 | 11 | 13 | 16 | 3 | 43 | 32 |
| L4 k2/2 | 11 | 10 | 17 | 3 | 41 | 42 |
| L5 k3/1 | 11 | 11 | 17 | 3 | 42 | 75 |
| L6 k4/1 | 13 | 12 | 13 | 3 | 41 | 45 |
| L7 k4/2 | 11 | 10 | 15 | 3 | 39 | 50 |
| t4b01, six lessons | 10, 11, 13, 13, 11, 11 | 13, 16, 11, 12, 9, 8 | 20, 20, 15, 17, 16, 15 | 3 each | 46, 50, 42, 45, 39, 37 | 39, 36.6, 31.5, 52.5, 38.6, 51.7 |

No t4b02 segment has more screens than t4b01's largest (13, 16, 20 and 3). Six t4b02 Latih segments ask for at most 50 lines, against t4b01's heaviest, 52.5. L5's asks for about 75, as each of its sums and differences writes one line per column, so a class trial should time L5's Latih first. A skill carried over from an earlier lesson adds one ulang screen (APP js/core/lesson.js:30-33), so L6 can reach 14. Only a class trial will show whether the minutes hold.

### 4.10 Prerequisite checks

| Check | Title ms / en | Origin | Draws | Used by |
|---|---|---|---|---|
| pre.f1b06.linear (reused) | as in pack pre | Form 1, Chapter 6 | px + q = r, p from 2 to 5 (APP content/prereq/families.js:172-180) | s11 |
| pre.f2b02.factorise (reused) | as in pack pre | Form 2, Chapter 2 | x² − k², or x² + bx + c: always a = 1 (APP content/prereq/families.js:132-151) | s11 |
| pre.f0b00.placevalue (new) | Nilai tempat dan nilai digit dalam asas sepuluh / Place value and digit value in base ten | primary school, to be checked | the place value or the digit value of one digit of a whole number, as the archive's recall item r1 (ARC src/tools/content_t4b02.py:258-261) | s01, s02 |
| pre.f0b00.divide (new) | Pembahagian dengan baki / Division with a remainder | primary school, to be checked | the quotient and the remainder of a whole number divided by 2 to 9 | s05, s06, s13 |
| pre.f0b00.columns (new) | Tambah dan tolak dalam bentuk lazim / Column addition and subtraction | primary school, to be checked | a column addition or subtraction in base ten with regrouping, also across a 0 | s09, s10 |
| pre.f3b01.indices (new) | Indeks: $b^{n}$ dan $b^{0} = 1$ / Indices: $b^{n}$ and $b^{0} = 1$ | Form 3, Chapter 1, to be checked | the value of b^n for b from 2 to 9 and n from 0 to 5, with b⁰ = 1 and b¹ = b among the items, as recall item r2 (ARC src/tools/content_t4b02.py:262-265) | s02, s03, s04, s06, s07, s08, s12, s13 |

The new checks take pack pre's rungs R0, R2 and R3a (APP content/prereq/families.js:20); their generators are yet to be written, so Draws is the design. n stops at 5: a six-digit base-two numeral, the keypad's limit (APP js/core/widgets.js:118), has place values up to 2⁵ = 32, and 9⁵ = 59049 fits. Each reused check needs t4b02.s11 in its used_by.

**Writing the new checks.** Each is one family in APP content/prereq/families.js, written as pack pre's eight are (:18-20, :23-48): skill and family share the check's id; rungs R0, R2 and R3a; int slots labelled with what is worked out (of pack pre's, only linear's slot is num, :178); a key, three distractors and one hint; and steps whose last line holds the blank. divide has two slots, the quotient and the remainder, and divides N from 20 to 400 by d from 2 to 9, the range of f05's first division (§5.7); the others have one slot. Pack pre's distractors name t4b01's misconceptions (:16). Here placevalue names t4b02's m04 and m03, as r1's options 8 and 100 (ARC src/tools/content_t4b02.py:259); indices names m06, as r2's option 0 (:263), and t4b01.m34 for $2b$ in place of $b^{2}$, as pack pre's squares check does (APP content/prereq/families.js:61); columns can name m22, whose feedback holds in base ten. No id fits divide's slips, so its distractors name none unless the author adds one. Its Tanya question is then the glossary's baki / remainder, the one term its title holds (APP js/core/tanya.js:73-80); t4b01's glossary holds none (APP content/packs.js:6), so the per-chapter test asks only the checks on the chapter's list (§7.7).

**The gap in the reused factorising check.** pre.f2b02.factorise draws only a = 1, but in B7's second case (ARC shared/generators/t4b02.js:489-492) the quadratic in n keeps a leading coefficient above 1 after the common factor is taken out (:477-480) in 58.6% of draws, counted exactly over the generator's ranges (Q9's seeded sample: 909 of 1498, 60.7%). So L6 adds one t4b01.f09a item (a ≠ 1) in ulang (4.7), making t4b01.s09 a prerequisite from another chapter, which the players cannot record: they take prerequisites only from semak-asas steps (APP js/core/ladder.js:201-211). That is N1 (Q9).

**The G5 problem.** `from` holds only a form and a chapter, which a primary-school check lacks; a null prints "Tingkatan , Bab " (APP js/murid.js:47, :422, :954; APP js/core/ui.js:84). The scope "Tingkatan 1 dan 2" is fixed (APP js/murid.js:44, :168; APP content/packs.js:6), and Form 3 lies outside it. The one prereq pack (APP js/core/items.js:42) would hold 12 checks, all asked by the Asas sedia badge (APP js/core/badges.js:26; APP tests/unit.test.cjs:450-452). Q8 asks the owner.

**The fallback until G5** sets the four new checks aside, with their semak-asas items; the test asks for d1 only where a semak-asas step exists (APP tests/unit.test.cjs:303). L6 keeps its two reused checks; L2 to L5 and L7 keep campur and a variant step. **L1 keeps no ulang step at all**, only its segment screen, so the teacher asks the archive's recall items r1 and r2 aloud (ARC src/tools/content_t4b02.py:258-265).

### 4.11 Principles p01–p25 and Kenapa?

A principle is {id, rule, used_by}; Tanya reads used_by (APP js/core/tanya.js:55). Its rules question lists every principle whose used_by holds the family (APP js/core/tanya.js:78, :87), and the players' test allows at most four (APP tests/unit.test.cjs:563), so no family is in more than four used_by lists. Strands, for this brief only: digits and reading p01–p03; place value p04–p08; repeated division p09–p11; grouping p12–p15; column arithmetic p16–p20; an unknown digit or base p21–p22; comparing and packing p23–p25.

| Id | Rule ms / en | used_by |
|---|---|---|
| p01 | Dalam asas $b$, digitnya dari 0 hingga $b - 1$, dan asas itu sendiri ditulis $10_{b}$. / In base $b$ the digits run from 0 to $b - 1$, and the base itself is written $10_{b}$. | f01a |
| p02 | Proses pengumpulan: setiap $b$ unit dikumpulkan menjadi satu kumpulan, dan setiap $b$ kumpulan menjadi satu kumpulan yang lebih besar; yang berbaki pada setiap peringkat menjadi satu digit. / The collection process: every $b$ units are collected into one group, and every $b$ groups into one bigger group; what is left over at each level becomes one digit. | f01a |
| p03 | Angka dalam asas selain sepuluh dibaca digit demi digit, diikuti asasnya: $43_{5}$ dibaca “empat tiga asas lima”. / A numeral in a base other than ten is read digit by digit, followed by its base: $43_{5}$ is read “four three base five”. | f01b |
| p04 | Nilai tempat dari kanan ialah $b^{0} = 1$, $b^{1}$, $b^{2}$ dan seterusnya; setiap tempat bernilai $b$ kali tempat di sebelah kanannya. / The place values from the right are $b^{0} = 1$, $b^{1}$, $b^{2}$ and so on; each place is worth $b$ times the place on its right. | f02, f03, f04, f11a, f11b |
| p05 | Nilai digit ialah hasil darab digit itu dengan nilai tempatnya. / The digit value of a digit is the digit multiplied by its place value. | f02, f03 |
| p06 | Nilai nombor ialah hasil tambah nilai digit bagi semua digitnya, dalam asas sepuluh. / The number value is the sum of the digit values of all its digits, in base ten. | f02, f03, f06, f11a, f11b, f13 |
| p07 | Digit 0 mengekalkan tempat: tanpa 0, digit di sebelah kirinya beralih ke tempat yang salah. / A 0 digit holds a place: without it, the digits on its left move to the wrong places. | f04, f07b |
| p08 | Kuasa tanpa digit di hadapannya mempunyai digit 1: $5^{3}$ ialah $1 \times 5^{3}$. / A power with no digit in front has the digit 1: $5^{3}$ is $1 \times 5^{3}$. | f04, f11a |
| p09 | Setiap pembahagian dengan $b$ ialah satu pusingan pengumpulan: hasil bahagi ialah bilangan kumpulan dan baki ialah satu digit. / Each division by $b$ is one round of collecting: the quotient is the number of groups and the remainder is one digit. | f05 |
| p10 | Baki pertama ialah digit sa, maka baki dibaca dari bawah ke atas. / The first remainder is the ones digit, so the remainders are read from the bottom up. | f05, f13 |
| p11 | Teruskan pembahagian sehingga hasil bahagi menjadi 0; baki terakhir ialah digit paling kiri. / Keep dividing until the quotient is 0; the last remainder is the leftmost digit. | f05 |
| p12 | Antara asas dua, empat dan lapan, tukar dengan mengumpulkan digit melalui asas dua, kerana $4 = 2^{2}$ dan $8 = 2^{3}$; antara asas lain, tukar melalui asas sepuluh. / Between bases two, four and eight, convert by grouping digits through base two, because $4 = 2^{2}$ and $8 = 2^{3}$; between other bases, convert through base ten. | f06, f08 |
| p13 | $8 = 2^{3}$, maka satu digit asas lapan bersamaan tiga digit asas dua; $4 = 2^{2}$, maka satu digit asas empat bersamaan dua digit asas dua. / $8 = 2^{3}$, so one base-eight digit stands for three base-two digits; $4 = 2^{2}$, so one base-four digit stands for two base-two digits. | f06, f07a, f07b, f08 |
| p14 | Kumpulan digit asas dua dibentuk dari kanan; tambah 0 di hadapan kumpulan paling kiri jika kumpulan itu pendek. / The groups of base-two digits are formed from the right; put 0s in front of the leftmost group if it is short. | f05, f06, f07a |
| p15 | Setiap digit asas lapan ditulis sebagai tepat tiga digit asas dua, termasuk 0 di hadapan. / Each base-eight digit is written as exactly three base-two digits, 0s in front included. | f07a, f07b |
| p16 | Jika jumlah satu lajur ialah $b$ atau lebih, tulis jumlah itu tolak $b$ dan kumpul semula 1 ke lajur di sebelah kiri. / If a column total is $b$ or more, write the total minus $b$ and regroup 1 to the column on the left. | f09, f10a, f10c |
| p17 | 1 yang dikumpul semula bernilai $b$, bukan sepuluh. / A regrouped 1 is worth $b$, not ten. | f09, f10a, f10b, f10c |
| p18 | Dalam penolakan, jika digit atas lebih kecil, kumpul semula 1 daripada lajur di sebelah kiri; 1 itu bernilai $b$ dalam lajur ini. / In subtraction, if the top digit is smaller, regroup 1 from the column on the left; that 1 is worth $b$ in this column. | f09, f10a, f10b, f10c |
| p19 | Apabila merentasi digit 0, setiap 0 menerima $b$, memberi 1 ke kanan dan tinggal $b - 1$. / Across a 0, each 0 gets $b$, passes 1 on to the right and keeps $b - 1$. | f10a, f10b |
| p20 | Semak jawapan melalui asas sepuluh: tukar setiap nombor kepada asas sepuluh dan hitung semula. / Check an answer through base ten: change each number to base ten and work it out again. | f09, f10b, f12 |
| p21 | Setiap digit mesti kurang daripada asas, dan asas ialah nombor bulat yang lebih besar daripada setiap digitnya. / Every digit must be less than the base, and a base is a whole number greater than each of its digits. | f11a, f11b |
| p22 | Jika hasil darab dua faktor ialah 0, sekurang-kurangnya satu faktor itu ialah 0. / If the product of two factors is 0, at least one of the factors is 0. | f11b |
| p23 | Angka dalam asas berlainan dibandingkan selepas setiap satu ditukar kepada asas sepuluh, bukan berdasarkan rupanya. / Numerals in different bases are compared after each one is changed to base ten, not by their look. | f12 |
| p24 | Dalam masalah pembungkusan, setiap saiz bungkusan ialah satu nilai tempat: $b$, $b^{2}$, $b^{3}$ dan seterusnya. / In a packing problem each pack size is a place value: $b$, $b^{2}$, $b^{3}$ and so on. | f13 |
| p25 | Dua bilangan hanya boleh ditambah dalam asas yang sama. / Two counts can be added only in the same base. | f13 |

p19's "memberi" follows ARC shared/generators/t4b02.js:161-162.

**Kenapa?** The eleven explain families, each with its rule and two foils (true rules that do not justify the step, as in t4b01), all listing the family in used_by; §5 names the step: f02 p05 (foils p06, p04); f03 p06 (p05, p04); f04 p07 (p08, p04); f05 p10 (p09, p14); f06 p12 (p13, p14); f07a p14 (p13, p15); f09 p16 (p18, p20); f10a p18 (p16, p19); f11a p06 (p21, p08); f11b p21 (p22, p06); f13 p24 (p25, p10).

### 4.12 Glossary

Seventeen pairs, in the archive's order, each with its archive definition's line for the author's review. An entry is {ms, en}, with status "verify" for a term awaiting a teacher's check (APP js/core/ui.js:254); it holds no definition, and Tanya indexes it as words (APP js/core/tanya.js:61). Each entry, Malay and English, takes the form its Kenal body uses, so that it taps on a screen in that language (APP js/core/ui.js:216-218, :223; §9.2):

asas sepuluh / base ten (ARC src/tools/content_t4b02.py:762); asas nombor / number base (:763); proses pengumpulan / collection process (:764); digit / digit (:765); angka / numeral (:766); asas dua / base two (:767); nilai tempat / place value (:768); nilai digit / digit value (:769); nilai nombor / number value (:770); bentuk cerakinan / expanded form (:771); hasil bahagi / quotient (:772); baki / remainder (:773); pembahagian berulang / repeated division (:774); asas lapan / base eight (:775); mengumpulkan tiga-tiga digit / grouping in threes (:776); bentuk lazim / column form (:777); mengumpul semula / regroup (:778).

"digit" is spelled the same in both languages, so it never taps (APP js/core/ui.js:213-214; G22). The forms listed are the archive's; where a Kenal body uses another form, such as "kumpul semula" or "kumpulkan tiga-tiga digit", the entry takes that form, or it never taps (§9.2). English adds only a plural -s or -es (APP js/core/ui.js:218), so "grouping in threes" never taps "group the digits in threes", nor "regroup" "regrouped". Two definitions need rewording before any reuse in a Kenal body (§9.2): base ten (ARC src/tools/content_t4b02.py:762) speaks as "kita", and regroup (:778) says "membawa 1" and "mengambil 1" ("carrying", "borrowing"), where the archive's single verb is "mengumpul semula" or "1 dikumpul semula" (ARC DECISIONS.md:104).

### 4.13 Paper 2 in parts

`ladder.paper2.multi_part` lists exactly the families whose R3b items come in parts, as the test requires (APP tests/unit.test.cjs:384); in t4b02 that is every family with an R3b rung. Part marks add up to the family's marks, and mark lines to each part's marks. Every part but the last has a confirm, its right result, which the player shows once the part is answered and before the next part opens (APP content/lib/familylib.js:47-49, :222); the players' test requires it (APP tests/unit.test.cjs:390), and §5 gives each. K, N and P marks stay unverified.

| Family | Marks | Parts (marks: mark lines) | Basis |
|---|---|---|---|
| f03 | 5 | (a) 1: P1 · (b) 2: K1 N1 · (c) 2: K1 N1 | the archive's Example 1 (ARC src/tools/content_t4b02.py:596-618) |
| f06 | 3 | (a) 2: K1 N1 · (b) 1: N1 | B4, 3 marks |
| f10c | 4 | (a) 2: K1 N1 · (b) 2: K1 N1 | the archive's Example 3, 4 marks (ARC src/tools/content_t4b02.py:649-672) |
| f11a | 5 | (a) 3: K1 K1 N1 · (b) 2: K1 N1 | B7, 5 marks (ARC shared/generators/t4b02.js:482) |
| f11b | 5 | (a) 3: K1 K1 N1 · (b) 2: K1 N1 | B7, 5 marks |
| f13 | 6 | (a) 2: P1 N1 · (b) 2: K1 N1 · (c) 2: K1 N1 | the archive's Example 4, 6 marks (ARC src/tools/content_t4b02.py:674-696); B8 gives 5 (ARC shared/generators/t4b02.js:563). Q11 |

### 4.14 Explorer tasks x1–x6 (parked)

The players' Explorer draws only y = ax² + bx + c (APP js/core/explorer.js:4, :35); an unknown task gets the quadratic sliders (:36-37), and its teroka step cannot be left (N2). Every teroka step in a plan is run (APP js/core/ladder.js:231; APP js/core/lesson.js:53), so no t4b02 plan has one (G15; Q6). The archive's six tasks (ARC src/tools/content_t4b02.py:745-756) wait for G15, with a Kelas alternative now:

| Task | Card | Numbers | Kelas alternative |
|---|---|---|---|
| x1 group | k1 | 23 in fives = 43₅ | 23 counters grouped in fives under the visualiser, after pupils write their predicted numeral (ARC src/tools/content_t4b02.py:206) |
| x2 place | k1 | 26 = 222₃, 27 = 1000₃ | teacher question 2 of k1, then 26 and 27 on the place-value chart of Kenal k1[2] |
| x3 ladder | k2 | 44 = 101100₂; read downward, 1101₂ = 13 | Kenal k2[0] and its ladder figure, read both ways; teacher question 1 of k2 |
| x4 octal | k2 | 1011100₂ = 92 = 134₈; from the left, 560₈ = 368 | Kenal k2[3] with the groups figure; teacher question 2 of k2 |
| x5 add | k3 | 243₅ + 132₅ = 430₅ | teacher question 1 of k3, column by column with Semua Jawab |
| x6 sub | k3 | 402₅ − 143₅ = 204₅ | teacher question 2 of k3, regrouping across the 0 |

### 4.15 Design decisions

- **Four cards, one per SP**, in the order of the archive notes, with lessons as in 4.1.
- **Thirteen skills, eighteen families.** B1 splits into f02 and f03, so m03 to m05 get a skill; bases two, four and eight split by direction (f07a, f07b), subtraction by kind (f10a to f10c) and the unknown digit or base by case (f11a, f11b), as each shows different errors. f01a, f01b and f12 hold m01, m02 and m25, which only an option can show (§6); the fourth choice family, f08, asks for the method (m13, m14, m18).
- **f01a and f07a**, not f01 and f07, which take the quadratic frames (APP js/kelas.js:343-344).
- **No body or figure shows its check's answer**, as Murid shows them on one screen (APP js/murid.js:1003-1007): two checks get new numbers (k1[1], k2[4]), the k1[2] figure loses the 2's digit value, and four archive passages are left out (4.6).
- **The archive's numbers** where its records keep them, such as 44 and 1011100₂ (ARC DECISIONS.md:52).
- **Distractors in priority order.** F.mcq takes the first three distinct distractors in list order (APP content/lib/familylib.js:129-143), so a shared wrong value takes the first id, and each R3a family names its three (§5).
- **R3b marks** from the archive's schemes, else the generator's total (4.13).

**Considered and not taken: splitting s11** into an unknown-digit skill and an unknown-base skill. A skill gets its Gaya SPM Kertas 1 item only from an R3a family (APP js/core/ladder.js:125), and the unknown digit has no Paper 1 form that tests it: B7's first case asks for k, then for the given value in base c, which needs no k (ARC shared/generators/t4b02.js:502-503), so an R3a item on it would test repeated division (s05). The unknown base's second answer, the value of a numeral in base n, needs n, so f11b carries the R3a. One skill keeps both cases on one ladder, with one Paper 2 item each.

## 5. Item families

5.1 says how to read an entry. 5.2 to 5.10 give f01a to f07b, and 5.11 to 5.19 give f08 to f13. Misconception ids drop the prefix t4b02., as in §6. In 5.2 to 5.10 every count and rate is exact: each item of a generator is enumerated with its chance of being drawn. §10 says how the numbers were checked.

### 5.1 How to read a family

**Shape.** A family is one call `F.define('t4b02.f..', spec)` (APP content/lib/familylib.js:93-111), with the fields of APP content/lib/familylib.js:10-56. t4b01 calls it through a local `fam` (APP content/t4-b01/families.js:98), and its f02 (:228-274) is a whole spec: gen, ok, ask, slots, answer, key, distractors, hints, steps and errorStep.

**Entry.** Each entry gives, in this order: the header table; the weakest point; the generator; the slots; the stems and any R3b parts; the worked steps; the hints; the distractors; Paper 1; the variants; Kenapa?; the int stopgap; an example. A field that does not apply is left out. Only f13 has Apa Diminta (asks), §5.19.

**Notation.**
- A string is {ms: "…", en: "…"}; the header tables of f08 to f13 write a title as ms / en. Maths is TeX between $...$ in the players' subset (APP js/core/tex.js:5-14, and :62 for the subscript), the same in both languages.
- A line number without a file, such as ":223", is in the file last cited; in an entry that is normally ARC shared/generators/t4b02.js. A string given only by its archive lines is the archive's, carried unchanged.
- A step is given as its id, then (stage; mark; blank; why), then its say, math and goal. Its maths are those of the entry's example.
- Step ids are unique within an item. The players find a step by its id: Kenapa? takes the first step with the id (APP js/murid.js:1046; APP js/kelas.js:165), Cari Silap replaces every step with the planted or a carried id and checks the pupil's line by id (APP content/lib/familylib.js:276-280; APP js/murid.js:1503), and the full step and the R3b parts take the last (APP js/murid.js:294; APP content/lib/familylib.js:213-220). So each column line of f09, f10a and f10b has its own id, which a planted or carried line keeps.
- Kenapa? on a step names its rule and two foils, as "Kenapa? p06, with foils p21 and p08". The pack writes it why: {rule, foils: [{rule}, {rule}]}, each id with the t4b02. prefix and each foil an object (APP content/lib/familylib.js:40), as t4b01's why() builds it (APP content/t4-b01/families.js:1712-1713).
- Placeholders: {B} is the base in words (ARC shared/generators/t4b02.js:31-32) and {b} the base as a numeral; {b1} is b − 1; {s} is the item's numeral; {d} is the asked digit and {u} its power; {ord} and {ordL} are the digit's position from the right and from the left, in words (ARC shared/generators/t4b02.js:33); {L} is the key's number of digits; {Bm} and {Bn} are the bases m and n in words, as {B} is; {key} is the key's text: f01b's key reading, or f08's key option; {N}, {q}, {r}, {m}, {n}, {expr}, {pv}, {dv} and {V} are the item's numbers.

**Generator.**
- make(R, rung) returns P. R is ML.rng (APP content/lib/mathlib.js:20-41), the archive's mulberry32 (ARC shared/generators/core.js:15-23), so a ported draw gives the archive's item for the same seed. R.int(a, b) is uniform on the whole numbers from a to b.
- A numeral of L digits in base b has a first digit from 1 to b − 1 and later digits from 0 to b − 1 (ARC shared/generators/t4b02.js:44). A round numeral is a nonzero digit followed only by zeros (ARC shared/generators/t4b02.js:47).
- F.define sets P.rung and draws again until ok(P) holds. At R3a it also needs three distinct distractor texts, and at the other rungs no distractor's values may pass as the answer (APP content/lib/familylib.js:85-111). R3a readiness is the share of R3a draws that F.define accepts, under the option rule below; it draws the rest again.
- F.item asks for a figure at every rung (APP content/lib/familylib.js:192). A figure shows the answer, so figure(P, rung) returns one at R0 only.

**Slots.** The players' slot types are int, num, choice and chips (APP content/lib/familylib.js:37). A numeral answer is a `numeral` slot with its base (§7.3, G6). Its answer and distractor values are digit strings without leading zeros. Until G6 it runs as an int:
- its label names the base in words, and its answer is the digit string read as a base-ten integer (2030 for $2030_{4}$);
- ML.parseNum reads leading zeros away (APP content/lib/mathlib.js:84-92);
- the keypad takes at most six digits (APP js/core/widgets.js:118), so draws are capped at every rung but R3a, whose options are not typed (G7, Q5).

**Keys and distractors.** CT.answerT shows key(P) at every rung but R3a (APP js/core/items.js:157-162). So key(P) gives the option text at R3a, and at the other rungs the whole answer, each numeral with its base. t4b01's f01 branches on P.rung the same way (APP content/t4-b01/families.js:150-151).

distractors(P) lists candidates in priority order and skips a value already given, the key included, so a shared value keeps the first id (as f02cands, :218-227).
- At R3a it returns the key slot's candidates as option texts, each numeral in the asked base. The option rule skips a candidate with a digit not less than that base. m26, the value in base ten, often holds one; so do m19 to m21 in f09, f10a and f10b (§6.4), which keep such options (§5.12), and m27 in f13, such as $1381$ in base eight (§5.19).
- At the other rungs a candidate's values name only a slot that the rung asks. F.check compares only the slots named in the values (APP content/lib/familylib.js:239-268), so a value on a slot that is not asked would name its misconception for every wrong answer.

**Hints and lines.** No hint and no bottom-out line may state or point at the answer (APP content/lib/familylib.js:21, :53-56; APP content/packs.js:6). The test those lines name is absent (G20). One test checks the bottom-out's open line, and only when it has no goal (APP tests/unit.test.cjs:91-103).
- R1 shows the lines in order. The open line shows its goal, and the lines after it appear once it is answered (APP content/lib/familylib.js:53-55; APP js/murid.js:1099-1112).
- The R2 bottom-out shows every line, with the last blankable one open (APP js/murid.js:1215-1229; APP content/lib/familylib.js:121-126). So no other line may state that line's answer.
- Every hint, goal and shown line was checked against the answer on every item (on 20000 draws for f01a), in two ways: by the players' give-away rule (APP js/core/items.js:202-232) and by a stricter digit-string test. At u = 1 the place value is the base itself, which every line names, so that answer is exempt (G24).

**Variants.**
- Cari Silap draws at R0, up to 60 times, until errorStep(P) is not null (APP content/lib/familylib.js:341-367). It offers e.mis[0] and up to three other ids of the family, or of its skill, as reasons.
- The planted line's words never state the rule that its maths breaks (APP content/lib/familylib.js:27-28).
- errorStep(P).mis lists the planted id, then every other id that gives the same planted line in that item (§6.3).
- Skrip belum lengkap needs an R3b whose last line has a mark and a blank (APP content/lib/familylib.js:370-384).

**Marks and wording.** K, N and P marks are unverified (ARC shared/generators/t4b02.js:9-10). A family without R3b keeps its generator's total in spec.marks, for the record. The archive at 1dbbf01 is post-review, so wording carried unchanged is cited, not copied. It is ported as the players hold it:
- mth and eqn spans become $...$, and so does a formula or a × written in prose;
- `<sup>` and `<sub>` become ^{} and _{};
- any other tag, such as the no-wrap span of ARC shared/generators/t4b02.js:359 and :367, is dropped and its text kept (§9.2);
- ÷ is not in the subset, and a string that says "anda" is rewritten (Q12).

**Archive generators.** B1 to B8 are at ARC shared/generators/t4b02.js:185-234, :236-283, :285-307, :309-335, :337-393, :395-466, :468-544 and :546-605. The 18 families split them:
- B1 gives f02 and f03; B2 gives f04; B3 gives f05; B4 gives f06; B5 gives f07a (its kind v0) and f07b (v1);
- B6 gives f09, f10a, f10b and f10c; B7 gives f11a and f11b; B8 gives f13;
- f01a, f01b, f08 and f12 are new.

### 5.2 f01a Recognising a number in base b

| Field | Value |
|---|---|
| id | t4b02.f01a |
| skill | t4b02.s01 (choice, secured at a streak of 5) |
| title | {ms: "Mengenal pasti nombor dalam asas b", en: "Recognising a number in base b"} |
| source | New. The archive's fixed items q1 and a1 ask which numeral is NOT a number in base b (ARC src/tools/content_t4b02.py:354-357, :706-709). This family asks which one is. |
| rungs | R0 R2 R3a |
| marks | no R3b; spec.marks 1, a Paper 1 item (unverified) |
| variants | none |
| figure | none |
| engine needs | G12, G18 |

**Weakest point.** Every wrong option carries m01, so a wrong pick names m01 whichever option it is. The feedback cannot tell a pupil who takes b for a digit (w1) from one who checks only the later digits (w3).

**Generator.** b = R.int(2, 9) and L = R.int(3, 5). The key is a numeral of L digits in base b. It is drawn again while it is round or has no digit b − 1, so that the largest digit shows beside options that break the rule. Positions count from the left, from 0. The wrong options are:
- w1: the key with the digit at position R.int(1, L − 1) set to b;
- w2: for b ≤ 8, the key with the digit at position R.int(1, L − 1) set to R.int(b + 1, 9); for b = 9, the key with 9 at two positions, the first two of R.shuffle of 1 to L − 1;
- w3: the key with its first digit set to R.int(b, 9).

two = R.shuffle([0, 1, 2]).slice(0, 2) picks the wrong options that R2 shows, and order = R.shuffle([0, 1, 2]) orders them with the key. The four texts always differ, so there is no ok(P). Of the 120432 non-round numerals, 58944 (48.9%) have the digit b − 1. A plain numeral draw has it in 62.6% of draws. R3a readiness is 100%.

**Slot.** pick: a choice slot with no label. Its answer is 'k'.
- Each option is a numeral with its base, such as $4353_{6}$. key(P) is the key's text at every rung.
- R2 shows the key and two wrong options. With three options a guess passes a streak of 5 with chance (1/3)^5 = 0.0041, within max_guess_chance 0.02 (APP content/packs.js:6; APP content/lib/familylib.js:60). With two it would be (1/2)^5 = 0.03125.
- R3a shows all four, through F.mcq.

**Stem** (every rung). {ms: "Antara yang berikut, yang manakah ialah nombor dalam asas {B}?", en: "Which of these is a number in base {B}?"}

**Worked step (R0).**
1. pick (selesai; blank pick, with R2's options)
   - say: {ms: "Dalam asas {B}, digitnya dari 0 hingga {b1}, dan nombor {B} ditulis $10_{{b}}$. Hanya satu pilihan yang setiap digitnya kurang daripada {b}:", en: "In base {B} the digits run from 0 to {b1}, and the number {B} is written $10_{{b}}$. Only one option has every digit less than {b}:"}
   - math: the key, such as $4353_{6}$
   - goal: {ms: "Pilih angka yang setiap digitnya kurang daripada {b}.", en: "Choose the numeral whose digits are all less than {b}."}

**Hints.**
1. {ms: "Dalam asas {B}, setiap digit mesti kurang daripada {b}: digitnya dari 0 hingga {b1}.", en: "In base {B} every digit must be less than {b}: the digits run from 0 to {b1}."}
2. {ms: "Nombor {B} sendiri ditulis $10_{{b}}$, maka digit {b} tidak digunakan dalam asas {B}.", en: "The number {B} itself is written $10_{{b}}$, so the digit {b} is not used in base {B}."}
3. {ms: "Semak setiap digit dalam setiap pilihan, termasuk digit yang paling kiri.", en: "Check every digit of every option, the leftmost digit included."}

The bottom-out opens pick and shows its goal.

**Distractors** (slot pick). At R2 the two shown carry values, such as {pick: 'w1'}.

| # | id | Wrong option | Applies |
|---|---|---|---|
| 1 | m01 | w1: the digit b itself | always |
| 2 | m01 | w2: a digit above b; in base nine, 9 in two places | always |
| 3 | m01 | w3: a first digit that is not less than b | always |

**Paper 1 (R3a).** The key slot is pick: m01, m01, m01.

**Until G6.** No change, since pick is a choice slot.

**Example.** Base six. The key is $4353_{6}$. The wrong options are $4653_{6}$ (the digit 6), $4383_{6}$ (8, a digit above 6) and $7353_{6}$ (the first digit).

### 5.3 f01b Reading a numeral

| Field | Value |
|---|---|
| id | t4b02.f01b |
| skill | t4b02.s01 (choice, secured at a streak of 5) |
| title | {ms: "Membaca angka", en: "Reading a numeral"} |
| source | New, from the notes' reading rule (ARC src/tools/content_t4b02.py:347-349) |
| rungs | R0 R2 R3a |
| marks | no R3b; spec.marks 1, a Paper 1 item (unverified) |
| variants | none |
| figure | none |
| engine needs | G12, G22 |

**Weakest point.** Until G12 a screen reader speaks the stem's numeral as its TeX, "43_{5}", because texToText leaves a subscript as it is (APP content/lib/mathlib.js:111-128). A pupil who listens cannot do the item. One wrong option, the reversed reading, names no misconception.

**Generator.** b = R.int(2, 9), and L = R.int(3, 4) for b = 2, else R.int(2, 3). s is a numeral of L digits in base b. It is drawn again while it is round or reads the same both ways, so that the reversed reading differs. two and order are drawn as in f01a. There are 1637 items. In each one the four readings differ in each language, so R3a readiness is 100%.

**Slot.** pick: a choice slot with no label. Its answer is 'k'. The options are readings in words: Malay in ms, English in en. R2 shows the key and two wrong readings, and R3a shows all four. key(P) is the key reading at every rung.

**Readings** of s in base b, with the digit and base words of ARC shared/generators/t4b02.js:31-32. The examples are the notes' own, $43_{5}$ (ARC src/tools/content_t4b02.py:348-349).
- Key: the digits in words, then "asas" or "base", then the base: {ms: "empat tiga asas lima", en: "four three base five"}.
- m02: s read in base-ten words: {ms: "empat puluh tiga", en: "forty-three"}.
- m02: the same, then the base: {ms: "empat puluh tiga asas lima", en: "forty-three base five"}.
- No id, a slip of direction: the digits from the right, then the base: {ms: "tiga empat asas lima", en: "three four base five"}.

Base-ten words reach 1110.
- Malay uses seribu or n ribu, seratus or n ratus, and sepuluh, sebelas, n belas and n puluh m. So 1110 is "seribu seratus sepuluh", 210 "dua ratus sepuluh", 17 "tujuh belas", 11 "sebelas" and 887 "lapan ratus lapan puluh tujuh".
- English puts "and" before the tens and ones when a larger word comes first, and joins tens and ones with a hyphen. So 1110 is "one thousand one hundred and ten" and 210 "two hundred and ten".

**Stem** (every rung). {ms: "Bagaimanakah ${s}_{{b}}$ dibaca?", en: "How is ${s}_{{b}}$ read?"}

**Worked step (R0).**
1. pick (selesai; blank pick)
   - say: {ms: "Angka dalam asas selain sepuluh dibaca digit demi digit, diikuti asasnya.", en: "A numeral in a base other than ten is read digit by digit, followed by its base."}
   - text: {ms: "${s}_{{b}}$ dibaca “{key}”.", en: "${s}_{{b}}$ is read “{key}”."}
   - goal: {ms: "Pilih cara angka itu dibaca.", en: "Choose how the numeral is read."}

**Hints.**
1. {ms: "Angka ini dalam asas {B}, bukan asas sepuluh: digitnya tidak dibaca sebagai puluh, ratus atau ribu.", en: "This numeral is in base {B}, not base ten: its digits are not read as tens, hundreds or thousands."}
2. {ms: "Baca angka itu digit demi digit dari kiri, kemudian sebut asasnya.", en: "Read the numeral digit by digit from the left, then say its base."}

The bottom-out opens pick.

**Distractors** (slot pick).

| # | id | Wrong option | Applies |
|---|---|---|---|
| 1 | m02 | base-ten words | always |
| 2 | m02 | base-ten words, then the base | always |
| 3 | none (mis []) | the digits from the right, then the base | always |

**Paper 1 (R3a).** The key slot is pick: m02, m02, then the reversed reading.

**Until G6.** No change.

**Example.** $43_{5}$, with the four readings listed above.

### 5.4 f02 Place value and digit value

| Field | Value |
|---|---|
| id | t4b02.f02 |
| skill | t4b02.s02 |
| title | {ms: "Nilai tempat dan nilai digit", en: "Place value and digit value"} |
| source | B1's answers pv and dv (ARC shared/generators/t4b02.js:185-234); the archive items q2 and a2 (ARC src/tools/content_t4b02.py:391-394, :710-713) |
| rungs | R0 R1 R2 R3a |
| marks | no R3b; spec.marks 3, B1's total (ARC shared/generators/t4b02.js:193), unverified |
| variants | cari-silap |
| figure | placechart {type: 'placechart', s, b} at R0 (§7.5) |
| engine needs | N4, G24, G12, G14, G8 |

**Weakest point.** Base two never appears. Every nonzero digit there is 1, whose digit value equals its place value, so ok(P) refuses base two.

**Generator.** This is B1's draw (ARC shared/generators/t4b02.js:194-201):
- b = R.int(2, 9);
- len = R.int(4, 7) for b = 2, R.int(3, 5) for b ≤ 6, else R.int(3, 4);
- s is a numeral of len digits, drawn again while it is round;
- u = R.pick of the places 1 to len − 1 whose digit is 2 or more; if there is none, of those whose digit is not 0.

ok(P) holds at every rung when the digit at place u is 2 or more. With a 1, the digit value equals the place value: m03 falls silent, and the place-value line states the open answer.
- B1 takes a 1 when no place holds 2 or more (ARC shared/generators/t4b02.js:198). That is 18.3% of its draws, base two's 12.5% included. ok(P) keeps the other 81.7%.
- There are 60016 items (b, s, u). pv runs from 3 to 1296, and dv from 6 to 6480.
- R3a readiness is 100%.

**Slots.** The labels are B1's (ARC shared/generators/t4b02.js:208-209) followed by " =".

| id | type | label | answer |
|---|---|---|---|
| pv | int | {ms: "nilai tempat =", en: "place value ="} | $b^{u}$ as a number (G8) |
| dv | int | {ms: "nilai digit =", en: "digit value ="} | d × $b^{u}$ |

R3a asks dv. key(P) is $75$ at R3a, and elsewhere {ms: "nilai tempat $25$; nilai digit $75$", en: "place value $25$; digit value $75$"}.

**Stems.** The digit is named in words, because the players have no underline (N4). B1 underlines it (ARC shared/generators/t4b02.js:186-191).
- R0 to R2: {ms: "Bagi nombor ${s}_{{b}}$, nyatakan nilai tempat dan nilai digit bagi digit {d}, iaitu digit {ordL} dari kiri.", en: "For the number ${s}_{{b}}$, state the place value and the digit value of the digit {d}, the {ordL} digit from the left."}
- R3a: {ms: "Nyatakan nilai digit bagi digit {d}, iaitu digit {ordL} dari kiri, dalam nombor ${s}_{{b}}$.", en: "State the digit value of the digit {d}, the {ordL} digit from the left, in the number ${s}_{{b}}$."}

**Worked steps (R0).** R1 opens dv (fade 1), or pv and dv (fade 2).
1. row (faham)
   - say: {ms: "Padankan setiap digit dengan kuasa {b}, dari kanan, bermula dengan ${b}^{0}$:", en: "Match each digit with a power of {b}, from the right, starting with ${b}^{0}$:"}
   - math: $2 \to 5^{3},\; 3 \to 5^{2},\; 0 \to 5^{1},\; 4 \to 5^{0}$
2. power (bentuk)
   - say: {ms: "Digit {d} itu berada di tempat ${b}^{{u}}$.", en: "That {d} is in the ${b}^{{u}}$ place."}
3. pv (selesai; P1; blank pv)
   - say: {ms: "Nilai tempatnya:", en: "Its place value:"}
   - math: $5^{2} = 25$
   - goal: {ms: "Hitung nilai kuasa itu.", en: "Work out that power."}
4. dv (selesai; K1 N1; blank dv; why p05)
   - say: {ms: "Nilai digitnya ialah hasil darab digit itu dengan nilai tempatnya:", en: "Its digit value is the digit multiplied by its place value:"}
   - math: $3 \times 25 = 75$
   - goal: {ms: "Darab digit itu dengan nilai tempatnya.", en: "Multiply the digit by its place value."}

**Hints.** All three are new. B1's hint 2 states the place value in every item (ARC shared/generators/t4b02.js:215-218). Its hints 1 and 3 (ARC shared/generators/t4b02.js:213-214, :219) state it by the players' rule whenever u = 1, which is 34.2% of this family's draws.
1. {ms: "Nilai tempat dikira dari kanan. Tempat paling kanan ialah tempat sa, dan setiap tempat ke kiri bernilai {B} kali tempat di sebelah kanannya.", en: "Place values are counted from the right. The place furthest to the right is the ones place, and each place to the left is worth {B} times the place on its right."}
2. {ms: "Digit {d} itu ialah digit {ord} dari kanan. Tempat pertama dari kanan mempunyai kuasa 0, maka kuasa bagi tempat digit itu ialah satu kurang daripada kedudukannya.", en: "That {d} is the {ord} digit from the right. The first place from the right has the power 0, so the power for its place is one less than its position."}
3. {ms: "Nilai digit ialah hasil darab digit itu dengan nilai tempatnya.", en: "The digit value of a digit is the digit multiplied by its place value."}

The bottom-out opens dv, and its why gives the Kenapa? prompt (APP content/lib/familylib.js:202-204).

**Distractors.** All six show in every item.

| # | slot | id | Wrong value |
|---|---|---|---|
| 1 | dv | m03 | the place value $b^{u}$ |
| 2 | dv | m04 | the digit d |
| 3 | dv | m05 | d × $b^{u+1}$, with places counted from $b^{1}$ |
| 1 | pv | m03 | the digit value d × $b^{u}$ |
| 2 | pv | m04 | the digit d |
| 3 | pv | m05 | $b^{u+1}$ |

**Paper 1 (R3a).** The key slot is dv: m03, m04, m05.

**Cari Silap.** The planted line is row (m05), with every power one higher. Its say is {ms: "Padankan setiap digit dengan kuasa {b}, dari kanan:", en: "Match each digit with a power of {b}, from the right:"}. power, pv and dv are carried with $b^{u+1}$. The fix line is pv, and mis is [m05]. The reasons are m05, m03 and m04 only, since s02 has no other family.

**Kenapa?** On dv: p05, with foils p06 and p04.

**Until G6.** No change: pv and dv are base-ten integers. Until G8, pv is typed as a number, not as a power. Until G24, the exemption in 5.1 covers u = 1.

**Example.** $2304_{5}$, digit 3 (u = 2), as in q2: pv 25 and dv 75.
- dv: m03 25, m04 3, m05 375. pv: m03 75, m04 3, m05 125.
- The planted row is $2 \to 5^{4},\; 3 \to 5^{3},\; 0 \to 5^{2},\; 4 \to 5^{1}$. It carries $5^{3} = 125$ and $3 \times 125 = 375$.
- a2's $3620_{7}$, digit 6, gives 49 and 294.

### 5.5 f03 The number value

| Field | Value |
|---|---|
| id | t4b02.f03 |
| skill | t4b02.s03 |
| title | {ms: "Nilai nombor", en: "The number value"} |
| source | B1's answer val (ARC shared/generators/t4b02.js:185-234); the archive's worked Example 1 for R3b (ARC src/tools/content_t4b02.py:596-618) |
| rungs | R0 R1 R2 R3a R3b |
| marks | R3b 5: (a) P1, (b) K1 N1, (c) K1 N1, as Example 1's scheme (ARC src/tools/content_t4b02.py:617-618); unverified |
| variants | cari-silap, skrip-belum-lengkap |
| figure | placechart at R0 (§7.5) |
| engine needs | G12, G14, G24, N3, N4, G17 |

**Weakest point.** When the ones digit is 0 (21.1% of draws), m06 cannot show. Cari Silap then has no item, and m08 takes the third Paper 1 option.

**Generator.**
- R0 to R3a: B1's draw, as in f02, using b and s only. There are 24978 items (b, s). val runs from 9 to 7775. R3a readiness is 100%.
- R3b: B1's draw with f02's ok(P), since part (a)'s confirm would otherwise give part (b)'s answer. There are 60016 items.

**Slots.**
- R0 to R3a: val, int, {ms: "nilai nombor itu =", en: "value of the number ="} (B1's label, ARC shared/generators/t4b02.js:210). Its answer is the value.
- R3b: pv in part (a), dv in (b) and val in (c), as in f02.

key(P) is $358_{10}$ at R3a, "(a) $25$ (b) $100$ (c) $358_{10}$" at R3b, and $2413_{5} = 358_{10}$ elsewhere.

**Stems.**
- R0 to R3a: {ms: "Hitung nilai nombor ${s}_{{b}}$ dalam asas sepuluh.", en: "Find the value of the number ${s}_{{b}}$ in base ten."}
- R3b: {ms: "Diberi nombor ${s}_{{b}}$.", en: "Given the number ${s}_{{b}}$."}

**R3b parts.**
- (a) Step pv, checked on pv. 1 mark: P1.
  - ask: {ms: "Nyatakan nilai tempat bagi digit {d}, iaitu digit {ordL} dari kiri.", en: "State the place value of the digit {d}, the {ordL} digit from the left."}
  - confirm: {ms: "Nilai tempat bagi digit {d} itu ialah ${pv}$.", en: "The place value of that {d} is ${pv}$."}
- (b) Step dv, checked on dv. 2 marks: K1 N1.
  - ask: {ms: "Nyatakan nilai digit bagi digit itu.", en: "State the digit value of that digit."}
  - confirm: {ms: "Nilai digitnya ialah ${dv}$.", en: "Its digit value is ${dv}$."}
- (c) Steps expand, values, digits and val, checked on val. 2 marks: K1 N1.
  - ask: {ms: "Hitung nilai nombor itu dalam asas sepuluh.", en: "Find the value of the number in base ten."}
  - confirm: {ms: "Nilai nombor itu ialah ${V}_{10}$.", en: "The value of the number is ${V}_{10}$."}

**Worked steps (R0 to R2).** R1 opens val.
1. places (faham)
   - say: ARC shared/generators/t4b02.js:223
   - math: $5^{0},\; 5^{1},\; 5^{2},\; 5^{3}$
2. expand (bentuk; K1)
   - say: {ms: "Tulis nombor itu dalam bentuk cerakinan:", en: "Write the number in expanded form:"}
   - math: $2413_{5} = 2 \times 5^{3} + 4 \times 5^{2} + 1 \times 5^{1} + 3 \times 5^{0}$
3. values (bentuk)
   - say: {ms: "Nilai setiap kuasa:", en: "The value of each power:"}
   - math: $5^{3} = 125,\; 5^{2} = 25,\; 5^{1} = 5,\; 5^{0} = 1$
4. digits (selesai)
   - say: {ms: "Darab setiap digit dengan nilai tempatnya:", en: "Multiply each digit by its place value:"}
   - math: $2 \times 125 + 4 \times 25 + 1 \times 5 + 3 \times 1$
5. val (selesai; N1; blank val; why p06)
   - say: {ms: "Tambah semua nilai digit:", en: "Add all the digit values:"}
   - math: $= 250 + 100 + 5 + 3 = 358$
   - goal: {ms: "Tambah semua nilai digit.", en: "Add all the digit values."}

At R3b two lines replace places, which gives six lines: pv, dv, expand, values, digits, val.
- pv (selesai; P1; blank pv), with f02's goal for pv:
  - say: {ms: "Digit {d} itu berada di tempat ${b}^{{u}}$, maka nilai tempatnya:", en: "That {d} is in the ${b}^{{u}}$ place, so its place value is:"}
  - math: $5^{2} = 25$
- dv (selesai; K1 N1; blank dv), with f02's goal for dv:
  - say: {ms: "Nilai digitnya:", en: "Its digit value:"}
  - math: $4 \times 25 = 100$

**Hints.** B1's hint 2 states the place value, so it is left out.
1. ARC shared/generators/t4b02.js:213-214, B1's hint 1.
2. ARC shared/generators/t4b02.js:219, B1's hint 3, with its expansion in TeX.
3. New: {ms: "Darab setiap digit dengan nilai tempatnya, kemudian tambahkan. Tempat paling kanan ialah tempat sa, kerana ${b}^{0} = 1$.", en: "Multiply each digit by its place value, then add. The place furthest to the right is the ones place, because ${b}^{0} = 1$."}

The bottom-out opens val, and its why gives the Kenapa? prompt.

**Distractors** (slot val). Each option is written with the base 10, such as $1790_{10}$.

| # | id | Wrong value | Applies |
|---|---|---|---|
| 1 | m05 | b × V: places counted from $b^{1}$ | always |
| 2 | m06 | V less the ones digit: $b^{0}$ taken as 0 | the ones digit is not 0 |
| 3 | m07 | s read as a base-ten number | always |
| 4 | m08 | the value of s with its zeros left out | s has a 0 |

At R3b two values serve Tanya only: checkPart names no misconception (APP js/murid.js:1381-1393), but F.familyMis reads every rung (APP content/lib/familylib.js:305-320). On dv, m03 gives the place value $b^{u}$; on pv, m04 gives the digit d. Under f02's ok(P) the digit is 2 or more and u is at least 1, so neither equals its slot's answer: $b^{u} < d \times b^{u}$, and $d < b \le b^{u}$.

**Paper 1 (R3a).** The key slot is val: m05, m06, m07. When the ones digit is 0 the options are m05, m07, m08.

**Cari Silap.** The planted line is values (m06), with $b^{0} = 0$ and the say unchanged. digits and val are carried. errorStep(P) is null when the ones digit is 0. The fix line is val, and mis is [m06].

**Skrip belum lengkap.** The R3b script without its last line, val (N1).

**Kenapa?** On val: p06, with foils p05 and p04.

**Until G6.** No change: the answers are base-ten integers.

**Example.** $2413_{5}$ = 358.
- Options: m05 1790, m06 355, m07 2413.
- The planted line is $5^{3} = 125,\; 5^{2} = 25,\; 5^{1} = 5,\; 5^{0} = 0$. It carries $= 250 + 100 + 5 + 0 = 355$.
- At R3b, digit 4 (u = 2) gives pv 25 and dv 100, with m03 25 on dv and m04 4 on pv. Example 1's $3021_{4}$, digit 3, gives 64, 192 and 201.

### 5.6 f04 From place values to a numeral

| Field | Value |
|---|---|
| id | t4b02.f04 |
| skill | t4b02.s04 |
| title | {ms: "Daripada nilai tempat kepada angka", en: "From place values to a numeral"} |
| source | B2 (ARC shared/generators/t4b02.js:236-283) |
| rungs | R0 R1 R2 R3a |
| marks | no R3b; spec.marks 3, B2's total (ARC shared/generators/t4b02.js:240), unverified |
| variants | cari-silap |
| figure | none |
| engine needs | G6, G10, G12 |

**Weakest point.** R3a readiness is only 50.7%. The option rule drops m26 in 66.4% of R3a draws, and m09 gives m08's value in 29.4%. So F.define refuses about half of the R3a draws.

**Generator.** This is B2's draw (ARC shared/generators/t4b02.js:241-248):
- b = R.int(2, 9); H = R.int(3, 4) for b = 2, R.int(2, 4) for b ≤ 6, else R.int(2, 3);
- s is a numeral of H + 1 digits, drawn again until the digits after the first include both a 0 and a nonzero digit;
- ord lists the places of the nonzero digits, from H down;
- ord is shuffled when R.int(0, 2) = 0, and always at R3a. A shuffle that keeps the order moves its first place to the end.

{expr} writes the terms in the order ord (term, ARC shared/generators/t4b02.js:237): d × $b^{p}$, with $b^{1}$ written b, a factor 1 left out, and d alone at p = 0. There is no ok(P).
- There are 127888 items, 117496 of them out of order. R0 to R2 draw out of order in 33.3% of draws.
- num is at most 55550, 5 digits, and val runs from 9 to 7770.
- R3a readiness is 50.7%, from 67056 ready items.

**Slots.**

| id | type | label | answer |
|---|---|---|---|
| num | numeral, base b | {ms: "nombor itu dalam asas {B} =", en: "the number in base {B} ="} | s |
| val | int | {ms: "nilainya dalam asas sepuluh =", en: "its value in base ten ="} | the value |

R3a asks num. key(P) is $2102_{3}$ at R3a, and ${expr} = 2102_{3} = 65_{10}$ elsewhere.

**Stems.**
- R0 to R2: ARC shared/generators/t4b02.js:249-253, B2's text.
- R3a: {ms: "Ungkapkan ${expr}$ sebagai nombor dalam asas {B}.", en: "Express ${expr}$ as a number in base {B}."}

**Worked steps (R0).** R1 opens val (fade 1), or num and val (fade 2).
1. order (faham)
   - say, out of order: {ms: "Susun sebutan mengikut tertib, daripada kuasa yang tertinggi:", en: "Put the terms in order, from the highest power down:"}
   - say, in order: {ms: "Sebutan itu sudah mengikut tertib, daripada kuasa yang tertinggi:", en: "The terms are already in order, from the highest power down:"}
   - math: $2 \times 3^{3} + 3^{2} + 2$
2. fill (bentuk; K1)
   - say: ARC shared/generators/t4b02.js:272-273
   - math: $2 \times 3^{3} + 3^{2} + 2 = 2 \times 3^{3} + 1 \times 3^{2} + 0 \times 3^{1} + 2 \times 3^{0}$
3. num (selesai; N1; blank num; why p07)
   - say: {ms: "Tulis digit-digit itu, daripada kuasa yang tertinggi:", en: "Write the digits, from the highest power down:"}
   - math: $2102_{3}$
   - goal: {ms: "Tulis satu digit bagi setiap tempat, termasuk 0.", en: "Write one digit for each place, 0 included."}
4. pvf (bentuk)
   - say: ARC shared/generators/t4b02.js:279
   - math: $2 \times 27 + 1 \times 9 + 0 \times 3 + 2 \times 1$
5. val (selesai; N1; blank val)
   - say: {ms: "Tambah nilai digit itu:", en: "Add the digit values:"}
   - math: $= 54 + 9 + 0 + 2 = 65$
   - goal: {ms: "Tambah semua nilai digit.", en: "Add all the digit values."}

**Hints.** ARC shared/generators/t4b02.js:258-268, B2's three hints, with the × of hint 1 in TeX. The bottom-out opens val.

**Distractors.**

| # | slot | id | Wrong value | Applies |
|---|---|---|---|---|
| 1 | num | m08 | s with its zeros left out | always |
| 2 | num | m09 | the digits in the written order | out of order |
| 3 | num | m10 | each 1 before the ones place written 0: a bare power read as 0 | s has such a 1 |
| 4 | num | m26 | the value in base ten | always |
| 1 | val | m07 | s read as a base-ten number | always |

**Paper 1 (R3a).** The key slot is num. Every R3a draw is out of order. 59.3% of ready draws give m08, m09, m10; in the rest, m26 fills a gap. Without m26, readiness would be 30.0%.

**Cari Silap.** The planted line is num (m08): s without its zeros, with the say unchanged. pvf and val are carried for that numeral. The fix line is num. mis is [m08], then each other id that gives the same numeral: m09 in 29.4% of out-of-order draws, and m26 in 3 of the 10392 numerals.

**Kenapa?** On num: p07, with foils p08 and p04.

**Until G6.** num runs as an int, and its key is 2102. No cap is needed, since num has at most 5 digits. The stopgap loses:
- the refusal of a digit that is not less than the base (G10, Q3): such an answer is marked wrong with no reason;
- the base beside the box and in the key line, and the spoken base (G12, Q4).

**Example.** $2 + 2 \times 3^{3} + 3^{2}$ is $2102_{3}$ = 65.
- num: m08 212, m09 221, m10 2002, m26 65. R3a skips m26, since 6 and 5 are not digits of base three.
- val: m07 2102.
- The planted line $212_{3}$ carries $2 \times 9 + 1 \times 3 + 2 \times 1$ and $= 18 + 3 + 2 = 23$.

### 5.7 f05 Base ten to another base

| Field | Value |
|---|---|
| id | t4b02.f05 |
| skill | t4b02.s05 |
| title | {ms: "Asas sepuluh kepada asas lain", en: "Base ten to another base"} |
| source | B3 (ARC shared/generators/t4b02.js:285-307); the archive's a3 and worked Example 2 (a) (ARC src/tools/content_t4b02.py:714-717, :620-647); c1 as the Cari Silap shape (:732-738) |
| rungs | R0 R1 R2 R3a |
| marks | no R3b; spec.marks 3, B3's total (ARC shared/generators/t4b02.js:287), unverified |
| variants | cari-silap |
| figure | ladder {type: 'ladder', n, b} at R0 (§7.5) |
| engine needs | G6, G7, G10, G12, G14, N3 |

**Weakest point.** Only keys with a 0 reach Paper 1, because the third wrong option, m08, needs a 0 remainder. R3a readiness is 49.7%, and only 1185 items are ready.

**Generator.** This is B3's draw (ARC shared/generators/t4b02.js:288-291):
- b = R.int(2, 9);
- N = R.int(max(20, b²), hi), drawn again while N is round in base b;
- hi is 400. For b = 2 it is 255 at R3a and 63 at the other rungs, where 63 is $111111_{2}$.

ok(P): the key is not a palindrome, so that m11 shows.
- B3 has 2704 items, and 10.3% of its draws are palindromes. That leaves 2428 items at R3a and 2254 at the other rungs.
- B3's keys pass six digits in 10.2% of its draws, all in base two from N = 64. Under the cap, base two keeps its one draw in eight (12.5%).
- R3a readiness is 49.7% (44.6% on B3's own draw), with 1185 ready items.

**Slot.** num: a numeral slot in base b, labelled {ms: "nombor itu dalam asas {B} =", en: "the number in base {B} ="}. Its answer is the key. key(P) is $310_{4}$ at R3a, and $52_{10} = 310_{4}$ elsewhere.

**Stem** (every rung). ARC shared/generators/t4b02.js:292, B3's text.

**Worked steps (R0).** R1 opens num. R2 leaves out check, because the bottom-out shows every line, and the check line states the open answer.
1. ladder (bentuk; K1)
   - say: ARC shared/generators/t4b02.js:301
   - math: $52 = 13 \times 4 + 0,\quad 13 = 3 \times 4 + 1,\quad 3 = 0 \times 4 + 3$: one N = q × b + r for each division, until the quotient is 0
2. num (selesai; K1 N1; blank num; why p10)
   - say: ARC shared/generators/t4b02.js:87
   - math: $52_{10} = 310_{4}$
   - goal: {ms: "Tulis baki itu sebagai satu nombor dalam asas {B}.", en: "Write the remainders as one number in base {B}."}
3. check (tafsir; R0 and R1 only)
   - say: ARC shared/generators/t4b02.js:303
   - math: $310_{4} = 3 \times 16 + 1 \times 4 + 0 \times 1 = 52$

**Hints.**
1. New, since B3's hint 1 uses ÷ (ARC shared/generators/t4b02.js:295): {ms: "Gunakan pembahagian berulang dengan {b}. Langkah pertama: ${N} = {q} \times {b} + {r}$.", en: "Use repeated division by {b}. The first step is ${N} = {q} \times {b} + {r}$."}
2. ARC shared/generators/t4b02.js:296, B3's hint 2.
3. New, since B3's hint 3 says "Jawapan anda" (ARC shared/generators/t4b02.js:297): {ms: "Baca baki dari bawah ke atas: baki yang terakhir ialah digit pertama. Jawapannya sepatutnya mempunyai {L} digit.", en: "Read the remainders from the bottom up: the last remainder is the first digit. The answer should have {L} digits."}

The bottom-out opens num, and its why gives the Kenapa? prompt.

**Distractors** (slot num).

| # | id | Wrong value | Applies |
|---|---|---|---|
| 1 | m11 | the remainders read from the top down: the key reversed | always |
| 2 | m12 | the last division left out: the key without its first digit | always |
| 3 | m08 | every 0 remainder left out: the key without its 0s | the key has a 0 (53.9% of R3a draws). It gives m11's value in 7.8% of those. |

**Paper 1 (R3a).** The key slot is num: m11, m12, m08.

**Cari Silap.** The planted line is num (m11), with the say {ms: "Baca baki:", en: "Read the remainders:"}.
- Its math is the key reversed. When that starts with 0, it adds the form without the 0, as in c1's line 4.
- check is carried with drop.
- The fix line is num, and mis is [m11]. The reasons are m11, m12 and m08 only, since s05 has no other family.
- Cari Silap draws at R0, so the cap applies.

**Kenapa?** On num: p10, with foils p09 and p14.

**Until G6.** num runs as an int, and its key is 310. It loses what f04 loses. Until G7, base two also stops at 63 below R3a; Q5 (a) would lift that cap.

**Example.** $52_{10}$ is $310_{4}$.
- m11 13, m12 10, m08 31.
- The planted line is $52_{10} = 013_{4} = 13_{4}$, and $13_{4}$ is only 7, as c1 says.
- a3's 50 is $110010_{2}$, and Example 2 (a)'s 87 is $10020_{3}$. Both are items at every rung.

### 5.8 f06 Through base ten

| Field | Value |
|---|---|
| id | t4b02.f06 |
| skill | t4b02.s06 |
| title | {ms: "Melalui asas sepuluh", en: "Through base ten"} |
| source | B4 (ARC shared/generators/t4b02.js:309-335) |
| rungs | R0 R1 R2 R3a R3b |
| marks | R3b 3: (a) K1 N1, (b) N1; unverified |
| variants | cari-silap, skrip-belum-lengkap |
| figure | none |
| engine needs | G6, G7, G10, G12, N3, G17 |

**Weakest point.** Cari Silap runs only when s has three digits and n is not 2, which is 47.2% of R0 draws. This keeps the ladder of the misread number short, and its numeral within six digits. Until G7, n = 2 also stops at 63 below R3a.

**Generator.** This is B4's draw (ARC shared/generators/t4b02.js:313-317):
- m = R.int(2, 9) and n = R.int(2, 9), drawn again while m = n or {m, n} is {2, 4}, {2, 8}, {4, 8} or {3, 9} (ARC shared/generators/t4b02.js:310);
- V = R.int(max(20, m², n²), 300), drawn again while V is round in base m or in base n;
- s is V in base m.

At every rung but R3a, n = 2 caps V at 63. The pair (9, 2) is then drawn again, since its least V, 81, is above 63. There is no ok(P).
- There are 11524 items at R3a and 10390 at the other rungs.
- A key passes six digits exactly when n = 2 and V is 64 or more, in 9.5% of B4's draws.
- R3a readiness is 99.9%, with 11516 ready items.

**Slots.**

| id | type | label | answer |
|---|---|---|---|
| ten | int | {ms: "nilainya dalam asas sepuluh =", en: "its value in base ten ="} | V |
| num | numeral, base n | {ms: "nombor itu dalam asas {Bn} =", en: "the number in base {Bn} ="} | V in base n |

R3a asks num. At R3b, part (a) checks ten and part (b) checks num. key(P) is $2030_{4}$ at R3a, "(a) $140_{10}$ (b) $2030_{4}$" at R3b, and $352_{6} = 140_{10} = 2030_{4}$ elsewhere.

**Stems.** B4's text says "jawapan anda" (ARC shared/generators/t4b02.js:318), so it is replaced.
- R0 to R2: {ms: "Tukarkan ${s}_{{m}}$ kepada nombor dalam asas sepuluh. Kemudian, tukarkan nilai itu kepada nombor dalam asas {Bn}.", en: "Convert ${s}_{{m}}$ to a number in base ten. Then convert that value to a number in base {Bn}."}
- R3a: {ms: "Tukarkan ${s}_{{m}}$ kepada nombor dalam asas {Bn}.", en: "Convert ${s}_{{m}}$ to a number in base {Bn}."}
- R3b: {ms: "Diberi nombor ${s}_{{m}}$.", en: "Given the number ${s}_{{m}}$."}

**R3b parts.**
- (a) Steps expand and ten, checked on ten. 2 marks: K1 N1.
  - ask: {ms: "Tukarkan nombor itu kepada nombor dalam asas sepuluh.", en: "Convert the number to a number in base ten."}
  - confirm: {ms: "Dalam asas sepuluh, nombor itu ialah ${V}_{10}$.", en: "In base ten the number is ${V}_{10}$."}
- (b) Steps ladder and num, checked on num. 1 mark: N1.
  - ask: {ms: "Seterusnya, tukarkan jawapan di (a) kepada nombor dalam asas {Bn}.", en: "Hence, convert the answer in (a) to a number in base {Bn}."}

**Worked steps** (every rung). R1 opens num (fade 1), or ten and num (fade 2).
1. expand (bentuk; K1; why p12)
   - say: ARC shared/generators/t4b02.js:330
   - math: $352_{6} = 3 \times 6^{2} + 5 \times 6^{1} + 2 \times 6^{0}$
2. ten (selesai; N1; blank ten)
   - say: {ms: "Tambah nilai digit itu:", en: "Add the digit values:"}
   - math: $= 108 + 30 + 2 = 140$
   - goal: {ms: "Tambah semua nilai digit.", en: "Add all the digit values."}
3. ladder (bentuk)
   - say: ARC shared/generators/t4b02.js:331
   - math: $140 = 35 \times 4 + 0,\quad 35 = 8 \times 4 + 3,\quad 8 = 2 \times 4 + 0,\quad 2 = 0 \times 4 + 2$
4. num (selesai; N1; blank num)
   - say: ARC shared/generators/t4b02.js:87
   - math: $140_{10} = 2030_{4}$
   - goal: {ms: "Tulis baki itu sebagai satu nombor dalam asas {Bn}.", en: "Write the remainders as one number in base {Bn}."}

**Hints.**
1. ARC shared/generators/t4b02.js:324, B4's hint 1.
2. ARC shared/generators/t4b02.js:325, B4's hint 2.
3. New, since B4's hint 3 says "jawapan anda" (ARC shared/generators/t4b02.js:326): {ms: "Baca baki dari bawah ke atas. Setiap digit dalam asas {Bn} kurang daripada {n}, dan jawapannya sepatutnya mempunyai {L} digit.", en: "Read the remainders from the bottom up. Every digit in base {Bn} is less than {n}, and the answer should have {L} digits."}

The bottom-out opens num.

**Distractors.**

| # | slot | id | Wrong value | Applies |
|---|---|---|---|---|
| 1 | num | m07 | s read as base ten, then converted to base n | always |
| 2 | num | m13 | each digit of s converted to base n on its own | always except in 12 items, where it gives the key, as $330_{5} = 90 = 10100_{3}$ |
| 3 | num | m11 | the key reversed | not a palindrome; the key is one in 11.0% of B4's draws |
| 4 | num | m26 | V | always |
| 5 | num | m12 | the key without its first digit | always; it gives m13's value in 0.2% of B4's draws |
| 1 | ten | m05 | m × V | always |
| 2 | ten | m06 | V less the ones digit of s | that digit is not 0 |
| 3 | ten | m08 | the value of s with its zeros left out | s has a 0 |

**Paper 1 (R3a).** The key slot is num. 88.4% of ready draws give m07, m13, m11; in the rest, m26 or m12 fills a gap.

**Cari Silap.** The planted line is expand (m07): powers of 10 in place of powers of m. Its say is {ms: "Langkah 1 · kepada asas sepuluh:", en: "Step 1 · to base ten:"}. ten, ladder and num are carried. errorStep(P) is null unless s has three digits and n ≠ 2. The fix line is ten, and mis is [m07].

**Skrip belum lengkap.** The R3b script without num (N1).

**Kenapa?** On expand: p12, with foils p13 and p14.

**Until G6.** num runs as an int, and its key is 2030. It loses what f04 loses, and the cap above stays until G7.

**Example.** $352_{6}$ = 140 = $2030_{4}$.
- num: m07 11200, m13 3112, m11 302, m26 140, m12 30. ten: m05 840, m06 138.
- R3a shows m07, m13 and m11.
- The planted line is $352_{6} = 3 \times 10^{2} + 5 \times 10^{1} + 2 \times 10^{0}$. It carries $= 300 + 50 + 2 = 352$, the ladder of 352, and $352_{10} = 11200_{4}$.

### 5.9 f07a Base two to base eight and base four

| Field | Value |
|---|---|
| id | t4b02.f07a |
| skill | t4b02.s07 |
| title | {ms: "Asas dua kepada asas lapan dan asas empat", en: "Base two to base eight and base four"} |
| source | B5, kind v0 (ARC shared/generators/t4b02.js:337-393); the archive's worked Example 2 (b) and q4 (ARC src/tools/content_t4b02.py:620-647, :471-474) |
| rungs | R0 R1 R2 R3a |
| marks | no R3b; spec.marks 4, B5's total (ARC shared/generators/t4b02.js:346), unverified |
| variants | cari-silap |
| figure | groups {type: 'groups', s, k: 3} at R0 (§7.5) |
| engine needs | G6, G10, G12, G14, N3, G18 |

**Weakest point.** A length that is a multiple of 3 (24.8% of draws) has no short group. m14 and m15 cannot show on n1, ok(P) keeps such an item out of R3a, and Cari Silap has no item. So numerals of six and nine digits appear only at R0 to R2.

**Generator.** This is B5's v0 draw without its kind coin (ARC shared/generators/t4b02.js:349). s is a numeral of base two whose length is R.pick([6, 7, 7, 8, 8, 9, 10, 10]). s and its length are drawn again while s is round.

ok(P) holds at R3a only when the length is not a multiple of 3, which is 75.2% of draws.
- There are 987 items, 701 of them at R3a. Both keys fit six digits.
- R3a readiness is 99.7%, with 700 ready items.
- The one item that is not ready is $11000011_{2}$ = 195 = $303_{8}$. m14 and m15 both give 603, m17 gives the key, m18 gives 3003, and the option rule skips m26's 195. That leaves two options.

**Slots.**

| id | type | label | answer |
|---|---|---|---|
| n1 | numeral, base 8 | {ms: "nombor itu dalam asas lapan =", en: "the number in base eight ="} | V in base eight |
| n2 | numeral, base 4 | {ms: "nombor itu dalam asas empat =", en: "the number in base four ="} | V in base four |

R3a asks n1. key(P) is $134_{8}$ at R3a, and $1011100_{2} = 134_{8} = 1130_{4}$ elsewhere.

**Stems.**
- R0 to R2: ARC shared/generators/t4b02.js:353, B5's text.
- R3a: {ms: "Tukarkan ${s}_{2}$ kepada nombor dalam asas lapan.", en: "Convert ${s}_{2}$ to a number in base eight."}

**Worked steps (R0).** The grouping says adapt ARC shared/generators/t4b02.js:371-372 and :377-378. R1 opens n2 (fade 1), or n1 and n2 (fade 2).
1. g3 (bentuk; K1; why p14)
   - say, with a short group: {ms: "$8 = 2^{3}$, maka kumpulkan tiga-tiga digit dari kanan; kumpulan paling kiri diberi sifar di hadapan:", en: "$8 = 2^{3}$, so group the digits in threes from the right; the group on the left gets zeros in front:"}
   - say, otherwise: {ms: "$8 = 2^{3}$, maka kumpulkan tiga-tiga digit dari kanan:", en: "$8 = 2^{3}$, so group the digits in threes from the right:"}
   - math: $001 \to 1,\quad 011 \to 3,\quad 100 \to 4$
2. n1 (selesai; N1; blank n1)
   - say: {ms: "Satu digit asas lapan bagi setiap kumpulan:", en: "One base-eight digit for each group:"}
   - math: $1011100_{2} = 134_{8}$
   - goal: {ms: "Tulis satu digit asas lapan bagi setiap kumpulan.", en: "Write one base-eight digit for each group."}
3. g2 (bentuk; K1)
   - say, with a short pair: {ms: "$4 = 2^{2}$, maka kumpulkan dua-dua digit dari kanan; pasangan paling kiri diberi 0 di hadapan:", en: "$4 = 2^{2}$, so group the digits in pairs from the right; the pair on the left gets a 0 in front:"}
   - say, otherwise: {ms: "$4 = 2^{2}$, maka kumpulkan dua-dua digit dari kanan:", en: "$4 = 2^{2}$, so group the digits in pairs from the right:"}
   - math: $01 \to 1,\quad 01 \to 1,\quad 11 \to 3,\quad 00 \to 0$
4. n2 (selesai; N1; blank n2)
   - say: {ms: "Satu digit asas empat bagi setiap pasangan:", en: "One base-four digit for each pair:"}
   - math: $1011100_{2} = 1130_{4}$
   - goal: {ms: "Tulis satu digit asas empat bagi setiap pasangan.", en: "Write one base-four digit for each pair."}

**Hints.** ARC shared/generators/t4b02.js:358-367, B5's v0 hints, with 8 = 2³ and 4 = 2² in TeX. The bottom-out opens n2.

**Distractors.** n1 and n2 each list these, in this order.

| # | id | Wrong value | Applies |
|---|---|---|---|
| 1 | m14 | grouped from the left | n1: the length is not a multiple of 3. n2: the length is odd (37.5% of draws). |
| 2 | m15 | the short group's zeros written behind it | as m14 |
| 3 | m17 | the groups in reverse order | always except in 68 items on each slot, whose key reads the same both ways, where it gives the key, as $272_{8}$ and $303_{8}$ on n1 |
| 4 | m18 | the other slot's key: pairs for n1, threes for n2 | always |
| 5 | m26 | V | always |

On n1, m15 gives m14's value in 9 of the 701 R3a items, and m17 does in 5.

**Paper 1 (R3a).** The key slot is n1. 88.3% of R3a draws give m14, m15, m17.

**Cari Silap.** The planted line is g3 (m14), grouped from the left. Its say is {ms: "$8 = 2^{3}$, maka kumpulkan tiga-tiga digit:", en: "$8 = 2^{3}$, so group the digits in threes:"}. n1 is carried, and g2 and n2 are unaffected. errorStep(P) is null when the length is a multiple of 3. The fix line is n1, and mis is [m14].

**Kenapa?** On g3: p14, with foils p13 and p15.

**Until G6.** n1 and n2 run as ints, with keys 134 and 1130. They lose what f04 loses. No cap is needed.

**Example.** $1011100_{2}$ = 92 = $134_{8}$ = $1130_{4}$. This is the archive Explorer's numeral (ARC src/tools/content_t4b02.py:751-752).
- n1: m14 560, m15 434, m17 431, m18 1130, m26 92.
- n2: m14 2320, m15 2130, m17 311, m18 134, m26 92.
- The planted line $101 \to 5,\quad 110 \to 6,\quad 0 \to 0$ carries $1011100_{2} = 560_{8}$.
- q4's $11010_{2}$ is $32_{8}$. Grouped from the left it gives 62, and reversed it gives 23.
- Example 2 (b)'s $10111010_{2}$ is 186 = $272_{8}$ = $2322_{4}$. Grouped from the left it gives $562_{8}$ = 370 (ARC src/tools/content_t4b02.py:633-634, :641-644). It is an item at every rung, R3a included. For this item m17 gives the key, so its R3a options are m14 562, m15 472 and m18 2322.

### 5.10 f07b Base eight to base two and base four

| Field | Value |
|---|---|
| id | t4b02.f07b |
| skill | t4b02.s07 |
| title | {ms: "Asas lapan kepada asas dua dan asas empat", en: "Base eight to base two and base four"} |
| source | B5, kind v1 (ARC shared/generators/t4b02.js:337-393); the notes' examples (ARC src/tools/content_t4b02.py:464-465, :469-470) |
| rungs | R0 R1 R2 R3a |
| marks | no R3b; spec.marks 4, B5's total (ARC shared/generators/t4b02.js:346), unverified |
| variants | cari-silap |
| figure | none |
| engine needs | G6, G7, G10, G12, N3, G18 |

**Weakest point.** A three-digit numeral's base-two key has more than six digits. So until G7, its R1 and R2 ask only n2, and only R0 and R3a show its n1.

**Generator.** The draw is new.
- L = 2 when R.int(1, 350) ≤ 21, else L = 3.
- s is a numeral of L digits in base eight. It is drawn again while it is round or has no digit below 4 after the first, so that m16 shows.
- Each of the 350 items is then equally likely: 21 of two digits (6.0%) and 329 of three.
- Eight draws repeat an item with chance 7.7%. If only the 21 two-digit items were drawn, the chance would be 78.3%.
- B5's own draw picks the length again at every try (ARC shared/generators/t4b02.js:350). With this family's filter, that would give two digits in 33.8% of draws and a repeat chance of 17.1%.

What each rung asks depends on the length:
- R0 shows every line.
- R1 and R2 ask n1 and n2 of a two-digit numeral, and only n2 of a three-digit one. B5's base-two keys pass six digits in 52.9% of its v1 draws.
- R3a asks n1, as options, of every numeral.

n2 has at most 5 digits, since $777_{8}$ = 511 = $13333_{4}$. n1 of a two-digit numeral has at most 6, since $77_{8} = 111111_{2}$. R3a readiness is 90.9%, with 318 ready items.

**Slots.**

| id | type | label | answer |
|---|---|---|---|
| n1 | numeral, base 2 | {ms: "nombor itu dalam asas dua =", en: "the number in base two ="} | V in base two, asked of two-digit numerals |
| n2 | numeral, base 4 | {ms: "nombor itu dalam asas empat =", en: "the number in base four ="} | V in base four |

key(P) is $101011_{2}$ at R3a, and $53_{8} = 101011_{2} = 223_{4}$ elsewhere.

**Stems.**
- R0 to R2, two digits: ARC shared/generators/t4b02.js:353, B5's text.
- R0 to R2, three digits: {ms: "Tukarkan ${s}_{8}$ kepada nombor dalam asas empat, melalui asas dua.", en: "Convert ${s}_{8}$ to a number in base four, through base two."}
- R3a: {ms: "Tukarkan ${s}_{8}$ kepada nombor dalam asas dua.", en: "Convert ${s}_{8}$ to a number in base two."}

**Worked steps (R0).** The trip say adapts ARC shared/generators/t4b02.js:385. R1 opens n2 (fade 1), or n1 and n2 (fade 2, two digits).
1. trip (bentuk; K1)
   - say: {ms: "$8 = 2^{3}$, maka tulis setiap digit sebagai tiga digit dalam asas dua, dengan nilai tempat 4, 2 dan 1:", en: "$8 = 2^{3}$, so write each digit as three digits in base two, with the place values 4, 2 and 1:"}
   - math: $5 \to 101,\quad 3 \to 011$
2. n1 (selesai; N1; blank n1 for two digits)
   - say: ARC shared/generators/t4b02.js:389-390. When the first digit is below 4, it is the say that drops the zeros in front.
   - math: $53_{8} = 101011_{2}$
   - goal, two digits: {ms: "Tulis nombor itu dalam asas dua.", en: "Write the number in base two."}
3. g2 (bentuk; K1): f07a's g2 says.
   - math: $10 \to 2,\quad 10 \to 2,\quad 11 \to 3$
4. n2 (selesai; N1; blank n2): f07a's n2 say and goal.
   - math: $53_{8} = 223_{4}$

**Hints.** ARC shared/generators/t4b02.js:358-367, B5's v1 hints. The bottom-out opens n2.

**Distractors.** At R1 and R2 a three-digit numeral lists no n1 values (5.1).

| # | slot | id | Wrong value | Applies |
|---|---|---|---|---|
| 1 | n1 | m16 | each digit in its shortest base-two form | always |
| 2 | n1 | m15 | each digit's form padded with zeros behind it: 3 becomes 110 | silent in 32 items |
| 3 | n1 | m07 | s read as base ten, then converted to base two | always |
| 4 | n1 | m26 | V | always |
| 1 | n2 | m16 | the m16 numeral in base four | always |
| 2 | n2 | m15 | the short pair's 0 written behind it | the base-two key has odd length |
| 3 | n2 | m13 | each digit converted to base four on its own | always except in the 28 items $d0e_{8}$, e from 4 to 7 (8.0%), where it gives the key, as $104_{8} = 1010_{4}$. It gives m16's value in 12.0% of items. |
| 4 | n2 | m14 | pairs from the left | the base-two key has odd length |

**Paper 1 (R3a).** The key slot is n1, and every ready item gives m16, m15, m07.
- m15 is silent in 9.1% of items (32). In these, the first digit is 4 or more and every later digit below 4 is 0, so the padding changes nothing.
- m26 passes the option rule only for $12_{8}$ and $13_{8}$.

**Cari Silap.** The planted line is trip (m16), each digit in its shortest form. Its say is {ms: "$8 = 2^{3}$, maka tulis setiap digit dalam asas dua:", en: "$8 = 2^{3}$, so write each digit in base two:"}. n1, g2 and n2 are carried. The fix line is n1 for a two-digit numeral and n2 for a three-digit one. mis is [m16, m13]: m13 writes the same planted line in every item (§6.3). The other reading is the author's to choose: m13's own feedback (§6.2) says a digit may be changed on its own between bases eight and two, so the line's only error is the missing 0s; mis is then [m16], m13 becomes one of the five ids from which Cari Silap draws three wrong reasons, so some items do not offer it (APP content/lib/familylib.js:348-351), and f07b is the one exception to the rule of §5.1 and §6.3.

**Until G6.** n1 and n2 run as ints, with keys 101011 and 223. They lose what f04 loses. The kinds stay after G6, unless G7 raises the cap. Under Q5 (a), R1 and R2 would ask n1 of every numeral.

**Example.** $53_{8}$ = 43 = $101011_{2}$ = $223_{4}$, the notes' own example.
- n1: m16 10111, m15 101110, m07 110101, m26 43. R3a skips m26.
- n2: m16 113, which m13 also gives.
- The planted line $5 \to 101,\quad 3 \to 11$ carries $53_{8} = 10111_{2}$, the pairs $01 \to 1,\quad 01 \to 1,\quad 11 \to 3$, and $53_{8} = 113_{4}$.
- The notes name the same slip, $10111_{2}$ = 23. They also give $35_{8} = 11101_{2} = 131_{4}$.

### 5.11 f08 Choosing a conversion method

| Field | Value |
|---|---|
| id | t4b02.f08 |
| skill | t4b02.s08 (choice; secured at a streak of 5, §4.4) |
| title | Memilih kaedah penukaran / Choosing a conversion method |
| source | new. It asks a4's question (ARC src/tools/content_t4b02.py:718-721) for one ordered pair of bases. It uses the notes' route from base eight to base four through base two (:469-470) and the pairs that B4 leaves out (ARC shared/generators/t4b02.js:309-314). |
| rungs | R0 R2 R3a |
| marks | no R3b; spec.marks 1 (a Paper 1 item), unverified |
| variants | none |
| figure | none |
| engine needs | G18. No string has a base subscript, so G12 changes nothing here. |

**Weakest point.** For an "other" pair, all three wrong options carry m13. m13's feedback answers them only in its last sentence: between other bases, convert through base ten (§6). No misconception in §6 names grouping digits between unrelated bases.

**Generator.** In 5.11 to 5.19 a rate is a count over the draws for seeds 1 to 20000 of the archive's rng (ARC shared/generators/core.js:15), as in §6 and §10, and not an exact share. f12's R3a counts use 5,000 draws.

gen(R) picks one of four kinds with R.pick. Each kind is a quarter of the draws (within one point over 20,000 draws):
- (m, n) = (2, 8);
- (2, 4);
- (8, 4) or (4, 8), chosen by R.int(0, 1);
- other: R.pick of the 48 ordered pairs with m ≠ n from 2 to 9 that are not both in {2, 4, 8} and are not {3, 9}. These are exactly B4's pairs (ARC shared/generators/t4b02.js:310, :314). Bases three and nine are left out as in B4: since 9 = 3², their digits could be grouped, and the chapter teaches grouping only between bases two, four and eight.

There is no ok(P), and every rung has 52 questions. R2 shows three options and R3a four. A guess therefore passes R2's streak of 5 with chance (1/3)^5 ≈ 0.0041.

**Slot.** pick: choice, with no label. The answer is the key option. At R2 the opts are the key and wrong options 1 and 2, in an order that gen draws with R.shuffle and keeps in P, since slots(P) gets no R (APP content/lib/familylib.js:14), as t4b01's f13 does (APP content/t4-b01/families.js:1652, :1659). At R3a, F.mcq takes the key and wrong options 1 to 3 (APP content/lib/familylib.js:129-143).

**Stem (every rung).** {Bm} and {Bn} are m and n in words, as {B} is in §5.1. {ms: "Kaedah yang manakah betul untuk menukarkan nombor dalam asas {Bm} kepada nombor dalam asas {Bn}?", en: "Which method is right for converting a number in base {Bm} to a number in base {Bn}?"}

**Options.** The table gives the key, then the wrong options in priority order. The script applies every method to each numeral of base m from 1 to 4095:
- the key always gives the right numeral;
- each wrong option gives a wrong numeral for at least one of them;
- the four texts of each question differ, so every R3a draw is ready.

| Pair | Key | Wrong 1 | Wrong 2 | Wrong 3 |
|---|---|---|---|---|
| (2, 8) | g3r | g2r m18 | g3l m14 | g2l m18 |
| (2, 4) | g2r | g3r m18 | g2l m14 | g3l m18 |
| (8, 4) | v32r | v22r m18 | d4 m13 | v32l m14 |
| (4, 8) | v23r | v33r m18 | d8 m13 | v23l m14 |
| other | t10 | dn m13 | g3r m13 | g2r m13 |

The option texts:
- g3r: {ms: "kumpulkan tiga-tiga digit dari kanan", en: "group the digits in threes from the right"}. A g2 code says "dua-dua" / "twos" instead, and an l code "kiri" / "left".
- v32r: {ms: "tulis setiap digit sebagai tiga digit asas dua, kemudian kumpulkan dua-dua digit dari kanan", en: "write each digit as three base-two digits, then group them in twos from the right"}. In a v code the first figure is the number of base-two digits per digit, the second the group size, and the letter the side.
- dn: {ms: "tukar setiap digit kepada asas {Bn} secara berasingan", en: "convert each digit to base {Bn} on its own"}; d4 and d8 name base four and base eight.
- t10: {ms: "tukar melalui asas sepuluh", en: "convert through base ten"}.

**Steps (R0).**
1. kuasa, with no blank. Its say depends on the pair:
   - (2, 8): {ms: "Lapan ialah dua kuasa tiga, $8 = 2^{3}$, maka satu digit asas lapan bersamaan tiga digit asas dua.", en: "Eight is two to the power three, $8 = 2^{3}$, so one base-eight digit stands for three base-two digits."}
   - (2, 4): {ms: "Empat ialah dua kuasa dua, $4 = 2^{2}$, maka satu digit asas empat bersamaan dua digit asas dua.", en: "Four is two squared, $4 = 2^{2}$, so one base-four digit stands for two base-two digits."}
   - (8, 4) and (4, 8): {ms: "$8 = 2^{3}$ dan $4 = 2^{2}$, tetapi lapan bukan kuasa bagi empat, maka tukar melalui asas dua.", en: "$8 = 2^{3}$ and $4 = 2^{2}$, but eight is not a power of four, so go through base two."}
   - other: {ms: "Asas {Bm} dan asas {Bn} bukan kedua-duanya antara asas dua, empat dan lapan, maka tiada kumpulan digit yang sepadan.", en: "Bases {Bm} and {Bn} are not both among bases two, four and eight, so no group of digits matches."}
2. kaedah (N1; blank pick).
   - say: {ms: "Maka kaedahnya: {key}.", en: "So the method is: {key}."}
   - goal: {ms: "Pilih kaedah yang sepadan dengan hubungan antara kedua-dua asas.", en: "Choose the method that matches how the two bases are related."}

There is no R1. The R2 bottom-out shows kuasa in full and kaedah's goal (APP content/lib/familylib.js:202).

**Hints.**
1. {ms: "Adakah kedua-dua asas itu antara asas dua, empat dan lapan?", en: "Are both bases among bases two, four and eight?"}
2. {ms: "$4 = 2^{2}$ dan $8 = 2^{3}$: satu digit asas empat bersamaan dua digit asas dua, dan satu digit asas lapan bersamaan tiga digit asas dua.", en: "$4 = 2^{2}$ and $8 = 2^{3}$: one base-four digit stands for two base-two digits, and one base-eight digit for three."}
3. {ms: "Antara asas lain, digit tidak boleh dikumpulkan. Kumpulan digit asas dua sentiasa dibentuk dari kanan.", en: "Between other bases the digits cannot be grouped. Groups of base-two digits are always formed from the right."}

The bottom-out line is the kaedah goal. The script re-implements the players' give-away test (APP js/core/items.js:198-220) and runs it on all 52 questions: no hint and no goal holds the key's text.

**Paper 1 (R3a).** The key slot is pick. The first three wrong options by pair:
- (2, 8) and (2, 4): m18, m14, m18.
- (8, 4) and (4, 8): m18, m13, m14.
- other: m13, m13, m13.

**Until G6.** Nothing changes, since pick is a choice slot.

**Example (8, 4).**
- Stem: "Kaedah yang manakah betul untuk menukarkan nombor dalam asas lapan kepada nombor dalam asas empat?"
- Key: v32r. For instance, $35_{8}$ → 011 101 → $11101_{2}$ → 1 11 01 → $131_{4}$ (= 29), as in the notes (ARC src/tools/content_t4b02.py:469-470).
- Wrong options: v22r (m18), d4 (m13) and v32l (m14).
- The R2 item shows the key, v22r and d4.

### 5.12 f09 Addition in the same base

| Field | Value |
|---|---|
| id | t4b02.f09 |
| skill | t4b02.s09 |
| title | Penambahan dalam asas yang sama / Addition in the same base |
| source | B6's addition (ARC shared/generators/t4b02.js): gen :411-414, field sum :426, hint 1 :430-436, solution :456-458, and addCols, addTable and addLine (:101-125). It draws on Example 3 (a) (ARC src/tools/content_t4b02.py:649-658), q5 (:510-513) and a5 (:722-725). |
| rungs | R0 R1 R2 R3a |
| marks | no R3b; spec.marks 4, as B6 (ARC shared/generators/t4b02.js:410); the lines carry K1 N1; unverified |
| variants | cari-silap |
| figure | column {type: 'column', a, c, b, op}, with A, B and '+', at R0 (§7.5) |
| engine needs | G6, G7, G10, G12, G14, N3, G18 |

**Weakest point.** Most R3a items show an option with a digit that is not less than the base:
- one or more such options: 87.0% of ready items;
- two: 34.8%;
- three: 0.0%.

Where two show, a pupil who checks the digits is left with the key and one other option. m22 and m23 never hold such a digit, so the digits alone never leave only the key.

§5.1's option rule would skip these candidates. Under it, only 27.9% of draws are ready, and only 6.3% of the ready ones are in bases two to five, against 50.3% of all draws. Base-two sums would leave Paper 1. So f09, f10a and f10b are exceptions to that rule: they keep such options. The archive's own quiz shows one each in q5 ($1022_{2}$) and a5 ($7_{5}$) (ARC src/tools/content_t4b02.py:510-513, :722-725).

**Generator.** P = {b, A, B}, B6's draw (ARC shared/generators/t4b02.js:412-413):
- b = R.int(2, 9);
- A and B are numerals of base b, each with R.int(4, 6) digits in base two and R.int(3, 4) digits otherwise;
- both are drawn again while no column regroups (regroupsAdd, :396) or while A = B.

With the same R, the script draws B6's pair on all 20,000 seeds.

ok(P) holds when no stem, hint or goal states the key, as its digits or with its base. The test also reads B6's hint 1 as the archive prints it. ok(P) refuses none of 20,000 draws.

There are 59,740,094 items at every rung. R3a readiness, without §5.1's option rule, is 99.9%.

**Simple example.** simpleOk(P) holds when b ≥ 3 and A and B both have 3 digits: 21.9% of draws (APP content/lib/familylib.js:162-170).

**Slot.** sum: numeral, base P.b, label {ms: "hasil tambah", en: "sum"}.
- The answer is toB(fromB(A) + fromB(B)). It equals the column run and B6's field sum on every draw.
- The answer has at most 7 digits. 5.2% of draws have more than 6, all of them in base two.

**Stems.** $A_{b}$ stands for TeX such as $1146_{7}$. a, c and s are the values in base ten.
- R0 to R2: {ms: "Hitung $A_{b} + B_{b}$. Berikan jawapan dalam asas {B}.", en: "Calculate $A_{b} + B_{b}$. Give the answer in base {B}."}
- R3a: "$A_{b} + B_{b} =$" in both languages, as in q5.

**Steps (R0).** Until N3, the lines carry the column form as text; with N3 it is a table.
1. susun.
   - say: {ms: "Tulis kedua-dua nombor dalam bentuk lazim, digit sa di bawah digit sa, dan tambah dari kanan.", en: "Write both numbers in column form, ones under ones, and add from the right."}
   - math: $A_{b} + B_{b}$.
2. lajur0, lajur1, …: one line per column, from the right: lajur0 for column $b^{0}$, lajur1 for $b^{1}$, and so on. One more line, with the next id, follows when the leftmost column regroups.
   - say: addLine's sentence (ARC shared/generators/t4b02.js:118-125) in TeX.
   - blank: the digit written, an int slot labelled {ms: "digit yang ditulis", en: "digit written"}.
   - goal: {ms: "Tambah digit lajur ini dan 1 yang dikumpul semula, jika ada. Jika jumlahnya {b} atau lebih, tulis jumlah itu tolak {b} dan kumpul semula 1 ke lajur seterusnya.", en: "Add the digits of this column and any regrouped 1. If the total is {b} or more, write the total minus {b} and regroup 1 to the next column."}
   - The first column that regroups carries K1 and Kenapa? p16, with foils p18 and p20. Its math is its sum, such as $6 + 3 = 9 = 12_{7}$.
3. jawapan (N1; blank sum).
   - say: {ms: "Maka $A_{b} + B_{b} = S_{b}$. Semak: $a + c = s$, dan $S_{b} = s$.", en: "So $A_{b} + B_{b} = S_{b}$. Check: $a + c = s$, and $S_{b} = s$."}
   - goal: {ms: "Tulis digit jawapan dari kiri ke kanan, dengan asasnya.", en: "Write the digits of the answer from the left, with its base."}
   - The check sits in this line because the R2 bottom-out opens only the last blank line and shows every other line in full (APP content/lib/familylib.js:202; APP js/murid.js:1215-1229). So no line follows jawapan.

R1 opens jawapan first. Each further R1 item opens one more line, starting with the leftmost column (APP js/core/ladder.js:101, :103; APP content/lib/familylib.js:121-126).

**Hints.**
1. ARC shared/generators/t4b02.js:430-436 in TeX, unchanged. It names the first regrouping of the addition.
2. New: {ms: "Teruskan ke kiri, lajur demi lajur: tambah 1 yang dikumpul semula kepada jumlah lajur seterusnya, dan kumpul semula lagi jika jumlah itu {b} atau lebih. Jika lajur paling kiri memberi 1 yang dikumpul semula, tulis 1 itu di hadapan jawapan.", en: "Go on to the left, column by column: add the regrouped 1 to the next column total, and regroup again if that total is {b} or more. If the leftmost column gives a regrouped 1, write that 1 in front of the answer."}
3. New. It replaces :450-452, which says "Jawapan anda" (Q12) and covers both operations. {ms: "Untuk menyemak, tukarkan kedua-dua nombor kepada asas sepuluh: $A_{b} = a$ dan $B_{b} = c$. Jawapan mesti bernilai $a + c = s$.", en: "To check, change both numbers to base ten: $A_{b} = a$ and $B_{b} = c$. The answer must be worth $a + c = s$."}

The bottom-out line is the jawapan goal. The script ran the players' give-away test on 2,000 items (500 seeds at each of R0, R1, R2 and R3a). It found the key in no hint or goal.

**Distractors** (slot sum). When two candidates share a value, the first one keeps it.

| # | id | Wrong value | Applies |
|---|---|---|---|
| 1 | m19 | A + B as base-ten numbers | always. It equals m20 exactly when every column's own digit sum is below ten (73.4%). |
| 2 | m22 | the column form with every regrouped 1 dropped | always |
| 3 | m23 | the column form regrouping by b − 1: a total t ≥ b − 1 writes t − (b − 1) and regroups 1 | 60.3%. Not in base two, nor when a total reaches 2(b − 1). |
| 4 | m20 | a total from b to 9 written as it is; a total of ten or more written as t − b, with 1 regrouped | It equals the key exactly when no total, with its regrouped 1, lies from b to 9 (14.2%). |
| 5 | m26 | the sum in base ten | always. It equals m22 in 0.2%, and m22 keeps the value. |

**Paper 1 (R3a).** The key slot is sum, and each option is written $S_{b}$ (§5.1). The first three wrong options:
- m19, m22, m23: 60.4% of ready items.
- m19, m22, m26: 36.1%.
- m19, m22, m20: 3.5%.

**Cari Silap.**
- Planted line: the first column whose total, with any regrouped 1, is from b to 9. It is written in addLine's form for a total below b: {ms: "Lajur $b^{p}$: $x + y = t$, maka tulis t.", en: "Column $b^{p}$: $x + y = t$, so write t."}
- mis: [m20, m19]. m19 gives the same line (§6.3).
- Carried lines: the later columns whose total changes, and jawapan with the planted run's answer. The planted answer is never the key.
- Fix: the planted line (CS_FIX_SAME).
- errorStep(P) is null when no total lies from b to 9 (14.2%). F.cariSilap then draws again, up to 60 draws in all (APP content/lib/familylib.js:341-345).

**Kenapa?** On the first column that regroups: p16, with foils p18 and p20 (§4.11).

**Until G6.** sum is an int slot.
- Label: {ms: "hasil tambah (dalam asas {B}; taip digit sahaja)", en: "sum (in base {B}; type the digits only)"}. The answer is Number(digits).
- At every rung but R3a, gen also draws again while the sum has more than 6 digits. That is 5.2% of draws, all in base two (41.9% of base-two draws), and leaves 59,738,166 items. Sums of 7 digits wait for G7 (Q5).

Until G6 the family loses G10's refusal (Q3) and the base beside the box. A typed 5509 in base seven is still named m19, but a typed value that names nothing gets no reason.

**Example.**
- Stem: "Hitung $1146_{7} + 4363_{7}$. Berikan jawapan dalam asas tujuh."
- Key: $5542_{7}$ (426 + 1564 = 1990).
- Distractors: m19 5509, m22 5432, m23 5553, m20 5539, m26 1990.
- R3a options: $5542_{7}$, $5509_{7}$, $5432_{7}$, $5553_{7}$.
- Hint 1 ends: "… berlaku di lajur $7^{0}$: $6 + 3 = 9 = 12_{7}$, maka tulis 2 dan kumpul semula 1 ke lajur $7^{1}$."
- Cari Silap plants "Lajur $7^{0}$: $6 + 3 = 9$, maka tulis 9." Column $7^{1}$ then becomes $4 + 6 = 10 = 13_{7}$, and the planted answer is $5539_{7}$.

### 5.13 f10a Subtraction in the same base

| Field | Value |
|---|---|
| id | t4b02.f10a |
| skill | t4b02.s10 |
| title | Penolakan dalam asas yang sama / Subtraction in the same base |
| source | B6's subtraction (ARC shared/generators/t4b02.js): field diff :427, hint 2 :437-449, solution :459-461, and subCols, subTable and subLine (:127-167). The generator is new, on B6's ranges and its rule e ≥ b (:417-418). It draws on Example 3 (b) (ARC src/tools/content_t4b02.py:659-666) and on the notes' worked subtraction and its note (:494-509). |
| rungs | R0 R1 R2 R3a |
| marks | no R3b; spec.marks 4, as B6 (ARC shared/generators/t4b02.js:410); the lines carry K1 N1; unverified |
| variants | cari-silap |
| figure | none |
| engine needs | G6, G10, G12, N3, G18 |

**Weakest point.** m23 in a subtraction is new. It is the same belief as m23 in addition: a regrouped 1 is worth b − 1. The archive does not show it in a subtraction.
- Without it, two of the three R3a options hold an impossible digit in 60.6% of items. With it, 11.5%.
- §6.2 lists m23 for f10a and f10b, and §6.3 gives m23 = m26 for f10a.

**Generator (new).** P = {b, C, D}. b = R.int(2, 9), and C and D are drawn as A and B are in f09. Both are drawn again while:
- the difference in base ten is below b, as in B6 (:418), so that the key has two digits or more;
- no column regroups (regroupsSub, :397);
- at R0 and R1 only, a regrouping crosses a 0, which is f10b's case.

ok(P) is f09's rule, and the test also reads B6's hint 2 as the archive prints it. It refuses 1.5% of first draws at R2 and R3a, and 2.2% at R0 and R1. Two examples:
- C = 2D, as in $3344_{6} - 1452_{6}$: the key is D, which the stem shows.
- A difference of b, as in $1502_{6} - 1452_{6}$: the key 10 appears in hint 1 as $6 = 10_{6}$.

Counts, after ok(P): 23,286,381 items at R0 and R1, and 26,490,721 at R2 and R3a. At R2 and R3a, 21.3% of draws cross a 0. No key has more than 6 digits. R3a readiness, without §5.1's option rule, is 100%.

**Simple example.** simpleOk(P) is f09's rule: b ≥ 3, and C and D have 3 digits each. It holds for 16.5% of R0 draws.

**Slot.** diff: numeral, base P.b, label {ms: "beza", en: "difference"}. The answer is toB(fromB(C) − fromB(D)). It equals the column run and B6's field diff on every draw.

**Stems.**
- R0 to R2: {ms: "Hitung $C_{b} - D_{b}$. Berikan jawapan dalam asas {B}.", en: "Calculate $C_{b} - D_{b}$. Give the answer in base {B}."}
- R3a: $C_{b} - D_{b} =$.

**Steps (R0).**
1. susun.
   - say: {ms: "Tulis kedua-dua nombor dalam bentuk lazim, digit sa di bawah digit sa, dan tolak dari kanan.", en: "Write both numbers in column form, ones under ones, and subtract from the right."}
   - math: $C_{b} - D_{b}$.
2. lajur0, lajur1, …: one line per column of C, from the right, with ids as in f09.
   - say: subLine's sentence (ARC shared/generators/t4b02.js:149-167) in TeX.
   - blank: the digit written. A column whose 0 is dropped at the front has no blank.
   - goal: {ms: "Tolak digit bawah daripada digit atas. Jika digit atas lebih kecil, kumpul semula 1 daripada lajur di sebelah kiri; 1 itu bernilai {b} dalam lajur ini.", en: "Take the bottom digit from the top digit. If the top digit is smaller, regroup 1 from the column on the left; that 1 is worth {b} in this column."}
   - The first column that regroups carries K1 and Kenapa? p18, with foils p16 and p19. Its math is such as $1 + 6 - 5 = 2$.
3. jawapan (N1; blank diff). As in f09, with $C_{b} - D_{b} = E_{b}$ and the check $e - f = d$, where e, f and d are the values of C, D and the difference.

R1 fades the lines as in f09.

**Hints.**
1. New: {ms: "Gunakan bentuk lazim, dari kanan. Dalam penolakan, jika digit atas lebih kecil daripada digit di bawahnya, kumpul semula 1 daripada lajur di sebelah kirinya: 1 itu bernilai {b} dalam lajur ini, kerana $b = 10_{b}$.", en: "Use column form, from the right. In a subtraction, where a top digit is smaller than the digit below it, regroup 1 from the column on its left: that 1 is worth {b} in this column, because $b = 10_{b}$."}
2. ARC shared/generators/t4b02.js:437-449 in TeX, unchanged, with its sentences for 0s.
3. New, replacing :450-452. {ms: "Untuk menyemak, tukarkan kedua-dua nombor kepada asas sepuluh: $C_{b} = e$ dan $D_{b} = f$. Jawapan mesti bernilai $e - f = d$.", en: "To check, change both numbers to base ten: $C_{b} = e$ and $D_{b} = f$. The answer must be worth $e - f = d$."}

The bottom-out line is the jawapan goal. On 2,000 items, no hint or goal holds the key.

**Distractors** (slot diff). m22 and m23 never hold a digit that is not less than the base.

| # | id | Wrong value | Applies |
|---|---|---|---|
| 1 | m19 | C − D as base-ten numbers | always |
| 2 | m22 | each regrouping adds b to its column, but the lender keeps its digit | always |
| 3 | m23 | each regrouped 1 is worth b − 1, and a crossed 0 keeps b − 2 | 87.4% of R2 draws. Not in base two, nor when the run needs a 1 that C no longer has. |
| 4 | m26 | the difference in base ten | always. It equals m23 in 0.2%, and m23 keeps the value. |
| 5 | m21 | every crossed 0 holds 9 | only when a regrouping crosses a 0 (R2, R3a) |

**Paper 1 (R3a).** The key slot is diff. The first three wrong options:
- m19, m22, m23: 87.4%.
- m19, m22, m26: 12.6%.

Options with an impossible digit: one or more in 83.5% of items, two in 11.5%, three in 0.0%. §5.1's rule would leave 39.5% of draws ready, and only 18.5% of the ready ones in bases two to five (49.6% of all draws).

**Cari Silap.**
- Planted line: the column that lends first. It is worked with the digit it had before lending, so subLine's "selepas dikumpul semula" is left out (ARC shared/generators/t4b02.js:151, :158).
- mis: [m22].
- Carried: the later lines that change, and jawapan.
- Fix: the planted line (CS_FIX_SAME).
- errorStep(P) is never null, and the planted answer is never the key.

**Kenapa?** On the first column that regroups: p18, with foils p16 and p19.

**Until G6.** As in f09. The label is {ms: "beza (dalam asas {B}; taip digit sahaja)", en: "difference (in base {B}; type the digits only)"}. No cap is needed.

**Example** (an R0 draw: no regrouping crosses a 0).
- Stem: "Hitung $4213_{6} - 1452_{6}$. Berikan jawapan dalam asas enam."
- Key: $2321_{6}$ (945 − 392 = 553).
- Distractors: m19 2761, m22 3421, m23 2211, m26 553.
- As an R3a item, its options are $2321_{6}$, $2761_{6}$, $3421_{6}$ and $2211_{6}$.
- Cari Silap plants column $6^{2}$ with its 2 kept: "Lajur $6^{2}$: 2 kurang daripada 4, maka kumpul semula 1 daripada lajur $6^{3}$ (4 menjadi 3): $2 + 6 = 8$, dan $8 - 4 = 4$."
- The right line reads "Lajur $6^{2}$: selepas dikumpul semula, nilainya 1; 1 kurang daripada 4, …" and ends with $7 - 4 = 3$.
- Only jawapan is carried: $2421_{6}$.

### 5.14 f10b Subtraction across a 0

| Field | Value |
|---|---|
| id | t4b02.f10b |
| skill | t4b02.s10 |
| title | Penolakan merentasi digit 0 / Subtraction across a 0 |
| source | As f10a, with subLine's sentences for 0s (ARC shared/generators/t4b02.js:151, :159-163) and hint 2's (:441-447). It draws on the notes' $402_{5} - 143_{5}$ (ARC src/tools/content_t4b02.py:494-509). |
| rungs | R0 R1 R2 R3a |
| marks | no R3b; spec.marks 4, as B6 (ARC shared/generators/t4b02.js:410); the lines carry K1 N1; unverified |
| variants | cari-silap |
| figure | none |
| engine needs | G6, G10, G12, N3, G18 |

**Weakest point.** In base nine (12.4% of draws), the two forms of m21 give one value. m21 then shows once, and the third option is m23 (12.3%) or m19 (0.1%). §6.3 and §6.4 measure this coincidence on B6's differences that cross a 0. That is a different population, and their share is smaller.

**Generator.** As f10a, except that the first regrouping crosses a 0 at every rung. That is, the column on the left of the first column that regroups holds 0 and is not C's first digit.

ok(P) refuses 1.0% of first draws. There are 2,538,207 items at every rung. R3a readiness, without §5.1's option rule, is 100%.

**Slot, stems, steps and hints.** As f10a. The column lines use subLine's sentences for 0s (ARC shared/generators/t4b02.js:159-163).

**Distractors** (slot diff). m22 and m23 never hold a digit that is not less than the base.

| # | id | Wrong value | Applies |
|---|---|---|---|
| 1 | m21 | every crossed 0 holds 9 | always |
| 2 | m21 | a crossed 0 holds b: the 1 it passes on is forgotten | always. It equals the first form in base nine. |
| 3 | m22 | as f10a | always |
| 4 | m23 | as f10a | 84.5% |
| 5 | m19 | as f10a | always |

**Paper 1 (R3a).** The key slot is diff. The first three wrong options:
- m21, m21, m22: 87.7%.
- m21, m22, m23: 12.3%.
- m21, m22, m19: 0.1%.

Options with an impossible digit: one or more in 67.8% of items, two in 20.8%, three in 0.0%. §5.1's rule would leave 71.0% of draws ready, and only 37.8% of the ready ones in bases two to five (49.9% of all draws).

**Cari Silap.**
- Planted line: the first crossed 0's own line, in subLine's form with 9 as the value it holds. For example: {ms: "Lajur $b^{q}$: selepas dikumpul semula, nilainya 9; $9 - y = w$.", en: "Column $b^{q}$: after regrouping it is 9; $9 - y = w$."}
- mis: [m21, m19]. m19 gives the same line.
- Carried: the 9 changes no later column, so only jawapan is carried.
- Fix: the planted line (CS_FIX_SAME).
- errorStep(P) is never null.

**Until G6.** As f10a.

**Example.**
- Stem: "Hitung $3201_{6} - 1425_{6}$. Berikan jawapan dalam asas enam."
- Key: $1332_{6}$ (721 − 377 = 344).
- Distractors: m21 1372, m21 1342, m22 2442, m23 1221, m19 1776.
- R3a options: $1332_{6}$, $1372_{6}$, $1342_{6}$, $2442_{6}$.
- Cari Silap: "Lajur $6^{1}$: selepas dikumpul semula, nilainya 9; $9 - 2 = 7$." The right line has 5 and $5 - 2 = 3$. The planted answer is $1372_{6}$.

### 5.15 f10c Add and subtract (Paper 2)

| Field | Value |
|---|---|
| id | t4b02.f10c |
| skill | t4b02.s10. f10c has no R2, so s10's streak runs on f10a and f10b items. |
| title | Tambah dan tolak (Kertas 2) / Add and subtract (Paper 2) |
| source | B6 as it is (ARC shared/generators/t4b02.js:395-466); Example 3 and its scheme (ARC src/tools/content_t4b02.py:649-672) |
| rungs | R0 R3b |
| marks | R3b 4: (a) K1 N1, (b) K1 N1, as Example 3's scheme (ARC src/tools/content_t4b02.py:670-672) and B6's total (ARC shared/generators/t4b02.js:410); unverified |
| variants | skrip-belum-lengkap |
| figure | none |
| engine needs | G6, G7, G10, G12, N3, G17, G18 |

**Weakest point.** Its distractors name nothing. f10c has no R2 or R3a, and R3b parts are checked by value with F.checkSlots, which matches no misconception (APP js/murid.js:1381-1393). The distractors reach only Tanya, which reads the family's misconception ids (APP js/core/tanya.js:72).

**Generator.** B6's gen (ARC shared/generators/t4b02.js:411-420) as it is: P = {b, A, B, C, D}.
- The sum and the difference both regroup, and the difference may cross a 0.
- Neither answer appears in the question or in B6's hints (:415-418).

There is no ok(P): f10c has no hints, and the stem shows only the two calculations. There are at most 7.6e+14 items (the sum's pairs times the difference's pairs).

**Slots.** sum and diff: numerals, base P.b, labelled as in f09 and f10a.

**Stems.**
- R0: B6's text (ARC shared/generators/t4b02.js:421-424), unchanged.
- R3b (new):
  - stem: {ms: "Berikan setiap jawapan sebagai nombor dalam asas {B}.", en: "Give each answer as a number in base {B}."}
  - (a) {ms: "Hitung $A_{b} + B_{b}$.", en: "Calculate $A_{b} + B_{b}$."} 2 marks: K1 on the first column that regroups, N1 on its jawapan.
  - (b) {ms: "Hitung $C_{b} - D_{b}$.", en: "Calculate $C_{b} - D_{b}$."} 2 marks: K1 on the first column that regroups, N1 on its jawapan.
  - Each part's confirm is its answer, $S_{b}$ or $E_{b}$.

**Steps (R0 and R3b).** f09's lines for A + B, then f10a's lines for C − D, without why. Each id takes its part's letter in front: a.susun, a.lajur0, …, a.jawapan, then b.susun, b.lajur0, …, b.jawapan. Only a.jawapan and b.jawapan have blanks, and b.jawapan is the last line. Part (a) holds the a. lines and checks a.jawapan; part (b) holds the b. lines and checks b.jawapan.

**Hints.** None, since f10c has no R2.

**Distractors.** sum uses f09's list, and diff uses f10a's (with m21 when a regrouping crosses a 0). They serve Tanya only.

**Skrip belum lengkap.** The pupil writes b.jawapan, with its N1 (APP content/lib/familylib.js:370-384).

**Until G6.** Both answers are int slots, with the stopgap labels of f09 and f10a. gen draws again while the sum has more than 6 digits (5.2% of draws). The difference never has more than 6.

**Example** (B6's seed 320).
- R3b stem: "Berikan setiap jawapan sebagai nombor dalam asas enam." Parts: "Hitung $221_{6} + 140_{6}$." and "Hitung $343_{6} - 215_{6}$."
- (a) $221_{6} + 140_{6} = 401_{6}$ (85 + 60 = 145). The first regrouping is in column $6^{1}$: $2 + 4 = 6 = 10_{6}$.
- (b) $343_{6} - 215_{6} = 124_{6}$ (135 − 83 = 52). Column $6^{0}$ regroups first: $3 + 6 - 5 = 4$.
- Distractors for sum: m19 361, m22 301, m23 411, m26 145.
- Distractors for diff: m19 128, m22 134, m23 123, m26 52.

### 5.16 f11a An unknown digit

| Field | Value |
|---|---|
| id | t4b02.f11a |
| skill | t4b02.s11 |
| title | Digit yang tidak diketahui / An unknown digit |
| source | B7's first case (ARC shared/generators/t4b02.js): gen :485-487, text :496, fields :500-504, hints :506, :510-512 and :516, solution :522-531. It draws on q6 (ARC src/tools/content_t4b02.py:560-563). |
| rungs | R0 R1 R2 R3b. No R3a: s11's Paper 1 items are f11b's. |
| marks | R3b 5: (a) K1 K1 N1, (b) K1 N1, as B7's total (ARC shared/generators/t4b02.js:482); unverified |
| variants | cari-silap, skrip-belum-lengkap |
| figure | none |
| engine needs | G6, G7, G10, G12, G24, N1 (Q9), G17 |

**Weakest point.** The players' give-away test (APP js/core/items.js:198-220) would flag a hint as giving k away in 32.8% of items, though no hint states it.
- By hint: hint 1 23.3%, hint 2 13.7%, hint 3 9.3%.
- Every flagged case is a coincidence: k equals another digit of s, the range end b − 1, or the base c.
- G24 leaves the share at 32.8%.

The archive's tests skip one-digit keys and forbid only "k = …" (ARC src/tests/test_generators.js:323-325, :342-347). G20's family test needs the same rule for f11a, or it fails.

**Generator.** B7's first case, drawn without B7's coin (ARC shared/generators/t4b02.js:484): P = {b, s, p, c}. After the coin, the script reproduces B7's draws on all 20,000 seeds. Its rates count the 10,052 of B7's draws on seeds 1 to 20000 that take this case.
- b = R.int(3, 9).
- s is a numeral of base b, with R.int(3, 4) digits when b ≤ 5 and 3 digits otherwise.
- p = R.int(0, length − 1) is the place of the unknown digit k, the digit of s at p. k = 0 in 13.4% of draws, and k is the first digit in 31.4%.
- c = R.int(2, 9), drawn again while c = b or V written in base c is round (ARC shared/generators/t4b02.js:47, :486).

ok(P) holds when no hint or goal states the second answer or gives k a value, by the archive's two rules. It refuses no draw. There are 56,380 items.

**Simple example.** simpleOk(P) holds when s has 3 digits, k is not its first digit and k ≠ 0: 42.7% of draws.

**Slots.**
- unk: int, label {ms: "k =", en: "k ="}. The answer is k.
- second: numeral, base P.c, label {ms: "nombor itu dalam asas {Bc}", en: "the number in base {Bc}"}, where {Bc} is c in words.
  - The answer is toB(V, c). It has at most 10 digits (c = 2).
  - 10.9% of draws have more than 6 digits, all with c = 2.

**Stems.**
- R0 to R2: B7's text (ARC shared/generators/t4b02.js:496), unchanged.
- R3b (new). Here $s_{b}$ shows k in its place.
  - stem: {ms: "Diberi bahawa $s_{b} = V_{10}$, dengan $k$ ialah satu digit.", en: "It is given that $s_{b} = V_{10}$, where $k$ is a digit."}
  - (a) {ms: "Cari nilai $k$.", en: "Find the value of $k$."} 3 marks: K1 on nilai, K1 on persamaan, N1 on k.
    - confirm: {ms: "Maka $k = {k}$.", en: "So $k = {k}$."}, where {k} is k, the digit of s at p.
  - (b) {ms: "Seterusnya, ungkapkan $s_{b}$ sebagai nombor dalam asas {Bc}.", en: "Hence, express $s_{b}$ as a number in base {Bc}."} 2 marks: K1 on bahagi, N1 on jawapan.

**Steps (R0).** B7's solution (ARC shared/generators/t4b02.js:524-531) as lines.
1. nilai (K1). The say is :524's sentence. The math is the expanded form, such as $1k2_{6} = 1 \times 6^{2} + k \times 6^{1} + 2 \times 6^{0} = 36 + 6k + 2$.
2. persamaan (K1; Kenapa? p06, with foils p21 and p08).
   - say: {ms: "Nilai nombor itu ialah V, maka", en: "Its number value is V, so"}
   - math: the equation and its rearranged form (:525), such as $36 + 6k + 2 = 62 \Rightarrow 6k = 24$.
3. k (N1; blank unk).
   - say: the digit test of :526-528.
   - math: such as $k = \frac{24}{6} = 4$, where :525 writes "÷".
   - goal: {ms: "Selesaikan persamaan itu: $k$ mestilah satu digit dalam asas {B}.", en: "Solve the equation: $k$ must be a digit of base {B}."}
4. bahagi (K1). The say is :529's sentence. The ladder is written as lines $v = q \times c + r$.
5. jawapan (N1; blank second).
   - say: the lines of :530-531, with the check.
   - goal: {ms: "Baca baki dari bawah ke atas, dan tulis asasnya.", en: "Read the remainders from the bottom up, and write the base."}

R1 opens jawapan, then k. The R2 bottom-out opens jawapan and shows the k line in full, as in every family with two answers.

**Hints.** ARC shared/generators/t4b02.js:506, :510-512 and :516 in TeX, unchanged. The bottom-out line is the jawapan goal.

**Distractors.**

| Slot | id | Wrong value | Applies |
|---|---|---|---|
| unk | m05 | k when every place is one power too high | only when an integer (7.2%; it is then negative) |
| unk | m07 | k when the digits are read as base ten | only when an integer (38.1%). It equals m05 in 4 of 10,052 draws. |
| second | m11 | the key's digits in reverse order, with leading 0s dropped | when the key is not a palindrome (88.2%) |
| second | m12 | the key without its first digit | always |
| second | m26 | V, the value in base ten | always |
| second | m08 | the key without its 0s | when the key has a 0 (48.4%). It equals m11 in 7.7% of those. |

**Cari Silap.**
- Planted: nilai with every place one power too high, such as $1k2_{6} = 1 \times 6^{3} + k \times 6^{2} + 2 \times 6^{1} = 216 + 36k + 12$.
- mis: [m05].
- Carried: persamaan and k. The carried k is an integer in only 7.2% of items.
- Unaffected: bahagi and jawapan.
- Fix: the k line (CS_FIX_LATER).

**Skrip belum lengkap.** jawapan (N1).

**Kenapa?** On persamaan: p06, with foils p21 and p08.

**Until G6.** second is an int slot, labelled {ms: "nombor itu (dalam asas {Bc}; taip digit sahaja)", en: "the number (in base {Bc}; type the digits only)"}.
- gen draws c again while the answer has more than 6 digits. That is 10.9% of draws, all with c = 2, and it leaves 48,840 items.
- Until then the family loses G10's refusals and the base beside the box.

**Example.**
- Stem: "Diberi bahawa $1k2_{6} = 62_{10}$, cari nilai $k$. Seterusnya, ungkapkan $1k2_{6}$ sebagai nombor dalam asas tiga."
- k: $36 + 6k + 2 = 62$, so $6k = 24$ and k = 4.
- Ladder: $62 = 20 \times 3 + 2$, $20 = 6 \times 3 + 2$, $6 = 2 \times 3 + 0$, $2 = 0 \times 3 + 2$, so the answer is $2022_{3}$.
- Distractors: unk m07 −4 (m05 is not an integer); second m11 2202, m12 22, m26 62, m08 222.
- Cari Silap: $216 + 36k + 12 = 62$, so $36k = -166$ and $k = -\frac{83}{18}$.

### 5.17 f11b An unknown base

| Field | Value |
|---|---|
| id | t4b02.f11b |
| skill | t4b02.s11; f11b carries the skill's R3a |
| title | Asas yang tidak diketahui / An unknown base |
| source | B7's second case (ARC shared/generators/t4b02.js): gen :489-492, b7quad :479-480, text :497-498, fields :500-504, hints :507-508, :513-515 and :517-518, solution :533-542 |
| rungs | R0 R1 R2 R3a R3b |
| marks | R3b 5: (a) K1 K1 N1, (b) K1 N1, as B7's total (:482); unverified |
| variants | cari-silap, skrip-belum-lengkap |
| figure | none |
| engine needs | G12, G16, G24, N1 (Q9), G17. No G6: both answers are base-ten integers. |

**Weakest point.** B7's hint 2 gives the bound "(di sini lebih besar daripada big)" in every item. Since big = n − 1 in 47.8% of items, the hint all but names n. B7's hint 3 says "anda" (Q12). Both hints are rewritten.

**Generator.** B7's second case: P = {n, s, t}. After B7's coin, the script reproduces B7's draws on all 20,000 seeds. Its rates count the 9,948 of B7's draws on seeds 1 to 20000 that take this case.
- n = R.int(4, 9).
- s has three digits, each R.int(1, n − 1), so the equation is a true quadratic. V is the value of s in base n.
- t is a numeral of base n, with R.int(3, 4) digits when n ≤ 6 and 3 digits otherwise. It is drawn again while t = s, t is round, or the value of t written in base ten is s.

ok(P) is f11a's rule. It refuses no draw. There are 739,434 items, and the value of t runs from 17 to 1295.

The equation is a2 n² + a1 n + a0 = V.
- It has a common factor g > 1 in 29.0% of draws.
- It keeps a leading coefficient above 1 after dividing by g in 58.6%.
- a2 = 1 in 20.7%.

The other root, −m/a2 with m = a1 + a2 n (:477-480), is always negative. It is an integer exactly when the leading coefficient is 1 after dividing (41.4%).

**Simple example.** simpleOk(P) holds when the leading coefficient is 1 after dividing by g, so the other root is an integer: 41.4% of draws.

**Slots.**
- unk: int, label {ms: "n =", en: "n ="}. The answer is n.
- second: int, label {ms: "nilai dalam asas sepuluh", en: "value in base ten"}. The answer is the value of t.

**Stems.**
- R0 to R2: B7's text (ARC shared/generators/t4b02.js:497-498), unchanged.
- R3a (new): {ms: "Diberi bahawa $s_{n} = V_{10}$. Nilai $t_{n}$ dalam asas sepuluh ialah", en: "It is given that $s_{n} = V_{10}$. The value of $t_{n}$ in base ten is"}
- R3b (new):
  - stem: {ms: "Diberi bahawa $s_{n} = V_{10}$.", en: "It is given that $s_{n} = V_{10}$."}
  - (a) {ms: "Cari nilai $n$.", en: "Find the value of $n$."} 3 marks: K1 on nilai, K1 on faktor, N1 on tolak.
    - confirm: {ms: "Maka $n = {n}$.", en: "So $n = {n}$."}
  - (b) {ms: "Seterusnya, hitung nilai $t_{n}$ dalam asas sepuluh.", en: "Hence, find the value of $t_{n}$ in base ten."} 2 marks: K1 on kembang, N1 on jawapan.

**Steps (R0).** B7's solution (ARC shared/generators/t4b02.js:535-542) as lines.
1. nilai (K1): :536-537.
2. persamaan: :538, with :539's division by g when g > 1.
3. faktor (K1).
   - math: the factorised equation, such as $(n - 6)(2n + 15) = 0$.
   - say: both roots (:535), as in "Maka $n = 6$ atau $n = -\frac{15}{2}$.", so that "atau" stays outside TeX.
4. tolak (N1; blank unk; Kenapa? p21, with foils p22 and p06).
   - say: :540, unchanged. The line itself states n, so its bound gives nothing more away.
   - math: the root kept, such as $n = 6$.
   - goal: {ms: "Asas ialah nombor bulat yang lebih besar daripada setiap digitnya: pilih punca yang boleh menjadi asas.", en: "A base is a whole number greater than each of its digits: choose the root that can be the base."}
5. kembang (K1): :541's sentence, with the expanded form of t.
6. jawapan (N1; blank second).
   - say: the digit values and their sum, with :542's check of s.
   - goal: {ms: "Hitung setiap nilai digit dan tambahkan.", en: "Work out each digit value and add."}

R1 opens jawapan, then tolak.

**Hints.**
1. ARC shared/generators/t4b02.js:507-508 in TeX, unchanged.
2. Rewritten without the bound. E is the equation, such as $2n^{2} + 3n + 1 = 91$, and the bracketed clause appears only when g > 1. {ms: "Persamaannya ialah $E$. Tolak V daripada kedua-dua belah persamaan[, bahagikan dengan faktor sepunya g] dan faktorkan, atau cuba nombor bulat bagi $n$. $n$ ialah nombor bulat yang lebih besar daripada setiap digit, maka hanya satu punca boleh menjadi asas.", en: "The equation is $E$. Subtract V from both sides[, divide by the common factor g] and factorise, or try whole numbers for $n$. $n$ is a whole number greater than every digit, so only one root can be the base."}
3. Rewritten without the pronoun. {ms: "Dengan nilai $n$ yang diperoleh, hitung $t_{n}$ sebagai hasil tambah nilai digitnya: $X$.", en: "With the value of $n$ found, work out $t_{n}$ as the sum of its digit values: $X$."}. X is the expanded form of t in n, such as $1 \times n^{3} + 0 \times n^{2} + 4 \times n^{1} + 5 \times n^{0}$.

The bottom-out line is the jawapan goal.

**Distractors.**

| Slot | id | Wrong value | Applies |
|---|---|---|---|
| second | m05 | n × the value: every place one power too high | always |
| second | m06 | the value less the ones digit of t | when that digit is not 0 (85.1%) |
| second | m07 | the digits of t read as base ten | always |
| second | m08 | t without its 0s, read in base n | when t has a 0 (31.3%) |
| unk | m24 | the other root | only when an integer (41.4%) |

**Paper 1 (R3a).** The key slot is second. Each option is a base-ten integer, such as $245_{10}$. The first three wrong options:
- m05, m06, m07: 85.1%.
- m05, m07, m08: 14.9%, the items where m06 is silent.

R3a readiness is 100%. Without m08 it would be 85.1%.

**Cari Silap.**
- Planted: tolak keeps both roots: {ms: "Maka $n = 6$ atau $n = -\frac{15}{2}$.", en: "So $n = 6$ or $n = -\frac{15}{2}$."}
- mis: [m24].
- Unaffected: kembang and jawapan, which use n.
- Fix: tolak (CS_FIX_SAME).

**Skrip belum lengkap.** jawapan (N1).

**Kenapa?** On tolak: p21, with foils p22 and p06.

**Until G6.** Nothing changes. m24 can be typed only when the other root is an integer (41.4%). The keypad's minus key gives its sign (APP js/core/widgets.js:116).

**Example.**
- Stem: "Diberi bahawa $231_{n} = 91_{10}$, cari nilai $n$. Seterusnya, hitung nilai $1045_{n}$ dalam asas sepuluh."
- $2n^{2} + 3n + 1 = 91$, so $2n^{2} + 3n - 90 = 0$ and $(n - 6)(2n + 15) = 0$. Since $-\frac{15}{2}$ cannot be a base, n = 6.
- $1045_{6} = 216 + 0 + 24 + 5 = 245$.
- Distractors: m05 1470, m06 240, m07 1045, m08 65 ($145_{6}$). There is no m24, since $-\frac{15}{2}$ is not an integer.
- R3a options: $245_{10}$, $1470_{10}$, $240_{10}$, $1045_{10}$.

### 5.18 f12 Comparing numbers in different bases

| Field | Value |
|---|---|
| id | t4b02.f12 |
| skill | t4b02.s12 (choice; secured at a streak of 5, §4.4) |
| title | Membandingkan nombor dalam asas berlainan / Comparing numbers in different bases |
| source | new. It draws on a6 (ARC src/tools/content_t4b02.py:726-729) and the deck's exit question (ARC src/tools/deck_t4b02.py:362-374). a6's explanation ends "a smaller base needs more digits" (ARC src/tools/content_t4b02.py:728-729). That is false as a rule, since a smaller base can need the same number of digits ($12 = 22_{5} = 20_{6}$), and it is not carried over. The notes' qualified sentence is at ARC src/tools/content_t4b02.py:345-346. |
| rungs | R0 R2 R3a |
| marks | no R3b; spec.marks 1 (a Paper 1 item), unverified |
| variants | none |
| figure | none |
| engine needs | G12 |

**Weakest point.** Drawing an item takes many tries.
- R3a: one draw in about 300 passes (mean 300, at most 3803 over 5,000 items).
- R2: one draw in 11 passes (at most 130 over 20,000 items).

gen loops inside itself, so F.define's 500 tries are not spent (APP content/lib/familylib.js:109), but a slow phone pays for the loop. The "smallest" form has no archive item.

**Generator.** P = {kind, opts}.
- kind = R.pick of besar and kecil.
- R0 and R2 show three options, R3a four.
- Each option takes a different base, the first ones of R.shuffle(2 to 9), and a value R.int(10, 60). Its numeral has 2 to 6 digits.

Three look rules each pick an option when it alone wins:
- the most digits (kecil: the fewest);
- the largest base (kecil: the smallest);
- the largest greatest digit (kecil: the smallest).

The draw is repeated until three conditions hold:
- the values differ;
- no rule picks the key;
- the rules pick every wrong option. At R3a, the three rules pick the three wrong options, one each. At R0 and R2, some rule picks each of the two wrong options.

There are 1,529,713 items with three options (both kinds), and at least 207,210 with four. A guess passes R2's streak of 5 with chance (1/3)^5 ≈ 0.0041.

**Slot.** pick: choice, with no label. Its opts are the numerals $s_{b}$, and its answer is the key. Every R3a draw is ready, since gen keeps only four distinct values.

**Stems.**
- besar: a6's question (ARC src/tools/content_t4b02.py:726), unchanged.
- kecil (new): {ms: "Nombor yang manakah paling kecil?", en: "Which number is the smallest?"}

**Steps (R0).**
1. nilai0, nilai1, …: one line per option, in option order, giving its value as tenShort writes it (ARC shared/generators/t4b02.js:62), such as $130_{4} = 16 + 12 = 28$.
2. banding (N1; blank pick).
   - say: {ms: "Nilai yang paling besar ialah 37, maka jawapannya $122_{5}$.", en: "The largest value is 37, so the answer is $122_{5}$."} For kecil, "paling kecil" / "smallest".
   - goal: {ms: "Bandingkan nilai-nilai dalam asas sepuluh, kemudian pilih.", en: "Compare the values in base ten, then choose."}

**Hints.**
1. {ms: "Rupa angka tidak menentukan nilainya: bilangan digit, asas dan saiz digit boleh mengelirukan. Tukarkan setiap angka kepada asas sepuluh.", en: "The look of a numeral does not decide its value: the number of digits, the base and the size of the digits can all mislead. Change each numeral to base ten."}
2. {ms: "Nilai nombor ialah hasil tambah nilai digit: darab setiap digit dengan nilai tempatnya, kemudian tambahkan.", en: "The number value is the sum of the digit values: multiply each digit by its place value, then add."}
3. {ms: "Contohnya, $W$.", en: "For example, $W$."} W expands the option picked by the first look rule that picks one option alone, which is never the key. For instance, $10001_{2} = 1 \times 2^{4} + 0 \times 2^{3} + 0 \times 2^{2} + 0 \times 2^{1} + 1 \times 2^{0} = 17$.

The bottom-out line is the banding goal. On every draw checked (20,000 at R2 and 5,000 at R3a), no hint or goal names the key's numeral.

**Distractors.** Every wrong option carries m25. On Paper 1 (R3a), the first three are therefore m25, m25 and m25: the options the three rules pick.

**Until G6.** Nothing changes, since pick is a choice slot.

**Example (R3a, besar).**
- Stem: a6's question.
- Options: $10001_{2}$ (17), $130_{4}$ (28), $122_{5}$ (37, the key) and $11_{9}$ (10).
- The most digits picks $10001_{2}$, the largest base $11_{9}$, and the largest digit $130_{4}$.
- Hint 3 works out $10001_{2} = 17$.

The deck's set ($1022_{3}$ = 35, $55_{6}$ = 35 and $100100_{2}$ = 36) is not an f12 item: two of its values are equal, and the most digits picks the key.

### 5.19 f13 A packing problem

| Field | Value |
|---|---|
| id | t4b02.f13 |
| skill | t4b02.s13 |
| title | Masalah pembungkusan / A packing problem |
| source | B8 (ARC shared/generators/t4b02.js): ITEM :547-552, gen :564-570, text :571-575, fields :576-580, hints :581-591, solution :592-604. It draws on Example 4 and its scheme (ARC src/tools/content_t4b02.py:674-696). |
| rungs | R0 R1 R2 R3a R3b |
| marks | R3b 6: (a) P1 N1, (b) K1 N1, (c) K1 N1, as Example 4's scheme (ARC src/tools/content_t4b02.py:693-696). B8 gives 5 (ARC shared/generators/t4b02.js:563); Q11 decides. Unverified. |
| variants | cari-silap, skrip-belum-lengkap, apa-diminta |
| figure | none |
| engine needs | G6, G10, G12, G16, N3, G17. Until G16, Kelas gives f13 t4b01's reject and answer frames. |

**Weakest point.** The marks wait for Q11. R3a also takes §5.1's option rule, which leaves 82.1% of draws ready (100.0% without the rule).

**Generator.** B8 as it is: P = {b, s, N2, it}, in B8's names. P.N2 is the count added, not §7's N2. The script reproduces B8's draws on all 20,000 seeds.
- b = R.int(3, 9).
- s has four digits. The first is R.int(1, b − 2), so that the new total keeps four digits; the others are R.int(0, b − 1). s is drawn again while it is round.
- P.N2 = R.int(b + 1, b³). In half of the draws (B8's coin), P.N2 is drawn again, up to 50 draws in all, until s + P.N2 regroups in two columns in a row (chainOf, :560).
- it = R.int(0, 3) picks pensel, guli, butang or pelekat (ITEM, :547-552).

num and newnum always have four digits: num runs from 1001 to 7888, and newnum is at most 8888, as typed. total runs from 28 to 5831.

ok(P) holds when no stem, hint or goal states a key. It refuses no draw. There are 24,089,472 items.

**Simple example.** simpleOk(P) holds when s has no 0: 54.1% of draws.

**Slots.** {ms}, {en}, {cw}, {it} and {add} come from ITEM. The labels follow B8's fields (:577-579), with the base in words.
- num: numeral, base b, label {ms: "bilangan {ms}, dalam asas {B}", en: "number of {en}, in base {B}"}.
- total: int, label {ms: "bilangan {ms}, dalam asas sepuluh", en: "number of {en}, in base ten"}.
- newnum: numeral, base b, label {ms: "jumlah {ms} sekarang, dalam asas {B}", en: "new total of {en}, in base {B}"}.

**Stems.**
- R0 to R2: B8's text (ARC shared/generators/t4b02.js:573-574), unchanged.
- R3a: B8's text up to "dengan cara yang sama." / "in the same way.", then a new ending: {ms: "Jumlah {ms} sekarang, sebagai nombor dalam asas {B}, ialah", en: "The new total of {en}, as a number in base {B}, is"}
- R3b: B8's sentences, split. The stem is B8's first two sentences.
  - (a) {ms: "Ungkapkan bilangan {ms} itu sebagai nombor dalam asas {B}.", en: "Express the number of {en} as a number in base {B}."} 2 marks: P1 on asas, N1 on angka.
    - confirm: {ms: "Bilangan {ms} itu ialah ${s}_{{b}}$.", en: "The number of {en} is ${s}_{{b}}$."}
  - (b) {ms: "Hitung bilangan {ms} itu dalam asas sepuluh.", en: "Find the number of {en} in base ten."} 2 marks: K1 on nilai, N1 on jumlah.
    - confirm: {ms: "Dalam asas sepuluh, bilangan {ms} itu ialah ${V}_{10}$.", en: "In base ten the number of {en} is ${V}_{10}$."}, where V is the total, the value of s.
  - (c) B8's last two sentences (:573-574), unchanged. 2 marks: K1 on tambah, N1 on baharu.

**Steps (R0).**
1. asas (P1; Kenapa? p24, with foils p25 and p10).
   - say (new; it adapts Example 4 (a), ARC src/tools/content_t4b02.py:681-682): {ms: "Setiap bungkusan berisi {b} bungkusan yang lebih kecil, maka ini ialah asas {B}: satu paket, satu kotak dan satu karton ialah nilai tempat $b^{1}$, $b^{2}$ dan $b^{3}$.", en: "Each pack holds {b} of the pack below it, so this is base {B}: a packet, a box and a carton are the place values $b^{1}$, $b^{2}$ and $b^{3}$."}
   - In the say, $b^{1}$ to $b^{3}$ are written with the base's numeral, such as $8^{1}$.
   - math: for b = 8, $8^{1} = 8$, $8^{2} = 64$, $8^{3} = 512$.
2. angka (N1; blank num).
   - say: ARC shared/generators/t4b02.js:596-598 (until N3, the table is written as lines) and :599's first sentence.
   - goal: {ms: "Tulis bilangan karton, kotak, paket dan {ms} yang belum dibungkus sebagai digit, dari kiri; tulis 0 jika tiada.", en: "Write the numbers of cartons, boxes, packets and loose {en} as digits, from the left; write 0 where there are none."}
3. nilai (K1). The math is :599's first equation, the place-value form.
4. jumlah (N1; blank total).
   - math: :599's second equation, the digit values and their sum.
   - goal: {ms: "Darab setiap digit dengan nilai tempatnya, kemudian tambahkan.", en: "Multiply each digit by its place value, then add."}
5. tambah (K1). The say is :600: the sum and the repeated division. The ladder is written as lines $v = q \times b + r$.
6. baharu (N1; blank newnum).
   - say: :601-603: the remainders read from the bottom up, the counts, and the check in base b.
   - goal: {ms: "Baca baki dari bawah ke atas, dan tulis asasnya.", en: "Read the remainders from the bottom up, and write the base."}

R1 opens baharu, then jumlah, then angka.

**Hints.** ARC shared/generators/t4b02.js:582-590 in TeX, unchanged. The bottom-out line is the baharu goal.

**Distractors.**

| Slot | id | Wrong value | Applies |
|---|---|---|---|
| newnum | m11 | the key's digits in reverse order, with leading 0s dropped | when the key is not a palindrome (96.0%) |
| newnum | m08 | the key without its 0s | when the key has a 0 (57.8%). It equals m11 in 12.4% of those. |
| newnum | m12 | the key without its first digit | always |
| newnum | m26 | the new total in base ten | always |
| newnum | m27 | the digits of s plus P.N2, as base-ten numbers | always |
| newnum | m27 | the digits of P.N2 read in base b and added in base b | when every digit of P.N2 is below b (43.3%). It equals the first m27 in 24.1% of those. |
| total | m05 | b × the value | always |
| total | m06 | the value less the ones digit of s | when that digit is not 0 |
| total | m07 | the digits of s read as base ten | always |
| num | m08 | s without its 0s | when s has a 0 (45.9%) |

**Paper 1 (R3a).** The key slot is newnum. §5.1's option rule skips a candidate with a digit not less than b, and 82.1% of draws are ready. The first three wrong options:
- m11, m08, m12: 59.4%.
- m11, m12, m26: 19.8%.
- m11, m12, m27: 19.4%.
- other sets: 1.4%.

Every base stays. Base three gives 10.9% of R3a items (63.2% of its draws are ready), and base nine gives 17.0%.

**Cari Silap.**
- Planted: tambah adds P.N2 to the digits of s and stops, such as $1306 + 75 = 1381$.
- mis: [m27].
- Carried: baharu, as $1381_{8}$.
- Fix: baharu (CS_FIX_LATER).
- Over all of B8's draws, the planted sum never gives the key.

**Skrip belum lengkap.** baharu (N1).

**Apa Diminta.** asks(P):
- key: {ms: "jumlah {ms} sekarang, dalam asas {B}", en: "the new total of {en}, in base {B}"}
- others:
  - {ms: "bilangan {ms} pada mulanya, dalam asas {B}", en: "the number of {en} at first, in base {B}"}
  - {ms: "jumlah {ms} sekarang, dalam asas sepuluh", en: "the new total of {en}, in base ten"}
  - {ms: "bilangan {ms} pada mulanya, dalam asas sepuluh", en: "the number of {en} at first, in base ten"}
- mis: [].

No option names a misconception: F.whatAsked gives asks(P).mis to all three wrong options (APP content/lib/familylib.js:391), and m26, the wrong base, does not fit the first count in base {B}, which is the wrong quantity. A wrong pick then shows only the right option (APP js/murid.js:1575). m26 is still named when a typed newnum is the total in base ten.

**Kenapa?** On asas: p24, with foils p25 and p10.

**Until G6.** num and newnum are int slots, with "(dalam asas {B}; taip digit sahaja)" / "(in base {B}; type the digits only)" at the end of the label. No cap is needed, since they have four digits. Until then the family loses G10's refusals and the base beside the box.

**Example.** Pencils, b = 8, s = $1306_{8}$, P.N2 = 75.
- The stem (B8) says "… 1 karton, 3 kotak, tiada paket dan 6 batang pensel yang belum dibungkus" and later "… 75 batang pensel lagi …".
- num: $1306_{8}$.
- total: 512 + 192 + 0 + 6 = 710.
- newnum: 710 + 75 = 785 = $1421_{8}$, since $785 = 98 \times 8 + 1$, $98 = 12 \times 8 + 2$, $12 = 1 \times 8 + 4$ and $1 = 0 \times 8 + 1$.
- Distractors for newnum: m11 1241, m12 421, m26 785, m27 1381, m27 1403. For the second m27, 75 read in base eight is 61, and 710 + 61 = 771 = $1403_{8}$.
- Distractors for total: m05 5680, m06 704, m07 1306. For num: m08 136.
- R3a options: $1421_{8}$, $1241_{8}$, $421_{8}$, $1403_{8}$. The rule skips 785 and 1381.
- Cari Silap: $1306 + 75 = 1381$, then $1381_{8}$.

## 6. Misconceptions

All 27 are hypotheses from the mathematics, none seen in pupils' work. In t4b01's terms each is content-logic and draft until a teacher sees it or pilot pupils choose it in at least 5% of an item's responses (APP content/packs.js:6, misconception_rules). The players name one only when an answer matches a distractor's value. So m01, m02 and m25, which have no typed form, show only in options; m20, which shares m19's value, is named on its own in 12.4% of f09 sums (6.3); and if the numeral slot refuses an impossible digit before matching, m19, m20, m21 and m26 lose their name in most of the items where they err (6.4).

### 6.1 How the players use a misconception

A misconception reaches an item as a distractor {text, mis, values}: text is the R3a option, values the typed answer it predicts, slot by slot (APP content/lib/familylib.js:18-19). A match does three things.

1. **Name and feedback.** In R2 Biasa and Variasi, F.check compares the typed answer with each distractor's values and returns the ids of all that match, in list order (APP content/lib/familylib.js:258-268; APP js/murid.js:1189, :1419); the pupil reads the first id's name and feedback (APP js/core/widgets.js:79-84). A picked R3a or Kenal option shows its ids the same way (APP js/murid.js:1285, :1013-1015). Blanks, the bottom-out line and R3b parts are checked by value alone (APP js/murid.js:1076, :1123, :1233, :1386), so f10c (R0, R3b) and f03's R3b parts name nothing; their ids still reach Tanya (APP js/core/tanya.js:72).
2. **Full step, no retry (decision B5).** After a known misconception on a first R2 answer the pupil sees the name and feedback, the step where the error happens in full with the item's numbers, and the answer; the item ends uncounted, and in practice a similar item follows (APP DECISIONS.md:29, :77-90; APP js/murid.js:1196-1202, :910-911). The step is the planted one (errorStep) when it carries a matched id, else the first step with a blank (APP js/murid.js:289-298). A check, review or relearning item gives one try, then any matched name and feedback, the answer and the full solution (APP js/murid.js:1205-1209).
3. **Remedy.** Every matched id, from R2, R3a or a Kenal check, is queued once with its remedy family and rung (APP js/core/session.js:24-33, :29; APP js/murid.js:894, :1015). Six at most are kept, and the next review takes the oldest two as Contoh items after at most two warm-up items (APP js/core/session.js:32, :34-45; APP js/core/ladder.js:66).

**The feedback test.** For each family of each skill, the feedback of every id the family can name (its distractor and errorStep ids over 40 seeds per rung, APP content/lib/familylib.js:305-320) must hold no digit 3 to 9 and no two-digit number once ML.textOf has turned its maths into text (APP tests/unit.test.cjs:556-566, the check at :564; APP content/lib/mathlib.js:111-129). textOf makes $b^{3}$ a superscript, which passes, but leaves digits and subscripts such as $10_{b}$, which fail. The reason: feedback is shown with every item of the family, and in Tanya without the item (APP js/core/tanya.js:6-9). Every id is a distractor of some family, so all 54 texts are tested; all pass (6.2). Q10 (§2) asks whether to keep the test (G18, §7).

**One id per shared value.** If two distractors of a slot predict the same wrong value, F.check returns both ids: the pupil reads one name, but two remedies are queued. So each family lists a wrong value once, kept by the first id listed, as t4b01's f02cands does: the key is marked seen, then each value is added only if unseen (APP content/t4-b01/families.js:218-227). F.mcq keeps the first distractor of each option text alike (APP content/lib/familylib.js:129-143). The pairs are in 6.3.

### 6.2 The 27 misconceptions

Ids drop the prefix t4b02. The second column is what the pupil reads: the bold name, then the feedback, ms then en. The pack holds each name without its final full stop, which the players add (APP js/core/widgets.js:82; APP js/kelas.js:330). No Malay text uses a pronoun (Q12). "Where it shows" gives families and slots (§5); f10c and the R3b parts name nothing (6.1). k1[0] is the check of card t4b02.k1's first Kenal screen. The remedy is the R0 Contoh item of the family named.

**The entry.** Each id is a pack entry of t4b01's form (APP content/packs.js:6): {id, name, does, feedback, newman, remedy: {family, rung: "R0"}, evidence, status: "draft", pilot: {shown: null, chosen: null}}. name and feedback are the second column's. does is the signature column as one sentence in each language, as t4b01's are ("Treats expressions such as …"); a Tanya slip shows it between the name and the feedback (APP js/core/tanya.js:58-59; APP js/murid.js:800). evidence is t4b01's one content-logic entry. newman takes t4b01's stage names; a first reading, for the author to review: reading m02; comprehension m01, m03 to m07, m10 and m25; transformation m09, m13, m18 and m27; process m08, m11, m12, m14 to m17 and m19 to m23; encoding m24 and m26. The players do not read newman.

| id | name and feedback (ms, en) | signature: example | where it shows | remedy |
|---|---|---|---|---|
| m01 † | **Digit yang tidak kurang daripada asas.** Asas $b$ menggunakan $b$ digit, iaitu dari 0 hingga $b - 1$; digit $b$ sendiri tidak pernah digunakan, kerana nombor $b$ ditulis dengan digit 1 diikuti digit 0.<br>**A digit not less than the base.** Base $b$ uses the $b$ digits from 0 to $b - 1$; the digit $b$ itself is never used, because the number $b$ is written as the digit 1 followed by the digit 0. | a digit of b or more taken as valid: 23 written 72₃ or 23₃, for 212₃ | f01a pick (options only); k1[0] | f01a |
| m02 | **Dibaca seperti nombor asas sepuluh.** Angka dalam asas lain dibaca digit demi digit, diikuti asasnya.<br>**Read as a base-ten number.** A numeral in another base is read digit by digit, then its base. | the digits read as a base-ten number: 43₅ read “empat puluh tiga”, for “empat tiga asas lima” | f01b pick (options only); k1[1] | f01b |
| m03 | **Nilai tempat dan nilai digit tertukar.** Nilai tempat bagi sesuatu digit ialah nilai bagi tempat digit itu. Nilai digit ialah hasil darab digit itu dengan nilai tempatnya.<br>**Place value and digit value swapped.** The place value of a digit is the value of the place it stands in. The digit value is the digit multiplied by its place value. | place value and digit value swapped: the 2 in 2304₅ given digit value 125, for 250 | f02 pv, dv; f03 dv (R3b); k1[2] | f02 |
| m04 | **Digit dianggap sebagai nilainya.** Nilai digit ialah hasil darab digit itu dengan nilai tempatnya.<br>**The digit taken as its value.** The digit value of a digit is the digit multiplied by its place value. | the digit given as its digit value: the 2 in 2304₅ → 2, for 250 | f02 pv, dv; f03 pv (R3b); k1[2], k4[0] | f02 |
| m05 | **Tempat dikira bermula dengan $b^{1}$.** Tempat pertama di sebelah kanan ialah tempat sa dalam setiap asas, kerana $b^{0} = 1$.<br>**Places counted from $b^{1}$.** The first place on the right is the ones place in every base, because $b^{0} = 1$. | every power one too high, so b times the value: 2304₅ → 1645, for 329 | f02 pv, dv; f03 val; f06 ten; f11a unk; f11b second; f13 total | f02 |
| m06 | **$b^{0}$ dianggap 0.** Sebarang nombor selain 0 dengan indeks 0 bernilai 1. Maka dalam setiap asas, tempat yang paling kanan, $b^{0}$, ialah tempat sa.<br>**$b^{0}$ taken as 0.** Any number other than 0 with the index 0 equals 1. So in every base the place furthest to the right, $b^{0}$, is the ones place. | b⁰ taken as 0, so the ones digit lost: 312₄ → 52, for 54 | f03 val; f06 ten; f11b second; f13 total; k1[3] | f03 |
| m07 | **Digit dibaca seperti asas sepuluh.** Angka dalam asas $b$ bukan nombor asas sepuluh yang mempunyai digit yang sama. Cari nilai nombornya dahulu: hasil tambah nilai digit, dalam asas sepuluh.<br>**Digits read as base ten.** A numeral in base $b$ is not the base-ten number with the same digits. Find its number value first: the sum of the digit values, in base ten. | the digits read as base ten: 312₄ → 312, for 54 | f03 val; f04 val; f06 num; f07b n1; f11a unk; f11b second; f13 total; k1[3], k2[2], k4[0], k4[3] | f06 |
| m08 | **Sifar pemegang tempat digugurkan.** Digit 0 tidak menambah nilai tetapi mengekalkan tempat: setiap tempat, daripada yang tertinggi, mesti mempunyai digit, termasuk 0.<br>**A place-holding zero left out.** A 0 adds nothing but keeps the places: every place, from the highest down, must have a digit, 0 included. | a place-holding 0 left out: 4 + 3 × 5² → 34₅, for 304₅ | f03 val; f04 num; f05 num; f06 ten; f11a second; f11b second; f13 newnum, num; k1[4], k2[1], k4[3] | f04 |
| m09 | **Digit mengikut susunan bertulis.** Susun sebutan mengikut tertib dahulu, daripada kuasa yang tertinggi.<br>**Digits in the written order.** Put the terms in order first, from the highest power down. | the digits in the written order of the terms: 4 + 3 × 5² → 43₅ | f04 num (terms out of order only); k1[4] | f04 |
| m10 | **Kuasa tanpa digit dianggap 0.** Sebutan tanpa digit di hadapannya, seperti $b^{3}$, bermaksud $1 \times b^{3}$.<br>**A power with no digit taken as 0.** A term with no digit in front, such as $b^{3}$, means $1 \times b^{3}$. | a bare power read as the digit 0: 5³ + 4 × 5 + 3 → 43₅, for 1043₅ | f04 num | f04 |
| m11 | **Baki dibaca dari atas ke bawah.** Baki pertama ialah digit sa. Sebab itulah baki dibaca dari bawah ke atas.<br>**Remainders read from the top down.** The first remainder is the ones digit. That is why the remainders are read from the bottom up. | the remainders read from the top down: 30 → 231₄, for 132₄ | f05 num; f06 num; f11a second; f13 newnum; k2[0], k2[1] | f05 |
| m12 | **Pembahagian terakhir tidak dibuat.** Pembahagian berulang dengan $b$: berhenti apabila hasil bahagi menjadi 0, kemudian baca baki dari bawah ke atas.<br>**Last division left out.** Repeated division by $b$: stop when the quotient is 0, then read the remainders from the bottom up. | the last division left out: 30 → 32₄ | f05 num; f06 num; f11a second; f13 newnum; k2[0] | f05 |
| m13 | **Setiap digit ditukar secara berasingan.** Satu digit boleh ditukar secara berasingan hanya antara asas dua dengan asas empat atau lapan, kerana setiap digit menjadi satu kumpulan digit asas dua; antara asas empat dengan asas lapan, tukar melalui asas dua. Antara asas lain, tukar melalui asas sepuluh: cari nilai nombor dahulu, kemudian gunakan pembahagian berulang.<br>**Each digit converted on its own.** A digit can be converted on its own only between base two and base four or eight, because each digit becomes one group of base-two digits; between base four and base eight, go through base two. Between other bases, convert through base ten: find the number value first, then use repeated division. | each digit converted on its own: 21₃ → 101₂, for 111₂ | f06 num; f07b n2 (n1: tagged m16); f08 pick; k2[2] | f06 |
| m14 | **Dikumpulkan dari kiri.** Bukan dari kiri: kumpulan bermula dari digit sa di sebelah kanan.<br>**Grouped from the left.** Not from the left: the groups start at the ones digit, on the right. | grouped from the left: 11010₂ → 62₈, for 32₈ | f07a n1, n2; f07b n2; f08 pick; k2[3], k2[4] | f07a |
| m15 | **Sifar ditulis di belakang kumpulan yang pendek.** Kumpulan yang pendek dilengkapkan dengan sifar di hadapannya, bukan di belakangnya, kerana sifar di hadapan tidak mengubah nilai.<br>**Zeros written behind the short group.** A short group is filled with zeros in front of it, not behind it, because zeros in front do not change the value. | the short group filled behind: 10111010₂ → 472₈, for 272₈ | f07a n1, n2; f07b n1, n2 | f07a |
| m16 † | **Sifar dalam kumpulan digugurkan.** Setiap digit asas lapan menjadi tepat tiga digit asas dua, termasuk sifar di hadapannya. Hanya sifar di bahagian paling hadapan seluruh nombor itu boleh digugurkan.<br>**Zeros dropped inside a group.** Each base-eight digit becomes exactly three base-two digits, zeros in front included. Only the zeros at the very front of the whole number may be dropped. | each base-eight digit in its shortest base-two form: 53₈ → 10111₂, for 101011₂ | f07b n1, n2 | f07b |
| m17 † | **Kumpulan ditulis dalam susunan terbalik.** Setiap kumpulan memberi satu digit asas baharu, dan kumpulan itu kekal dalam tertib asalnya: kumpulan paling kanan memberi digit sa.<br>**Groups written in reverse order.** Each group gives one digit of the new base, and the groups keep their order: the group on the far right gives the ones digit. | the groups in reverse order: 11010₂ → 23₈ | f07a n1, n2; k2[3] | f07a |
| m18 † | **Saiz kumpulan tidak sepadan dengan kuasa.** Saiz kumpulan mengikut kuasa: lapan ialah dua kuasa tiga, maka kumpulkan tiga-tiga digit; empat ialah dua kuasa dua, maka kumpulkan dua-dua digit. Mulakan dari kanan.<br>**Group size not matched to the power.** The group size follows the power: eight is two to the power three, so group the digits in threes; four is two squared, so group them in twos. Start from the right. | the other base's group size: 101101₂ in base four → 55, the base-eight answer, for 231₄ | f07a n1, n2 (typed); f08 pick; k2[4] | f08 |
| m19 | **1 yang dikumpul semula dianggap sepuluh.** Hanya saiz kumpulan yang berubah: dalam asas $b$, satu kumpulan ialah $b$, bukan sepuluh. Semak melalui asas sepuluh.<br>**Regrouped 1 taken as ten.** Only the size of a group changes: in base $b$ a group is $b$, not ten. Check through base ten. | regrouped at ten: 3₄ + 2₄ → 5, for 11₄; 40₆ − 15₆ → 25 | f09 sum; f10a diff; f10b diff; f10c; k3[0], k3[1] | f09 |
| m20 | **Jumlah lajur dibiarkan dalam lajur.** Jumlah lajur $b$ atau lebih: tulis jumlah itu tolak $b$, dan kumpul semula 1 ke kiri. Digit yang tidak kurang daripada asasnya menunjukkan ada kesilapan di mana-mana langkah.<br>**Column total left in the column.** A column total of $b$ or more: write the total minus $b$, and regroup 1 to the left. A digit that is not less than its base means there is a mistake somewhere. | a column total from b to 9 left in the column: 58₉ + 37₉ → 96₉, for 106₉ | f09 sum; f10c | f09 |
| m21 † | **Merentasi 0, digit 0 menjadi 9.** Merentasi digit 0, setiap 0 menerima $b$, memberi 1 ke kanan dan tinggal $b - 1$, bukan sembilan seperti dalam asas sepuluh.<br>**Across a 0, the 0 becomes 9.** Across a 0, each 0 gets $b$, passes 1 on and keeps $b - 1$, not nine as in base ten. | a crossed 0 becomes 9, or keeps b: 402₅ − 143₅ → 254₅ or 214₅, for 204₅ | f10a diff; f10b diff; f10c | f10b |
| m22 | **1 yang dikumpul semula digugurkan.** Dalam penambahan, jumlah lajur $b$ atau lebih mengandungi satu kumpulan $b$: tulis bakinya dan kumpul semula 1 ke lajur seterusnya di sebelah kiri. Dalam penolakan, 1 yang dikumpul semula datang daripada lajur di sebelah kiri: tolak 1 itu daripada lajur tersebut.<br>**Regrouped 1 dropped.** In addition, a column total of $b$ or more holds one group of $b$: write what is left over and regroup 1 to the next column on the left. In subtraction, the regrouped 1 comes from the column on the left: take it away there. | the regrouped 1 dropped, or not taken from the left: 40₆ − 15₆ → 31₆, for 21₆ | f09 sum; f10a diff; f10b diff; f10c; k3[1] | f09 |
| m23 | **Mengumpul semula mengikut digit terbesar.** Kumpul semula mengikut asas, $b$, bukan mengikut $b - 1$, iaitu digit terbesar.<br>**Regroups by the largest digit.** Regroup by the base, $b$, not by $b - 1$, the largest digit. | regrouped by b − 1: 3₄ + 2₄ → 12₄ | f09 sum; f10a diff; f10b diff; f10c; k3[0] | f09 |
| m24 | **Menyimpan punca yang tidak boleh menjadi asas.** Setiap digit mesti kurang daripada asas, dan asas ialah nombor bulat: gunakan syarat ini untuk menyemak atau menolak sesuatu jawapan.<br>**Keeps a root that cannot be a base.** Every digit must be less than the base, and a base is a whole number: use this to check an answer, or to reject one. | a root that cannot be a base kept: 211ₙ = 37, so (2n + 9)(n − 4) = 0; −9/2 kept, for 4 | f11b unk (typed only if that root is an integer); k4[1] | f11b |
| m25 | **Dibandingkan berdasarkan rupa.** Angka dalam asas berlainan tidak boleh dibandingkan dengan melihat rupanya sahaja. Tukarkan setiap angka kepada asas sepuluh dahulu.<br>**Compared by their look.** Numerals in different bases cannot be compared by their look. Change each one to base ten first. | compared by look: of 1101₂, 32₄ and 120₃ (13, 14, 15), 1101₂ or 32₄ taken as the largest | f12 pick (options only); k4[2] | f12 |
| m26 | **Jawapan dalam asas yang salah.** Baca soalan sekali lagi: asas yang manakah diminta? Semak: setiap digit kurang daripada asas, dan jawapan itu memberi nilai asal apabila ditukar semula.<br>**Answer in the wrong base.** Read the question again: which base does it ask for? Check: every digit is less than the base, and the answer converts back. | the base-ten value given: 352₆ in base four → 140, for 2030₄ | f04 num; f06 num; f07a n1, n2; f07b n1; f09 sum; f10a diff; f10c; f11a second; f13 newnum | f06 |
| m27 | **Asas bercampur dalam satu hasil tambah.** Tambah kedua-dua bilangan dalam asas yang sama: tambah dalam asas sepuluh, kemudian tukarkan hasil tambah itu kepada asas $b$ melalui pembahagian berulang dengan $b$; atau tulis kedua-duanya dalam asas $b$ dan tambah dalam asas $b$.<br>**Bases mixed in one sum.** Add the two counts in the same base: add in base ten, then convert the sum to base $b$ by repeated division by $b$; or write both in base $b$ and add in base $b$. | a base-ten count added to base-b digits: 2305₆ and 105 more → 2410, or 2414₆ with 105 read in base six, for 3002₆ | f13 newnum | f13 |

† Rewritten so that the feedback passes the test; the archive sentences fail it on m01's "10" in $10_{b}$ (ARC src/tools/content_t4b02.py:360), m16's "001" and "010" (ARC shared/generators/t4b02.js:361), m17's "4, 2, 1" and "1, 8 and 64" (ARC src/tools/content_t4b02.py:461-462), m18's 8 in $8 = 2^{3}$ and 4 in $4 = 2^{2}$ (ARC src/tools/content_t4b02.py:477-478) and m21's "not 9" (ARC src/tools/content_t4b02.py:508-509). The new texts put these in words; m21's chain is the archive's working line (ARC shared/generators/t4b02.js:160-162). m13 was rewritten to agree with p12: the archive's shortcut "only when one base is a power of the other" (ARC src/tools/content_t4b02.py:447-448) would take base eight to base four through base ten; the notes go through base two (ARC src/tools/content_t4b02.py:469-470). The new text holds for every pair the chapter asks, not for base three with base nine, which B4 leaves out (ARC shared/generators/t4b02.js:310, :314).

### 6.3 Shared values

Measured on the archive generators (rng ARC shared/generators/core.js:15), seeds 1 to 20000, before the families' ok(P) (§5). Shares are of the generator's items: B5 v0 for f07a, B5 v1 for f07b, B7 v1 for f11a, and for f10b the B6 items whose regrouping crosses a 0. Only a common wrong value counts. A value equal to its slot's key is silent, since distractors(P) skips it (§5.1). F.define would not catch it when the answer has two or more slots: outside R3a it redraws an item only when a distractor's values match the whole answer (APP content/lib/familylib.js:99-110, :240-256), and a value on one slot then never does. The kept id comes first in the family's distractor order (§5). §5 counts some of the same pairs again, on each family's own draws and after its ok(P), and §5.2 to §5.10 count them exactly, so its shares can differ: f04 29.4% where this table has 29.3%, f05 7.8% where it has 7.2%, f06 m13 = m12 0.2% where it has 0.3%, and f07b n2 12.0% where it has 17.2%.

| family, slot | same value | kept | share of items |
|---|---|---|---|
| f04 num | m08 = m09; m08 = m26; m09 = m26 | m08; m08; m09 | 9.8% (29.3% of the 33.6% with terms out of order); 0.6%; 0.1% |
| f05 num | m11 = m08 | m11 | 3.7% (7.2% of items whose key has a 0) |
| f06 num | m13 = m11; m13 = m12; m07 = m13; m07 = m11 | m13; m13; m07; m07 | 0.3%; 0.3%; 0.2%; 0.2% |
| f07a n1 | m14 = m15; m14 = m17 | m14 | 1.9%; 1.1% |
| f07a n2 | m14 = m17; m14 = m15 | m14 | 0.6%; 0.4% |
| f07b n1 | m16 = m13 | m16 (no m13 distractor) | 60.5%: every item where m16 is not silent |
| f07b n2 | m16 = m13; m15 = m13; m15 = m14 | m16; m15; m15 | 17.2%; 3.7%; 1.4% |
| f09 sum, f10c sum | m19 = m20; m22 = m26 | m19; m22 | 73.4%; 0.2% |
| f10a diff | m23 = m26 | m23 | 0.2%, on f10a's own draws (§5.13) |
| f10b diff | m21's two forms | m21 | 5.9% |
| f11a unk | m05 = m07 | m05 | 4 of 10052 items |
| f11a second | m11 = m08; m11 = m26; m12 = m26; m26 = m08 | m11; m11; m12; m26 | 3.7% (7.7% of items whose key has a 0); 0.2%; 0.1%; 0.1% |
| f13 newnum | m11 = m08; m27's two forms; m11 = m27; m11 = m26 | m11; m27; m11; m11 | 7.2% (12.4% of items whose key has a 0); 10.4%; 28 items; 2 items |

No other pair on f10a, and none on f02, f03 val, f06 ten, f11b or f13 total; m06's other form ($b^{0}$ taken as $b$) would equal m07 in 0.1% of f03 items, but f03 does not list it. On f07a the other slot's key, also an answer in the wrong base, is tagged m18 only.

m20 bears the cost: it equals m19 in 73.4% of sums and the key in 14.2%, so it is named on its own in 12.4%. The planted errors need one rule: errorStep(P).mis should list, after the planted id, every id that gives the same planted line in that item, so that Cari Silap offers none of them as a wrong reason (APP content/lib/familylib.js:348-351) and fullStep finds the planted step for any of them (APP js/murid.js:294). In f09 this is every item, since the planted m20 line, a column total under ten left in place, is also m19's; in f07b the planted m16 groups are always m13's.

### 6.4 Notes

**Impossible digits (G10, Q3).** If the numeral slot (G6) refuses a digit not less than the base before F.check runs, the refusal replaces the name in this share of the items where the value is wrong: m20 100%; m19 85.8% (f09), 83.8% (f10a); m21 82.1% for the 9, 30.2% for the kept $b$ (f10b); m18 84.6% (f07a n2); m27 67.3% in its first form, and never in the second; m26 41.8% (f07a n1) to 97.6% (f07b n1). The values of m11 to m17, m22 and m23 never hold such a digit. Running F.check first and refusing only an answer that names nothing keeps both; Q3 (§2) and G10 (§7) decide.

**m26: one remedy for nine families.** An entry holds one remedy, which addRemedy queues once (APP js/core/session.js:24-33). So m26, in nine families, is remedied by f06 R0 wherever it happened, until N5 (§7) gives a remedy per occurrence.

**m21's two forms.** Across a 0 the pupil writes 9, as in base ten, or turns the 0 into $b$, forgetting the 1 it passes on. Both need a regrouping across a 0: 21.5% of B6 differences, every f10b item. They give the same value exactly in base nine: 5.9% of the B6 differences that cross a 0 (6.3), and 12.4% of f10b's own draws (§5.14). One id and one feedback cover both.

**m24 and the int slot.** f11b's unknown base is an int slot, whose keypad gives a minus sign but no "." or "/" (APP js/core/widgets.js:116-117). m24's value, the other root, is negative in every B7 v2 item and an integer in 41.4%; only those can be typed. Otherwise m24 shows only in R3a options and k4[1].

**Options only.** m01, m02 and m25 have no typed answer: a numeral breaking the digit rule, a reading in words, a comparison by look. Choice families f01a, f01b and f12 hold them, each with a Kenal check. m18 is not option-only: in f07a the base-four answer typed for base eight, or the reverse, names it.

## 7. Engine work

This section is for the engine builder in matematik/app/ and for the owner, who approves each pull request (A1). It says what the players lack for t4b02, in what order to build it, and how to test it. The pack is in §4, the families in §5, the misconceptions in §6 and the owner questions in §2. APP lines are on main at 1819cbd; ARC lines are on the archive branch at 1dbbf01. The brief's script checks every number given here (§10).

### 7.1 What blocks and what runs

**No lesson of t4b02 runs before G1, and six of the seven also need G6.**

**G1.** The players hold one chapter. CT.chapter is the first chapter pack (APP js/core/items.js:41). The policies and principles come from it (APP js/core/items.js:43-49). The ladder, badges, Tanya, Kelas, Cetak and Murid read it once, at load (APP js/core/ladder.js:29; APP js/core/badges.js:25; APP js/core/tanya.js:51; APP js/kelas.js:25; APP js/cetak.js:49; APP js/murid.js:17). A second chapter pack would load, register its skills and never be reached.

**G6.** 11 of the 18 families answer with a numeral, in 15 slots, and they appear in every lesson but L1. The players have no numeral slot (APP content/lib/familylib.js:37). The int fallback of §5.1 types the digits into an int box, which compares them as a decimal number (APP content/lib/familylib.js:237; APP content/lib/mathlib.js:84-93). So 01011 passes for 1011, a 2 typed in base two is marked wrong with no reason, and no box, key or blank shows the base. The fallback lets a family be tried before G6; it is not fit to teach with. L1 asks for no numeral (f02 is int; f01a and f01b are choice), so it needs G1 only.

G2, G3, G4, G17 and G19 go with G1. Without them a second chapter does not build (G2), says "Bab 1" (G3), shares Chapter 1's badges (G4), uses its policies (G17) or fails the tests (G19). G10 and G11 are built with G6 (§7.3).

**Once G1 and G6 exist**, every lesson runs with the fallbacks below. The four new checks (pre.f0b00.placevalue, pre.f0b00.divide, pre.f0b00.columns, pre.f3b01.indices) wait for G5, and their Semak Asas items are left out until then. A plan may lack a semak-asas step (APP tests/unit.test.cjs:303). L6 needs nothing more, since its checks, pre.f1b06.linear and pre.f2b02.factorise, are in pack pre today.

| Lesson | Families | Waits for | Runs meanwhile with | Quality only |
| --- | --- | --- | --- | --- |
| L1 | f02, f01a, f01b | G5 | G8 f02: pv asked as a value (25, not 5^2). G14 f02 and Kenal k1[0], k1[2]: no figure. G24 f02: open lines name the base in words. N4 f02: the asked digit named in words. | G12; G22 f01b |
| L2 | f02, f01a, f03, f04 | G5 | G8 f02. G14 f02, f03. G24 f02, f03. N3 f03: tables written as lines. N4 f02, f03. | G10, G12 |
| L3 | f03, f04, f05, f06 | G5 | G7 f05, f06: draws capped at six typed digits. G14 f03, f05, Kenal k2[0]. G24 f03. N3 f03, f05, f06. N4 f03. | G10, G12 |
| L4 | f05, f06, f07a, f07b, f08 | G5 | G7 f05, f06, f07b. G14 f05, f07a, Kenal k2[3]. N3 f05, f06, f07a, f07b. | G10, G12 |
| L5 | f07a, f08, f06, f09, f10a, f10b, f10c | G5 | G7 f06, f09, f10c. G14 f07a, f09, Kenal k3[0]. N3 f07a, f06, f09, f10a, f10b, f10c. | G10, G12 |
| L6 | f09, f10a, f11a, f11b | nothing | G7 f09, f11a. G14 f09. G24 f11a, f11b. N1: Kelas asks one t4b01.f09a R2 item in `campur`; the Murid does not check t4b01.s09. N3 f09, f10a. | G10, G12, G16 f11b |
| L7 | f11a, f11b, f13, f12 | G5 | G7 f11a. G24 f11a, f11b. N1: the Murid does not check t4b01.s09. N3 f13. | G10, G12, G16 f11b, f13 |

**Order of work**

| # | Need | Why at this place |
| --- | --- | --- |
| 1 | G1, with Tanya, the principles and per-chapter policies | t4b02 cannot be reached without it; per-chapter policies also settle G17 |
| 2 | G6 | every numeral answer; with G1, all seven lessons run with the fallbacks above |
| 3 | G5 | the four new checks and the primary-school origin |
| 4 | G7 | lifts the six-digit cap on f05, f06, f07b, f09, f10c and f11a |
| 5 | G14 | the place-value chart, ladder, grouping and column figures |
| 6 | N3 | tables in worked steps |
| 7 | G15 | a Chapter 2 Explorer; then x1 to x6 can return to the plans |

### 7.2 Register

Each row gives what is wrong today, the change, the tests and what needs it. "All" means every family and lesson.

**Must: blocks Chapter 2**

| Code | Today | Change | Tests | Needed by |
| --- | --- | --- | --- | --- |
| G1 | One chapter (§7.1). The Bab view shows it under a fixed "Bab 1" heading (APP js/murid.js:405-408). | items.js takes CT.chapter from `?bab=<pack id>`, else the stored choice, else the first chapter pack. A change of chapter reloads the page, so the modules that read CT.chapter at load stay as they are. CT.P and the principles come per chapter. state.cur is kept per chapter (APP js/core/ladder.js:33); skill ids already carry the chapter. Tanya's slips come from the chapter's own misconceptions and from those that the checks on its list name (APP js/core/tanya.js:56-60): pack pre's checks name t4b01's (APP content/prereq/families.js:16), and with the chapter's own alone, t4b02's linear and factorise checks would have no Tanya question and indices would lose t4b01.m34, which fails the test (APP tests/unit.test.cjs:556-563). The Bab view lists the chapter packs. Cetak follows its kad, whose id names the chapter (APP js/cetak.js:49). | The unit suite runs once per chapter (G19). A stored t4b01 pupil keeps every skill and badge when t4b02 is added. | all |
| G2 | The build copies t4-b01 only and writes packs.js as [prereq, chapter] (APP tools/build.cjs:19-21, :31, :36-37, :42-44). Each page loads two families scripts, prereq's and t4-b01's (APP index.html:30-31; APP kelas.html:28-29; APP cetak.html:19-20). | One list of chapter folders drives the copies, the kinds check and packs.js = [prereq, ...chapters]. Each page loads every chapter's families.js. Provenance and licence rows follow §11. | `build --check` passes with both folders, the built content/packs.js holds the packs pre, t4b01 and t4b02, and content/t4-b02/families.js is copied. Today --check already passes with a t4-b02 folder, which the build ignores (APP tools/build.cjs:31, :37, :44). APP tests/unit.test.cjs:33 loads every chapter's families.js. | all |
| G3 | "Bab 1" is fixed in home.alldone.h and home.chapter (APP js/murid.js:33, :36), in the about text (APP js/murid.js:87) and in the Cetak head (APP js/cetak.js:58). | Build these strings from pack.form and pack.chapter, which t4b01's pack already holds. | The t4b02 home and Cetak head say "Bab 2" / "Chapter 2". | all |
| G4 | The badge ids asas, bab.sec, bab.mas, ingat and silap are not per chapter (APP js/core/badges.js:29-32). Asas sedia asks for all of pack pre (APP js/core/badges.js:26). | Every chapter-level id takes the chapter prefix (t4b02.asas, t4b02.bab.sec and so on); card badges already carry the card id. Stored t4b01 badges are renamed once, on load. | 13 badges per chapter (APP tests/unit.test.cjs:448-449). A t4b01 Bab badge does not light t4b02's. | all |
| G5 | There is one prereq pack, and every chapter uses all of its checks (APP js/core/items.js:42; APP js/core/badges.js:26; APP js/murid.js:419). `from` holds a form and a chapter only; a null prints "Tingkatan , Bab " (APP js/core/ui.js:84; APP js/murid.js:422, :954). The scope reads "Tingkatan 1 dan 2" (APP js/murid.js:44, :168). | The chapter's `prereqs` list is its check list for Asas sedia, the Bab view and the tests; t4b01's pack already lists its 8. All checks stay in pack pre. The four new checks join it: three with from.origin "primary", and pre.f3b01.indices with Form 3, Chapter 1 (§4.10). A primary check shows 'pre.fromPrimary' ['Sekolah rendah', 'Primary school'] in place of "Tingkatan {f}, Bab {c}". 'bab.pre' becomes ['Semak Asas', 'Basics check'], and 'bg.c.asas' drops "(Tingkatan 1 dan 2)" / "(Forms 1 and 2)". | APP tests/unit.test.cjs:235, :450-452 and :493-495 read the chapter's list: 8 for t4b01, 6 for t4b02. Adding the four checks leaves t4b01's Asas sedia unchanged. | L1 to L5, L7 (Q8) |
| G6 | No numeral slot (APP content/lib/familylib.js:37). Numerals are compared as decimals (APP content/lib/familylib.js:237; APP content/lib/mathlib.js:84-93). A new slot type gets no keypad (APP js/core/widgets.js:90, :204). | The slot of §7.3. | §7.3 | f04, f05, f06, f07a, f07b, f09, f10a, f10b, f10c, f11a, f13; L2 to L7 |
| G11 | f.equal is used in F.check and in F.define's distractor test (APP content/lib/familylib.js:103, :258-268). checkSlots, which marks parts and steps, compares through eqVal (APP content/lib/familylib.js:240-256) at six Murid sites (APP js/murid.js:1076, :1123, :1233, :1386, :1517, :1551). | The numeral comparison goes into eqVal, chosen by slot type, so that F.check, checkSlots and its unordered branch agree. | 0430 for 430 in base five is right in F.check and in checkSlots, and so at all eight Murid sites (with APP js/murid.js:1189, :1419). | the numeral families; with G6 |
| G17 | Shared policy holds t4b01 ids: variants.unfinished.not_for and .misconception (t4b01.m38) and ladder.paper2.multi_part (APP js/core/items.js:115; APP js/kelas.js:531; APP tests/unit.test.cjs:379-384). CT.P is the first chapter's (APP js/core/items.js:43-46). | Nothing beyond G1's per-chapter CT.P; t4b02's own lists then apply (§4.2). With a narrower G1, the R3b items of f03, f06, f10c, f11a, f11b and f13 would come as one part. | APP tests/unit.test.cjs:379 reads the chapter's CT.P. | f03, f06, f10c, f11a, f11b, f13 |
| G19 | APP tests/unit.test.cjs holds t4b01 constants (§7.7). | One table of constants per chapter; the suite runs per chapter. | §7.7 | all |
| G23 | The archive code carries the joint holder line (ARC shared/course.js:1-2; ARC shared/generators/t4b02.js:1-2; ARC src/labs/bases.html:6). The players' code carries the personal line (APP content/lib/familylib.js:1-2; APP js/core/tex.js:1-2). | Until A4's basis sentence is recorded (Q2), build from §7.3 to §7.5 and copy no archive code into APP. | none | the numeral slot, figures and Explorer |

**Should: quality or accessibility**

| Code | Today | Change | Tests | Needed by |
| --- | --- | --- | --- | --- |
| G7 | Every typed box stops at six digits, whatever its type (APP js/core/widgets.js:118). | A `max` per slot, six by default. Under Q5 (a), a numeral slot takes the longest key its family draws: 10 digits at the archive's ranges. Q5 (b) keeps six and §5's capped draws. | A family test that every drawn key fits its slot's max; a 10-digit base-two answer can be typed and marked. | f05, f06, f07b, f09, f10c, f11a; L3 to L7 |
| G10 | The only check before marking is 'fb.fill' (APP js/core/widgets.js:152-160; APP js/core/ui.js:64). | The refusals of §7.3. | §7.3 | the numeral families; L2 to L7 |
| G12 | texToText has no rule for "_" and reads a letter index as typed (APP content/lib/mathlib.js:111-128): `1011_{2}` is spoken "1011_{2}". | §7.4 | §7.4 | all, and x1 to x6 |
| G13 | An unknown command loses its backslash and shows as a word (APP js/core/tex.js:58), which the render test cannot see (APP tests/unit.test.cjs:72). | An unknown command parses to a node marked unknown. | One test parses every pack string with TX._parse and fails on an unknown command, and on `\text` in content. | all |
| G14 | Parabolas only (APP js/core/fig.js:4, :145; APP js/core/widgets.js:14-17). The figure test passes on any family figure (§7.5). | §7.5 | §7.5 | f02, f03, f05, f07a, f09, Kenal screens, x1 to x6; L1 to L6 |
| G16 | Kelas picks frames by short id (APP js/kelas.js:341-347): f01 and f07 get the quadratic frames, and any family with asks gets t4b01's reject and answer frames. | Each pack frame lists its `families`, and framesFor reads that list; t4b01's lists keep today's choice. | t4b01's frames are unchanged; t4b02.f13 gets answer but not reject; t4b02.f11b gets reject and answer. | f11b, f13; L6, L7 |
| G18 | Slip feedback may hold no digit 3 to 9 and no two-digit number once ML.textOf has turned its maths into text (APP tests/unit.test.cjs:564; APP content/lib/mathlib.js:129). | Keep the test (Q10); §6 gives all 27 texts in a form that passes. | The test as it is, re-run after G12, which changes textOf. | f01a, f07a, f07b, f08, f09, f10a, f10b, f10c |
| G20 | tests/families.test.cjs and tests/validate.cjs are named (APP content/lib/familylib.js:50-56; APP content/lib/mathlib.js:8) but absent. | Write them. The first runs every family at every rung and fade level over many seeds, and checks that no open goal or hint gives the answer (CT.leaks). The second checks that ML.mathOf gives the same maths in both languages. | the two files | all |
| G24 | The give-away guard drops powers but not subscripts (APP js/core/items.js:202-220, :204). | Drop subscripts as powers are dropped. | `$1011_{2}$ dalam asas sepuluh` with 2, `Tukar $44_{10}$ kepada asas 2.` with 10 and `Tukar $1011_{2}$ kepada asas sepuluh.` with 11 count as give-aways [true, true, false] today and [false, false, false] after. | f02, f03, f11a, f11b; L1 to L3, L6, L7 |
| N1 | planPrereqs reads only semak-asas steps (APP js/core/ladder.js:201-211), and skills[].prereqs is not read. s11 needs t4b01.s09, but pre.f2b02.factorise draws only x² − k² and a = 1 (APP content/prereq/families.js:129-150). | skills[].cross_prereqs, read by planPrereqs, sends the pupil to t4b01.s09 when it is not secured. Until then Kelas asks one t4b01.f09a R2 item in L6's `campur`, which needs t4b01's families loaded with t4b02's (G1, G2). | A pupil without t4b01.s09 meets it before s11. | f11a, f11b; L6, L7 (Q9) |
| N3 | A step holds say, math and text only (APP content/lib/familylib.js:38-40). | Step.table = {head: [T], rows: [{label: T, cells: [TeX]}]}. stepHTML (APP js/core/widgets.js:24) draws it as a table with a caption in Murid, Kelas and Cetak, and it is spoken row by row. | Each player renders a place-value table, a ladder and a column form with a regrouping row. | f03, f05, f06, f07a, f07b, f09, f10a, f10b, f10c, f13, x3 to x6; L2 to L7 |
| N4 | There is no marker for the asked digit: `\underline` is not in the subset (APP js/core/tex.js:5-6, :58). | §7.4 | §7.4 | f02, f03; L1 to L3 |

**Could**

| Code | Today | Change | Needed by |
| --- | --- | --- | --- |
| G8 | No power entry: no caret or index key (APP js/core/widgets.js:208-216). | A power key for slots marked pow, read as the archive reads 6^2 and 6² (ARC shared/course.js:380, :403-406). Until then f02 asks for pv as a value. | f02; L1, L2 |
| G9 | A typed comma becomes a decimal point or is dropped (§7.8 (a)). | §7.8 (a). No t4b02 answer needs a comma. | none |
| G15 | The Explorer is quadratic only (APP js/core/explorer.js:4-8, :35-37). | §7.6, parked (Q6). | x1 to x6 |
| G21 | skills[].prereqs and tp, cards[].lessons and explore, and mastery.max_guess_chance are records only. Prerequisites come only from semak-asas steps (APP js/core/ladder.js:201-211) and tasks only from teroka steps (APP js/core/ladder.js:229-231). | Read prereqs under G5 and N1, and explore under G25. Mark the rest as records in the schema notes. | all |
| G22 | A term spelled the same in both languages never taps (APP js/core/ui.js:213-214): t4b02's "digit", t4b01's "parabola". | Tap it, and show 'gl.same' ['Sama dalam bahasa Inggeris', 'Same in Malay'] for the other language. | f01b; L1 |
| G25 | cards[].explore is not read; a task runs only from a plan's teroka step (APP js/core/ladder.js:229-231; APP js/core/lesson.js:51-53). | Read cards[].explore, or drop the field and keep tasks in plans. t4b02 has no teroka step, so nothing waits on this. | x1 to x6 |
| N2 | A teroka step whose task the Explorer does not know cannot be left: no task or hint shows, and Skip appears only after a hint (APP js/core/explorer.js:36, :47-50; APP js/murid.js:1023-1034). | Show Skip at once for an unknown task. This is needed only if a teroka step returns before G15. | x1 to x6 |
| N5 | A misconception has one remedy, queued once (APP js/core/session.js:24-33). So m26, in nine families, is remedied by f06 wherever it happened (§6). | A remedy.family of "here" makes addRemedy take the item's own family. Test: m26 named in f09 queues an f09 item. | m26 |

### 7.3 The numeral slot (G6, G7, G10, G11, G12)

A new slot type sits beside int, num, choice and chips (APP content/lib/familylib.js:37). slots(P) (APP content/lib/familylib.js:14) sets its base from P:

`{k: 'sum', type: 'numeral', base: P.b, label: T, max: 10}`

The family's answer and every distractor value are digit strings in the slot's base, with no leading zero (§5.1). F.format stays "constructed", and F.guess stays 0 for the slot (APP content/lib/familylib.js:292-303).

**What the pupil may type.** A keyboard reaches the box through onKey (APP js/core/widgets.js:129-141). key() keeps "." and "/" out of a slot that is not num, and onKey turns "," into "." (:117, :134), so no comma or space arrives. A base suffix loses its letters and brackets but not its digits, which join the numeral: 1011(2) and 1011_2 arrive as 10112, and 45(10) as 4510 (:132). In a numeral slot the suffix's first digit is too big for the base, so Q3's choice for such a digit applies; in an int slot the value is simply wrong. The engine thread tests both. A sign does today: key('-') puts "−" in front in any slot (:116, :133), and the keypad has a minus key (:209). For a numeral slot, key('-') must do nothing, and the keypad below has no minus key, so the slot drops the sign, as §2 says. A full-width digit (U+FF10 to U+FF19) does not arrive at all, since :132 passes ASCII digits only, so onKey maps it to 0 to 9 if the slot is to take it; the archive maps every full-width form (ARC shared/course.js:392). Q3 decides whether leading zeros are read as nothing (ARC shared/course.js:376-377), as §2 recommends, or refused (ARC src/labs/bases.html:364).

**What is refused before marking.** The UI strings [ms, en] keep the archive's words (ARC shared/course.js:414-420; ARC src/labs/bases.html:364):

| id | When | ms | en |
| --- | --- | --- | --- |
| num.big | one digit not less than the base | {d} bukan digit dalam asas {B}. | {d} is not a digit of base {B}. |
| num.bigs | several such digits | {list} bukan digit dalam asas {B}. | {list} are not digits of base {B}. |
| num.lead | a leading zero, if Q3 refuses it | Angka tidak boleh bermula dengan 0. | A numeral does not start with 0. |
| num.digits | a filled value that is not digits | Taip digit sahaja. | Type the digits only. |

{list} gives each digit once, in ascending order, joined by ", " with "dan" or "and" before the last. {B} is the base in words (§5.1), as §9 asks of every sentence; the archive printed the numeral (ARC shared/course.js:415). So 21945 in base four gives "4, 5 dan 9 bukan digit dalam asas empat." / "4, 5 and 9 are not digits of base four." The reason shows under the box and is spoken through aria-live, as 'fb.fill' is today (APP js/murid.js:1186).

**Order at Semak.** The distractor match runs first and the refusal second. A typed string equal to a distractor's value is marked as that misconception, as F.check does today (APP content/lib/familylib.js:262-266); only a string that names nothing is refused. The other order would hide m19, m20, m21 and m26, whose values often hold a digit not less than the base (§6.4). For example, 375 for 243 + 132 in base five is the value of m19 and m20, so it is named; 470 is refused for its 7. The nine Murid checks that begin with complete() (APP js/murid.js:1075, :1121, :1186, :1232, :1383, :1418, :1448, :1516, :1549) each need this step. One helper that returns the first reason, or null, keeps them alike.

**Attempts (Q3).** The options:
- (a) A refusal uses no attempt. §2 recommends this.
- (b) It uses one, as in the archive (ARC shared/course.js:476, :484). In check, review and relearn the first attempt decides (APP js/murid.js:1140-1145), so a slip costs the item.
- (c) The keys not less than the base are disabled, so typed items never meet m01.
- (d) No refusal: the answer is marked wrong, and m01 needs a typed signature (§6).

**Comparison.** eqVal gets a numeral branch: strip leading zeros, then compare the strings (G11). F.check, the distractor match and checkSlots, with its unordered branch (APP content/lib/familylib.js:240-256), all go through it, and parseNum is never called on a numeral (today APP content/lib/familylib.js:250). The comparison is exact. The archive set atol = rtol = 0 for the same reason (ARC shared/generators/t4b02.js:11).

**Keypad.** Ten digits and ⌫, with no −, "." or "/" (today twelve or fourteen keys, APP js/core/widgets.js:208-216). All ten digits stay, so that under Q3 (a) or (b) a digit not less than the base can be typed and refused. The keypad follows the active slot, not the whole answer (today needsNum, APP js/core/widgets.js:92, :205). The typed-slot tests at APP js/core/widgets.js:90, :123 and :204 add 'numeral'. The length is the slot's max (G7, Q5).

**The base on screen.** The box shows the digits with the base as a subscript after them, outside the typed text; an empty box shows "?" and the base (APP js/core/widgets.js:192-196). valT prints a numeral value as `$<digits>_{<b>}$`; today it prints a string bare (APP js/core/items.js:130-139, :136). labelled, answerT and blankT go through valT (APP js/core/items.js:140-163), so answer lines, blanks and the Kelas list of errors (APP js/kelas.js:329) show the base. The Kelas reveal draws TX.tex(TX.numTex(v)) (APP js/kelas.js:320) and needs the same form. fill puts the string in as it is (APP js/core/widgets.js:161-170). The Cetak blank adds the base after its line (APP js/cetak.js:66).

**The spoken label (Q4).** Today the box's aria-label holds neither the base nor what has been typed (APP js/core/widgets.js:195). The numeral box adds both: "Petak jawapan: hasil tambah, asas lima: 4 3 0" / "Answer box: sum, base five: 4 3 0". The new string is 'slot.base' ['asas {B}', 'base {B}'], with the base in words (§7.4).

**F.mcq.** Options are the family's key text and the first three distinct distractor texts (APP content/lib/familylib.js:129-143), so the slot type does not reach them: the family writes each text with its base, such as `$430_{5}$` (§5.1). Two misconceptions with the same value give one text, and F.mcq throws when fewer than three distinct texts remain (APP content/lib/familylib.js:137); §6 lists where values coincide.

**Tests.**
- The reader on the archive's cases: 002122 and ２１２２ read as 2122 in base four, and 21224 and 21945 give the messages above.
- F.check and checkSlots agree that 0430 and 430 in base five are right.
- 375 names its misconceptions, and 470 is refused.
- A numeral keypad has eleven keys, and key('-') leaves a numeral box as it is.
- The aria-label holds the base and the digits.
- APP tests/auto.js makes a wrong numeral by changing the last digit to another digit below the base. Today it adds 97 (APP tests/auto.js:58-59), which the refusal blocks. It clears a box with max Backspaces, not 9 (APP tests/auto.js:43).

**Copying (G23, Q2).** The archive's reader and checkNum carry the joint holder line (ARC shared/course.js:1-2; ARC src/labs/bases.html:6). Build the slot from this specification, and copy no archive code until A4's basis sentence is recorded (Q2). The four messages are archive text, which Q2 also covers (§11).

### 7.4 TeX and speech (G12, G13, N4)

Each formula's aria-label comes from ML.texToText (APP js/core/tex.js:124-129), and Tanya and the tests read text through ML.textOf (APP content/lib/mathlib.js:129). texToText has no rule for "_", and it turns only digit indices into superscripts (APP content/lib/mathlib.js:111-128, :121). So `1011_{2}`, `213_{n} = 58` and `b^{n-1}` are spoken as typed.

**Rule (Q4).** texToText(tex, lang) reads a numeral with a subscript digit by digit, then "asas" or "base", then the base in words. The archive's say() and figure names do the same (ARC src/tools/content_t4b02.py:90-94; ARC src/figs/figs_t4b02.py:43-46), with its number words (ARC shared/generators/t4b02.js:31-32). A letter base is read as the letter. A letter index is read with "kuasa" or "to the power", the archive's hidden words (ARC src/labs/bases.html:345), in brackets when it has more than one symbol.

| TeX | ms | en |
| --- | --- | --- |
| `1011_{2}` | 1 0 1 1 asas dua | 1 0 1 1 base two |
| `213_{n}` | 2 1 3 asas n | 2 1 3 base n |
| `2k1_{5}` | 2 k 1 asas lima | 2 k 1 base five |
| `44_{10}` | 4 4 asas sepuluh | 4 4 base ten |
| `b^{n-1}` | b kuasa (n − 1) | b to the power (n − 1) |

tex(), rich() and textOf take the language. R passes ui.lang, and RB passes 'ms' and 'en' to its two spans (APP js/core/ui.js:88, :92-97): the ms and en TeX are the same string (§5.1), but they are spoken differently.

**The asked digit (N4).** Add `\underline{…}` to the subset and to its comment (APP js/core/tex.js:5-6), drawn as an underline. Aloud, the numeral is read as above, followed by the archive's sentence (ARC shared/generators/t4b02.js:186-191, with the ordinals of :33). So `5\underline{2}33_{6}` gives "5 2 3 3 asas enam (digit yang bergaris ialah digit kedua dari kiri, iaitu 2)" / "5 2 3 3 base six (the underlined digit is the second digit from the left, which is 2)". Seven ordinals are enough, since an archive B1 numeral has at most seven digits (ARC shared/generators/t4b02.js:194-195). Until N4 lands, the stem names the digit in words (§5.4).

**Unknown commands (G13).** Today `\underline{2}` renders as "underline2" (APP js/core/tex.js:58) and passes the render test (APP tests/unit.test.cjs:72). The new parse test of §7.2 G13 catches it.

**Tests.**
- texToText on the five rows above, in both languages.
- The marker sentence on numerals of three to seven digits.
- RB's two spans carry different labels.
- The slip test (APP tests/unit.test.cjs:564) reads ML.textOf, so re-run it after G12. §6's texts use b-words ("dalam asas b"), which pass under either rule.

### 7.5 Figures (G14)

Today the players draw one kind, FG.parabola (APP js/core/fig.js:4, :145). figHTML returns nothing for any other type (APP js/core/widgets.js:14-17).

**The figure test passes anyway.** The test at APP tests/unit.test.cjs:82 passes a Chapter 2 figure. FG.parabola(undefined, undefined, undefined, {}) still returns an `<svg>`, with NaN coordinates and the name "Graf y = undefinedx² + undefinedx + undefined", so `/<svg/` matches. The test passes while the item shows no figure. The size test skips other types (APP tests/unit.test.cjs:421), and so does APP tests/e2e.cjs:827.

**Five kinds (Q6 (a)).** One entry point, FG.draw(fig, opts), dispatches on fig.type, and figHTML calls it. Each object holds only the numbers. The figure works out the rest itself, so it cannot disagree with its item, and it builds its own name in both languages.

| type | object | draws | archive |
| --- | --- | --- | --- |
| collect | {type: 'collect', n, by: [10, b]} | n counters grouped in tens and in groups of b, with the two numerals | ARC src/figs/figs_t4b02.py:134-158 |
| placechart | {type: 'placechart', s, b, only?} | place values, digits, digit values and their sum; with only, the power of one digit's place, that digit's value alone and no sum | ARC src/figs/figs_t4b02.py:221-268 |
| ladder | {type: 'ladder', n, b} | repeated division: quotients and remainders, read from the bottom up | ARC src/figs/figs_t4b02.py:272-312 |
| groups | {type: 'groups', s, k}, k = 3 or 2 | base-two digits grouped from the right, with zeros written in front and each group's value | ARC src/figs/figs_t4b02.py:316-367 |
| column | {type: 'column', a, c, b, op} | bentuk lazim with a row for the regrouped 1s, and "kumpul semula 1" at each regrouping | ARC src/figs/figs_t4b02.py:371-423 |

Q6 (a) leaves out the blocks figure (ARC src/figs/figs_t4b02.py:183-217).

**Sizes and narrow forms.** The archive draws each figure twice from the same numbers (ARC src/figs/figs_t4b02.py:8-15, :25, :30-39):
- wide: 640 units, with text of 13 px or more;
- narrow: 340 units, with no text under 14 units and the results under the picture.

Both forms carry the same name. Their sizes (ARC t4/bab-02/index.html:1047-1058):

| Figure | Wide | Narrow |
| --- | --- | --- |
| collect | 640×306 | 340×546 |
| placechart | 640×324 | 340×416 |
| ladder | 640×364 | 340×420 |
| groups (the archive's group3) | 640×330 | 340×444 |
| column (the archive's carry) | 640×252 | 340×432 |

The players' boxes:
- Murid: at most 360 px wide (APP css/app.css:72).
- Kelas: 420×300, text 15 (APP js/kelas.js:338).
- Cetak: 62 mm wide (APP css/cetak.css:25), drawn at 260×182 (APP js/cetak.js:69, :76).

In a 360 px box, the smallest text is 14.8 px in a narrow figure and 7.3 px in a wide one. At 62 mm it is 7.2 pt narrow and 3.6 pt wide, against 8.4 pt for t4b01's parabola. So set opts.narrow in Murid and Cetak, and draw wide in Kelas. In Cetak the narrow figures are 100, 76, 77, 81 and 79 mm tall, and the print layout must allow for that (Q6).

**Names.** Each svg has role "img" and an aria-label in the page's language (ARC DECISIONS.md:51); in RB, each language's svg carries its own. Numerals in names follow §7.4, as the archive's do. The ladder of 45 ends "memberi 1 0 1 1 0 1 asas dua" / "give 1 0 1 1 0 1 base two". The column form says "kumpul semula 1" at each regrouping and ends "4 3 0 asas lima".

**Tests.** The test at APP tests/unit.test.cjs:82 changes: FG.draw must handle the type, and the svg must hold no "NaN" or "undefined" and a non-empty aria-label in each language. The size test (APP tests/unit.test.cjs:411-443) draws every type at its three sizes instead of skipping it (:421), and checks that no narrow text is under 14 units. The label test in APP tests/e2e.cjs:811-853 changes in the same way. The parabola's own name is fault (b) of §7.8.

### 7.6 A Chapter 2 Explorer (G15), parked

The archive Explorer is one page, ARC src/labs/bases.html (914 lines; joint holder line at :6), with three tabs (:204-206):
- **Blocks** (:210-237): unit blocks grouped in base b, after "Ramal angka sebelum anda mengumpulkan blok" (:222-223).
- **Convert** (:240-274): repeated division of a number from 1 to 999, then "Baki dibaca dari arah mana?" (:248-254); grouping of up to 10 base-two digits, then "Kumpulan bermula dari hujung mana?" (:258-268).
- **Add and subtract** (:277-294): column by column.

Its own checkNum refuses a leading zero (:357-367, :364), and its fields take at most 4, 9, 10 and 6 digits (:490, :584, :654, :739). Its milestones are group, place, ladder, octal, add and sub (:496, :625, :684, :836-837), the pack's x1 to x6 (§4.14). It keeps its state in localStorage and talks to its page by postMessage (:5-14).

The players' Explorer is the quadratic graph: sliders a, b and c, and tasks tested by task.test(a, b, c) (APP js/core/explorer.js:4-8, :35-37, :108). A Chapter 2 Explorer needs new widgets:
- a block board with a base selector;
- a division ladder and a grouping row, each asking for the direction;
- a column form with a regrouping row;
- the numeral reader of §7.3;
- tasks tested on its own state;
- a Kelas routine string ('rt.teroka' now says the teacher moves a, b or c, APP js/kelas.js:57).

**Why the plans hold no teroka step.** The pupil cannot leave a teroka step whose task the Explorer does not know (N2), and a task in cards[].explore runs nowhere (G25). So x1 to x6 stay out of the plans until G15, with the Kelas alternatives of §4.14 (Q6). When G15 comes, a milestone should also check the prediction. The archive's x1 is reached once a board worth 23 in base five is grouped, with or without a prediction first (ARC src/labs/bases.html:496).

### 7.7 Tests to change (G19, G20)

APP tests/unit.test.cjs, per chapter. In this table a line number without a file is in APP tests/unit.test.cjs, also after a cell that names another file:

| Line | t4b01 | t4b02 |
| --- | --- | --- |
| :12 | "13 skills … 8 prerequisites" | 13 skills, 6 checks |
| :33 | loads t4-b01/families.js | every chapter's families.js (G2) |
| :43 | CHAPTER from CT.chapter | per chapter (G1) |
| :76, :94, :115, :146, :321-340, :380-402, :415 | F.order holds prereq's and t4b01's families | prereq's and the chapter's own: F.order without another chapter's families. With both chapters' families.js loaded, :146 fails on t4b01.f10, :331 stops the run on t4b01's Kenapa? rules (APP js/core/items.js:49), :384 fails on t4b01.f10, f12a and f12c, and :442 counts t4b01's parabolas |
| :82 | FG.parabola on any figure | §7.5 |
| :145-146 | t4b01.f04b builds a Cari Silap; t4b01.f10 has no Skrip Belum Lengkap | t4b02.f02 builds a Cari Silap; every R3b family builds a Skrip Belum Lengkap, with no exception |
| :155-156 | s01 and s13 streak 5; the other 11 streak 3 | s01, s08 and s12 streak 5; the other 10 streak 3 |
| :189 | t4b01.s01 | t4b02.s01 |
| :217 | 5 s per hint level | the t4b02 pack's value (§4.2) |
| :234 | 13 skills | 13 |
| :235 | every check of pack pre (8) | the chapter's list (6) |
| :238 | 4 hooks, every Kenal screen, every task, one Gaya SPM item per R3a skill | 4, 16, 0, 13, with kinds.teroka read as 0 when no act is a teroka step |
| :306 | six lessons | 7 |
| :308-312 | t4b01.s01 carried from t4b01.k1/1 into t4b01.k2 | the same with t4b02 ids |
| :317, :320 | t4b01.f02, t4b01.f06a | t4b02.f02 (R0, R1, R2) |
| :361 | one or two explain prompts a lesson | holds |
| :365 | at least 10 prompts in six lessons | 11 in seven |
| :367 | simple examples of four t4b01 families | the 12 t4b02 families with a simple example: f02, f03, f04, f05, f06, f07a, f07b, f09, f10a, f11a, f11b, f13 |
| :379-384 | t4b01's multi_part | f03, f06, f10c, f11a, f11b, f13 |
| :411-443 | parabolas at three sizes; more than 1000 drawn | every figure type (§7.5) |
| :448-450 | 13 badges; the kinds; BG.CHECKS is pack pre | 13 and the same kinds, with per-chapter ids (G4); 6 checks |
| :467-468 | Kad 1, Kad 2, Asas sedia, Kad 3, Kad 4; Asas sedia during card 3 | Kad 1, Kad 2, Kad 3, Asas sedia, Kad 4; Asas sedia during card 4 (L6) |
| :474-490 | card 1 has two skills, c1[0] and c1[1] | t4b02.k1 has four: what the test does to c1[1] it also does to c1[2] and c1[3]; progress then reads 1 of 4 at :474 and 3 of 4 at :487 |
| :493-495 | i === 7; 7 of 8; BG.CHECKS[7] | i === 5; 5 of 6; BG.CHECKS[5] |
| :553-555 | slips counted over all of CT.mis | the chapter's own 16 notes, 25 rules and 17 words, and 33 slips: its 27 and the six t4b01 ids its checks name, m10, m18, m23, m27, m28 and m34 (G1) |
| :556 | Object.keys(CT.skills), which holds every pack's skills (APP js/core/items.js:31) | the checks on the chapter's list (G5) and the chapter's own skills, not another chapter's: in t4b01's run divide would have no Tanya question (§4.10) |
| :567-574 | t4b01 search ids and words | t4b02 ids and §9 terms |

The slip test at APP tests/unit.test.cjs:564 stays (Q10).

Other test files hold t4b01 values too:
- **APP tests/e2e.cjs:** 8 checks at :140 (6 for t4b02); the badge run at :164-167 (t4b02's order above); "6 daripada 13" at :186, to recount on the t4b02 route; badge ids at :213 (G4); the figure skip at :827; t4b01 card, skill and family ids, for example at :268, :290 and :924.
- **APP tests/auto.js:** the Backspaces (:43); wrong values (:54-65); findExample over −9 to 9 (:67-78); SOL for t4b01.x1 to x4 (:79).
- **Named but absent:** tests/families.test.cjs and tests/validate.cjs (G20).

### 7.8 Smaller faults that also affect Chapter 1

**(a) The comma.** ML.parseNum turns the first comma into a point (APP content/lib/mathlib.js:87): "1,234" reads as 1.234, and "1,234,567" is not a number. From a keyboard, "," becomes "." in a num box (APP js/core/widgets.js:134) and is dropped in an int box (APP js/core/widgets.js:117). The archive reads a comma only between groups of three digits and refuses it elsewhere with ['Letakkan koma hanya di antara kumpulan tiga digit.', 'Put a comma only between groups of three digits.'] (ARC shared/course.js:378-379, :402, :417). The players could do the same.

**(b) The parabola's name.** The default name is Malay only and prints signs as they come: FG.parabola(1, −4, 3) is "Graf y = 1x² + -4x + 3" (APP js/core/fig.js:138). Every caller but the Explorer (APP js/core/explorer.js:116-119) uses it, so an English page reads a Malay name. It should be named per language, as the TeX would read: "y = x² − 4x + 3".

**(c) Indices.** A letter or fraction index is spoken as typed: `b^{n-1}` stays "b^{n-1}", and `x^{\frac{1}{2}}`, as in t4b01's square-root feedback (APP content/t4-b01/families.js:179-180), is spoken "x^{1/2}" (APP content/lib/mathlib.js:121). The index rule of §7.4 fixes both.

**(d) Unknown TeX.** It shows as a word and passes the render test (APP js/core/tex.js:58; APP tests/unit.test.cjs:72). See G13.

**(e) The answer box's name.** Its aria-label, "Petak jawapan: <label>", replaces the content that shows the typed digits (APP js/core/widgets.js:192-196), so the box is announced without its value. This has not been tried with a screen reader. The value can be added to the label, as §7.3 does for numerals.

**(f) Two t4b01 tasks run nowhere.** t4b01.k3 lists x3 and x4 in cards[].explore, but no plan has a teroka step for them (APP js/core/ladder.js:229-231). See G25.

**(g) Missing tests.** The family and validation tests named at APP content/lib/familylib.js:50-56 and APP content/lib/mathlib.js:8 are missing for t4b01 too (G20).

**(h) A term that never taps.** "parabola" is the same in both languages, so it never taps (APP js/core/ui.js:213-214). See G22.

## 8. Review checklist for the content writer

Weakest point: AI reviewers found the archive's problems and AI fixers changed the files. The author has read neither the findings nor the fixes (ARC AI_USAGE.md:25), and no person has read the Malay (ARC DECISIONS.md:95-96). Treat the fixed archive text as a better draft, not a reviewed one: some archive strings still break settled wording (8.6).

The review found 89 problems: 84 fixed, 2 rejected, 1 kept by decision, 2 fixed in part (ARC DECISIONS.md:47; commit 958ab72). By where the fix lands in the players, 43 concern the pack's content, 23 content and engine, 16 the engine and 7 the tabbed page that A2 replaced (APP DECISIONS.md:14-15). The 66 that touch content give the lines below; engine halves are in §7. The archive's lesson of about 65 minutes (ARC DECISIONS.md:55) gives way to P1's Kelas segments (APP DECISIONS.md:62-67). A bare line number refers to the file last cited.

### 8.1 Mathematics

- [ ] State no rule that some numbers break. The fixed digit-count rule: "A smaller base never needs fewer digits, and often needs more"; 23 takes five digits in base two, two in bases five, eight and ten (ARC src/tools/content_t4b02.py:345-346). The archive's note on direct conversion allows a shortcut "only when one base is a power of the other" (:447), which fails for bases four and eight: use m13 of §6.
- [ ] Give each numeral outside base ten its base; write "=" across bases only when both sides show theirs: "each group gives 4 + 0 + 1 = 5", "5 is written 101" (:457, :464).
- [ ] Say where padding goes, "zeros in front" / "sifar di hadapannya" (:453); only the zeros at the very front may be dropped (:464-465). No other leading zero, in feedback either: "worth from 0 to $111_{2} = 7$" (:720).
- [ ] Write a base-ten number in words where a numeral could be read in another base ($10_{5} = 5$, $12_{5} = 7$): "not ten" / "bukan sepuluh", "not twelve" / "bukan dua belas" (:481-482, :508-509).
- [ ] State $10_{b} = b$, "Five itself is written $10_{5}$" (:337-338), and name the slip across a 0: in base five the 0 becomes 5 and then 4, not 9 (:508).
- [ ] Teach the quadratic unknown base: $213_{n} = 58$ gives $2n^{2} + n - 55 = 0$, so $(2n + 11)(n - 5) = 0$ and $n = 5$; $-\frac{11}{2}$ is rejected, as a base is a whole number greater than every digit (:535-539).
- [ ] Divide by a common factor before factorising (ARC shared/generators/t4b02.js:539): $8n^{2} + 2n - 666 = 0$ becomes $4n^{2} + n - 333 = (n - 9)(4n + 37) = 0$, so $n = 9$, and $821_{9} = 667$.
- [ ] Name direct base-to-base work as a mistake: $352_{6}$ divided as if it were 352 gives $11200_{4}$, and digit by digit $3112_{4} = 214$; the answer is $140 = 2030_{4}$ (ARC src/tools/content_t4b02.py:443-448).
- [ ] Convert base eight to base four through base two: $35_{8}$ → 011 · 101 → $11101_{2}$ → 01 · 11 · 01 → $131_{4}$ (:469-470).
- [ ] Take the glossary's seventeen terms (:762-778) as term pairs only (§4.12). A players' entry holds no definition, so each definition goes to the Kenal body that introduces the term (§9.2). Keep the full expanded form $2304_{5} = 2 \times 5^{3} + 3 \times 5^{2} + 0 \times 5^{1} + 4 \times 5^{0}$ (:771), but reword base ten (:762, "kita") and regroup (:778; 8.6) first.

### 8.2 Numbers chosen so that the usual wrong method gives a wrong answer

- [ ] Work each named wrong method on every fixed number (hooks, Kenal checks, teacher and Explorer tasks) and add it to §10's script; F.define guards generated items only (APP content/lib/familylib.js:85-113).
- [ ] Avoid palindromes such as 45 = $101101_{2}$, which survive reading the remainders from the top down. The archive's Explorer tasks, first drafted with palindromes, use 44 = $101100_{2}$ (read downward: $1101_{2} = 13$) and $1011100_{2} = 134_{8}$ (grouped from the left: $560_{8} = 368$) (ARC DECISIONS.md:52).
- [ ] A palindromic key lets m11, the remainders read from the top down, give the right answer. f05 refuses such keys in ok(P) (§5.7). f06, f11a and f13 keep them, and m11 is silent there: in 11.0% of B4's draws (f06, §5.8), 11.8% of B7's first-case draws (f11a, §5.16) and 4.0% of B8's draws (f13, §5.19). At R3a, F.define asks only for three distinct texts and skips the value check (APP content/lib/familylib.js:98-99), so the loss goes unnoticed. Decide whether these families refuse such keys too; §5's rates assume they do not, and would be counted again.
- [ ] Give each fixed example, check and exit question numbers not worked before: the archive's worked Example 2 (b) became $10111010_{2} = 186 = 272_{8}$, from the left $562_{8} = 370$ (ARC src/tools/content_t4b02.py:633-641), and its exit question $1022_{3}$, $55_{6}$ (both 35) against $100100_{2} = 36$ (ARC src/tools/deck_t4b02.py:362).
- [ ] Refuse trivial draws in ok(P): an answer that is a given number or a number a hint prints (ARC shared/generators/t4b02.js:415-418), a round numeral such as $3000_{6}$ (:46, :196), equal operands (:413).

### 8.3 Hints and give-aways

- [ ] No hint level states a slot's answer: the archive's B1 hint 2 gives the place value, one of three answers, in every draw (measured on the archive generator, ARC shared/generators/t4b02.js:216-218), so §5 rewrites it; the players' test is missing (G20). No hint lists trial values for an unknown base (:514).
- [ ] Hints follow the item's numbers: padding from the base-two numeral's length (:365), regrouping past a run of 0s to the column that gives the 1 (:441).
- [ ] No step shows what a later step computes: Worked Example 1 shows the digits only in step 1 and works $3 \times 64 = 192$ in step 2 (ARC src/tools/content_t4b02.py:601-609).
- [ ] A Cari Silap planted line states no rule: "So $52_{10} = 013_{4} = 13_{4}$"; the feedback names the slip, "Line 4. The remainders were read from the top down." (ARC src/tools/content_t4b02.py:735-738; APP content/lib/familylib.js:27-28).
- [ ] Give each open last line a goal: a rule sentence that states the answer gives way to "Complete the last line" (APP DECISIONS.md:107-109), and the give-away guard strips powers, not base subscripts (APP js/core/items.js:198-204; G24).
- [ ] Until N4, name the asked digit by its position from the left, which hides its place value (ARC shared/generators/t4b02.js:186-191).
- [ ] Name buttons as the players do: "Tunjuk penyelesaian", "Tunjuk langkah" (APP js/murid.js:108, :99), "Tunjuk jawapan" (APP js/core/ui.js:47).

### 8.4 Distractors and misconception names

- [ ] Four options, A to D, each wrong option a named mistake, since SPM Paper 1 has four (ARC DECISIONS.md:53). F.mcq takes the key and the first three distinct distractor texts (APP content/lib/familylib.js:128-140): order distractors by §5's priority.
- [ ] Give each typed distractor values in the key's format: R2 then recognises the error (APP content/lib/familylib.js:18-19), F.define redraws an item whose wrong method lands on the key (:99-105), and the player shows the full step (B5, APP DECISIONS.md:29).
- [ ] In digit-value items, offer the digit and the place value as wrong options: 8, 100 and 800 for the 8 of 52 806 (ARC src/tools/content_t4b02.py:258-259); 3, 25 and 75 for the 3 of $2304_{5}$ (:391-392).
- [ ] Reuse the archive's sets: 50 = $110010_{2}$ against $10011_{2} = 19$ (read downward), $10010_{2} = 18$ (last division left out) and $111_{2} = 7$ (zeros left out) (ARC src/tools/content_t4b02.py:714-716); $1101_{2} = 13$, $22_{5} = 12$, $32_{4} = 14$, $120_{3} = 15$, where no quick rule finds the largest (:726-729).
- [ ] Misconception feedback is §6's text and passes the no-numbers test (APP tests/unit.test.cjs:564; G18, Q10).

### 8.5 Paper 2 marks

- [ ] Put each method mark before its answer mark and pay no step twice. The archive's Example 1 scheme: (a) $4^{3}$ or 64 P1; (b) $3 \times 64$ K1, 192 N1; (c) the expansion K1, 201 N1; 5 marks (ARC src/tools/content_t4b02.py:617-618).
- [ ] Tie each mark to a step: right check lines earn their marks and the pupil claims the other marked lines against the shown answer (P17, APP DECISIONS.md:194-203); parts cover the steps once, and their marks add up (APP tests/unit.test.cjs:384-387).
- [ ] Marks per family are in §5; f13 waits on Q11.

### 8.6 Malay

- [ ] Use the terms of §9, taken from ARC DECISIONS.md:98-111 and not yet checked against PRPM or read by a person (:95-96).
- [ ] One verb for regrouping, "mengumpul semula" (ARC DECISIONS.md:104); the archive glossary still says "membawa 1" and "mengambil 1" (ARC src/tools/content_t4b02.py:778).
- [ ] A digit value is "hasil darab digit itu dengan nilai tempatnya" (:380), a noun phrase, not "digit itu didarab dengan nilai tempatnya", the form the review replaced (§9.4). The review kept "iaitu setiap digit didarab dengan nilai tempatnya" after a noun phrase (:386, :771); the person who reads the Malay decides whether it stays.
- [ ] Take fixed sentences from Appendix A, such as "1 dikumpul semula dalam empat lajur berturut-turut" (ARC src/tools/content_t4b02.py:656), "belum dibungkus" (:676), "lajur demi lajur" (:654), and "jumlah … sekarang" for a new total (ARC shared/generators/t4b02.js:579).
- [ ] A numeral is an object, not a subject: "diperoleh dengan membaca baki dari atas ke bawah" (ARC src/tools/content_t4b02.py:717); and "hasil bahagi menjadi 0" (:435).
- [ ] Read a numeral digit by digit: "empat tiga asas lima", never "empat puluh tiga" (ARC DECISIONS.md:111; ARC src/tools/content_t4b02.py:349).
- [ ] No pronoun in new strings (Q12): the archive's register was "anda" (ARC DECISIONS.md:65), as in "Dengan nilai $n$ anda" (ARC shared/generators/t4b02.js:518).
- [ ] A counting question reads "berapakah bilangan …" (ARC src/tools/content_t4b02.py:676); no English word but module or product names.
- [ ] No task or hint reuses another control's label: the archive's Explorer task reads "Pilih asas 3" (ARC src/tools/content_t4b02.py:747), not "Tukar kepada asas", the Convert tab's selector (ARC src/labs/bases.html:251).

### 8.7 Accessibility of numerals

- [ ] Write a numeral and its base as TeX in one $…$, such as $1011_{2}$, identical in both languages (APP content/lib/mathlib.js:7-8); no Unicode subscripts, no archive HTML (`<sub>`, `&nbsp;`, nowrap spans), since text outside $…$ is escaped (APP js/core/tex.js:132-139).
- [ ] Until G12 (Q4), a screen reader hears the TeX source "1011_{2}" (APP js/core/tex.js:125): name the base in words in each slot label, as the archive did (ARC shared/generators/t4b02.js:176), without TeX (APP js/core/widgets.js:195).
- [ ] A typed numeral uses the numeral slot (G6) or, until then, an int slot whose label names the base (§5.1). Until G7 (Q5), answers fit the keypad's 6 digits (APP js/core/widgets.js:118), so base two stops at $111111_{2} = 63$.
- [ ] Ask for a place value as a number and show both forms, "$6^{2} = 36$": no power key (G8).
- [ ] No num slot for a whole number: a comma typed there becomes a decimal point (APP js/core/widgets.js:134; APP content/lib/mathlib.js:87).
- [ ] Keep an operator and its number inside one $…$, which never wraps (APP css/app.css:53).

### 8.8 Figures

- [ ] Ask for no figure the engine cannot draw: figures are parabolas only (G14), Teroka is quadratic (G15); until Q6, use §4's Kelas alternatives.
- [ ] When a figure type exists: original SVG worked out from the item's numbers, with a name in both languages read digit by digit with the base in words, "4 3 asas lima" (ARC src/figs/figs_t4b02.py:5-7, :13-14, :42-46); nothing traced from a textbook (ARC LICENSE.md:34-36).
- [ ] One regrouping notation: the changed digit crossed out, the small figure above it the column's value after regrouping (ARC src/tools/content_t4b02.py:312-313); the engine must draw it (N3, G14).

### 8.9 TP and marks labelled unverified

- [ ] No mark is final: the players label K/N/P marks "cadangan" (APP js/core/ui.js:70; APP js/cetak.js:30).
- [ ] Fill skills[].tp as a record (the players read no tp field, G21), aligned with the families, as the archive's levels follow Part B: B1 TP2, B2 to B6 TP3, B7 TP4, B8 TP5 (ARC DECISIONS.md:54). A TP shown anywhere reads "(cadangan, belum disahkan)" / "(suggested, unverified)" (ARC src/tools/sitelib.py:118-119).
- [ ] The archive's TP6 item (a two-digit base-five numeral minus its reverse is a multiple of 4: ARC src/tools/content_t4b02.py:564) has no family yet (Q13).
- [ ] Keep status "draft" and approval.teacher null, as t4b01 does (APP content/packs.js:6).

### 8.10 IP

- [ ] Copy nothing from a KPM textbook or an SPM or trial paper (§11.5; ARC src/tools/content_t4b02.py:5-7).
- [ ] Open t4-b02/families.js with the SPDX id `CC-BY-NC-SA-4.0`, the holder line and the licence sentence, as APP content/t4-b01/families.js:1-4 does; the build refuses a file without a known SPDX id (APP tools/build.cjs:52-56).
- [ ] Carry archive wording or code to main only after A4's basis sentence is recorded (Q2, §11.2).
- [ ] Name no AI model in a file; the commit trailer does (ARC DECISIONS.md:34; §11.4).

### 8.11 Checks before the pack goes to the author

1. **Unit test.** Build the pack (`node tools/build.cjs <pack folder>`, APP README.md:51), change the test's t4b01 constants as §7.7 lists (it loads only the t4-b01 family file, APP tests/unit.test.cjs:33), run `node tests/unit.test.cjs` (APP README.md:66) to 0 failures, then `node tools/build.cjs --check` (:52). The browser test (:67) holds t4b01 values too.
2. **Checks no players' test makes** (G20): no question or hint states an answer; the maths is identical in both languages (APP content/lib/mathlib.js:7-8); each question, read back per language, names its slots' numbers and base. The archive's test makes the first and last (ARC src/tests/test_generators.js:4-11).
3. **Numbers script** (§10): every number taken from this brief, and every new fixed number, passes.
4. **Malay read-through against §9**: pack.json texts, and families.js stems, steps, hints and feedback at every rung for several seeds; search for "kamu", "awak", "anda", and for "ambil", "pinjam", "bawa" near regrouping.
5. **Release gate.** K/N/P stay "unverified" and TP "suggested, unverified" until an experienced SPM teacher checks them; the author reviews first (A3, APP DECISIONS.md:34). A public release also needs the owner's code review, A4's basis sentence and ideally the ICC query (APP RELEASE_CHECK.md:29-30).

## 9. Malay terms and wording

**The weakest point: no person has read this Malay, and none of it has been checked against PRPM.** The archive says so of itself: DBP's PRPM "could not be reached from the build session, so no spelling or term below was checked against it; a person still has to read the text" (ARC DECISIONS.md:67-68), and Chapter 2 was "drafted and reviewed by AI, not checked against PRPM, not yet read by a person" (ARC DECISIONS.md:95-96). The players carry the same caveat for their own content (APP README.md:150), and the owner reviews content first (APP DECISIONS.md:34). Every term and rule below is a proposal for that reading. A term still in doubt after it can ship with `status: "verify"`; a tap then adds "istilah menunggu semakan guru" (APP js/core/ui.js:209, :254), as t4b01 does for "ujian garis mencancang" (APP content/packs.js:6).

In §9, a line number without a file is in ARC src/tools/content_t4b02.py, unless a file is named before it in the same parenthesis or cell.

### 9.1 Terms

The first twelve rows are the archive's Chapter 2 table (ARC DECISIONS.md:100-111), in its order; "KSSM" marks the rows the archive notes as KSSM usage.

| English | Malay used | Note |
| --- | --- | --- |
| number base, numeral, digit | asas nombor, angka, digit | KSSM. *Angka* is the written form, *digit* one symbol of it. "digit" is spelled alike in both languages, so the players drop it from the taps (APP js/core/ui.js:214). |
| place value, digit value, number value | nilai tempat, nilai digit, nilai nombor | KSSM. Digit value is "hasil darab digit itu dengan nilai tempatnya" (:380). |
| collection process | proses pengumpulan | KSSM. |
| repeated division, remainder, quotient | pembahagian berulang, baki, hasil bahagi | KSSM. The stop is "sehingga hasil bahagi menjadi 0" (:405). |
| regroup (carry, borrow) | mengumpul semula; "kumpul semula 1"; "1 dikumpul semula" | One verb for both directions, as in KSSM: active, imperative (:513) and passive (:656). Never *bawa*, *ambil* or *pinjam* for it. |
| column form | bentuk lazim | KSSM. |
| expanded form | bentuk cerakinan | Named once, as the sum of the digit values (:386). |
| group the digits in threes / in twos | kumpulkan tiga-tiga digit / dua-dua digit | Word order fixed (:632). |
| ones place | sa (*lajur sa*, *tempat sa*); *lajur lima*, *lajur dua puluh lima* | KSSM. The last two are the fives and twenty-fives columns. |
| unit block, rod, flat, cube | unit, batang, kepingan, kubus | *Unit* is the block, *sa* the place. "Lajur unit" names only the Explorer board's column of unit blocks (ARC src/labs/bases.html:421, :481). |
| from 0 to 7 (a range) | dari 0 hingga 7 | One form for every range (:343-344). |
| digit by digit; "four three base five" | digit demi digit; "empat tiga asas lima" | Never "empat puluh tiga" (:349). |
| the Explorer | Teroka | The players' module name (APP js/kelas.js:52). The archive kept "Explorer" as a product word (ARC DECISIONS.md:80). |

### 9.2 Glossary entries and taps

The pack glossary (§4.12) holds term pairs only. A players' entry is `{ms, en, status}` with no definition; a tap shows the two terms and, for status "verify", the note above (APP js/core/ui.js:254). The archive's seventeen definitions (:762-778) have no field there: their place is the Kenal body that introduces each term, which Tanya also searches (APP js/core/tanya.js:53). Two must be reworded first: base ten (:762) speaks as *kita*, and regroup (:778) says "membawa 1" and "mengambil 1", against the one-verb rule.

A term taps only in questions, Kenal bodies and checks, hints, solution steps and feedback (APP js/core/ui.js:211), and only where the text holds the same characters, in any letter case, with no prefix or suffix; English alone may add -s or -es (APP js/core/ui.js:218). So:

- **An entry taps one form.** "mengumpul semula" does not tap "kumpul semula" or "dikumpul semula", and the archive's entry "mengumpulkan tiga-tiga digit" (:776) does not tap the instruction "kumpulkan tiga-tiga digit". Give each entry the form its card's Kenal body uses where it introduces the term.
- **Ordinary hyphens.** Write *tiga-tiga*, *dua-dua* and *kedua-dua* with the hyphen-minus. The archive's guide uses the no-break hyphen U+2011 on five lines (:845, :848, :869, :880, :884), which no entry matches. Its other device, a no-wrap HTML span (:106-120; ARC shared/generators/t4b02.js:359, :367, :372, :378, :515, :539), would show as text: the players escape everything outside $…$ (APP js/core/tex.js:131-139).

### 9.3 Wording rules for new pack strings

1. **Imperatives.** The SPM paper's verbs: *Tukarkan*, *Hitung*, *Tulis*, *Cari*, and *Nyatakan* or *Ungkapkan* where an SPM-style stem needs them, as the archive's stems use them (:262, :598, :622, :651, :676).
2. **Counts.** A question for a number of things reads "Berapakah bilangan …?" (:676). A field for a new total reads "jumlah … sekarang" (ARC shared/generators/t4b02.js:579).
3. **Regrouping.** *Mengumpul semula* in both addition and subtraction (§9.1).
4. **Reading a numeral.** Digit by digit, then *asas* and the base in words: "4 0 2 asas lima", as the archive's say() builds it (:90-94). A string that spells a reading out uses *dibaca* (:349). How the players speak a numeral is Q4; the engine side is in §7.
5. **Bases in words.** A sentence says *asas dua*, *asas lapan*, *asas sepuluh*, as the archive's generators do (ARC shared/generators/t4b02.js:331); only a numeral's subscript is a digit ($1011_{2}$). Archive stems and slides that say "asas 3" or "asas 8" (:622; ARC src/tools/deck_t4b02.py:298, :304) are reworded on reuse. A digit base is also a number the give-away guard counts as stated (G24, §7).
6. **Sentence case** for every title, label and option, as in the archive's section titles (:573-578).
7. **No pronoun for the pupil (Q12).** Use an imperative or a passive. The archive says *anda*, and its guide speaks as *saya* and *kita* (ARC DECISIONS.md:65-66); the players' own strings say *kamu* (APP js/murid.js:37). Reused archive text loses its pronoun, as in "nombor yang anda tambah dalam §5" (:531) and "maka anda boleh mencuba" (:539). Frames in the pupil's own voice, such as t4b01's "Soalan ini meminta saya mencari …" (APP content/packs.js:6), are left to Q12.
8. **Maths identical in both languages.** Numerals and equations are TeX between $…$, the same in ms and en (APP content/lib/mathlib.js:7-8), within the players' subset (APP js/core/tex.js:4-6). The subset also reads the subscript `_` (APP js/core/tex.js:62) and the symbols `\to`, `\pm`, `\le`, `\ge` and `\cdot` (APP js/core/tex.js:13-14). Words stay outside the dollars: the archive's displayed equations hold *nilai digit* and *atau* inside `\text{}`, with `\tfrac` and `aligned` (:218-226); split them into words and maths.
9. **Names as the players have them.** Modules by their Malay names, for example Semak Asas, Kenal, Teroka, Contoh berlangkah, Mula, Cari Silap, Gaya SPM Kertas 2, Tiket Keluar (APP js/kelas.js:50-54). A button by its label: "Tunjuk langkah", "Tunjuk penyelesaian" (APP js/murid.js:99, :108), "Tunjuk jawapan" (APP js/core/ui.js:47). The four problem-solving steps are the players' "Faham, Bentuk, Selesai, Tafsir" (APP content/packs.js:6), not the archive's "Fahami", "Rancang", "Selesaikan", "Semak" (:552-557). No other English word appears in a Malay string.

### 9.4 Faults the archive's review fixed, as rules

The review's Malay fixes are in commit 958ab72. "Not" is the text it replaced; "Write" is the archive's text now, at the lines given.

| Rule | Write | Not | Lines |
| --- | --- | --- | --- |
| A definition is a noun phrase | "Nilai digit ialah hasil darab digit itu dengan nilai tempatnya" | "… ialah digit itu didarab dengan nilai tempatnya" | :380 |
| A reading takes *dibaca* | "dibaca “empat tiga asas lima”. Angka itu tidak dibaca “empat puluh tiga”" | "ialah “empat tiga asas lima”" | :349 |
| A numeral does not act | "diperoleh dengan membaca baki dari atas ke bawah"; "diperoleh dengan menambah" | a numeral as the subject of *membaca*; "ditambah" | :433, :513 |
| The stop of repeated division | "sehingga hasil bahagi menjadi 0" | "hasil bahagi ialah 0" | :405 |
| One form for a range | "dari 0 hingga 4" | "0 hingga 4" | :343-344 |
| One word order | "Kumpulkan tiga-tiga digit dari kanan" | "Kumpulkan digit tiga-tiga" | :632 |
| Say what is multiplied | "Nilai tempat kumpulan kedua ialah 8 kali nilai tempat kumpulan pertama" | "Kumpulan kedua ialah 8 kali kumpulan pertama" | :462 |
| Formal, not colloquial | "Hanya sifar di bahagian paling hadapan nombor itu boleh digugurkan"; "sifar di hadapannya" | "di hadapan sekali" | :465, :477 |
| A base-ten number named in contrast is a word | "bukan sepuluh", "bukan dua belas" | "bukan 10", "bukan 12" | :509; ARC src/tools/deck_t4b02.py:339 |
| *Ke* before a number is heard as an ordinal | "dalam empat lajur berturut-turut" | "ke empat lajur" | :656 |
| Not yet; like with like | "belum dibungkus"; "lebih banyak daripada pada hari Isnin" | "tidak dibungkus"; "lebih daripada hari Isnin" | :676 |
| Say "not necessarily" when it is meant | "tidak semestinya yang terbesar" | "bukan yang terbesar" | :546 |
| No calques | "situasi pembungkusan objek"; "Caranya"; "lajur demi lajur" | "situasi yang membungkus objek"; "Alatnya"; "satu lajur pada satu masa" | :525; ARC src/labs/bases.html:737 |
| No doubled *dengan*; formal connectives | "melalui pembahagian berulang dengan"; "Semak melalui asas sepuluh"; "mempunyai 0, maka" | "dengan pembahagian berulang dengan"; "Semak dalam asas sepuluh"; "berisi 0, jadi" | ARC shared/generators/t4b02.js:331, :162; ARC src/labs/bases.html:864 |
| *Yang baharu* attaches to the nearest noun | "jumlah … sekarang" | "bilangan … yang baharu" | ARC shared/generators/t4b02.js:579 |
| A control is named by its own label | "Pilih asas 3" (that control is labelled "Asas", ARC src/labs/bases.html:212); "atau tunjukkan penyelesaian" (the button's label) | "Tukar kepada asas 3" (another control's label, ARC src/labs/bases.html:251); "tunjuk penyelesaian" | :747; ARC shared/course.js:356, :358 |

The last rule gives the players' labels in pack text (§9.3, rule 9): their button is "Tunjuk penyelesaian", not the archive's "Tunjukkan penyelesaian".

## 10. How the numbers were checked

The counts, rates and worked values of this brief, from the front matter to Appendix A, are asserted by one script, committed on the archive branch as `src/tests/brief_t4b02_numbers.cjs` and run from `matematik/`:

```
node src/tests/brief_t4b02_numbers.cjs
```

It uses Node's built-in modules only and runs in nine parts, one per block of sections. Each part prints "ALL OK" with its number of checks, or each failed check; a failure sets a non-zero exit code. It loads the archive generators (ARC shared/generators/t4b02.js, with ARC shared/generators/core.js) wherever a number is compared with them, and reads the archive files at the lines the brief cites. It never loads the players' code. The last part also reads the archive as it was before the review (commit 958ab72^) through git, so it needs a clone with that history; in a copy without it, those checks fail. ARC_DIR may name another checkout of matematik/. It reads archive text as it is at commit 1dbbf01 through git (ARC_REV names another commit), so the archive banner and the record rows added after that commit move no cited line; outside a git clone, or where that commit is missing, it reads the files in the folder and prints a note, and a check on a moved line then fails.

| Part | Its numbers are checked against | Checks |
| --- | --- | --- |
| §1 (front matter, §1) | the pack's design as data (cards, lessons, families with their rungs and numeral slots, the register of §7.2), against itself and the archive (SPs, glossary, Explorer tasks, generators); and the numbers added in editing: f03's R3b values (§5.5), the palindromic keys of f11a and f13 (§5.16, §5.19, §8.2), m21's two forms in base nine (§6.4), m23 on f10b (§6.3) and the option rule's example in §5.1 | 44 |
| §2-3 (§2, §3) | the key lengths of B1–B8 (Q5), the refusal texts (Q3), spoken numerals (Q4), figure kinds (Q6), time and the six-lesson test (Q7), prerequisite checks (Q8), the unknown base's factorising (Q9), the feedback rule (Q10), the marks of f13 (Q11), pronouns in the players' Malay (Q12), a numeral minus its reverse (Q13); the bases, SP and TP tags and the map of §3 | 165 |
| §4 | the design of §4 as data, against the players' rules, re-implemented: shape, cards, skills, hooks, each Kenal check's key and the misconception behind each wrong option, plans, the Murid route, time, prerequisite checks, principles, glossary lines, Paper 2 parts and Explorer tasks; and the ARC lines §4 cites | 838 |
| §5.1-5.10 | f01a to f07b: every item of each generator, enumerated with its chance (ranges, examples, rates); the hints and goals against the players' give-away rule and TeX subset | 207 |
| §5.11-5.19 | f08 to f13: B5–B8 draws (ranges, examples, rates), with the column arithmetic done right and in each misconception's form | 253 |
| §6 | the feedback test on all 27 pairs; each misconception's wrong method on its example; shared values and rates on B1–B8; the players' remedy, check and option rules, re-implemented | 313 |
| §7 | the design as the engine sees it; the archive generators and answer reader (ARC shared/course.js:369-420); the proposed numeral slot (§7.3), speech and TeX (§7.4) and figures (§7.5) | 216 |
| §8, 11, 12 (§8, §11, §12) | each checklist line's numbers, worked both ways where a wrong method is named; the review's tally; the licence and holder lines | 193 |
| §9, 10, A (§9, §10, Appendix A) | the review's counts (ARC DECISIONS.md:47); the term table and the glossary's definitions; the archive tests' seeds; the TP lines and worked examples' marks; and each number the review changed in the notes, Part A, Part C, Recall, Explorer tasks and slides, before (958ab72^) and after | 85 |

**How the rates were counted.** Each rate is a count, not an estimate. §5.2 to §5.10 enumerate every item of a generator with its chance of being drawn, so their rates are exact, as is §4.10's 58.6%. §5.11 to §5.19, §6 and the numbers added in editing count over seeds 1 to 20000 of the archive's mulberry32 generator (ARC shared/generators/core.js:15), `G.specs[id].gen(K.rng(seed))`, unless an entry names another count, such as f12's 5,000 R3a items (§5.18). §2, §3, §7 and §8 count over seeds 1 to 3000, as the archive's own tests draw (ARC src/tests/test_generators.js:21, :311-312), and so does Q9's sample where §4.10 repeats it; a rate that §8 repeats from §5, as §8.2 does for palindromic keys, keeps §5's count. The same seed gives the same item on every machine, so every rate reproduces exactly. Where two sections give a rate for the same thing on different draws, both are stated with their population: §6.3 counts a generator's items before a family's ok(P), and §5 counts the family's own draws after it.

**Players' rules are re-implemented.** Where a number rests on a players' rule, the script carries its own copy of the rule, with the APP file and line in a comment: for example the keypad's six-digit cap (APP js/core/widgets.js:118) and the "no numbers in misconception feedback" test (APP tests/unit.test.cjs:564), which reads text through ML.textOf (APP content/lib/mathlib.js:129). Each copy was compared once with the APP file; repeat the comparison when the players change.

## 11. Licence, holder line, provenance and records

Weakest point: the holder line of anything carried from the archive rests on a sentence not yet written. Q2 was decided on 26 Dec 2026: carried files take the A4 line once its basis is recorded. The archive names the author and Universiti Teknologi Malaysia; the players name the author alone (A4), whose basis (work made outside the author's UTM duties?) is "(to be added)" (APP DECISIONS.md:16-20).

### 11.1 Licence (A5) and how the build records it

Content is CC BY-NC-SA 4.0 and code MIT; the item-family files hold the wording of every item, so they are content, and content/lib/ stays MIT (APP DECISIONS.md:21-25; APP README.md:158-164). So t4-b02/pack.json and t4-b02/families.js carry CC BY-NC-SA 4.0. In the archive the generator files are MIT and only the questions they produce are content (ARC LICENSE.md:12-15, :45-47; ARC shared/generators/t4b02.js:1), so generator code moved into families.js changes licence as well as holder: that too waits on Q2.

APP tools/build.cjs:

1. takes provenance.copyright, licence.content and licence.code from the chapter pack, defaulting to the A4 line, CC BY-NC-SA 4.0 and MIT, and stops on an unknown licence (:26, :29-30, :37-41);
2. writes that SPDX id and holder line at the head of content/packs.js (:42-44);
3. reads the SPDX id at the head of each copied file and stops if it is missing or unknown (:52-56);
4. writes content/LICENSE.md: the holder, one row per licence with its files, the attribution and the basis (:57-78). That file says "do not edit" (APP content/LICENSE.md:17).

For t4b02 the build needs engine work (G2, §7): its copied files and chapter path name t4-b01 only (APP tools/build.cjs:31, :37); its file descriptions lack t4-b02, so that row would show a bare name (:47-50, :61); and it reads provenance from one chapter pack (:37-40), so a second chapter's must match, or the build must check that they agree.

### 11.2 Holder line: A4 against the archive (Q2)

|  | Archive (1dbbf01) | Players (main) |
| --- | --- | --- |
| Line | "Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia" (ARC LICENSE.md:3), in each file header too (ARC shared/generators/t4b02.js:2, src/tools/content_t4b02.py:2) | "Copyright (c) 2026 Ahmad Razin Zainal Abidin" (APP DECISIONS.md:16-17; APP tools/build.cjs:26) |
| Basis | the owner's standing rule for work made in the course of employment, Copyright Act 1987 s.26(2) (ARC DECISIONS.md:14) | A4 replaces the standing line for this project (APP DECISIONS.md:54-58); basis sentence to come (APP RELEASE_CHECK.md:25) |
| Credit | "JEJAK Matematik, Ahmad Razin Zainal Abidin, Universiti Teknologi Malaysia" (ARC LICENSE.md:17-19) | "JEJAK Matematik SPM, Ahmad Razin Zainal Abidin" (APP content/LICENSE.md:10) |

Waiting on A4's basis sentence (Q2, decided 26 Dec 2026): archive wording in pack strings (Appendix A); the strings this brief writes (§4 to §6), since the brief is an archive file under this branch's LICENSE.md; archive code in the engine such as the numeral reader (ARC shared/course.js:373-420; G23); and the provenance sentence on the carry-over. Drafts in content-design/ may be written now, since it is kept outside the players (APP README.md:5-7); commit none of it to main before the sentence is recorded.

### 11.3 Provenance of t4b02

t4b01's provenance holds items, copyright, licence (content, code, item_wording, decided), review, kenal_screens, evidence and ai_use (APP content/packs.js:6); the build reads only copyright and the licence names (APP tools/build.cjs:39-41). §4.2 gives the t4b02 values, which should:

- carry the A4 line and the A5 licences (Q2);
- say, as t4b01's items does, that every item is generated and none is copied from a textbook or an SPM paper;
- name the source: the archive branch at 1dbbf01 and the files used;
- say where each named file lives: t4b01's item_wording names tools/make_packs.py, which the repository lacks (the players' tools/ holds build.cjs and icons.cjs; the pack source is outside, APP README.md:5-7);
- give the review as t4b01 does: the author first (A3), then an SPM teacher for the marks and examiner conventions, and here also the TP;
- describe AI use as t4b01's ai_use does ("drafted with Claude (Anthropic); every item to be checked by the author, and the examiner conventions by an SPM Mathematics teacher, before use"), with no model or version.

### 11.4 Records on main and the commit convention

| File (APP unless named) | Update when the pack lands |
| --- | --- |
| DECISIONS.md | each answer to Q1 to Q13 as a "Decided by the author" entry with date and source (form of :7-35), first Q1 and Q2, answered on 26 Dec 2026; readings made while building as "Proposed while building", with a Status line (:3-5) |
| AI_USAGE.md | a row per new or changed component (:28-47); human verification (:16-20); "Last updated" (:22-26) |
| README.md | title and scope, "pilot, Form 4 Chapter 1" (:1-7); test results (:71-73); layout table (:100-121); the licence paragraph naming the family files (:160-164) |
| RELEASE_CHECK.md, THIRD_PARTY_LICENSES.md, CITATION.cff | re-run the gates (RELEASE_CHECK.md:15-27); the content row of family files (THIRD_PARTY_LICENSES.md:13); the title (CITATION.cff:4) |
| content/LICENSE.md | rebuilt, never edited |
| matematik/README.md on main | "The pilot covers Form 4 Chapter 1" (APP ../README.md:3-4) |

Commits:

- reach main by pull request into matematik/app/ (A1, APP DECISIONS.md:14), from a branch such as `claude/matematik-avatar` (merge commit d212557);
- are made as the author with an `Assisted-by:` trailer naming the AI assistant (APP AI_USAGE.md:49; APP RELEASE_CHECK.md:23), plus a co-author trailer and a session link;
- have the subject "Matematik players: …" and a body listing the changes, test results and records updated (commits b3fd36d, 0078126).

### 11.5 Binding rules

| Rule | For t4b02 | Evidence |
| --- | --- | --- |
| Textbooks, SPM and trial papers: scope and sequence only | copy no text, worked example, exercise, answer or figure; items from generators, in SPM style; original SVG | ARC LICENSE.md:34-38; ARC DECISIONS.md:17; APP README.md:136-137 |
| Pupils are under 18 | no login, no name, no AI call, nothing on a server; progress in localStorage, the pupil's own record; Tanya Cikgu keeps nothing typed | APP README.md:125-135; ARC DECISIONS.md:16 |
| K/N/P "unverified" until an experienced SPM teacher checks them | every scheme; the labels on screen and in print | ARC DECISIONS.md:18; ARC LICENSE.md:62-64; APP js/core/ui.js:70; APP js/cetak.js:30 |
| TP "suggested, unverified" | skills[].tp; any TP shown | ARC DECISIONS.md:54; ARC src/tools/sitelib.py:118-119 |
| DSKP wording | SP codes cited, standards in the team's own words, unverified until checked | ARC LICENSE.md:39-41; APP RELEASE_CHECK.md:21 |
| noindex while a draft | an archive rule only (ARC DECISIONS.md:56; ARC README.md:10). On main only redirect pages carry it (APP ../t4/bab-01/index.html:11); APP index.html, kelas.html, cetak.html and DECISIONS.md have none. No Q covers it: the owner decides | as stated |

### 11.6 What stays on the archive branch

The branch claude/intelligent-davinci-iby6yc at 1dbbf01 is the source of record for Chapter 2: notes, worked examples, generators B1 to B8, slides, figures, the Explorer, tests and records, with the review fixes (commit 958ab72) and the final check of 23 Dec (050a7b4, ARC DECISIONS.md:61). It is not merged: a merge would bring back the tabbed page A2 replaced (APP DECISIONS.md:14-15). Do not delete it: the t4b02 provenance, this brief's citations and its numbers script, committed there (§10), point to it. Citations name 1dbbf01, so later commits do not move them.

## 12. Sources

Weakest point: the repository holds the players' generated content/, not the pack source, which is kept outside it (APP README.md:5-7; APP tools/build.cjs:18-24); and no official DSKP text was reached for Chapter 2 (ARC AI_USAGE.md:28).

### 12.1 Reading ARC and APP

```sh
git clone https://github.com/RazinUTM/jejak && cd jejak       # in a clone: git fetch origin
git show 1dbbf01:matematik/shared/generators/t4b02.js | sed -n '186,191p'   # ARC lines
git show 1819cbd:matematik/app/js/core/widgets.js | sed -n '118p'          # APP line
git show 958ab72 -- matematik/src/tools/content_t4b02.py                   # review fixes
git worktree add ../jejak-arc claude/intelligent-davinci-iby6yc            # ARC tests, §10
```

In the worktree's matematik/: `node src/tests/test_generators.js` and `node src/tests/check_pages.cjs` (ARC README.md:71, :75; the second needs `src/tools/build.sh` and Playwright, :38-48), then `node src/tests/brief_t4b02_numbers.cjs` (§10). Other files on main: `git show 1819cbd:matematik/<path>`.

### 12.2 ARC files the brief uses (matematik/ at 1dbbf01)

| File | Holds |
| --- | --- |
| shared/generators/t4b02.js, core.js | generators B1 to B8 (fields, flags, hints, redraws); seeded numbers and set codes |
| src/tools/content_t4b02.py | notes, quick checks, worked examples, Parts A and C, glossary, Explorer tasks |
| src/tools/deck_t4b02.py, src/figs/figs_t4b02.py | slides with the exit question; figures and their names |
| src/labs/bases.html | Explorer: blocks, conversion, column arithmetic |
| src/tools/sitelib.py, shared/course.js | page builder (TP labels, noindex); tabbed engine with the numeral reader |
| src/tests/test_generators.js, check_pages.cjs | generator tests, keys against JavaScript's own conversion; browser checks |
| DECISIONS.md, AI_USAGE.md, LICENSE.md, README.md | decisions and Malay tables; AI use; holder line and licences; status and tests |
| src/tests/ after 1dbbf01 | the numbers script of §10 |

### 12.3 APP files the brief uses (matematik/app/ at 1819cbd)

| File | Holds |
| --- | --- |
| content/packs.js, content/LICENSE.md | packs pre and t4b01 (window.MSPM_PACKS, line 6); the licence record; both generated |
| content/t4-b01/families.js, prereq/families.js | item families: Chapter 1, prerequisite checks |
| content/lib/familylib.js, mathlib.js | F.define, modules, F.mcq; seeded numbers, TeX helpers, parseNum, texToText |
| js/core/items.js, ladder.js, session.js, lesson.js | packs to items, give-away guard; Murid rules; home session; one Kelas lesson |
| js/core/tex.js, widgets.js, fig.js, explorer.js | TeX subset and spoken labels; steps and keypad slots; the parabola; Teroka |
| js/core/ui.js, tanya.js, badges.js, cikgu.js | settings, strings, marks and draft labels; Tanya Cikgu; badges; Cikgu |
| js/murid.js, kelas.js, cetak.js, the .html pages, css/app.css | phone, projector and print players |
| tests/unit.test.cjs, e2e.cjs, auto.js; tools/build.cjs | Node and browser tests, scripted pupil; the build (packs.js, LICENSE.md, sw.js) |
| DECISIONS.md, DESIGN.md, README.md, AI_USAGE.md, RELEASE_CHECK.md | decisions; design; overview, privacy, licence; AI use; release gates |

### 12.4 Scope references: the DSKP and the KPM textbooks

- The DSKP of KSSM Matematik for Forms 4 and 5 (KPM) sets the scope: SK 2.1 with SP 2.1.1 to 2.1.4 (ARC src/tools/content_t4b02.py:12; §3). Cite its codes and word each standard yourself, "unverified" until checked against the official text (ARC LICENSE.md:39-41). On main, SP and TP descriptions are the team's short wording with the codes; examination reports are cited by title and year (APP RELEASE_CHECK.md:21).
- The KPM KSSM Mathematics textbooks (named at ARC LICENSE.md:34-36) and SPM and trial papers serve scope, sequence and style only (§11.5). The archive's Chapter 2 was written without the textbook open, and no textbook file was in its session or repository (ARC AI_USAGE.md:23, :33).

## Appendix A. Archive wording to reuse

Every item was reviewed with the rest of Chapter 2: 89 findings, of which 84 were fixed, 2 rejected, 1 kept by decision and 2 fixed in part (ARC DECISIONS.md:47). The fixes are in commit 958ab72. The Malay is still unchecked against PRPM and unread by a person (§9). The table points to the text and does not copy it; reused text follows §9 and carries the holder line Q2 decided: the A4 line, once its basis sentence is recorded (§11.2). Lines are in ARC src/tools/content_t4b02.py unless a file is named.

| Item | Lines | What the review changed | Where it goes |
| --- | --- | --- | --- |
| Notes section 1 | :322-361 | Added "Lima sendiri ditulis sebagai $10_{5}$" (:338). "The smaller the base, the more digits" became "a smaller base never needs fewer digits" (:345-346). Ranges take *dari*; the reading takes *dibaca* (:349). | k1[0], k1[1]. The reading rule (:348-349) seeds f01b; q1 (:354) seeds f01a (§5.2). |
| Notes section 2 | :363-398 | The unit block "mewakili satu sa" (:367). Place-value rows for bases 7 and 9 (:376-377). Digit value by *hasil darab* (:380, :384); expanded form by digit values (:385-386). q2's option 15 became 25 (:392). | k1[2], k1[3]; q2 seeds f02. |
| Notes section 3 | :400-437 | "hasil bahagi menjadi 0" (:405, :435); "diperoleh dengan membaca baki" (:433). | k2[0], k2[1]. |
| Notes section 4 | :440-478 | A common-mistake note: $352_{6}$ worked as if in base ten gives $11200_{4}$, which is 352, not 140 (:446-448). Group place values (:462); front zeros (:465, :477). Base eight to base four through base two: $35_{8}$ → $11101_{2}$ → $131_{4}$ (:469-470). | k2[2] to k2[4]. |
| Notes section 5 | :480-517 | Column forms spoken digit by digit (:498). "bukan sepuluh", "bukan dua belas" (:509); "diperoleh dengan menambah" (:513). | k3[0], k3[1]. |
| Notes section 6 | :519-571 | "pembungkusan", "Caranya" (:525). A three-digit unknown base, $213_{n} = 58$, a quadratic (:535-539). "tidak semestinya" (:546). q7 added at TP6 (:564-568). | k4[0] to k4[3], with the players' step names (§9.3, rule 9); q6 (:560) seeds f11a; q7 waits for Q13. |
| Worked Example 1 | :596-618 | Steps split into (a) place value, (b) digit value, (c) number value, under a place-value header (:591-592); scheme rows per part, total 5 (:617-618). | f03 (§5.5). |
| Worked Example 2 | :620-647 | (b) became $10111010_{2}$ = 186 = $272_{8}$, was $1101011_{2}$ = 107 = $153_{8}$ (:622, :642-645); the groups' places shown (:636-638); "sifar di hadapannya" (:646). Scheme total 4. The stem still says "asas 3" (:622). | Worked examples of f05 (a) and f07a (b), as §5.7 and §5.9 decide. |
| Worked Example 3 | :649-672 | Spoken labels digit by digit; "1 dikumpul semula dalam empat lajur berturut-turut" (:656-657, :664). Scheme total 4. | f10c, both answers (§5.15). |
| Worked Example 4 | :674-696 | "mempunyai … belum dibungkus", "lebih banyak daripada pada hari Isnin" (:676, :682, :687); spoken label (:692). Scheme total 6. | f13; its 6 marks against B8's 5 is Q11. |
| Part A a1 | :706-709 | Three options became four: $1203_{4}$ became $1000_{4}$, and $10_{4}$ was added. | Source of f01a; its NOT form is not reused (§5.2). |
| Part A a2 | :710-713 | A fourth option, 6, the digit alone; the feedback names each wrong option. | f02. |
| Part A a3 | :714-717 | 45, whose base-two numeral $101101_{2}$ reads the same both ways, became 50; reading the remainders downward now gives a wrong option, $10011_{2}$ = 19. Four options. | f05 (§5.7). |
| Part A a4 | :718-721 | "tiga-tiga digit" (:718); a fourth option, base 2 and base 4; the feedback says "dari 0 hingga $111_{2}$ = 7", with no numeral written with zeros in front (:721). | f08. |
| Part A a5 | :722-725 | A fourth option; the feedback names three wrong methods: adding as in base ten, dropping the regrouped 1, regrouping by 4 (:724-725). | f09 (§5.12). |
| Part A a6 | :726-729 | New numbers $1101_{2}$, $22_{5}$, $32_{4}$, $120_{3}$, the largest being $120_{3}$ = 15; was three options. | f12 (§5.18). The slide 12 exit question is a source only: its set is not an f12 item (§5.18). |
| Part C c1 | :732-738 | The wrong line no longer names its slip: "Maka $52_{10}$ = $013_{4}$ = $13_{4}$" (:736), was "Dengan membaca baki dari atas ke bawah, …". | f05 in the Cari Silap shape. |
| Recall r1 | :258-261 | Option 80 became 100, the place value; the feedback tells digit value (800) from place value (100). | pre.f0b00.placevalue (Q8, §4.10). |
| Recall r2 | :262-265 | Unchanged. | pre.f3b01.indices (Q8, §4.10). |
| Can-do list | :245-253 | Each line set at the TP of the Part B items that practise it (B1 TP2, B2–B6 TP3, B7 TP4, B8 TP5), TP6 for new problems (:245-246); TP3 to TP6 reworded. | No can-do field in the players: the lines become the TP texts (§4.2), without "Saya boleh", and set each skill's tp (§4.4). |
| Glossary definitions | :761-779 | Ranges take *dari* (:762, :775); digit value and expanded form reworded (:769, :771). *Kita* (:762) and *membawa*, *mengambil* (:778) remain. | Term pairs to §4.12; definitions to Kenal bodies only (§9.2). |
| Explorer task texts | :744-757; ARC src/labs/bases.html:496, :625, :684, :836-837 | The ladder task's 45 became 44 and the octal task's $101101_{2}$ became $1011100_{2}$, so the wrong method gives a wrong answer (ARC DECISIONS.md:52); "Pilih asas 3" and "tiga-tiga digit" (ARC src/tools/content_t4b02.py:747, :751). | Pack Explorer tasks x1–x6, parked (G15, Q6), with their Kelas alternatives (§4.14). |
| Slide texts | ARC src/tools/deck_t4b02.py:198-377 | Slide 8 "sifar di hadapannya" (:309). Slide 10 "bukan sepuluh … bukan dua belas" (:339). Slide 11's $21_{n} = 13$ became $213_{n} = 58$ (:355-361). Slide 12's exit question became "Yang manakah paling besar?" over $1022_{3}$, $55_{6}$, $100100_{2}$, was whether $2012_{3}$, $135_{6}$, $111011_{2}$ are one number (:372-373). "Tunjukkan jalan kerja anda" remains (:374). | "Tanya kelas" prompts (:84) to the cards' teacher questions; "Kesilapan lazim" (:90) to §6; the exit question to f12 as a source, not an item (§5.18). |
| Guide steps | :842-905 | Hints reworded (:853, :861, :869, :877, :881); U+2011 put in *bila-bila*, *kedua-dua*, *tiga-tiga* (§9.2). *Saya*, *kita* and *anda* remain (:844, :848). | No step guide in the players; their screen guides are their own strings (APP js/murid.js:198-204). A hint that states a rule may seed a family's first hint (§5). |
