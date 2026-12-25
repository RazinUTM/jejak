/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   The numbers of BRIEF_T4B02.md, checked:  node src/tests/brief_t4b02_numbers.cjs   (from matematik/)
   Every count, rate, example and fixed number the brief states is recomputed here, one part per block of sections:
   front matter and §1; §2 and §3; §4; §5.1 to §5.10; §5.11 to §5.19; §6; §7; §8, §11 and §12; §9, §10 and Appendix A.
   Rates are counts over seeded draws of the archive generators (shared/generators/t4b02.js with core.js), seeds 1 to
   20000 unless a part says otherwise; §5.1 to §5.10 enumerate each generator's items exactly. Where a number rests on
   a players' rule, the part carries its own copy of that rule, with the players' file and line in a comment; the
   players' code is never loaded. Archive text is read as it is at commit 1dbbf01, the commit the brief cites, through
   git (ARC_REV names another commit), so that later changes to the records on this branch move no cited line; outside
   a git clone, or where that commit is missing, the file in the folder is read and a note says so. The part for §9,
   §10 and Appendix A also reads 958ab72^, so it needs a clone with that history. ARC_DIR may name another checkout of
   matematik/.
   Node built-ins only. Each part prints "<part>: ALL OK (<n> checks)", or each failure and then sets a non-zero
   exit code. */
'use strict';

/* Archive text at the cited commit (see the header). One cache for all parts. */
const arcRead = (function () {
  const REV = process.env.ARC_REV || '1dbbf01';
  const cache = new Map();
  let noted = false;
  return function arcRead(arc, rel) {
    const key = arc + '\u0000' + rel;
    if (cache.has(key)) return cache.get(key);
    let text = null;
    try {
      text = require('child_process').execFileSync('git', ['-C', arc, 'show', REV + ':./' + rel],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 });
    } catch (e) { text = null; }
    if (text === null) {
      if (!noted) { console.log('note: ' + rel + ' (and any later such file) read from the folder, not from commit ' + REV); noted = true; }
      text = require('fs').readFileSync(require('path').join(arc, rel), 'utf8');
    }
    cache.set(key, text);
    return text;
  };
})();

(function () {
  /* ---------- part §1: front matter and §1 ---------- */
  /* Front matter, §1, and the numbers added in editing elsewhere (§4's weakest point, §5.5, §5.16, §5.19, §6.3, §6.4, §8.2).
     The pack's design is declared here as data (it is the brief's design, not a players' file); its counts are derived
     from that data and, where the archive holds the same thing, compared with the archive. */
  const path = require('path');
  const fs = require('fs');
  const ARC = process.env.ARC_DIR || path.resolve(__dirname, '..', '..');
  const K = require(path.join(ARC, 'shared/generators/core.js'));
  const G = require(path.join(ARC, 'shared/generators/t4b02.js'));
  const lines = (rel) => arcRead(ARC, rel).split('\n');
  let n = 0; const fails = [];
  function ok(label, cond, got) { n++; if (!cond) fails.push(label + (got === undefined ? '' : ' (got ' + JSON.stringify(got) + ')')); }
  const pct = (a, b) => (100 * a / b).toFixed(1);
  const words = (s) => s.split(' ').filter(Boolean);

  /* ---- the design, as §4 to §7 give it ---- */
  const LESSONS = { L1: 'k1/1', L2: 'k1/2', L3: 'k2/1', L4: 'k2/2', L5: 'k3/1', L6: 'k4/1', L7: 'k4/2' };
  const LESSON_FAMS = { L1: 'f02 f01a f01b', L2: 'f02 f01a f03 f04', L3: 'f03 f04 f05 f06', L4: 'f05 f06 f07a f07b f08',
    L5: 'f07a f08 f06 f09 f10a f10b f10c', L6: 'f09 f10a f11a f11b', L7: 'f11a f11b f13 f12' };      /* §7.1 */
  const FAM = {   /* rungs (§5 header tables), skill, numeral slots (§5 Slots; §7.1 G6) */
    f01a: ['R0 R2 R3a', 's01', ''], f01b: ['R0 R2 R3a', 's01', ''], f02: ['R0 R1 R2 R3a', 's02', ''],
    f03: ['R0 R1 R2 R3a R3b', 's03', ''], f04: ['R0 R1 R2 R3a', 's04', 'num'], f05: ['R0 R1 R2 R3a', 's05', 'num'],
    f06: ['R0 R1 R2 R3a R3b', 's06', 'num'], f07a: ['R0 R1 R2 R3a', 's07', 'n1 n2'], f07b: ['R0 R1 R2 R3a', 's07', 'n1 n2'],
    f08: ['R0 R2 R3a', 's08', ''], f09: ['R0 R1 R2 R3a', 's09', 'sum'], f10a: ['R0 R1 R2 R3a', 's10', 'diff'],
    f10b: ['R0 R1 R2 R3a', 's10', 'diff'], f10c: ['R0 R3b', 's10', 'sum diff'], f11a: ['R0 R1 R2 R3b', 's11', 'second'],
    f11b: ['R0 R1 R2 R3a R3b', 's11', ''], f12: ['R0 R2 R3a', 's12', ''], f13: ['R0 R1 R2 R3a R3b', 's13', 'num newnum'] };
  const CARD_OF_SKILL = { s01: 'k1', s02: 'k1', s03: 'k1', s04: 'k1', s05: 'k2', s06: 'k2', s07: 'k2', s08: 'k2', s09: 'k3', s10: 'k3', s11: 'k4', s12: 'k4', s13: 'k4' };
  const CHOICE = ['s01', 's08', 's12'];
  const KENAL = { k1: 5, k2: 5, k3: 2, k4: 4 };
  const HOOKS = { k1: 1, k2: 1, k3: 1, k4: 1 };
  const PRINCIPLES = 25, MISCONCEPTIONS = 27, GLOSSARY = 17;
  const EXPLAIN = 'f02 f03 f04 f05 f06 f07a f09 f10a f11a f11b f13';   /* §4.11: the eleven Kenapa? prompts */
  const ITEMS = [26, 23, 24, 25, 25, 23, 23];                         /* §4.1, items per lesson */
  const SEGMENTS = [8, 12, 15, 5];   /* Kelas: Ulang, Ajar, Latih, Semak (APP DECISIONS.md:62-67; APP README.md:9) */
  const PRE_REUSED = ['pre.f1b06.linear', 'pre.f2b02.factorise'];
  const PRE_NEW = ['pre.f0b00.placevalue', 'pre.f0b00.divide', 'pre.f0b00.columns', 'pre.f3b01.indices'];
  const REG = { Must: 'G1 G2 G3 G4 G5 G6 G11 G17 G19 G23', Should: 'G7 G10 G12 G13 G14 G16 G18 G20 G24 N1 N3 N4', Could: 'G8 G9 G15 G21 G22 G25 N2 N5' };
  const QS = 13;

  /* ---- §1: what the pack holds ---- */
  const cards = Object.keys(KENAL);
  ok('4 cards', cards.length === 4);
  const dskp = lines('src/tools/content_t4b02.py').slice(229, 233).map((l) => (/^\s*\("(2\.1\.\d)"/.exec(l) || [])[1]);
  ok('one card per SP: the archive maps SP 2.1.1 to 2.1.4 (ARC src/tools/content_t4b02.py:230-233)', JSON.stringify(dskp) === JSON.stringify(['2.1.1', '2.1.2', '2.1.3', '2.1.4']), dskp);
  ok('7 lessons, two for k1, k2 and k4 and one for k3', Object.keys(LESSONS).length === 7 && cards.map((c) => Object.values(LESSONS).filter((l) => l.startsWith(c + '/')).length).join() === '2,2,1,2');
  ok('a lesson is 40 minutes', SEGMENTS.reduce((a, b) => a + b, 0) === 40);
  ok('7 x 40 = 280 minutes', 7 * 40 === 280);
  const skills = Object.keys(CARD_OF_SKILL);
  ok('13 skills, s01 to s13', skills.length === 13 && skills.every((s, i) => s === 's' + String(i + 1).padStart(2, '0')));
  ok('every family names a skill of the pack, and every skill has a family', Object.values(FAM).every((f) => skills.includes(f[1])) && skills.every((s) => Object.values(FAM).some((f) => f[1] === s)));
  ok('3 choice skills', CHOICE.length === 3);
  const fams = Object.keys(FAM);
  ok('18 families', fams.length === 18);
  const r3a = fams.filter((f) => words(FAM[f][0]).includes('R3a')), r3b = fams.filter((f) => words(FAM[f][0]).includes('R3b'));
  ok('16 families with R3a', r3a.length === 16, r3a.length);
  ok('6 families with R3b: f03, f06, f10c, f11a, f11b, f13', r3b.join(' ') === 'f03 f06 f10c f11a f11b f13', r3b);
  const numFams = fams.filter((f) => FAM[f][2]), slots = fams.reduce((a, f) => a + words(FAM[f][2]).length, 0);
  ok('11 families answer with a numeral, in 15 slots', numFams.length === 11 && slots === 15, [numFams.length, slots]);
  const needG6 = Object.keys(LESSON_FAMS).filter((L) => words(LESSON_FAMS[L]).some((f) => FAM[f][2]));
  ok('six of the seven lessons need G6; L1 does not', needG6.join(' ') === 'L2 L3 L4 L5 L6 L7', needG6);
  ok('every family is in some lesson', fams.every((f) => Object.values(LESSON_FAMS).some((l) => words(l).includes(f))));
  ok('16 Kenal screens: 5, 5, 2, 4', Object.values(KENAL).join() === '5,5,2,4' && Object.values(KENAL).reduce((a, b) => a + b, 0) === 16);
  ok('4 hooks, one a card', Object.values(HOOKS).reduce((a, b) => a + b, 0) === 4);
  ok('25 principles, 27 misconceptions', PRINCIPLES === 25 && MISCONCEPTIONS === 27);
  ok('11 Kenapa? prompts', words(EXPLAIN).length === 11 && words(EXPLAIN).every((f) => FAM[f]));
  const gl = lines('src/tools/content_t4b02.py');
  const glo = gl.slice(761, 778).filter((l) => /^\s{4}\("/.test(l)).length;
  ok('17 glossary terms, as the archive glossary (ARC src/tools/content_t4b02.py:762-778)', GLOSSARY === 17 && glo === 17 && /^GLOSSARY = \[/.test(gl[760]) && /^\]/.test(gl[778]), glo);
  const tasks = gl.slice(744, 756).map((l) => (/^\s{4}\("(\w+)"/.exec(l) || [])[1]).filter(Boolean);
  ok('6 Explorer tasks in the archive (ARC src/tools/content_t4b02.py:745-756)', tasks.join(' ') === 'group place ladder octal add sub', tasks);
  const lab = lines('src/labs/bases.html'); const reached = [];
  [496, 625, 684, 836, 837].forEach((i) => { const re = /reach\("(\w+)"\)/g; let m; while ((m = re.exec(lab[i - 1]))) reached.push(m[1]); });
  ok('the archive Explorer reaches those six milestones (ARC src/labs/bases.html:496, :625, :684, :836-837)', reached.join(' ') === tasks.join(' '), reached);
  ok('items per lesson run from 23 to 26', Math.min(...ITEMS) === 23 && Math.max(...ITEMS) === 26 && ITEMS.length === 7);
  ok('6 prerequisite checks: 2 reused, 4 new', PRE_REUSED.length + PRE_NEW.length === 6 && PRE_REUSED.length === 2 && PRE_NEW.length === 4);
  ok('of the new: 3 from primary school, 1 from Form 3', PRE_NEW.filter((p) => p.startsWith('pre.f0')).length === 3 && PRE_NEW.filter((p) => p.startsWith('pre.f3')).length === 1);
  ok('the reused two come from Forms 1 and 2', PRE_REUSED.every((p) => /^pre\.f[12]b/.test(p)));
  ok('13 owner questions', QS === 13);
  const all = [].concat(...Object.values(REG).map(words));
  ok('register: 10 Must, 12 Should, 8 Could', [REG.Must, REG.Should, REG.Could].map((x) => words(x).length).join() === '10,12,8');
  ok('register: G1 to G25 and N1 to N5, each once', all.length === 30 && new Set(all).size === 30 && Array.from({ length: 25 }, (_, i) => 'G' + (i + 1)).every((g) => all.includes(g)) && [1, 2, 3, 4, 5].every((i) => all.includes('N' + i)));
  ok('G1 and G6 are Must items', words(REG.Must).includes('G1') && words(REG.Must).includes('G6'));
  const G7 = 'f05 f06 f07b f09 f10c f11a';   /* §7.1, order of work, step 4 */
  ok('G7 lifts the six-digit cap on six families, each a numeral family', words(G7).length === 6 && words(G7).every((f) => FAM[f] && FAM[f][2]));
  /* §5.1: the option rule skips a candidate with a digit not less than the base; f13's m27 form 1381 in base eight (§5.19) holds an 8 */
  ok('1381 in base eight holds a digit not less than 8', '1381'.split('').some((d) => +d >= 8));
  ok('the int fallback reads 01011 as 1011', Number('01011') === Number('1011'));
  ok('the archive generators are B1 to B8', Object.keys(G.specs).join(' ') === 'b1 b2 b3 b4 b5 b6 b7 b8');

  /* ---- §5.5: f03's R3b distractors (m03 on dv, m04 on pv) never equal their slot's answer ---- */
  { const fromB = (s, b) => s.split('').reduce((v, d) => v * b + Number(d), 0);
    let items = 0, clash = 0, low = 0;
    for (let seed = 1; seed <= 20000; seed++) {
      const P = G.specs.b1.gen(K.rng(seed)); const d = Number(P.s[P.s.length - 1 - P.u]);
      if (d < 2) continue;   /* f02's ok(P): the digit at place u is 2 or more */
      items++; const pv = Math.pow(P.b, P.u), dv = d * pv;
      if (P.u < 1 || d >= P.b) low++;
      if (pv === dv || d === pv) clash++;
    }
    ok('f03 R3b: u >= 1 and d < b in every item', low === 0 && items > 0, low);
    ok('f03 R3b: m03 (the place value, on dv) and m04 (the digit, on pv) never equal the answer', clash === 0, clash);
    const s = '2413', b = 5, u = 2, d = Number(s[s.length - 1 - u]);
    ok('f03 example 2413 in base five, digit 4: pv 25, dv 100, m03 25, m04 4', [d, Math.pow(b, u), d * Math.pow(b, u), Math.pow(b, u), d].join() === '4,25,100,25,4' && fromB(s, b) === 358); }

  /* ---- §5.16, §5.19, §8.2: palindromic keys ---- */
  { const rev = (x) => x.split('').reverse().join('');
    let n7 = 0, pal7 = 0, zero7 = 0;
    for (let seed = 1; seed <= 20000; seed++) {
      const P = G.specs.b7.gen(K.rng(seed)); if (P.v !== 1) continue;
      const key = String(G.specs.b7.fields[1].fn(P)); n7++;
      if (key === rev(key)) pal7++; if (key.includes('0')) zero7++;
    }
    ok('f11a: 10,052 of B7\'s draws are its first case', n7 === 10052, n7);
    ok('f11a: the key has a 0 in 48.4% (as §5.16)', pct(zero7, n7) === '48.4', pct(zero7, n7));
    ok('f11a: the second answer is a palindrome in 11.8% of draws, so m11 applies in 88.2%', pct(pal7, n7) === '11.8' && pct(n7 - pal7, n7) === '88.2', pct(pal7, n7));
    let pal8 = 0, zero8 = 0;
    for (let seed = 1; seed <= 20000; seed++) {
      const P = G.specs.b8.gen(K.rng(seed)); const key = String(G.specs.b8.fields[2].fn(P));
      if (key === rev(key)) pal8++; if (key.includes('0')) zero8++;
    }
    ok('f13: the key has a 0 in 57.8% (as §5.19)', pct(zero8, 20000) === '57.8', pct(zero8, 20000));
    ok('f13: the key is a palindrome in 4.0% of B8\'s draws, so m11 applies in 96.0%', pct(pal8, 20000) === '4.0' && pct(20000 - pal8, 20000) === '96.0', pct(pal8, 20000)); }

  /* ---- §6.4: m21's two forms (a crossed 0 holds 9, or holds b) give one value exactly in base nine ---- */
  { const dg = (x, p) => Number(x[x.length - 1 - p] || 0);
    const sub = (C, D, b, mode) => {   /* column subtraction from the right; a regrouping across a 0 sets that 0 by mode */
      const L = C.length, cur = [], res = []; let crossed = false;
      for (let p = 0; p < L; p++) cur[p] = dg(C, p);
      for (let p = 0; p < L; p++) {
        const y = dg(D, p);
        if (cur[p] < y) { let j = p + 1; while (j < L - 1 && cur[j] === 0) j++; cur[j] -= 1;
          for (let q = p + 1; q < j; q++) { crossed = true; cur[q] = mode === 'nine' ? 9 : b; } cur[p] += b; }
        res[p] = cur[p] - y;
      }
      return crossed ? res.reverse().join('').replace(/^0+(?=\d)/, '') : null;
    };
    let cross = 0, same = 0, sameNine = 0, nine = 0;
    for (let seed = 1; seed <= 20000; seed++) {
      const P = G.specs.b6.gen(K.rng(seed)); const a = sub(P.C, P.D, P.b, 'nine'); if (a === null) continue;
      cross++; if (P.b === 9) nine++; if (a === sub(P.C, P.D, P.b, 'b')) { same++; if (P.b === 9) sameNine++; }
    }
    ok('§6.4: 4293 B6 differences cross a 0 (21.5%)', cross === 4293 && pct(cross, 20000) === '21.5', cross);
    ok('§6.4: the two forms agree in 253 of them (5.9%), exactly those in base nine', same === 253 && sameNine === 253 && nine === 253 && pct(same, cross) === '5.9', [same, sameNine, nine]); }

  /* ---- §6.2, §6.3: m23's subtraction form (§5.13) added to f10b makes no new shared value on B6's differences that
     cross a 0; the only pair stays m21's two forms ---- */
  { const dg = (x, p) => Number(x[x.length - 1 - p] || 0), strip = (x) => x.replace(/^0+(?=\d)/, '');
    const fromB = (x, b) => x.split('').reduce((v, d) => v * b + Number(d), 0);
    const toB = (v, b) => { let x = ''; do { x = (v % b) + x; v = Math.floor(v / b); } while (v > 0); return x; };
    const cols = (C, D, b, mode) => {   /* m21 (zero9, zeroB) and m22 (nodec) as whole answers */
      const L = C.length, cur = [], res = []; let crossed = false;
      for (let p = 0; p < L; p++) cur[p] = dg(C, p);
      for (let p = 0; p < L; p++) { const y = dg(D, p);
        if (cur[p] < y) { if (mode === 'nodec') cur[p] += b; else { let j = p + 1; while (j < L - 1 && cur[j] === 0) j++; cur[j] -= 1;
          for (let q = p + 1; q < j; q++) { crossed = true; cur[q] = mode === 'zero9' ? 9 : b; } cur[p] += b; } }
        res[p] = cur[p] - y; }
      if (mode !== 'nodec' && !crossed) return null;
      return strip(res.reverse().join(''));
    };
    const bm1 = (C, D, b) => {   /* m23: each regrouped 1 worth b - 1, a crossed 0 keeps b - 2 (§5.13) */
      if (b === 2) return null; const L = C.length, cur = [], res = [];
      for (let p = 0; p < L; p++) cur[p] = dg(C, p);
      for (let p = 0; p < L; p++) { const y = dg(D, p);
        while (cur[p] < y) { let j = p + 1; while (j < L - 1 && cur[j] === 0) j++; if (j >= L || cur[j] <= 0) return null;
          cur[j] -= 1; for (let q = p + 1; q < j; q++) cur[q] = b - 2; cur[p] += b - 1; }
        res[p] = cur[p] - y; }
      return strip(res.reverse().join(''));
    };
    let items = 0; const pairs = {};
    for (let seed = 1; seed <= 20000; seed++) {
      const P = G.specs.b6.gen(K.rng(seed)), b = P.b, m21 = cols(P.C, P.D, b, 'zero9'); if (m21 === null) continue; items++;
      const key = toB(fromB(P.C, b) - fromB(P.D, b), b);
      const V = { m21: m21, m21b: cols(P.C, P.D, b, 'zeroB'), m19: String(Number(P.C) - Number(P.D)), m22: cols(P.C, P.D, b, 'nodec'), m23: bm1(P.C, P.D, b) };
      const ids = Object.keys(V);
      for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) if (V[ids[i]] !== null && V[ids[i]] === V[ids[j]] && V[ids[i]] !== key) pairs[ids[i] + '=' + ids[j]] = (pairs[ids[i] + '=' + ids[j]] || 0) + 1;
    }
    ok('§6.3: on f10b (B6 differences that cross a 0), m23 adds no pair; the only pair is m21 = m21 in 253 items', items === 4293 && JSON.stringify(pairs) === '{"m21=m21b":253}', pairs); }

  if (fails.length) { fails.forEach((f) => console.log('§1: FAIL ' + f)); process.exitCode = 1; }
  else console.log('§1: ALL OK (' + n + ' checks)');
})();

(function () {
  /* ---------- part §2-3: §2 and §3 ---------- */
  /* Numbers of BRIEF_T4B02.md, section 2 (owner decisions) and section 3 (scope).
     Reads the archive only (generators, content and records). Rules of the players are re-implemented below,
     each with the players' file and line (main at 1819cbd, paths relative to matematik/app/). */
  const path = require('path');
  const fs = require('fs');
  const ARC = process.env.ARC_DIR || path.resolve(__dirname, '..', '..');
  const K = require(path.join(ARC, 'shared/generators/core.js'));
  const G = require(path.join(ARC, 'shared/generators/t4b02.js'));
  const text = (p) => arcRead(ARC, p);
  const CONTENT = text('src/tools/content_t4b02.py');
  const GENSRC = text('shared/generators/t4b02.js');
  const DEC = text('DECISIONS.md');

  let count = 0;
  const fails = [];
  function ok(label, cond, got) {
    count++;
    if (!cond) fails.push(label + (arguments.length > 2 ? ' (got ' + JSON.stringify(got) + ')' : ''));
  }
  const fromB = (s, b) => String(s).split('').reduce((v, d) => v * b + Number(d), 0);
  const toB = (v, b) => { if (v === 0) return '0'; let s = ''; while (v > 0) { s = (v % b) + s; v = Math.floor(v / b); } return s; };
  const pct = (a, b) => (100 * a / b).toFixed(1);
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };

  /* ---------- players' rules, re-implemented ---------- */
  // APP content/lib/mathlib.js:84-92 (parseNum)
  function parseNum(txt) {
    if (txt == null) return NaN;
    if (typeof txt === 'number') return txt;
    const s = String(txt).trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(',', '.');
    if (s === '') return NaN;
    const m = /^([+-]?\d*\.?\d+)\/([+-]?\d*\.?\d+)$/.exec(s);
    if (m) { const d = parseFloat(m[2]); return d === 0 ? NaN : parseFloat(m[1]) / d; }
    return /^[+-]?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
  }
  // APP content/lib/mathlib.js:111-128 (texToText) and :129 (textOf)
  function texToText(tex) {
    let s = String(tex);
    for (let i = 0; i < 4; i++) {
      s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, function (_, a, b) {
        const wrap = function (x) { return /^[-\w.]+$/.test(x) ? x : '(' + x + ')'; };
        return wrap(a) + '/' + wrap(b);
      });
      s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
    }
    const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
    s = s.replace(/\^\{([-0-9]+)\}/g, function (_, d) { return d.split('').map(function (c) { return sup[c]; }).join(''); });
    s = s.replace(/\^([0-9])/g, function (_, d) { return sup[d]; });
    s = s.replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\\square/g, '□').replace(/\\Rightarrow/g, '⇒').replace(/\\to/g, '→');
    s = s.replace(/\\times/g, '×').replace(/\\neq/g, '≠').replace(/\\pm/g, '±').replace(/\\le/g, '≤').replace(/\\ge/g, '≥')
      .replace(/\\cdot/g, '·').replace(/\\quad/g, '   ').replace(/\\[,;: ]/g, ' ').replace(/\\left|\\right/g, '');
    s = s.replace(/(^|[^\w])-/g, '$1−').replace(/ - /g, ' − ');
    return s;
  }
  function textOf(str) { return String(str).replace(/\$([^$]*)\$/g, function (_, m) { return texToText(m); }); }
  // APP tests/unit.test.cjs:564: misconception feedback holds no digit 3 to 9 and no two-digit number
  const feedbackPasses = (fb) => !/[3-9]|\d\d/.test(textOf(fb.ms) + textOf(fb.en));

  /* ---------- Q5: key lengths of the archive generators (seeds 1 to 3000, as ARC src/tests/test_generators.js:311-312) ---------- */
  const SEEDS = 3000;
  const M = {};
  G.order.forEach(function (id) {
    const s = G.specs[id];
    const m = { over: 0, overV: {}, vN: {}, maxLen: {}, overNotBinary: 0, overInt: 0, numBases: {}, pBases: {} };
    for (let seed = 1; seed <= SEEDS; seed++) {
      const P = s.gen(K.rng(seed));
      const v = P.v == null ? 0 : P.v;
      m.vN[v] = (m.vN[v] || 0) + 1;
      let over = false;
      s.fields.forEach(function (f) {
        const key = String(f.fn(P));
        const b = f.base ? f.base(P) : null;
        if (!/^\d+$/.test(key)) m.bad = key;
        if (!(f.id in m.maxLen) || key.length > m.maxLen[f.id]) m.maxLen[f.id] = key.length;
        if (key.length > 6) { over = true; if (b !== 2) m.overNotBinary++; }
        if (b != null) m.numBases[b] = true;
      });
      ['b', 'm', 'n', 'c'].forEach(function (k) { if (id !== 'b8' || k === 'b') if (typeof P[k] === 'number') { const t = (P.v == null ? '' : 'v' + P.v) + k; m.pBases[t] = m.pBases[t] || [99, 0]; m.pBases[t][0] = Math.min(m.pBases[t][0], P[k]); m.pBases[t][1] = Math.max(m.pBases[t][1], P[k]); } });
      if (over) { m.over++; m.overV[v] = (m.overV[v] || 0) + 1; }
    }
    M[id] = m;
    ok(id + ': every key is a whole number written in digits', m.bad === undefined, m.bad);
    ok(id + ': every key over 6 digits is a base-two numeral', m.overNotBinary === 0, m.overNotBinary);
  });
  ok('B1 never over 6 digits', M.b1.over === 0, M.b1.over);
  ok('B2 never over 6 digits', M.b2.over === 0, M.b2.over);
  ok('B8 never over 6 digits', M.b8.over === 0, M.b8.over);
  ok('B3: 313 of 3000 over 6 digits', M.b3.over === 313, M.b3.over);
  ok('B3: 10.4%', pct(M.b3.over, SEEDS) === '10.4', pct(M.b3.over, SEEDS));
  ok('B3: longest key 8 digits', M.b3.maxLen.num === 8, M.b3.maxLen);
  ok('B4: 262 of 3000 over 6 digits', M.b4.over === 262, M.b4.over);
  ok('B4: 8.7%', pct(M.b4.over, SEEDS) === '8.7', pct(M.b4.over, SEEDS));
  ok('B4: longest key 9 digits', M.b4.maxLen.num === 9, M.b4.maxLen);
  ok('B5: 1498 draws of v1 (base eight to base two)', M.b5.vN[1] === 1498, M.b5.vN);
  ok('B5: 820 over 6 digits, all in v1', M.b5.over === 820 && M.b5.overV[1] === 820, M.b5.overV);
  ok('B5 v1: 54.7%', pct(820, M.b5.vN[1]) === '54.7', pct(820, M.b5.vN[1]));
  ok('B5: 27.3% of all draws', pct(M.b5.over, SEEDS) === '27.3', pct(M.b5.over, SEEDS));
  ok('B5: longest key 9 digits (n1)', M.b5.maxLen.n1 === 9, M.b5.maxLen);
  ok('B5 v1: over half of the draws need more than 6 digits', 820 / M.b5.vN[1] > 0.5);
  ok('B6: 156 of 3000 over 6 digits', M.b6.over === 156, M.b6.over);
  ok('B6: 5.2%', pct(M.b6.over, SEEDS) === '5.2', pct(M.b6.over, SEEDS));
  ok('B6: longest sum 7 digits, longest difference 6', M.b6.maxLen.sum === 7 && M.b6.maxLen.diff === 6, M.b6.maxLen);
  ok('B7: 1502 draws of v1 (unknown digit)', M.b7.vN[1] === 1502, M.b7.vN);
  ok('B7: 170 over 6 digits, all in v1', M.b7.over === 170 && M.b7.overV[1] === 170, M.b7.overV);
  ok('B7 v1: 11.3%', pct(170, M.b7.vN[1]) === '11.3', pct(170, M.b7.vN[1]));
  ok('B7: 5.7% of all draws', pct(M.b7.over, SEEDS) === '5.7', pct(M.b7.over, SEEDS));
  ok('B7: longest key 10 digits (second)', M.b7.maxLen.second === 10, M.b7.maxLen);
  const longest = Math.max.apply(null, G.order.map((id) => Math.max.apply(null, Object.values(M[id].maxLen))));
  ok('longest key of all eight generators: 10 digits', longest === 10, longest);
  ok('6 base-two digits hold at most 63', fromB('111111', 2) === 63);
  ok('64 needs 7 base-two digits', toB(64, 2) === '1000000');
  ok('77 in base eight = 63 = 111111 in base two (6 digits)', fromB('77', 8) === 63 && toB(63, 2) === '111111');
  const PHONE_MIN = 320; // APP README.md:147-148, "320–390 px phone widths" (snapshot)
  ok('narrowest phone width the players are verified at: 320 px', PHONE_MIN === 320 && PHONE_MIN < 390);
  // the players' cap: APP js/core/widgets.js:118 stops a seventh digit (re-implemented)
  const typeKeys = (keys) => keys.split('').reduce((cur, k) => (cur.replace(/[^0-9]/g, '').length >= 6 ? cur : cur + k), '');
  ok('players keep 6 of 8 typed digits', typeKeys('10110110') === '101101', typeKeys('10110110'));

  /* ---------- section 3: bases drawn ---------- */
  const rng = (id, k) => M[id].pBases[k];
  const eq2 = (a, lo, hi) => a && a[0] === lo && a[1] === hi;
  ok('B1 base 2 to 9', eq2(rng('b1', 'b'), 2, 9), rng('b1', 'b'));
  ok('B2 base 2 to 9', eq2(rng('b2', 'b'), 2, 9), rng('b2', 'b'));
  ok('B3 base 2 to 9', eq2(rng('b3', 'b'), 2, 9), rng('b3', 'b'));
  ok('B4 bases 2 to 9', eq2(rng('b4', 'm'), 2, 9) && eq2(rng('b4', 'n'), 2, 9), [rng('b4', 'm'), rng('b4', 'n')]);
  ok('B5 numeral bases 2, 4 and 8 only', Object.keys(M.b5.numBases).sort().join(',') === '2,4,8', Object.keys(M.b5.numBases));
  ok('B6 base 2 to 9', eq2(rng('b6', 'b'), 2, 9), rng('b6', 'b'));
  ok('B7 v1 base 3 to 9, second base 2 to 9', eq2(rng('b7', 'v1b'), 3, 9) && eq2(rng('b7', 'v1c'), 2, 9), [rng('b7', 'v1b'), rng('b7', 'v1c')]);
  ok('B7 v2 unknown base 4 to 9', eq2(rng('b7', 'v2n'), 4, 9), rng('b7', 'v2n'));
  ok('B8 base 3 to 9', eq2(rng('b8', 'b'), 3, 9), rng('b8', 'b'));
  const allNumBases = {};
  G.order.forEach((id) => Object.keys(M[id].numBases).forEach((b) => { allNumBases[b] = true; }));
  ok('answer fields use bases 2 to 9, and 10 for values', Object.keys(allNumBases).map(Number).sort((a, b) => a - b).join(',') === '2,3,4,5,6,7,8,9,10', Object.keys(allNumBases));
  ok('B4 leaves out the pairs of B5 and the pair 3 and 9', /var B5PAIRS = \["24", "28", "48", "39"\];/.test(GENSRC));
  let b4pair = 0;
  for (let seed = 1; seed <= SEEDS; seed++) {
    const P = G.specs.b4.gen(K.rng(seed));
    const pr = Math.min(P.m, P.n) + '' + Math.max(P.m, P.n);
    if (['24', '28', '48', '39'].indexOf(pr) >= 0 || P.m === P.n) b4pair++;
  }
  ok('B4 draws none of the pairs 2-4, 2-8, 4-8, 3-9', b4pair === 0, b4pair);
  ok('archive scope: bases 2 to 10, no letters, whole numbers', /Scope: the bases from 2 to 10 \(no letters as digits\), whole\s*\n?\s*numbers only/.test(CONTENT));
  ok('archive: a shortcut only when one base is a power of the other', CONTENT.includes('A shortcut exists only when one base is a power of the other'));

  /* ---------- section 3: TP per Part B generator and SP ---------- */
  const TP = { b1: 2, b2: 3, b3: 3, b4: 3, b5: 3, b6: 3, b7: 4, b8: 5 };
  Object.keys(TP).forEach((id) => ok(id + ' TP ' + TP[id], G.specs[id].tp === TP[id], G.specs[id].tp));
  const SPOF = { b1: '2.1.1', b2: '2.1.1', b3: '2.1.2', b4: '2.1.2', b5: '2.1.2', b6: '2.1.3', b7: '2.1.4', b8: '2.1.4' };
  Object.keys(SPOF).forEach((id) => ok(id + ' SP ' + SPOF[id], G.specs[id].sp === SPOF[id], G.specs[id].sp));
  ok('archive can-do comment names the same levels', CONTENT.includes('(B1 TP2, B2 to B6 TP3, B7 TP4, B8 TP5)'));
  ok('archive can-do list has six levels', (CONTENT.match(/^\s+\(TP\(\d\) \+ /gm) || []).length === 6);
  ok('archive DSKP list has four SPs', ['2.1.1', '2.1.2', '2.1.3', '2.1.4'].every((sp) => CONTENT.includes('("' + sp + '", "')));
  const outcomes = CONTENT.slice(CONTENT.indexOf('OUTCOMES = ['), CONTENT.indexOf(']', CONTENT.indexOf('OUTCOMES = [') + 13));
  ok('archive outcomes: six', (outcomes.match(/^\s+\(f?"/gm) || []).length === 6, (outcomes.match(/^\s+\(f?"/gm) || []).length);
  const DESIGN = text('DESIGN.md').split('\n');
  ok('archive DSKP codes from the public DSKP, wording a paraphrase marked unverified (ARC DESIGN.md:142-144)', /codes are from the public DSKP[\s\S]*paraphrase[\s\S]*marked "unverified"/.test(DESIGN.slice(141, 144).join('\n')));
  const SHORT = ['numerals in base b from the collection process; place value, digit value and number value', 'conversion through base ten, and by grouping digits between bases two, four and eight', 'addition and subtraction in the same base, in column form', 'problems with an unknown digit or base, comparison and packing'];
  const MAPL = CONTENT.split('\n').slice(229, 233);
  ok('section 3 table: four short forms in the brief\'s words, none the archive map\'s wording (ARC src/tools/content_t4b02.py:230-233)', SHORT.length === 4 && MAPL.length === 4 && MAPL.every((l, i) => l.indexOf('("2.1.' + (i + 1) + '", "') >= 0 && l.toLowerCase().indexOf(SHORT[i].toLowerCase()) < 0));

  /* ---------- section 3: the map SP, card, skills, families, papers ---------- */
  const MAP = {
    '2.1.1': { card: 'k1', skills: { s01: ['f01a', 'f01b'], s02: ['f02'], s03: ['f03'], s04: ['f04'] } },
    '2.1.2': { card: 'k2', skills: { s05: ['f05'], s06: ['f06'], s07: ['f07a', 'f07b'], s08: ['f08'] } },
    '2.1.3': { card: 'k3', skills: { s09: ['f09'], s10: ['f10a', 'f10b', 'f10c'] } },
    '2.1.4': { card: 'k4', skills: { s11: ['f11a', 'f11b'], s12: ['f12'], s13: ['f13'] } }
  };
  const P2 = ['f03', 'f06', 'f10c', 'f11a', 'f11b', 'f13'];
  const NO_P1 = ['f10c', 'f11a'];
  const sps = Object.keys(MAP);
  const skills = [].concat.apply([], sps.map((sp) => Object.keys(MAP[sp].skills)));
  const fams = [].concat.apply([], sps.map((sp) => [].concat.apply([], Object.values(MAP[sp].skills))));
  ok('4 SPs and 4 cards', sps.length === 4 && new Set(sps.map((sp) => MAP[sp].card)).size === 4);
  ok('13 skills s01 to s13', skills.length === 13 && skills.join(',') === Array.from({ length: 13 }, (_, i) => 's' + String(i + 1).padStart(2, '0')).join(','), skills);
  ok('18 families, each once', fams.length === 18 && new Set(fams).size === 18, fams.length);
  ok('16 families with Paper 1 items', fams.filter((f) => NO_P1.indexOf(f) < 0).length === 16);
  ok('6 families with Paper 2 items', P2.length === 6 && P2.every((f) => fams.indexOf(f) >= 0));
  const perSP = sps.map((sp) => { const fs2 = [].concat.apply([], Object.values(MAP[sp].skills)); return [fs2.length, fs2.filter((f) => NO_P1.indexOf(f) < 0).length, fs2.filter((f) => P2.indexOf(f) >= 0).length].join('/'); });
  const perCard = sps.map((sp) => Object.keys(MAP[sp].skills).length);
  ok('skills per card 4, 4, 2, 3', perCard.join(',') === '4,4,2,3', perCard);
  ok('per SP families/P1/P2: 5/5/1, 5/5/1, 4/3/1, 4/3/3', perSP.join(' ') === '5/5/1 5/5/1 4/3/1 4/3/3', perSP);

  /* ---------- Q7 and section 3: time ---------- */
  const mins = JSON.parse(CONTENT.match(/"minutes": (\{[^}]*\})/)[1]);
  const minList = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6'].map((k) => mins[k]);
  ok('notes reading times 6, 7, 7, 6, 9, 8', minList.join(',') === '6,7,7,6,9,8', minList);
  ok('notes reading times sum to 43', minList.reduce((a, b) => a + b, 0) === 43);
  const plan = CONTENT.match(/one lesson of about 65 minutes: slides 1-5 \((\d+)\), the Explorer \((\d+)\), slides 6-8 \((\d+)\), B1 and B3 \((\d+), then (\d+) to discuss\),\s*\n# the exit question \((\d+)\)/);
  ok('archive in-class plan found', !!plan);
  ok('archive in-class plan parts 20, 10, 15, 10, 5, 5', plan && plan.slice(1).join(',') === '20,10,15,10,5,5', plan && plan.slice(1));
  ok('archive in-class plan sums to 65 minutes', plan && plan.slice(1).map(Number).reduce((a, b) => a + b, 0) === 65, plan && plan.slice(1));
  ok('archive record: about 65 minutes', DEC.includes('about 65 minutes'));
  ok('archive class plan: slides 1 to 8, then slides 9 to 11 next lesson', CONTENT.includes('("Slides 1–5 on the projector: the collection process') && CONTENT.includes('("Slides 6–8: repeated division, place values and grouping in threes.') && CONTENT.includes('Slides 9–11 (addition, subtraction, an unknown digit or base)'));
  // APP tests/unit.test.cjs:287 (snapshot of the segment list)
  const SEG = ['ulang:0-8', 'ajar:8-20', 'latih:20-35', 'semak:35-40'];
  const durs = SEG.map((g) => { const m = /:(\d+)-(\d+)$/.exec(g); return m[2] - m[1]; });
  ok('segments 8, 12, 15, 5', durs.join(',') === '8,12,15,5', durs);
  ok('a lesson is 40 minutes', durs.reduce((a, b) => a + b, 0) === 40);
  const LESSONS = { k1: 2, k2: 2, k3: 1, k4: 2 };
  const nL = Object.values(LESSONS).reduce((a, b) => a + b, 0);
  ok('seven lessons', nL === 7, nL);
  ok('7 x 40 = 280 minutes', nL * 40 === 280);
  const T4B01 = { k1: 1, k2: 1, k3: 2, k4: 2 }; // APP content/packs.js:6, t4b01 cards[].plans (snapshot); APP tests/unit.test.cjs:306 fixes 6
  ok('t4b01 has six lessons', Object.values(T4B01).reduce((a, b) => a + b, 0) === 6);
  ok('13 skills over 7 lessons: under two a lesson', 13 / 7 < 2 && 13 / 7 > 1.8);
  ok('ajar is 12 minutes; 43 minutes of notes need over 3 lessons of ajar', durs[1] === 12 && 43 / 12 > 3 && 43 / 12 < 4);

  /* ---------- Q3: refusal before marking ---------- */
  // ARC shared/course.js:407-409 and :412, :415 (re-implemented): digits not less than the base, listed with "and"/"dan"
  function bigDigits(typed, b) { const big = []; typed.split('').forEach((d) => { if (+d >= b && big.indexOf(+d) < 0) big.push(+d); }); return big.sort(); }
  const andList = (a, w) => (a.length === 1 ? String(a[0]) : a.slice(0, -1).join(', ') + ' ' + w + ' ' + a[a.length - 1]);
  function refusal(typed, b) {
    const big = bigDigits(typed, b);
    if (!big.length) return null;
    return { ms: andList(big, 'dan') + ' bukan digit dalam asas ' + b + '.', en: andList(big, 'and') + (big.length === 1 ? ' is not a digit' : ' are not digits') + ' of base ' + b + '.' };
  }
  const r1 = refusal('1021', 2), r2 = refusal('1789', 8);
  ok('1021 in base two: 2 is refused', r1 && r1.ms === '2 bukan digit dalam asas 2.' && r1.en === '2 is not a digit of base 2.', r1);
  ok('1789 in base eight: 8 and 9 are refused', r2 && r2.ms === '8 dan 9 bukan digit dalam asas 8.' && r2.en === '8 and 9 are not digits of base 8.', r2);
  ok('1011 in base two passes', refusal('1011', 2) === null);
  ok('archive wording of the refusal', GENSRC.length > 0 && text('shared/course.js').includes('" bukan digit dalam asas " + m.b + "."') && text('shared/course.js').includes('" are not digits"'));
  ok('archive counts a refused Check as an attempt', /ST\.ex\.att\[id\] = \(ST\.ex\.att\[id\] \|\| 0\) \+ 1;/.test(text('shared/course.js')));
  ok('players read 01011 as 1011', parseNum('01011') === 1011);
  ok('players read 1021 as the number 1021 (no refusal)', parseNum('1021') === 1021);

  /* ---------- Q4: spoken numerals ---------- */
  ok('archive WORD table, bases 2 to 10', /WORD = \{2: \("two", "dua"\), 3: \("three", "tiga"\), 4: \("four", "empat"\), 5: \("five", "lima"\), 6: \("six", "enam"\),\s*7: \("seven", "tujuh"\), 8: \("eight", "lapan"\), 9: \("nine", "sembilan"\), 10: \("ten", "sepuluh"\)\}/.test(CONTENT));
  const WORD = { 2: ['two', 'dua'], 3: ['three', 'tiga'], 4: ['four', 'empat'], 5: ['five', 'lima'], 6: ['six', 'enam'], 7: ['seven', 'tujuh'], 8: ['eight', 'lapan'], 9: ['nine', 'sembilan'], 10: ['ten', 'sepuluh'] };
  const say = (d, b) => ({ ms: d.split('').join(' ') + ' asas ' + WORD[b][1], en: d.split('').join(' ') + ' base ' + WORD[b][0] }); // ARC src/tools/content_t4b02.py:90-94
  ok('say 1011 in base two', say('1011', 2).ms === '1 0 1 1 asas dua' && say('1011', 2).en === '1 0 1 1 base two');
  ok('archive example 402 in base five', CONTENT.includes('say("402", 5) -> ("4 0 2 base five", "4 0 2 asas lima")') && say('402', 5).en === '4 0 2 base five');
  ok('archive record reads 1 0 1 5 base six', DEC.includes('"1 0 1 5 base six"') && say('1015', 6).en === '1 0 1 5 base six');
  ok('archive record: a reader said 10156 for 1015 base six', DEC.includes('said "10156" for 1015'));
  ok('players read 1011_{2} as it is written', texToText('1011_{2}') === '1011_{2}', texToText('1011_{2}'));
  ok('1011 read as a base-ten number is one thousand and eleven (seribu sebelas)', 1000 + 11 === 1011);

  /* ---------- Q9: the unknown base needs factorising with a not 1 ---------- */
  let v2 = 0, keepA = 0;
  for (let seed = 1; seed <= SEEDS; seed++) {
    const P = G.specs.b7.gen(K.rng(seed));
    if (P.v !== 2) continue;
    v2++;
    const d = P.s.split('').map(Number), a2 = d[0], a1 = d[1], a0 = d[2], V = fromB(P.s, P.n);
    const g = gcd(gcd(a2, a1), V - a0); // ARC shared/generators/t4b02.js:477-480
    if (a2 / g > 1) keepA++;
  }
  ok('B7 v2: 1498 draws', v2 === 1498, v2);
  ok('B7 v2: 909 keep a leading coefficient over 1 after the common factor (60.7%)', keepA === 909 && pct(keepA, v2) === '60.7', [keepA, pct(keepA, v2)]);
  ok('213 in base n = 58 gives n = 5', fromB('213', 5) === 58 && 2 * 25 + 5 + 3 === 58);
  ok('2n^2 + n - 55 = (2n + 11)(n - 5)', [-3, 0, 1, 5, 7].every((n) => 2 * n * n + n - 55 === (2 * n + 11) * (n - 5)));
  ok('the other root -11/2 is not a whole number', !Number.isInteger(-11 / 2) && 2 * (-11 / 2) + 11 === 0);
  ok('2, 1 and 55 share no factor', gcd(gcd(2, 1), 55) === 1);

  /* ---------- Q10: the feedback rule ---------- */
  const NEW = {
    m01: { ms: 'Asas $b$ menggunakan $b$ digit, iaitu dari 0 hingga $b - 1$; digit $b$ sendiri tidak pernah digunakan, kerana nombor $b$ ditulis dengan digit 1 diikuti digit 0.', en: 'Base $b$ uses the $b$ digits from 0 to $b - 1$; the digit $b$ itself is never used, because the number $b$ is written as the digit 1 followed by the digit 0.' },
    m16: { ms: 'Setiap digit asas lapan menjadi tepat tiga digit asas dua, termasuk sifar di hadapannya. Hanya sifar di bahagian paling hadapan seluruh nombor itu boleh digugurkan.', en: 'Each base-eight digit becomes exactly three base-two digits, zeros in front included. Only the zeros at the very front of the whole number may be dropped.' },
    m17: { ms: 'Setiap kumpulan memberi satu digit asas baharu, dan kumpulan itu kekal dalam tertib asalnya: kumpulan paling kanan memberi digit sa.', en: 'Each group gives one digit of the new base, and the groups keep their order: the group on the far right gives the ones digit.' },
    m18: { ms: 'Saiz kumpulan mengikut kuasa: lapan ialah dua kuasa tiga, maka kumpulkan tiga-tiga digit; empat ialah dua kuasa dua, maka kumpulkan dua-dua digit. Mulakan dari kanan.', en: 'The group size follows the power: eight is two to the power three, so group the digits in threes; four is two squared, so group them in twos. Start from the right.' },
    m21: { ms: 'Merentasi digit 0, setiap 0 menerima $b$, memberi 1 ke kanan dan tinggal $b - 1$, bukan sembilan seperti dalam asas sepuluh.', en: 'Across a 0, each 0 gets $b$, passes 1 on and keeps $b - 1$, not nine as in base ten.' }
  };
  Object.keys(NEW).forEach((id) => ok(id + ': rewritten feedback passes the rule', feedbackPasses(NEW[id]), textOf(NEW[id].en)));
  const m16old = GENSRC.match(/bi\("(Keep three digits in every group[^"]*)",\s*"(Kekalkan tiga digit[^"]*)"\)/);
  ok('archive m16 wording found', !!m16old);
  ok('archive m16 wording fails the rule (001, 010)', m16old && !feedbackPasses({ en: m16old[1], ms: m16old[2] }) && m16old[1].includes('1 is written 001 and 2 is written 010'));
  const m21old = { en: 'Across a 0, the 0 becomes 5 and then 4 in base five, not 9 as in base ten.', ms: 'Merentasi digit 0, digit 0 itu menjadi 5 dan kemudian 4 dalam asas lima, bukan 9 seperti dalam asas sepuluh.' };
  ok('archive m21 wording found', CONTENT.includes(m21old.en) && CONTENT.includes(m21old.ms));
  ok('archive m21 wording fails the rule', !feedbackPasses(m21old));
  ok('a superscript power passes the rule', feedbackPasses({ ms: '$2^{3}$', en: '$2^{3}$' }) && !feedbackPasses({ ms: '$1011_{2}$', en: '' }));

  /* ---------- Q11: marks of the packing problem ---------- */
  const e4 = CONTENT.slice(CONTENT.indexOf('e4 = ('), CONTENT.indexOf('return [("x1"'));
  const steps = (e4.match(/XSTEP\(\d, "[^"]*", "[^"]*", "([PKN]\d(?: [PKN]\d)*)"/g) || []).map((s) => s.match(/"([PKN]\d(?: [PKN]\d)*)"$/)[1]);
  ok('Example 4 steps: P1 N1, K1 N1, K1 N1', steps.join(' | ') === 'P1 N1 | K1 N1 | K1 N1', steps);
  const partMarks = steps.map((s) => s.split(' ').reduce((a, c) => a + Number(c.slice(1)), 0));
  ok('Example 4 parts 2, 2, 2', partMarks.join(',') === '2,2,2', partMarks);
  ok('Example 4 total 6', partMarks.reduce((a, b) => a + b, 0) === 6);
  const scheme = e4.slice(e4.indexOf('SCHEME(['));
  const schemeMarks = (scheme.match(/"[PKN](\d)"\)/g) || []).map((s) => Number(s.match(/(\d)/)[1]));
  ok('Example 4 scheme: six marks of 1, total argument 6', schemeMarks.length === 6 && schemeMarks.reduce((a, b) => a + b, 0) === 6 && /\], 6\) \+ "<\/div>"\)/.test(scheme), schemeMarks);
  ok('B8 carries 5 marks', G.specs.b8.marks === 5, G.specs.b8.marks);
  ok('Example 4 numbers: 2305 base six = 545, + 105 = 650 = 3002 base six', fromB('2305', 6) === 545 && 545 + 105 === 650 && toB(650, 6) === '3002' && toB(105, 6) === '253');

  /* ---------- Q12: pronouns in the players' Malay (snapshot of main at 1819cbd) ---------- */
  const KAMU = {
    'js/murid.js': ['teka.yes', 'card.picked', 'lat.intro', 'lat.mix.note', 'me.code.note', 'me.teacher.note', 'me.data', 'contoh.good', 'contoh.turn', 'spm2.claim', 'spm2.tick', 'spm2.total', 'semak.intro', 'beri.good', 'apa.ok', 'rehat.items', 'rehat.noitems', 'me.cikgu', 'tq.wait', 'tq.hello', 'tq.lock', 'tq.lock.why', 'tq.found', 'tq.none', 'tq.label', 'tq.note', 'guide.bab', 'guide.latih', 'guide.saya'],
    'js/kelas.js': ['k.conf', 'p.stem1', 'p.stem2'],
    'js/cetak.js': ['c.conf'],
    'js/core/explorer.js': ['ex.predict', 'ex.pred.was']
  };
  const CITED = { 'js/murid.js:37': 'Tekaan kamu tepat.', 'js/murid.js:124': 'Markah kamu: {a} daripada {b}', 'js/kelas.js:83': 'Seberapa yakin kamu dengan kad hari ini?', 'js/core/explorer.js:19': 'Ramal dahulu: nilai yang mana akan kamu ubah?' };
  const PACK_KAMU = ['Bagaimanakah kamu tahu $\\frac{2}{x}$ bukan sebutan dengan kuasa nombor bulat?', 'Bagaimanakah kamu menyemak punca yang kamu dapat?'];
  const nUI = Object.values(KAMU).reduce((a, l) => a + l.length, 0);
  ok('interface strings with kamu: 29 + 3 + 1 + 2 = 35', nUI === 35 && KAMU['js/murid.js'].length === 29 && KAMU['js/kelas.js'].length === 3, nUI);
  ok('cited strings use kamu', Object.values(CITED).every((s) => /\bkamu\b/.test(s)));
  ok('two t4b01 pack strings use kamu', PACK_KAMU.length === 2 && PACK_KAMU.every((s) => /\bkamu\b/.test(s)));
  ok('37 strings in all', nUI + PACK_KAMU.length === 37);
  const ANDA_LINES = [777, 1240, 1765]; // APP content/t4-b01/families.js, Paper 2 instructions
  ok('three t4b01 item strings use anda', ANDA_LINES.length === 3);
  ok('archive register: anda', /\*anda\*/.test(DEC));
  ok('archive records the owner\'s Malay style rule: formal-neutral, anda (ARC DECISIONS.md:65-66; ARC AI_USAGE.md:27)', /Register: formal-neutral, \*anda\*/.test(DEC.split('\n').slice(64, 66).join('\n')) && /against the owner's Malay style rules[\s\S]*\*anda \/ saya \/ kita\*/.test(text('AI_USAGE.md').split('\n')[26]));

  /* ---------- Q13: a numeral minus its reverse ---------- */
  ok('312 base five = 82', fromB('312', 5) === 82);
  ok('213 base five = 58', fromB('213', 5) === 58);
  ok('82 - 58 = 24 = 44 base five', 82 - 58 === 24 && toB(24, 5) === '44' && fromB('44', 5) === 4 * 5 + 4);
  ok('24 = 4 x 6 = (3 - 2)(25 - 1)', 24 === 4 * 6 && (3 - 2) * (25 - 1) === 24);
  ok('5 = 4 + 1 and 25 = 24 + 1', 5 - 1 === 4 && 25 - 1 === 24 && 24 % 4 === 0);
  // column subtraction in base b, regrouping by the base (as card k3 teaches)
  function colSub(x, y, b) {
    const a = x.split('').reverse().map(Number), c = y.padStart(x.length, '0').split('').reverse().map(Number), out = [];
    let borrow = 0;
    for (let i = 0; i < a.length; i++) { let d = a[i] - borrow - c[i]; borrow = 0; if (d < 0) { d += b; borrow = 1; } out.push(d); }
    return out.reverse().join('').replace(/^0+(?=\d)/, '');
  }
  ok('column form: 312 - 213 in base five = 44', colSub('312', '213', 5) === '44');
  ok('column form agrees with base ten', fromB(colSub('312', '213', 5), 5) === 24);
  let tried = 0, held = 0;
  for (let b = 3; b <= 9; b++) {
    for (let len = 2; len <= 4; len++) {
      const total = Math.pow(b - 1, len);
      for (let i = 0; i < total; i++) {
        let s = '', t = i;
        for (let j = 0; j < len; j++) { s += String(1 + (t % (b - 1))); t = Math.floor(t / (b - 1)); }
        const r = s.split('').reverse().join('');
        tried++;
        if (Math.abs(fromB(s, b) - fromB(r, b)) % (b - 1) === 0) held++;
      }
    }
  }
  ok('numeral minus reverse is a multiple of b - 1 (bases 3 to 9, 2 to 4 digits, no 0)', tried > 0 && held === tried, [held, tried]);
  ok('archive q7: 31 - 13 in base five = 16 - 8 = 8 = 4 x 2', fromB('31', 5) === 16 && fromB('13', 5) === 8 && 16 - 8 === 4 * 2);
  ok('archive q7 options 9, 5, 4, 6, key 4', CONTENT.includes('[("a", "9", "9"), ("b", "5", "5"), ("c", "4", "4"), ("d", "6", "6")], "c"') && /QC\("q7", f"\{TP\(6\)\}/.test(CONTENT));

  /* ---------- Q6: figure kinds and the Explorer ---------- */
  const FIGS = text('src/figs/figs_t4b02.py');
  const kinds = ['collect', 'blocks', 'placechart', 'ladder', 'group3', 'carry'].filter((k) => new RegExp('^def ' + k + '\\(\\):', 'm').test(FIGS));
  ok('archive draws six figure kinds', kinds.length === 6, kinds);
  ok('five kinds proposed', ['collect', 'placechart', 'ladder', 'group3', 'carry'].every((k) => kinds.indexOf(k) >= 0));
  const LAB = text('src/labs/bases.html');
  ok('archive Explorer has three tabs', (LAB.match(/<button type="button" class="tab" role="tab"/g) || []).length === 3);
  ok('six parked Explorer tasks x1 to x6', ['x1', 'x2', 'x3', 'x4', 'x5', 'x6'].length === 6);

  /* ---------- Q8: prerequisite checks ---------- */
  const PRE_T4B01 = ['pre.f1b01.integers', 'pre.f1b03.squares', 'pre.f1b05.terms', 'pre.f1b06.linear', 'pre.f1b10.area', 'pre.f2b02.expand', 'pre.f2b02.factorise', 'pre.f2b07.coords']; // APP content/packs.js:6 (snapshot)
  const PRE_T4B02 = ['pre.f1b06.linear', 'pre.f2b02.factorise', 'pre.f0b00.placevalue', 'pre.f0b00.divide', 'pre.f0b00.columns', 'pre.f3b01.indices'];
  ok('t4b01 has 8 checks', PRE_T4B01.length === 8);
  ok('Chapter 2 needs 6 checks: 2 reused, 4 new', PRE_T4B02.length === 6 && PRE_T4B02.filter((c) => PRE_T4B01.indexOf(c) >= 0).length === 2);
  ok('3 checks from primary school', PRE_T4B02.filter((c) => /^pre\.f0b00\./.test(c)).length === 3);
  ok('one shared list would hold 12 checks', new Set(PRE_T4B01.concat(PRE_T4B02)).size === 12);
  ok('a Chapter 1 pupil would need 4 more checks', new Set(PRE_T4B01.concat(PRE_T4B02)).size - PRE_T4B01.length === 4);
  ok('one check from Form 3', PRE_T4B02.filter((c) => /^pre\.f3b/.test(c)).length === 1);

  /* ---------- end ---------- */
  if (fails.length) { fails.forEach((f) => console.log('§2-3: FAIL ' + f)); console.log('§2-3: ' + fails.length + ' of ' + count + ' checks failed'); process.exitCode = 1; }
  else console.log('§2-3: ALL OK (' + count + ' checks)');
})();

(function () {
  /* ---------- part §4: §4 ---------- */
  /* Numbers of BRIEF_T4B02.md, section 4 (the pack t4b02).
     Reads the archive only (its generators, content and records), with Node built-ins. The players' rules that the
     section relies on are re-implemented below, each with the players' file and line (main at 1819cbd, paths
     relative to matematik/app/); the constants of t4b01 are written in as data, with the players' line they come
     from. Every number that section 4 writes is asserted here. */
  const path = require('path');
  const fs = require('fs');
  const ARC = process.env.ARC_DIR || path.resolve(__dirname, '..', '..');
  const K = require(path.join(ARC, 'shared/generators/core.js'));
  const G = require(path.join(ARC, 'shared/generators/t4b02.js'));
  const lines = {};
  const textOf = (p) => (lines[p] = lines[p] || arcRead(ARC, p).split('\n'));

  let count = 0;
  const fails = [];
  function ok(label, cond, got) {
    count++;
    if (!cond) fails.push(label + (arguments.length > 2 ? ' (got ' + JSON.stringify(got) + ')' : ''));
  }
  const eq = (label, got, want) => ok(label, JSON.stringify(got) === JSON.stringify(want), got);

  /* ---------- 1. the design of section 4, as data ----------
     families: skill, rungs, marks, solution lines, variants, figure, asks, R3b parts [part, marks, mark lines]
     skills: SP, card, families, prerequisite checks, cross-chapter prerequisites (N1), TP, secure format and streak
     cards: hook (options, key), Kenal checks (figure, families taught, options, key, misconception per option, o =
     the option values checked below) and the seven lesson plans; an item is [family, rung or V:variant, n, s, e]
     (s = simple, e = explain) */
  const D = {
    families: {
      "f01a": {"skill":"s01","rungs":["R0","R2","R3a"],"marks":1,"lines":1,"variants":[],"figure":null,"asks":false,"parts":[]},
      "f01b": {"skill":"s01","rungs":["R0","R2","R3a"],"marks":1,"lines":1,"variants":[],"figure":null,"asks":false,"parts":[]},
      "f02": {"skill":"s02","rungs":["R0","R1","R2","R3a"],"marks":3,"lines":4,"variants":["cari-silap"],"figure":"placechart","asks":false,"parts":[]},
      "f03": {"skill":"s03","rungs":["R0","R1","R2","R3a","R3b"],"marks":5,"lines":5,"variants":["cari-silap","skrip-belum-lengkap"],"figure":"placechart","asks":false,"parts":[["a",1,"P1"],["b",2,"K1 N1"],["c",2,"K1 N1"]]},
      "f04": {"skill":"s04","rungs":["R0","R1","R2","R3a"],"marks":3,"lines":5,"variants":["cari-silap"],"figure":null,"asks":false,"parts":[]},
      "f05": {"skill":"s05","rungs":["R0","R1","R2","R3a"],"marks":3,"lines":2,"variants":["cari-silap"],"figure":"ladder","asks":false,"parts":[]},
      "f06": {"skill":"s06","rungs":["R0","R1","R2","R3a","R3b"],"marks":3,"lines":4,"variants":["cari-silap","skrip-belum-lengkap"],"figure":null,"asks":false,"parts":[["a",2,"K1 N1"],["b",1,"N1"]]},
      "f07a": {"skill":"s07","rungs":["R0","R1","R2","R3a"],"marks":4,"lines":4,"variants":["cari-silap"],"figure":"groups","asks":false,"parts":[]},
      "f07b": {"skill":"s07","rungs":["R0","R1","R2","R3a"],"marks":4,"lines":4,"variants":["cari-silap"],"figure":null,"asks":false,"parts":[]},
      "f08": {"skill":"s08","rungs":["R0","R2","R3a"],"marks":1,"lines":2,"variants":[],"figure":null,"asks":false,"parts":[]},
      "f09": {"skill":"s09","rungs":["R0","R1","R2","R3a"],"marks":2,"lines":6.50,"variants":["cari-silap"],"figure":"column","asks":false,"parts":[]},
      "f10a": {"skill":"s10","rungs":["R0","R1","R2","R3a"],"marks":2,"lines":6.04,"variants":["cari-silap"],"figure":null,"asks":false,"parts":[]},
      "f10b": {"skill":"s10","rungs":["R0","R1","R2","R3a"],"marks":2,"lines":6.09,"variants":["cari-silap"],"figure":null,"asks":false,"parts":[]},
      "f10c": {"skill":"s10","rungs":["R0","R3b"],"marks":4,"lines":5,"variants":["skrip-belum-lengkap"],"figure":null,"asks":false,"parts":[["a",2,"K1 N1"],["b",2,"K1 N1"]]},
      "f11a": {"skill":"s11","rungs":["R0","R1","R2","R3b"],"marks":5,"lines":5,"variants":["cari-silap","skrip-belum-lengkap"],"figure":null,"asks":false,"parts":[["a",3,"K1 K1 N1"],["b",2,"K1 N1"]]},
      "f11b": {"skill":"s11","rungs":["R0","R1","R2","R3a","R3b"],"marks":5,"lines":6,"variants":["cari-silap","skrip-belum-lengkap"],"figure":null,"asks":false,"parts":[["a",3,"K1 K1 N1"],["b",2,"K1 N1"]]},
      "f12": {"skill":"s12","rungs":["R0","R2","R3a"],"marks":1,"lines":4,"variants":[],"figure":null,"asks":false,"parts":[]},
      "f13": {"skill":"s13","rungs":["R0","R1","R2","R3a","R3b"],"marks":6,"lines":6,"variants":["cari-silap","skrip-belum-lengkap","apa-diminta"],"figure":null,"asks":true,"parts":[["a",2,"P1 N1"],["b",2,"K1 N1"],["c",2,"K1 N1"]]}
    },
    skills: {
      "s01": {"sp":["2.1.1"],"card":"k1","families":["f01a","f01b"],"prereqs":["pre.f0b00.placevalue"],"cross":[],"tp":[1],"format":"choice","streak":5,"confusable":[]},
      "s02": {"sp":["2.1.1"],"card":"k1","families":["f02"],"prereqs":["pre.f0b00.placevalue","pre.f3b01.indices"],"cross":[],"tp":[2],"format":"constructed","streak":3,"confusable":["s03"]},
      "s03": {"sp":["2.1.1"],"card":"k1","families":["f03"],"prereqs":["pre.f3b01.indices"],"cross":[],"tp":[2],"format":"constructed","streak":3,"confusable":["s02"]},
      "s04": {"sp":["2.1.1"],"card":"k1","families":["f04"],"prereqs":["pre.f3b01.indices"],"cross":[],"tp":[3],"format":"constructed","streak":3,"confusable":[]},
      "s05": {"sp":["2.1.2"],"card":"k2","families":["f05"],"prereqs":["pre.f0b00.divide"],"cross":[],"tp":[3],"format":"constructed","streak":3,"confusable":["s06"]},
      "s06": {"sp":["2.1.2"],"card":"k2","families":["f06"],"prereqs":["pre.f0b00.divide","pre.f3b01.indices"],"cross":[],"tp":[3],"format":"constructed","streak":3,"confusable":["s05"]},
      "s07": {"sp":["2.1.2"],"card":"k2","families":["f07a","f07b"],"prereqs":["pre.f3b01.indices"],"cross":[],"tp":[3],"format":"constructed","streak":3,"confusable":["s08"]},
      "s08": {"sp":["2.1.2"],"card":"k2","families":["f08"],"prereqs":["pre.f3b01.indices"],"cross":[],"tp":[3],"format":"choice","streak":5,"confusable":["s07"]},
      "s09": {"sp":["2.1.3"],"card":"k3","families":["f09"],"prereqs":["pre.f0b00.columns"],"cross":[],"tp":[3],"format":"constructed","streak":3,"confusable":["s10"]},
      "s10": {"sp":["2.1.3"],"card":"k3","families":["f10a","f10b","f10c"],"prereqs":["pre.f0b00.columns"],"cross":[],"tp":[3],"format":"constructed","streak":3,"confusable":["s09"]},
      "s11": {"sp":["2.1.4"],"card":"k4","families":["f11a","f11b"],"prereqs":["pre.f1b06.linear","pre.f2b02.factorise"],"cross":["t4b01.s09"],"tp":[4],"format":"constructed","streak":3,"confusable":[]},
      "s12": {"sp":["2.1.2","2.1.4"],"card":"k4","families":["f12"],"prereqs":["pre.f3b01.indices"],"cross":[],"tp":[3,4],"format":"choice","streak":5,"confusable":[]},
      "s13": {"sp":["2.1.4"],"card":"k4","families":["f13"],"prereqs":["pre.f0b00.divide","pre.f3b01.indices"],"cross":[],"tp":[5],"format":"constructed","streak":3,"confusable":[]}
    },
    cards: [
      { "id":"k1","sp":["2.1.1"],"skills":["s01","s02","s03","s04"],"lessons":2,"explore":["x1","x2"],"hook":{"n":4,"ans":1},
        kenal: [
          {"figure":"collect","teaches":["f01a"],"n":3,"ans":1,"mis":[["m01"],[],["m01"]],"o":["72_3","212_3","23_3"]},
          {"figure":null,"teaches":["f01a","f01b"],"n":3,"ans":0,"mis":[[],["m02"],["m02"]],"o":["lima dua asas enam","lima puluh dua","lima puluh dua asas enam"]},
          {"figure":"placechart","teaches":["f02"],"n":3,"ans":1,"mis":[["m04"],[],["m03"]],"o":["2","250","125"]},
          {"figure":null,"teaches":["f03"],"n":3,"ans":0,"mis":[[],["m07"],["m06"]],"o":["54","312","52"]},
          {"figure":null,"teaches":["f04"],"n":3,"ans":1,"mis":[["m09"],[],["m08"]],"o":["43_5","304_5","34_5"]}
        ],
        plans: [
          { n: 1, skills: ["s01","s02"], segments: [
            {"seg":"ulang","min":8,"steps":[{"module":"semak-asas","items":[["pre.f0b00.placevalue","R2",2],["pre.f3b01.indices","R2",2]]}]},
            {"seg":"ajar","min":12,"steps":[{"module":"teka","ref":"hook"},{"module":"kenal","screens":[0,1,2]},{"module":"contoh","items":[["f02","R0",1,"s","e"]]},{"module":"mula","items":[["f02","R1",2]]},{"module":"engsel","items":[["f02","R3a",1]]}]},
            {"seg":"latih","min":15,"steps":[{"module":"biasa","items":[["f01a","R2",3],["f01b","R2",2],["f02","R2",5]]},{"module":"pasukan","items":[["f01a","R3a",2],["f01b","R3a",1],["f02","R3a",3]]}]},
            {"seg":"semak","min":5,"steps":[{"module":"tiket-keluar","items":[["f02","R2",1],["f01a","R3a",1]]}]}
          ] },
          { n: 2, skills: ["s03","s04"], segments: [
            {"seg":"ulang","min":8,"steps":[{"module":"semak-asas","items":[["pre.f3b01.indices","R2",3]]},{"module":"campur","items":[["f02","R2",1],["f01a","R2",1]]},{"module":"cari-silap","items":[["f02","V:cari-silap",1]]}]},
            {"seg":"ajar","min":12,"steps":[{"module":"kenal","screens":[3]},{"module":"contoh","items":[["f03","R0",1,"s","e"]]},{"module":"mula","items":[["f03","R1",1]]},{"module":"kenal","screens":[4]},{"module":"contoh","items":[["f04","R0",1,"s","e"]]},{"module":"engsel","items":[["f03","R3a",1]]}]},
            {"seg":"latih","min":15,"steps":[{"module":"biasa","items":[["f03","R2",3],["f04","R2",4]]},{"module":"pasukan","items":[["f03","R3a",2],["f04","R3a",1]]},{"module":"gaya-spm-k2","items":[["f03","R3b",1]]}]},
            {"seg":"semak","min":5,"steps":[{"module":"tiket-keluar","items":[["f04","R2",1],["f03","R3a",1]]}]}
          ] }
        ] },
      { "id":"k2","sp":["2.1.2"],"skills":["s05","s06","s07","s08"],"lessons":2,"explore":["x3","x4"],"hook":{"n":4,"ans":2},
        kenal: [
          {"figure":"ladder","teaches":["f05"],"n":3,"ans":1,"mis":[["m11"],[],["m12"]],"o":["231_4","132_4","32_4"]},
          {"figure":null,"teaches":["f05"],"n":3,"ans":1,"mis":[["m08"],[],["m11"]],"o":["21_3","201_3","102_3"]},
          {"figure":null,"teaches":["f06","f08"],"n":3,"ans":2,"mis":[["m07"],["m13"],[]],"o":["10101_2","101_2","111_2"]},
          {"figure":"groups","teaches":["f07a","f08"],"n":3,"ans":0,"mis":[[],["m14"],["m17"]],"o":["32_8","62_8","23_8"]},
          {"figure":null,"teaches":["f07a","f07b","f08"],"n":3,"ans":2,"mis":[["m18"],["m14"],[]],"o":["33_4","311_4","123_4"]}
        ],
        plans: [
          { n: 1, skills: ["s05","s06"], segments: [
            {"seg":"ulang","min":8,"steps":[{"module":"semak-asas","items":[["pre.f0b00.divide","R2",2],["pre.f3b01.indices","R2",1]]},{"module":"campur","items":[["f03","R2",1],["f04","R2",1]]},{"module":"cari-silap","items":[["f03","V:cari-silap",1]]}]},
            {"seg":"ajar","min":12,"steps":[{"module":"teka","ref":"hook"},{"module":"kenal","screens":[0,1]},{"module":"contoh","items":[["f05","R0",1,"s","e"]]},{"module":"mula","items":[["f05","R1",1]]},{"module":"kenal","screens":[2]},{"module":"contoh","items":[["f06","R0",1,"s","e"]]},{"module":"engsel","items":[["f06","R3a",1]]}]},
            {"seg":"latih","min":15,"steps":[{"module":"biasa","items":[["f05","R2",4],["f06","R2",3]]},{"module":"pasukan","items":[["f05","R3a",2],["f06","R3a",2]]},{"module":"gaya-spm-k2","items":[["f06","R3b",1]]}]},
            {"seg":"semak","min":5,"steps":[{"module":"tiket-keluar","items":[["f05","R2",1],["f06","R3a",1]]}]}
          ] },
          { n: 2, skills: ["s07","s08"], segments: [
            {"seg":"ulang","min":8,"steps":[{"module":"semak-asas","items":[["pre.f3b01.indices","R2",3]]},{"module":"campur","items":[["f05","R2",1],["f06","R2",1]]},{"module":"cari-silap","items":[["f05","V:cari-silap",1]]}]},
            {"seg":"ajar","min":12,"steps":[{"module":"kenal","screens":[3,4]},{"module":"contoh","items":[["f07a","R0",1,"s","e"]]},{"module":"mula","items":[["f07a","R1",1]]},{"module":"contoh","items":[["f07b","R0",1,"s"]]},{"module":"engsel","items":[["f07a","R3a",1]]}]},
            {"seg":"latih","min":15,"steps":[{"module":"biasa","items":[["f07a","R2",3],["f07b","R2",3],["f08","R2",3]]},{"module":"pasukan","items":[["f08","R3a",2],["f07a","R3a",2]]}]},
            {"seg":"semak","min":5,"steps":[{"module":"tiket-keluar","items":[["f07b","R2",1],["f08","R3a",1]]}]}
          ] }
        ] },
      { "id":"k3","sp":["2.1.3"],"skills":["s09","s10"],"lessons":1,"explore":["x5","x6"],"hook":{"n":4,"ans":2},
        kenal: [
          {"figure":"column","teaches":["f09","f10c"],"n":3,"ans":0,"mis":[[],["m19"],["m23"]],"o":["11_4","5_4","12_4"]},
          {"figure":null,"teaches":["f10a","f10b","f10c"],"n":3,"ans":2,"mis":[["m19"],["m22"],[]],"o":["25_6","31_6","21_6"]}
        ],
        plans: [
          { n: 1, skills: ["s09","s10"], segments: [
            {"seg":"ulang","min":8,"steps":[{"module":"semak-asas","items":[["pre.f0b00.columns","R2",3]]},{"module":"campur","items":[["f07a","R2",1],["f08","R2",1]]},{"module":"skrip-belum-lengkap","items":[["f06","V:skrip-belum-lengkap",1]]}]},
            {"seg":"ajar","min":12,"steps":[{"module":"teka","ref":"hook"},{"module":"kenal","screens":[0]},{"module":"contoh","items":[["f09","R0",1,"s","e"]]},{"module":"kenal","screens":[1]},{"module":"contoh","items":[["f10a","R0",1,"s","e"]]},{"module":"mula","items":[["f10a","R1",1]]},{"module":"engsel","items":[["f09","R3a",1]]}]},
            {"seg":"latih","min":15,"steps":[{"module":"biasa","items":[["f09","R2",3],["f10a","R2",3],["f10b","R2",2]]},{"module":"pasukan","items":[["f09","R3a",2],["f10a","R3a",2]]},{"module":"gaya-spm-k2","items":[["f10c","R3b",1]]}]},
            {"seg":"semak","min":5,"steps":[{"module":"tiket-keluar","items":[["f10a","R2",1],["f09","R3a",1]]}]}
          ] }
        ] },
      { "id":"k4","sp":["2.1.4"],"skills":["s11","s12","s13"],"lessons":2,"explore":[],"hook":{"n":4,"ans":1},
        kenal: [
          {"figure":null,"teaches":["f11a"],"n":3,"ans":0,"mis":[[],["m04"],["m07"]],"o":["5","15","-3"]},
          {"figure":null,"teaches":["f11b"],"n":3,"ans":2,"mis":[["m24"],["m24"],[]],"o":["-9/2","4 & -9/2","4"]},
          {"figure":null,"teaches":["f12"],"n":3,"ans":2,"mis":[["m25"],["m25"],[]],"o":["1101_2","32_4","120_3"]},
          {"figure":null,"teaches":["f13"],"n":3,"ans":2,"mis":[["m07"],["m08"],[]],"o":["205","17","77"]}
        ],
        plans: [
          { n: 1, skills: ["s11"], segments: [
            {"seg":"ulang","min":8,"steps":[{"module":"semak-asas","items":[["pre.f1b06.linear","R2",2],["pre.f2b02.factorise","R2",2]]},{"module":"campur","items":[["f09","R2",1],["t4b01.f09a","R2",1]]},{"module":"cari-silap","items":[["f10a","V:cari-silap",1]]}]},
            {"seg":"ajar","min":12,"steps":[{"module":"teka","ref":"hook"},{"module":"kenal","screens":[0,1]},{"module":"contoh","items":[["f11a","R0",1,"s","e"]]},{"module":"mula","items":[["f11a","R1",1]]},{"module":"contoh","items":[["f11b","R0",1,"s","e"]]},{"module":"mula","items":[["f11b","R1",1]]},{"module":"engsel","items":[["f11b","R3a",1]]}]},
            {"seg":"latih","min":15,"steps":[{"module":"biasa","items":[["f11a","R2",3],["f11b","R2",2]]},{"module":"pasukan","items":[["f11b","R3a",3]]},{"module":"gaya-spm-k2","items":[["f11b","R3b",1]]}]},
            {"seg":"semak","min":5,"steps":[{"module":"tiket-keluar","items":[["f11a","R2",1],["f11b","R3a",1]]}]}
          ] },
          { n: 2, skills: ["s12","s13"], segments: [
            {"seg":"ulang","min":8,"steps":[{"module":"semak-asas","items":[["pre.f3b01.indices","R2",2],["pre.f0b00.divide","R2",1]]},{"module":"campur","items":[["f11a","R2",1],["f11b","R2",1]]},{"module":"skrip-belum-lengkap","items":[["f11b","V:skrip-belum-lengkap",1]]}]},
            {"seg":"ajar","min":12,"steps":[{"module":"kenal","screens":[2]},{"module":"kenal","screens":[3]},{"module":"apa-diminta","items":[["f13","V:apa-diminta",1]]},{"module":"contoh","items":[["f13","R0",1,"s","e"]]},{"module":"mula","items":[["f13","R1",1]]},{"module":"engsel","items":[["f13","R3a",1]]}]},
            {"seg":"latih","min":15,"steps":[{"module":"biasa","items":[["f12","R2",3],["f13","R2",3]]},{"module":"pasukan","items":[["f12","R3a",2],["f13","R3a",2]]},{"module":"gaya-spm-k2","items":[["f13","R3b",1]]}]},
            {"seg":"semak","min":5,"steps":[{"module":"tiket-keluar","items":[["f13","R2",1],["f12","R3a",1]]}]}
          ] }
        ] }
    ],
    principles: [
      ["p01",["f01a"]],
      ["p02",["f01a"]],
      ["p03",["f01b"]],
      ["p04",["f02","f03","f04","f11a","f11b"]],
      ["p05",["f02","f03"]],
      ["p06",["f02","f03","f06","f11a","f11b","f13"]],
      ["p07",["f04","f07b"]],
      ["p08",["f04","f11a"]],
      ["p09",["f05"]],
      ["p10",["f05","f13"]],
      ["p11",["f05"]],
      ["p12",["f06","f08"]],
      ["p13",["f06","f07a","f07b","f08"]],
      ["p14",["f05","f06","f07a"]],
      ["p15",["f07a","f07b"]],
      ["p16",["f09","f10a","f10c"]],
      ["p17",["f09","f10a","f10b","f10c"]],
      ["p18",["f09","f10a","f10b","f10c"]],
      ["p19",["f10a","f10b"]],
      ["p20",["f09","f10b","f12"]],
      ["p21",["f11a","f11b"]],
      ["p22",["f11b"]],
      ["p23",["f12"]],
      ["p24",["f13"]],
      ["p25",["f13"]]
    ],
    strands: [
      ["digits and reading",[1,2,3]],
      ["place value",[4,5,6,7,8]],
      ["repeated division",[9,10,11]],
      ["grouping",[12,13,14,15]],
      ["column arithmetic",[16,17,18,19,20]],
      ["unknown digit or base",[21,22]],
      ["comparing and packing",[23,24,25]]
    ],
    glossary: [
      ["asas sepuluh","base ten"],
      ["asas nombor","number base"],
      ["proses pengumpulan","collection process"],
      ["digit","digit"],
      ["angka","numeral"],
      ["asas dua","base two"],
      ["nilai tempat","place value"],
      ["nilai digit","digit value"],
      ["nilai nombor","number value"],
      ["bentuk cerakinan","expanded form"],
      ["hasil bahagi","quotient"],
      ["baki","remainder"],
      ["pembahagian berulang","repeated division"],
      ["asas lapan","base eight"],
      ["mengumpulkan tiga-tiga digit","grouping in threes"],
      ["bentuk lazim","column form"],
      ["mengumpul semula","regroup"]
    ],
    explorer: [
      ["x1","group","k1",[0],0],
      ["x2","place","k1",[2],1],
      ["x3","ladder","k2",[0],0],
      ["x4","octal","k2",[3],1],
      ["x5","add","k3",[0],0],
      ["x6","sub","k3",[1],1]
    ],
    paper2: ["f03","f06","f10c","f11a","f11b","f13"],
    mis: [
      "m01",
      "m02",
      "m03",
      "m04",
      "m05",
      "m06",
      "m07",
      "m08",
      "m09",
      "m10",
      "m11",
      "m12",
      "m13",
      "m14",
      "m15",
      "m16",
      "m17",
      "m18",
      "m19",
      "m20",
      "m21",
      "m22",
      "m23",
      "m24",
      "m25",
      "m26",
      "m27"
    ],
    pre: [
      ["pre.f1b06.linear",["s11"],"reuse"],
      ["pre.f2b02.factorise",["s11"],"reuse"],
      ["pre.f0b00.placevalue",["s01","s02"],"primary"],
      ["pre.f0b00.divide",["s05","s06","s13"],"primary"],
      ["pre.f0b00.columns",["s09","s10"],"primary"],
      ["pre.f3b01.indices",["s02","s03","s04","s06","s07","s08","s12","s13"],"form 3"]
    ],
    kenapa: [
      ["f02",{"step":"the digit-value line: the digit times its place value","rule":"t4b02.p05","foils":["t4b02.p06","t4b02.p04"]}],
      ["f03",{"step":"the line that adds the digit values","rule":"t4b02.p06","foils":["t4b02.p05","t4b02.p04"]}],
      ["f04",{"step":"the numeral line: a digit for every place, 0 where a power is missing","rule":"t4b02.p07","foils":["t4b02.p08","t4b02.p04"]}],
      ["f05",{"step":"the line that reads the remainders from the bottom up","rule":"t4b02.p10","foils":["t4b02.p09","t4b02.p14"]}],
      ["f06",{"step":"step 1: the value in base ten first, because the two bases are not both among two, four and eight","rule":"t4b02.p12","foils":["t4b02.p13","t4b02.p14"]}],
      ["f07a",{"step":"the grouping line: the groups start at the right-hand end","rule":"t4b02.p14","foils":["t4b02.p13","t4b02.p15"]}],
      ["f09",{"step":"the first column whose total is b or more: write the total minus b and regroup 1","rule":"t4b02.p16","foils":["t4b02.p18","t4b02.p20"]}],
      ["f10a",{"step":"the column where the top digit is smaller: regroup 1 from the column on the left","rule":"t4b02.p18","foils":["t4b02.p16","t4b02.p19"]}],
      ["f11a",{"step":"the expansion set equal to the value","rule":"t4b02.p06","foils":["t4b02.p21","t4b02.p08"]}],
      ["f11b",{"step":"the line that rejects the other root","rule":"t4b02.p21","foils":["t4b02.p22","t4b02.p06"]}],
      ["f13",{"step":"part (a): the pack sizes as the place values b, b^2 and b^3","rule":"t4b02.p24","foils":["t4b02.p25","t4b02.p10"]}]
    ]
  };
  const FAM = D.families, SK = D.skills, CARDS = D.cards;
  const PLANS = [];
  CARDS.forEach((c) => c.plans.forEach((p) => PLANS.push({ card: c, p: p, name: c.id + '/' + p.n })));
  const LNAME = ['k1/1', 'k1/2', 'k2/1', 'k2/2', 'k3/1', 'k4/1', 'k4/2'];   /* L1 to L7 */
  const items = (st) => (st.items || []).map((r) => ({ fam: r[0], rung: /^V:/.test(r[1]) ? null : r[1], variant: /^V:/.test(r[1]) ? r[1].slice(2) : null, n: r[2], simple: r.indexOf('s') > 2, explain: r.indexOf('e') > 2 }));
  /* a plan in the shape the pack holds it (as t4b01's plans: n, skills, segments of {seg, min, steps}) */
  const toPack = (p) => ({ n: p.n, skills: p.skills.map((x) => 't4b02.' + x), segments: p.segments.map((g) => ({ seg: g.seg, min: g.min, steps: g.steps.map((st) => {
    const o = { module: st.module };
    if (st.ref) o.ref = st.ref;
    if (st.screens) o.screens = st.screens;
    if (st.tasks) o.tasks = st.tasks;
    if (st.items) o.items = items(st).map((r) => Object.assign({ family: /^(pre|t4b01)\./.test(r.fam) ? r.fam : 't4b02.' + r.fam }, r.variant ? { variant: r.variant } : { rung: r.rung }, { n: r.n }, r.simple ? { simple: true } : {}, r.explain ? { explain: true } : {}));
    return o;
  }) })) });
  const fam2skill = (f) => (FAM[f] ? FAM[f].skill : /^pre\./.test(f) ? f : f === 't4b01.f09a' ? 't4b01.s09' : null);

  /* ---------- t4b01, as the players hold it (APP content/packs.js:6; measured from the players' own modules) ---------- */
  const T1 = {
    sp: 8, cards: 4, lessons: 6, skills: 13, families: 19, choice: 2, kenal: [3, 3, 4, 2], hooks: 4, principles: 21, mis: 39,
    glossary: 25, explorer: 4, teroka: 1, explain: 10, prereqs: 8, items: [26, 29, 24, 28, 24, 23],
    screens: [[10, 13, 20, 3], [11, 16, 20, 3], [13, 11, 15, 3], [13, 12, 17, 3], [11, 9, 16, 3], [11, 8, 15, 3]],
    latih: [39, 36.6, 31.5, 52.5, 38.6, 51.7],     /* n x the mean length of the family's R2 bottom-out, CT.item(fid, 'R2', seed).bottom.steps over seeds 1 to 20000, summed over Latih's R2 and R3a items */
    multi: ['t4b01.f10', 't4b01.f12a', 't4b01.f12c'], kenalKeys: [1, 2, 0, 1, 2, 0, 0, 1, 0, 2, 0, 0],
    segMin: { ulang: 8, ajar: 12, latih: 15, semak: 5 }, r1Correct: 2, streak: 3, choiceStreak: 5, maxGuess: 0.02,
    keypad: 6       /* digits a keypad slot takes (APP js/core/widgets.js:118) */
  };

  /* ---------- 2. number helpers ---------- */
  const toB = (v, b) => { if (v === 0) return '0'; let s = ''; while (v > 0) { s = (v % b) + s; v = Math.floor(v / b); } return s; };
  const fromB = (s, b) => String(s).split('').reduce((v, d) => { if (!(+d < b)) throw new Error(d + ' is not a digit of base ' + b); return v * b + +d; }, 0);
  const isNumeral = (s, b) => String(s).split('').every((d) => +d < b);
  const num = (o) => { const m = /^(\d+)_(\d+)$/.exec(o); return m ? { s: m[1], b: +m[2] } : null; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  /* column addition: 'b' right; 'ten' a column regroups only at ten (m19); 'bm1' regroups at b - 1 (m23) */
  function addCols(a, c, b, mode) {
    const A = a.split('').reverse().map(Number), C = c.split('').reverse().map(Number), n = Math.max(A.length, C.length), out = [];
    let carry = 0;
    for (let i = 0; i < n; i++) {
      const t = (A[i] || 0) + (C[i] || 0) + carry, at = mode === 'ten' ? 10 : mode === 'bm1' ? b - 1 : b;
      carry = 0;
      if (t >= at) { out.push(t - at); carry = 1; } else out.push(t);
    }
    if (carry) out.push(1);
    return out.reverse().join('');
  }
  /* column subtraction: 'b' right; 'ten' the regrouped 1 worth ten (m19); 'nodrop' the 1 taken but the column on the left kept (m22) */
  function subCols(a, c, b, mode) {
    const A = a.split('').reverse().map(Number), C = c.split('').reverse().map(Number), out = [];
    for (let i = 0; i < A.length; i++) {
      let top = A[i];
      const low = C[i] || 0;
      if (top < low) {
        top += mode === 'ten' ? 10 : b;
        if (mode !== 'nodrop') { let j = i + 1; while (A[j] === 0) { A[j] = b - 1; j++; } A[j] -= 1; }
      }
      out.push(top - low);
    }
    while (out.length > 1 && out[out.length - 1] === 0) out.pop();
    return out.reverse().join('');
  }
  const groupR = (bin, k) => { let s = bin; while (s.length % k) s = '0' + s; const g = []; for (let i = 0; i < s.length; i += k) g.push(parseInt(s.slice(i, i + k), 2)); return g.join(''); };
  const groupL = (bin, k) => { const g = []; for (let i = 0; i < bin.length; i += k) g.push(parseInt(bin.slice(i, i + k), 2)); return g.join(''); };
  const MSW = ['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'];
  const readMs = (s, b) => s.split('').map((d) => MSW[+d]).join(' ') + ' asas ' + MSW[b];        /* digit demi digit, then the base */
  const tensMs = (s) => (s[0] === '1' ? 'sepuluh' : MSW[+s[0]] + ' puluh') + (s[1] === '0' ? '' : ' ' + MSW[+s[1]]);   /* a two-digit base-ten reading */

  /* ---------- 3. the players' rules, re-implemented ---------- */
  /* BEGIN screens: Kelas screens of one plan, by segment (APP js/core/lesson.js:26-75; carried-skill screens of :30-33 left out) */
  function screens(plan, hasHook) {
    return plan.segments.map(function (g) {
      let sc = 1;                                                   /* :29 the segment's own screen */
      g.steps.forEach(function (st) {
        const n = (st.items || []).reduce(function (a, r) { return a + (r.n || 1); }, 0);
        switch (st.module) {
          case 'semak-asas': sc += 2 * n + 1; break;                /* :37-44 each item, its second attempt, then d1 */
          case 'campur': case 'cari-silap': case 'skrip-belum-lengkap': case 'apa-diminta':
          case 'contoh': case 'mula': case 'gaya-spm-k2': sc += n; break;   /* :45-50, :54-55, :69 one screen per item */
          case 'teka': sc += hasHook ? 1 : 0; break;               /* :51 */
          case 'kenal': sc += 2 * (st.screens || []).length; break; /* :52 the note, then its check */
          case 'teroka': sc += (st.tasks || []).length; break;      /* :53 */
          case 'engsel': sc += n + (n ? 1 : 0); break;              /* :56-59 the hinge, then d2 */
          case 'biasa': sc += n + 2; break;                         /* :60-64 the sheet, the items, then d3 */
          case 'pasukan': sc += n + 1; break;                       /* :65-68 */
          case 'tiket-keluar': sc += 2; break;                      /* :70-73 the exit ticket, then d4 */
          default: break;
        }
      });
      return sc;
    });
  }
  /* END screens */
  /* BEGIN route: the Murid route of one always-right pupil, card by card (APP js/core/ladder.js:54-59 famFor,
     :66-75 act, :78-90 skillStep, :91 doneExtra, :94-119 record, :120-127 secureSkill, :201-211 planPrereqs,
     :217-243 cardStep; the secure streak of APP js/core/items.js:121-125, wordProblem :126, canVariant :112-120) */
  function route(M) {
    /* M: {cards: [{id, hook, plans}], skills: {sid: {families, streak}}, rungs(fid), asks(fid), fam2skill(fid), r1: 2} */
    const S = { pre: {}, cards: {}, skills: {} }, acts = [];
    const KIND = { R0: 'contoh', R1: 'mula', R2: 'biasa', R3a: 'spm1', R3b: 'spm2' };
    const sk = (id) => S.skills[id] || (S.skills[id] = { rung: 'R0', fade: 1, streak: 0, miss: 0, fam: 0, seen: {}, sec: false, spm: false, detour: [], asked: false, iso: null });
    const cs = (id) => S.cards[id] || (S.cards[id] = { teka: null, kenal: {}, teroka: {} });
    const famHas = (f, r) => M.rungs(f).indexOf(r) >= 0;
    const hasRung = (sid, r) => M.skills[sid].families.some((f) => famHas(f, r));
    function famFor(sid, rung) {
      const s = sk(sid), list = M.skills[sid].families.filter((f) => famHas(f, rung));
      if (!list.length) return null;
      if (s.iso && list.indexOf(s.iso) >= 0) return s.iso;
      return list[s.fam % list.length];
    }
    function act(sid, rung, mode) { const fid = famFor(sid, rung); return fid ? { kind: KIND[rung], sid: sid, fid: fid, rung: rung, mode: mode || null } : null; }
    function skillStep(sid) {
      const s = sk(sid);
      if (s.sec) return s.spm ? act(sid, 'R3a', 'after') : null;
      if (s.rung === 'R0') return act(sid, 'R0');
      if (s.rung === 'R1') return act(sid, 'R1');
      if (s.rung === 'R2' && !s.asked) {
        const fa = M.skills[sid].families.filter((f) => M.asks(f))[0];
        if (fa) return { kind: 'apa', sid: sid, fid: fa };
      }
      return act(sid, s.rung);
    }
    function record(sid, rung, mode) {                               /* out = {first: true, solved: true}: never a bottom-out */
      const s = sk(sid);
      s.seen[rung] = (s.seen[rung] || 0) + 1;
      s.iso = null; s.fam++;
      if (mode === 'after') { s.spm = false; return; }
      if (s.sec) return;
      if (rung === 'R0') { if (s.rung === 'R0') { s.rung = hasRung(sid, 'R1') ? 'R1' : 'R2'; s.fade = 1; s.streak = 0; s.miss = 0; } return; }
      if (rung !== s.rung) return;
      if (rung === 'R1') s.fade++;
      s.miss = 0; s.streak++;
      const need = rung === 'R1' ? M.r1 : rung === 'R2' ? M.skills[sid].streak : Infinity;
      if (s.streak >= need) {
        s.streak = 0; s.miss = 0;
        if (rung === 'R1') { s.rung = 'R2'; return; }
        s.sec = true; s.rung = 'R2'; s.detour = []; s.spm = hasRung(sid, 'R3a');
      }
    }
    function planPrereqs(p) {
      const out = [];
      p.segments.forEach((g) => g.steps.forEach((st) => { if (st.module !== 'semak-asas') return; (st.items || []).forEach((r) => { const h = out.filter((x) => x.pre === r.family)[0]; if (h) h.n += r.n || 1; else out.push({ pre: r.family, n: r.n || 1 }); }); }));
      return out;
    }
    function cardStep(card) {
      const c = cs(card.id);
      if (c.teka == null && card.hook) return { kind: 'teka' };
      for (const p of card.plans) {
        if (p.skills.every((sid) => S.skills[sid] && S.skills[sid].sec && !S.skills[sid].spm)) continue;
        const pend = planPrereqs(p).filter((x) => !S.pre[x.pre]);
        if (pend.length) return { kind: 'semak', pre: pend[0].pre };
        for (const g of p.segments) {
          const steps = g.seg === 'ajar' ? g.steps : [];
          for (const st of steps) {
            if (st.module === 'kenal') { for (const i of st.screens || []) if (!c.kenal[i]) return { kind: 'kenal', idx: i }; }
            else if (st.module === 'teroka') { for (const x of st.tasks || []) if (!c.teroka[x]) return { kind: 'teroka', task: x }; }
            else if (st.items) {
              for (const r of st.items) { const sid = M.fam2skill(r.family); if (sid && p.skills.indexOf(sid) >= 0) { const a = skillStep(sid); if (a) return a; } }
            }
          }
        }
        for (const sid of p.skills) { const b = skillStep(sid); if (b) return b; }
      }
      return null;
    }
    M.cards.forEach((card) => {
      for (let n = 0; n < 800; n++) {
        const a = cardStep(card);
        if (!a) break;
        a.cid = card.id; acts.push(a);
        const c = cs(card.id);
        if (a.kind === 'teka') c.teka = 0;
        else if (a.kind === 'semak') S.pre[a.pre] = true;
        else if (a.kind === 'kenal') c.kenal[a.idx] = true;
        else if (a.kind === 'teroka') c.teroka[a.task] = true;
        else if (a.kind === 'apa') { sk(a.sid).asked = true; }
        else record(a.sid, a.rung, a.mode);
      }
    });
    return { acts: acts, secured: Object.keys(S.skills).filter((sid) => S.skills[sid].sec) };
  }
  /* END route */
  /* BEGIN factorise: the draw of pre.f2b02.factorise (APP content/prereq/families.js:134-150): kind 'dos' with
     chance 0.3 (u = -k, v = k, k from 2 to 9), else u, v from -8 to 8 without 0; ok: u + v not 0, u not v,
     |uv| <= 48 and a pair with the same product and another sum exists (alt); a draw that fails is drawn again
     (APP content/lib/familylib.js:85-113). The item asks to factorise quad(1, u + v, uv) (:151): a = 1. */
  function factoriseDraw(r) {
    const nz = () => { let x = 0; while (x === 0) x = -8 + Math.floor(r() * 17); return x; };
    const alt = (u, v) => { const c = u * v, b = u + v; for (let d = 1; d <= Math.abs(c); d++) { if (c % d) continue; for (const [x, y] of [[d, c / d], [-d, -c / d]]) if (x + y !== b && !((x === u && y === v) || (x === v && y === u)) && !((x === -u && y === -v) || (x === -v && y === -u))) return [x, y]; } return null; };
    for (;;) {
      if (r() < 0.3) { const k = 2 + Math.floor(r() * 8); return { kind: 'dos', a: 1, b: 0, c: -k * k }; }
      const u = nz(), v = nz();
      if (u + v !== 0 && u !== v && Math.abs(u * v) <= 48 && alt(u, v) !== null) return { kind: 'tri', a: 1, b: u + v, c: u * v };
    }
  }
  /* END factorise */

  /* ---------- 4.1 shape ---------- */
  const allKenal = [].concat(...CARDS.map((c) => c.kenal));
  const sps = new Set([].concat(...Object.keys(SK).map((s) => SK[s].sp)));
  eq('4.1 four SPs, 2.1.1 to 2.1.4', [...sps].sort(), ['2.1.1', '2.1.2', '2.1.3', '2.1.4']);
  eq('4.1 cards, lessons, skills, families', [CARDS.length, PLANS.length, Object.keys(SK).length, Object.keys(FAM).length], [4, 7, 13, 18]);
  eq('4.1 lessons per card k1 to k4', CARDS.map((c) => c.plans.length), [2, 2, 1, 2]);
  eq('4.1 lessons field equals the plans', CARDS.map((c) => c.lessons), CARDS.map((c) => c.plans.length));
  eq('4.1 choice skills', Object.keys(SK).filter((s) => SK[s].format === 'choice'), ['s01', 's08', 's12']);
  eq('4.1 Kenal screens per card and in all', [CARDS.map((c) => c.kenal.length), allKenal.length], [[5, 5, 2, 4], 16]);
  eq('4.1 principles, misconceptions, glossary, Explorer tasks', [D.principles.length, D.mis.length, D.glossary.length, D.explorer.length], [25, 27, 17, 6]);
  eq('4.1 misconception ids m01 to m27 in order', D.mis, Array.from({ length: 27 }, (_, i) => 'm' + String(i + 1).padStart(2, '0')));
  eq('4.1 t4b01 counts', [T1.sp, T1.cards, T1.lessons, T1.skills, T1.families, T1.choice, T1.kenal.reduce((a, b) => a + b, 0), T1.hooks, T1.principles, T1.mis, T1.glossary, T1.explorer, T1.teroka], [8, 4, 6, 13, 19, 2, 12, 4, 21, 39, 25, 4, 1]);
  const planItems = (pl) => pl.segments.reduce((a, g) => a + g.steps.reduce((b, st) => b + items(st).reduce((c, r) => c + r.n, 0), 0), 0);
  eq('4.1 items per lesson, L1 to L7', PLANS.map((x) => planItems(x.p)), [26, 23, 24, 25, 25, 23, 23]);
  eq('4.1 lesson names L1 to L7', PLANS.map((x) => x.name), LNAME);
  eq('4.1 Paper 2 multi-part, t4b01 and t4b02', [T1.multi.length, D.paper2.length], [3, 6]);
  /* why seven lessons: the archive notes' reading minutes, its one class, and the players' ajar */
  const C200 = textOf('src/tools/content_t4b02.py')[199];
  const MIN = JSON.parse(/"minutes": (\{[^}]*\})/.exec(C200)[1]);
  eq('4.1 ARC content:200 reading minutes of notes sections 1 to 6', [MIN.n1, MIN.n2, MIN.n3, MIN.n4, MIN.n5, MIN.n6], [6, 7, 7, 6, 9, 8]);
  eq('4.1 43 minutes of reading', MIN.n1 + MIN.n2 + MIN.n3 + MIN.n4 + MIN.n5 + MIN.n6, 43);
  eq('4.1 per card: k1 13, k2 13, k3 9, k4 8 minutes', [MIN.n1 + MIN.n2, MIN.n3 + MIN.n4, MIN.n5, MIN.n6], [13, 13, 9, 8]);
  ok('4.1 k1 and k2 notes exceed one ajar of 12 minutes, k3 and k4 fit one', MIN.n1 + MIN.n2 > T1.segMin.ajar && MIN.n3 + MIN.n4 > T1.segMin.ajar && MIN.n5 <= T1.segMin.ajar && MIN.n6 <= T1.segMin.ajar);
  const C810 = textOf('src/tools/content_t4b02.py').slice(809, 811).join(' ');
  const parts65 = [];
  C810.replace(/\((\d+)(?:, then (\d+) to discuss)?\)/g, (m0, a, b) => { parts65.push(+a); if (b) parts65.push(+b); return m0; });
  eq('4.1 ARC content:810-811 the archive class: 20 + 10 + 15 + 10 + 5 + 5 = 65 minutes', [parts65, parts65.reduce((a, b) => a + b, 0), /about 65 minutes/.test(C810)], [[20, 10, 15, 10, 5, 5], 65, true]);
  eq('4.1 segments 8 + 12 + 15 + 5 = 40 minutes; 7 lessons 280, 6 lessons 240', [T1.segMin.ulang + T1.segMin.ajar + T1.segMin.latih + T1.segMin.semak, 7 * 40, 6 * 40], [40, 280, 240]);
  eq('4.1 skills per lesson: 13 in 7 (t4b01 13 in 6), about two', [+(13 / 7).toFixed(1), +(13 / 6).toFixed(1)], [1.9, 2.2]);

  /* ---------- 4.2 pack fields: the three policy keys that hold t4b01 ids (G17) ---------- */
  const r3bFams = Object.keys(FAM).filter((f) => FAM[f].rungs.indexOf('R3b') >= 0);
  eq('4.2 multi_part = the R3b families (unit.test.cjs:384 asks parts exactly for the listed ones)', r3bFams, D.paper2);
  eq('4.2 unfinished.not_for: no t4b02 R3b family ends with a drawn line', r3bFams.filter((f) => /sketch|draw/.test(FAM[f].parts.map((p) => p[2]).join(' '))), []);
  eq('4.2 the six prereqs of the pack', D.pre.map((p) => p[0]).sort(), ['pre.f0b00.columns', 'pre.f0b00.divide', 'pre.f0b00.placevalue', 'pre.f1b06.linear', 'pre.f2b02.factorise', 'pre.f3b01.indices']);
  eq('4.2 two reused, four new, three of them from primary school', [D.pre.filter((p) => p[2] === 'reuse').length, D.pre.filter((p) => p[2] !== 'reuse').length, D.pre.filter((p) => p[2] === 'primary').length], [2, 4, 3]);

  /* ---------- 4.3 cards ---------- */
  eq('4.3 card SPs', CARDS.map((c) => c.sp.join()), ['2.1.1', '2.1.2', '2.1.3', '2.1.4']);
  eq('4.3 card skills', CARDS.map((c) => c.skills.join()), ['s01,s02,s03,s04', 's05,s06,s07,s08', 's09,s10', 's11,s12,s13']);
  CARDS.forEach((c) => c.skills.forEach((s) => ok('4.3 skill ' + s + ' names its card ' + c.id, SK[s].card === c.id)));
  eq('4.3 Explorer ids per card', CARDS.map((c) => c.explore.join()), ['x1,x2', 'x3,x4', 'x5,x6', '']);
  /* teacher questions and support (4.3) */
  eq('4.3 k1 q1: 23 in fours = 113_4', toB(23, 4), '113');
  eq('4.3 k1 q2: 27 = 1000_3 is the smallest with four digits; 26 = 222_3', [toB(27, 3), toB(26, 3)], ['1000', '222']);
  eq('4.3 k1 support: 444_5 = 124 is the largest with three digits, and 125 = 1000_5', [fromB('444', 5), toB(125, 5)], [124, '1000']);
  eq('4.3 k2 q1: the remainders of 44 read from the top down give 1101_2 = 13', [toB(44, 2).split('').reverse().join('').replace(/^0+/, ''), fromB('1101', 2)], ['1101', 13]);
  eq('4.3 k2 q2: 1011100_2 = 134_8 = 92 from the right, 560_8 = 368 from the left', [groupR('1011100', 3), fromB('134', 8), fromB('1011100', 2), groupL('1011100', 3), fromB('560', 8)], ['134', 92, 92, '560', 368]);
  eq('4.3 k2 support (revised): 27_8 = 10111_2 = 113_4 = 23', [toB(fromB('27', 8), 2), groupR('10111', 2), fromB('113', 4), fromB('27', 8)], ['10111', '113', 23, 23]);
  eq('4.3 k2 support: 35_8 is the worked example of Kenal k2[4] (ARC content:469-470), so it is not the extension', groupR(toB(fromB('35', 8), 2), 2), '131');
  eq('4.3 k3 q1: 243_5 + 132_5 = 430_5, regrouping in the ones and the fives columns', [addCols('243', '132', 5, 'b'), 3 + 2 >= 5, 4 + 3 + 1 >= 5, 2 + 1 + 1 < 5], ['430', true, true, true]);
  eq('4.3 k3 q2: 402_5 - 143_5 = 204_5; the 0 gets 5, passes 1 on and keeps 4', [subCols('402', '143', 5, 'b'), 0 + 5 - 1], ['204', 4]);
  eq('4.3 k3 support: 230_5 + 200_5 = 430_5 with no column total of 5 or more', [addCols('230', '200', 5, 'b'), [0 + 0, 3 + 0, 2 + 2].every((t) => t < 5)], ['430', true]);
  eq('4.3 k3 q3 (Q13): 312_5 - 213_5 = 44_5, that is 82 - 58 = 24 = 4 x 6', [fromB('312', 5), fromB('213', 5), subCols('312', '213', 5, 'b'), toB(24, 5), 82 - 58, 4 * 6], [82, 58, '44', '44', 24, 24]);
  let tp6 = true;
  for (let a = 1; a < 5; a++) for (let b2 = 1; b2 < 5; b2++) for (let c = 1; c < 5; c++) if (Math.abs((25 * a + 5 * b2 + c) - (25 * c + 5 * b2 + a)) % 4) tp6 = false;
  ok('4.3 k3 q3: every three-digit numeral in base five with no 0, less its reverse, is a multiple of 4 = 5 - 1', tp6);
  eq('4.3 k4 q1: 2k3_5 = 73 gives k = 4 < 5', [(73 - 53) / 5, (73 - 53) / 5 < 5], [4, true]);
  eq('4.3 k4 q2: 213_n = 58 gives n = 5 or -11/2', [5, -11 / 2].map((n) => 2 * n * n + n + 3), [58, 58]);
  eq('4.3 k4 support: 205_6 = 77', fromB('205', 6), 77);

  /* ---------- 4.5 hooks ---------- */
  eq('4.5 hook keys (A to D) and four options each', CARDS.map((c) => [c.hook.n, c.hook.ans]), [[4, 1], [4, 2], [4, 2], [4, 1]]);
  const k1h = [[2, 3], [4, 3], [3, 8], [5, 0]];
  eq('4.5 k1: only 4 groups and 3 left over give 23 in fives', k1h.map(([g, r]) => g * 5 + r === 23 && r < 5), [false, true, false, false]);
  eq('4.5 k1 reveal: 23 = 4 x 5 + 3 = 43_5', [4 * 5 + 3, toB(23, 5)], [23, '43']);
  eq('4.5 k2: 44 = 32 + 8 + 4 = 101100_2, six switches', [32 + 8 + 4, toB(44, 2), [2, 4, 6, 44].map((x) => x === toB(44, 2).length)], [44, '101100', [false, false, true, false]]);
  const k3h = [[3, 7], [3, 2], [4, 2], [4, 7]], eggs = (2 * 5 + 4) + (1 * 5 + 3);
  eq('4.5 k3: 14 + 8 = 22 eggs = 4 boxes and 2 left; 24_5 + 13_5 = 42_5; 4 + 3 = 7 = 1 x 5 + 2', [fromB('24', 5), fromB('13', 5), eggs, k3h.map(([x, r]) => x * 5 + r === eggs && r < 5), addCols('24', '13', 5, 'b'), 4 + 3, 1 * 5 + 2], [14, 8, 22, [false, false, true, false], '42', 7, 7]);
  const k4h = [2, 3, 4, 5].filter((p) => 2 * 64 + p * 8 + 5 === 157);
  eq('4.5 k4: only 3 packets give 157; 157 = 235_8; 8 x 8 = 64', [k4h, toB(157, 8), 8 * 8], [[3], '235', 64]);

  /* ---------- 4.6 Kenal screens: keys, one misconception per wrong option, and the value each misconception gives ---------- */
  allKenal.forEach((k, i) => {
    ok('4.6 kenal ' + i + ': three options (A to C), the key has no misconception, each wrong option one', k.n === 3 && k.o.length === 3 && k.mis[k.ans].length === 0 && k.mis.every((m, j) => j === k.ans || m.length === 1));
    k.mis.forEach((m) => m.forEach((id) => ok('4.6 kenal ' + i + ': ' + id + ' is a pack misconception', D.mis.indexOf(id) >= 0)));
    k.teaches.forEach((f) => ok('4.6 kenal ' + i + ' teaches a family of its card: ' + f, !!FAM[f] && SK[FAM[f].skill].card === CARDS.filter((c) => c.kenal.indexOf(k) >= 0)[0].id));
  });
  const KO = (ci, i) => CARDS[ci].kenal[i];
  const keyOf = (k) => k.o[k.ans];
  const other = (k, id) => k.o.filter((o, j) => k.mis[j][0] === id);
  let k = KO(0, 0);
  eq('4.6 k1[0] 23 in threes = 212_3; 72_3 and 23_3 hold a digit not less than 3 (m01)', [keyOf(k), toB(23, 3), other(k, 'm01').map((o) => isNumeral(num(o).s, 3))], ['212_3', '212', [false, false]]);
  eq('4.6 k1[0] 72_3 is the first round only: 23 = 7 x 3 + 2', [Math.floor(23 / 3), 23 % 3], [7, 2]);
  k = KO(0, 1);
  eq('4.6 k1[1] (revised) 52_6 is read digit by digit; the base-ten reading is m02', [keyOf(k), readMs('52', 6), other(k, 'm02').map((o) => o.indexOf(tensMs('52')) === 0)], ['lima dua asas enam', 'lima dua asas enam', [true, true]]);
  k = KO(0, 2);
  eq('4.6 k1[2] the 2 of 2304_5: digit value 250; m04 the digit, m03 the place value 125', [keyOf(k), 2 * Math.pow(5, 3), other(k, 'm04'), other(k, 'm03')], ['250', 250, ['2'], ['125']]);
  eq('4.6 k1[2] gist: the 3 of 2304_5 has place value 25 and digit value 75', [Math.pow(5, 2), 3 * 25], [25, 75]);
  eq('4.6 k1[2] figure: the place values 125, 25, 5 and 1', [3, 2, 1, 0].map((i) => Math.pow(5, i)), [125, 25, 5, 1]);
  eq('4.6 k1[2] figure, only: 2: the digit in the 5^2 place of 2304 is 3, worth 75; the check\'s 250 is the digit in the 5^3 place', [Number('2304'[4 - 1 - 2]), Number('2304'[4 - 1 - 2]) * Math.pow(5, 2), Number('2304'[4 - 1 - 3]) * Math.pow(5, 3)], [3, 75, 250]);
  k = KO(0, 3);
  eq('4.6 k1[3] 312_4 = 48 + 4 + 2 = 54; m07 312; m06 b^0 as 0 gives 52', [keyOf(k), fromB('312', 4), 3 * 16, 3 * 16 + 1 * 4 + 2 * 0, other(k, 'm07'), other(k, 'm06')], ['54', 54, 48, 52, ['312'], ['52']]);
  eq('4.6 k1[3] gist: 2304_5 = 329; without its 0, 234_5 = 69', [fromB('2304', 5), fromB('234', 5)], [329, 69]);
  k = KO(0, 4);
  eq('4.6 k1[4] 4 + 3 x 5^2 = 304_5 = 79; m09 43_5; m08 34_5', [keyOf(k), toB(4 + 3 * 25, 5), 4 + 3 * 25, other(k, 'm09'), other(k, 'm08')], ['304_5', '304', 79, ['43_5'], ['34_5']]);
  eq('4.6 k1[4] gist: 5^3 + 2 x 5 = 135 = 1020_5', [Math.pow(5, 3) + 2 * 5, toB(135, 5)], [135, '1020']);
  k = KO(1, 0);
  eq('4.6 k2[0] 30 = 132_4 (30 = 7 x 4 + 2, 7 = 1 x 4 + 3, 1 = 0 x 4 + 1); m11 231_4; m12 32_4', [keyOf(k), toB(30, 4), [7 * 4 + 2, 1 * 4 + 3, 0 * 4 + 1], other(k, 'm11'), other(k, 'm12')], ['132_4', '132', [30, 7, 1], ['231_4'], ['32_4']]);
  eq('4.6 k2[0] gist and figure: 44 = 101100_2', toB(44, 2), '101100');
  k = KO(1, 1);
  eq('4.6 k2[1] 19 = 2 x 9 + 0 x 3 + 1 = 201_3; m08 21_3; m11 102_3', [keyOf(k), toB(19, 3), 2 * 9 + 0 * 3 + 1, other(k, 'm08'), other(k, 'm11')], ['201_3', '201', 19, ['21_3'], ['102_3']]);
  eq('4.6 k2[1] gist: 44 = 32 + 8 + 4 = 101100_2 and 44 = 1 x 27 + 1 x 9 + 2 x 3 + 2 = 1122_3, neither read the same both ways', [32 + 8 + 4, toB(44, 2), 27 + 9 + 2 * 3 + 2, toB(44, 3), [toB(44, 2), toB(44, 3)].some((s) => s === s.split('').reverse().join(''))], [44, '101100', 44, '1122', false]);
  k = KO(1, 2);
  eq('4.6 k2[2] 21_3 = 7 = 111_2; m07 10101_2; m13 101_2', [keyOf(k), toB(fromB('21', 3), 2), other(k, 'm07'), toB(21, 2), other(k, 'm13'), toB(2, 2) + toB(1, 2)], ['111_2', '111', ['10101_2'], '10101', ['101_2'], '101']);
  ok('4.6 k2[2]: neither of 4 and 8 is a power of the other, yet both group through base two (4 = 2^2, 8 = 2^3)', ![1, 2].some((k) => Math.pow(4, k) === 8) && ![0, 1].some((k) => Math.pow(8, k) === 4) && Math.pow(2, 2) === 4 && Math.pow(2, 3) === 8);
  eq('4.6 k2[2] gist: 352_6 = 140 = 2030_4; dividing 352 gives 11200_4; digit by digit 3112_4 = 214', [fromB('352', 6), toB(140, 4), toB(352, 4), '3' + toB(5, 4) + '2', fromB('3112', 4)], [140, '2030', '11200', '3112', 214]);
  k = KO(1, 3);
  eq('4.6 k2[3] 11010_2 = 32_8 = 26; m14 62_8; m17 23_8', [keyOf(k), groupR('11010', 3), fromB('32', 8), fromB('11010', 2), other(k, 'm14'), groupL('11010', 3), other(k, 'm17')], ['32_8', '32', 26, 26, ['62_8'], '62', ['23_8']]);
  eq('4.6 k2[3] gist: 1011100_2 = 134_8 = 92; from the left 560_8 = 368', [groupR('1011100', 3), fromB('134', 8), groupL('1011100', 3), fromB('560', 8)], ['134', 92, '560', 368]);
  eq('4.6 k2[3] gist: 101101_2 gives 55_8 from either end (ARC DECISIONS.md:52)', [groupR('101101', 3), groupL('101101', 3)], ['55', '55']);
  k = KO(1, 4);
  eq('4.6 k2[4] (revised) 11011_2 = 27 = 123_4; m18 threes 33_4; m14 from the left 311_4', [keyOf(k), groupR('11011', 2), fromB('11011', 2), fromB('123', 4), other(k, 'm18'), groupR('11011', 3), other(k, 'm14'), groupL('11011', 2)], ['123_4', '123', 27, 27, ['33_4'], '33', ['311_4'], '311']);
  eq('4.6 k2[4] why: in twos from the right, 11011 is 1, 10 and 11, giving 1, 2 and 3', [['1', '10', '11'].map((x) => parseInt(x, 2)).join(''), groupR('11011', 2)], ['123', '123']);
  eq('4.6 k2[4] gist: 53_8 = 101011_2; 35_8 = 11101_2 = 131_4', [toB(fromB('53', 8), 2), toB(fromB('35', 8), 2), groupR('11101', 2)], ['101011', '11101', '131']);
  k = KO(2, 0);
  eq('4.6 k3[0] 3_4 + 2_4 = 5 = 1 x 4 + 1 = 11_4; m19 5_4; m23 12_4', [keyOf(k), addCols('3', '2', 4, 'b'), 3 + 2, 1 * 4 + 1, other(k, 'm19'), addCols('3', '2', 4, 'ten'), other(k, 'm23'), addCols('3', '2', 4, 'bm1')], ['11_4', '11', 5, 5, ['5_4'], '5', ['12_4'], '12']);
  eq('4.6 k3[0] gist: 243_5 + 132_5 = 430_5; 73 + 42 = 115', [addCols('243', '132', 5, 'b'), fromB('243', 5), fromB('132', 5), 73 + 42, fromB('430', 5)], ['430', 73, 42, 115, 115]);
  k = KO(2, 1);
  eq('4.6 k3[1] 40_6 - 15_6 = 21_6 (24 - 11 = 13); ones 0 + 6 = 6, 6 - 5 = 1, then 3 - 1 = 2; m19 25_6; m22 31_6', [keyOf(k), subCols('40', '15', 6, 'b'), fromB('40', 6) - fromB('15', 6), fromB('21', 6), 0 + 6 - 5, 3 - 1, other(k, 'm19'), subCols('40', '15', 6, 'ten'), other(k, 'm22'), subCols('40', '15', 6, 'nodrop')], ['21_6', '21', 13, 13, 1, 2, ['25_6'], '25', ['31_6'], '31']);
  eq('4.6 k3[1] gist: 402_5 - 143_5 = 204_5; 102 - 48 = 54', [subCols('402', '143', 5, 'b'), fromB('402', 5), fromB('143', 5), 102 - 48, fromB('204', 5)], ['204', 102, 48, 54, 54]);
  k = KO(3, 0);
  eq('4.6 k4[0] 2k_6 = 17: 2 x 6 + k = 17, k = 5 < 6; m04 2 + k gives 15; m07 20 + k gives -3', [keyOf(k), 17 - 2 * 6, other(k, 'm04'), String(17 - 2), other(k, 'm07'), String(17 - 20)], ['5', 5, ['15'], '15', ['-3'], '-3']);
  eq('4.6 k4[0] gist: 2k3_5 = 73 gives 50 + 5k + 3 = 73, k = 4; 21_n = 13 gives n = 6', [(73 - 50 - 3) / 5, (13 - 1) / 2], [4, 6]);
  k = KO(3, 1);
  const q37 = (n) => 2 * n * n + n + 1 - 37, f37 = (n) => (2 * n + 9) * (n - 4);
  eq('4.6 k4[1] 211_n = 37: (2n + 9)(n - 4) = 0, n = 4 (2 x 16 + 4 + 1 = 37), -9/2 rejected', [keyOf(k), [-3, 0, 4, 7].every((n) => q37(n) === f37(n)), q37(4), q37(-4.5), 2 * 16 + 4 + 1, 4 > 2, other(k, 'm24').length], ['4', true, 0, 0, 37, true, 2]);
  eq('4.6 k4[1] gist: 213_n = 58 gives 2n^2 + n - 55 = (2n + 11)(n - 5)', [-2, 0, 5, 9].every((n) => 2 * n * n + n - 55 === (2 * n + 11) * (n - 5)) && 2 * 25 + 5 + 3 === 58, true);
  k = KO(3, 2);
  eq('4.6 k4[2] 1101_2 = 13, 32_4 = 14, 120_3 = 15: the largest is 120_3', [k.o.map((o) => fromB(num(o).s, num(o).b)), keyOf(k)], [[13, 14, 15], '120_3']);
  eq('4.6 k4[2] gist: 2012_3, 135_6 and 111011_2 are all 59', [fromB('2012', 3), fromB('135', 6), fromB('111011', 2)], [59, 59, 59]);
  k = KO(3, 3);
  eq('4.6 k4[3] 2 x 36 + 0 x 6 + 5 = 77 = 205_6; m07 205; m08 17 = 25_6', [keyOf(k), 2 * 36 + 0 * 6 + 5, toB(77, 6), other(k, 'm07'), other(k, 'm08'), fromB('25', 6), 6 * 6], ['77', 77, '205', ['205'], ['17'], 17, 36]);
  /* a check never shows its own answer: the key is none of the numbers its gist writes (checked by hand in section 4) */
  const keys = allKenal.map((x) => x.ans);
  eq('4.6 key positions A/B/C, t4b02 as revised', [0, 1, 2].map((p) => keys.filter((a) => a === p).length), [5, 5, 6]);
  eq('4.6 key positions A/B/C, t4b01', [0, 1, 2].map((p) => T1.kenalKeys.filter((a) => a === p).length), [6, 3, 3]);
  eq('4.6 figures on Kenal screens, as section 7.5 types', allKenal.filter((x) => x.figure).map((x) => x.figure), ['collect', 'placechart', 'ladder', 'groups', 'column']);

  /* ---------- 4.4 skills ---------- */
  Object.keys(SK).forEach((s) => {
    const x = SK[s];
    ok('4.4 ' + s + ': its families exist and name it', x.families.every((f) => FAM[f] && FAM[f].skill === s));
    ok('4.4 ' + s + ': secure streak 5 for choice, 3 for constructed (APP js/core/items.js:121-125)', x.streak === (x.format === 'choice' ? T1.choiceStreak : T1.streak));
    ok('4.4 ' + s + ': every skill has an R3a family (the mastered rule needs one)', x.families.some((f) => FAM[f].rungs.indexOf('R3a') >= 0));
    x.confusable.forEach((c) => ok('4.4 ' + s + ': confusable both ways with ' + c, SK[c].confusable.indexOf(s) >= 0));
  });
  eq('4.4 TP suggested per skill', Object.keys(SK).map((s) => SK[s].tp.join('/')), ['1', '2', '2', '3', '3', '3', '3', '3', '3', '3', '4', '3/4', '5']);
  eq('4.4 confusable pairs', Object.keys(SK).filter((s) => SK[s].confusable.length).map((s) => s + '-' + SK[s].confusable[0]), ['s02-s03', 's03-s02', 's05-s06', 's06-s05', 's07-s08', 's08-s07', 's09-s10', 's10-s09']);
  eq('4.4 cross-chapter prerequisites: only s11', Object.keys(SK).filter((s) => SK[s].cross.length).map((s) => s + ':' + SK[s].cross.join('+')), ['s11:t4b01.s09']);
  ok('4.4 a choice R2 item with 3 options passes the guess limit at 5 in a row: (1/3)^5 = 0.0041 <= 0.02; with 2 options (1/2)^5 = 0.03125 does not', Math.pow(1 / 3, 5) <= T1.maxGuess && +Math.pow(1 / 3, 5).toFixed(4) === 0.0041 && Math.pow(1 / 2, 5) === 0.03125 && Math.pow(1 / 2, 5) > T1.maxGuess);
  eq('4.4 archive generator TP and marks: B1 2/3, B2 3/3, B4 3/3, B7 4/5, B8 5/5', ['b1', 'b2', 'b4', 'b7', 'b8'].map((b) => G.specs[b].tp + '/' + G.specs[b].marks), ['2/3', '3/3', '3/3', '4/5', '5/5']);

  /* ---------- 4.7 plans ---------- */
  const MODULES = ['semak-asas', 'campur', 'cari-silap', 'skrip-belum-lengkap', 'apa-diminta', 'teka', 'kenal', 'teroka', 'contoh', 'mula', 'engsel', 'biasa', 'pasukan', 'gaya-spm-k2', 'tiket-keluar'];   /* APP tests/unit.test.cjs:282 */
  const T4B01_F09A = ['R0', 'R1', 'R2', 'R3a', 'R3b'];            /* APP content/t4-b01/families.js:1038-1039 */
  const PRE_R = ['R0', 'R2', 'R3a'];                              /* APP content/prereq/families.js:20 (BASIC); the new checks to follow it */
  const rungsOf = (f) => (FAM[f] ? FAM[f].rungs : f === 't4b01.f09a' ? T4B01_F09A : /^pre\./.test(f) ? PRE_R : []);
  const canVariant = (kind, f) => !!FAM[f] && FAM[f].variants.indexOf(kind) >= 0 &&            /* APP js/core/items.js:112-120 */
    (kind !== 'skrip-belum-lengkap' || FAM[f].rungs.indexOf('R3b') >= 0) && (kind !== 'apa-diminta' || FAM[f].asks);
  const explainPer = [], semakPer = [], screensPer = [], latihPer = [];
  PLANS.forEach(({ card, p, name }, li) => {
    eq('4.7 ' + name + ': four segments of 8/12/15/5 minutes (unit.test.cjs:287)', p.segments.map((g) => g.seg + ':' + g.min), ['ulang:8', 'ajar:12', 'latih:15', 'semak:5']);
    ok('4.7 ' + name + ': skills of its card', p.skills.length >= 1 && p.skills.every((s) => card.skills.indexOf(s) >= 0));
    let ex = 0, sem = 0; const first = {};
    p.segments.forEach((g) => g.steps.forEach((st) => {
      ok('4.7 ' + name + ': module from the catalogue: ' + st.module, MODULES.indexOf(st.module) >= 0);
      const its = items(st);
      its.forEach((r) => {
        if (r.variant) ok('4.7 ' + name + ': ' + r.fam + ' offers ' + r.variant, canVariant(r.variant, r.fam) && r.variant === st.module);
        else ok('4.7 ' + name + ': ' + r.fam + ' offers ' + r.rung, rungsOf(r.fam).indexOf(r.rung) >= 0);
        if (g.seg !== 'ulang') ok('4.7 ' + name + ': outside ulang only the lesson\'s own skills (unit.test.cjs:298): ' + r.fam, p.skills.indexOf(fam2skill(r.fam)) >= 0);
        if (/^t4b01\./.test(r.fam)) ok('4.7 ' + name + ': a t4b01 family only in ulang, for a cross-chapter prerequisite', g.seg === 'ulang' && p.skills.some((s) => SK[s].cross.indexOf(fam2skill(r.fam)) >= 0));
        if (r.rung === 'R0') { const s = fam2skill(r.fam); if (!(s in first)) first[s] = r.simple; if (r.explain) ex++; }
      });
      const n = its.reduce((a, r) => a + r.n, 0);
      if (st.module === 'semak-asas') { sem += n; ok('4.7 ' + name + ': Semak Asas asks prerequisite checks', its.every((r) => /^pre\./.test(r.fam))); }
      if (st.module === 'tiket-keluar') eq('4.7 ' + name + ': exit ticket of two items (unit.test.cjs:294)', n, 2);
      if (st.module === 'engsel') eq('4.7 ' + name + ': one hinge item, R3a (unit.test.cjs:295)', its.map((r) => r.rung + r.n), ['R3a1']);
      if (st.module === 'pasukan') ok('4.7 ' + name + ': team round of 3 or more R3a items (unit.test.cjs:296)', n >= 3 && its.every((r) => r.rung === 'R3a'));
      if (st.module === 'teka') ok('4.7 ' + name + ': the hook in the card\'s first lesson', p.n === 1);
      if (st.module === 'teroka') ok('4.7 ' + name + ': no teroka step', false);
    }));
    ok('4.7 ' + name + ': the first worked example of each skill is simple (unit.test.cjs:362)', Object.keys(first).every((s) => first[s]));
    explainPer.push(ex); semakPer.push(sem);
    screensPer.push(screens(toPack(p), !!card.hook));
    let ln = 0;
    p.segments.filter((g) => g.seg === 'latih').forEach((g) => g.steps.forEach((st) => items(st).forEach((r) => { if (r.rung === 'R2' || r.rung === 'R3a') ln += r.n * FAM[r.fam].lines; })));
    latihPer.push(ln);
  });
  eq('4.7 Kenapa? prompts per lesson, 1 or 2 each (unit.test.cjs:361), 11 in all', [explainPer, explainPer.reduce((a, b) => a + b, 0)], [[1, 2, 2, 1, 2, 2, 1], 11]);
  eq('4.1 Kenapa? prompts, t4b01 and t4b02', [T1.explain, explainPer.reduce((a, b) => a + b, 0)], [10, 11]);
  eq('4.7 Semak Asas items per lesson, 3 to 5 (pack pre rule)', semakPer, [4, 3, 3, 3, 3, 4, 3]);
  ok('4.7 Semak Asas within 3 to 5', semakPer.every((x) => x >= 3 && x <= 5));
  eq('4.7 every card opens with its hook (teka) in its first lesson', PLANS.filter((x) => x.p.segments[1].steps.some((st) => st.module === 'teka')).map((x) => x.name), ['k1/1', 'k2/1', 'k3/1', 'k4/1']);
  CARDS.forEach((c) => {
    const shown = c.plans.map((p) => p.segments.map((g) => g.steps.filter((st) => st.module === 'kenal').map((st) => st.screens))).flat(3);
    eq('4.7 ' + c.id + ': every Kenal screen once, in order', shown, c.kenal.map((_, i) => i));
    const taught = [].concat(...c.plans.map((p) => p.skills));
    eq('4.7 ' + c.id + ': each skill of the card in one lesson', taught.slice().sort(), c.skills.slice().sort());
  });
  /* the prerequisite checks of a lesson are the prerequisites of its skills, both ways */
  PLANS.forEach(({ p, name }) => {
    const asked = new Set([].concat(...p.segments.map((g) => [].concat(...g.steps.filter((st) => st.module === 'semak-asas').map((st) => items(st).map((r) => r.fam))))));
    const need = new Set([].concat(...p.skills.map((s) => SK[s].prereqs)));
    eq('4.7 ' + name + ': Semak Asas = the prerequisites of its skills', [...asked].sort(), [...need].sort());
  });
  D.pre.forEach(([id, usedBy]) => eq('4.10 ' + id + ' used_by = the skills that name it', usedBy, Object.keys(SK).filter((s) => SK[s].prereqs.indexOf(id) >= 0)));
  /* ulang reviews earlier lessons only */
  PLANS.forEach(({ p, name }, li) => {
    const earlier = new Set([].concat(...PLANS.slice(0, li).map((x) => x.p.skills)));
    p.segments[0].steps.filter((st) => st.module !== 'semak-asas').forEach((st) => items(st).forEach((r) => ok('4.7 ' + name + ': ulang reviews an earlier skill or a cross-chapter one: ' + r.fam, earlier.has(fam2skill(r.fam)) || /^t4b01\./.test(r.fam))));
  });
  /* the variant item in each lesson's ulang, and the R3b item of Latih */
  eq('4.7 the variant step of ulang, L2 to L7', PLANS.slice(1).map((x) => x.p.segments[0].steps.filter((st) => st.module === 'cari-silap' || st.module === 'skrip-belum-lengkap').map((st) => st.module + ':' + items(st)[0].fam).join()), ['cari-silap:f02', 'cari-silap:f03', 'cari-silap:f05', 'skrip-belum-lengkap:f06', 'cari-silap:f10a', 'skrip-belum-lengkap:f11b']);
  eq('4.7 Gaya SPM K2 (R3b) in Latih', PLANS.map((x) => x.p.segments[2].steps.filter((st) => st.module === 'gaya-spm-k2').map((st) => items(st)[0].fam).join()), ['', 'f03', 'f06', '', 'f10c', 'f11b', 'f13']);

  /* ---------- 4.8 Murid route ---------- */
  const toRoute = (p) => ({ n: p.n, skills: p.skills, segments: p.segments.map((g) => ({ seg: g.seg, steps: g.steps.map((st) => ({ module: st.module, screens: st.screens, tasks: st.tasks, items: st.items ? st.items.map((r) => ({ family: r[0], n: r[2] })) : undefined })) })) });
  const R = route({
    cards: CARDS.map((c) => ({ id: c.id, hook: true, plans: c.plans.map(toRoute) })),
    skills: Object.fromEntries(Object.keys(SK).map((s) => [s, { families: SK[s].families, streak: SK[s].streak }])),
    rungs: (f) => FAM[f].rungs, asks: (f) => FAM[f].asks, fam2skill: fam2skill, r1: T1.r1Correct
  });
  const byCard = (cid) => R.acts.filter((a) => a.cid === cid);
  eq('4.8 acts per card and in all', [CARDS.map((c) => byCard(c.id).length), R.acts.length], [[36, 35, 18, 29], 118]);
  const kinds = {}; R.acts.forEach((a) => { kinds[a.kind] = (kinds[a.kind] || 0) + 1; });
  eq('4.8 acts by kind', kinds, { teka: 4, semak: 6, kenal: 16, contoh: 13, mula: 20, biasa: 45, spm1: 13, apa: 1 });
  eq('4.8 all 13 skills secured, each with its Gaya SPM item', [R.secured.length, R.acts.filter((a) => a.kind === 'spm1').map((a) => a.sid).sort()], [13, Object.keys(SK).sort()]);
  CARDS.forEach((c) => c.kenal.forEach((kn, i) => kn.teaches.forEach((f) => {
    const at = R.acts.findIndex((a) => a.cid === c.id && a.kind === 'kenal' && a.idx === i);
    const firstItem = R.acts.findIndex((a) => a.fid === f && a.kind !== 'apa');
    ok('4.8 kenal ' + c.id + '[' + i + '] before the first item of ' + f + ' (or the Murid never meets ' + f + ')', at >= 0 && (firstItem < 0 || firstItem > at));
  })));
  const seq = (cid) => byCard(cid).map((a) => a.kind === 'teka' ? 'teka' : a.kind === 'semak' ? 'semak:' + a.pre.replace(/^pre\.f\db\d\d\./, '') : a.kind === 'kenal' ? 'kenal' + a.idx : a.kind + ':' + a.fid).join(' ');
  eq('4.8 k1 route', seq('k1'), 'teka semak:placevalue semak:indices kenal0 kenal1 kenal2 contoh:f02 mula:f02 mula:f02 biasa:f02 biasa:f02 biasa:f02 spm1:f02 contoh:f01a biasa:f01b biasa:f01a biasa:f01b biasa:f01a biasa:f01b spm1:f01a kenal3 contoh:f03 mula:f03 mula:f03 biasa:f03 biasa:f03 biasa:f03 spm1:f03 kenal4 contoh:f04 mula:f04 mula:f04 biasa:f04 biasa:f04 biasa:f04 spm1:f04');
  eq('4.8 k2 route', seq('k2'), 'teka semak:divide kenal0 kenal1 contoh:f05 mula:f05 mula:f05 biasa:f05 biasa:f05 biasa:f05 spm1:f05 kenal2 contoh:f06 mula:f06 mula:f06 biasa:f06 biasa:f06 biasa:f06 spm1:f06 kenal3 kenal4 contoh:f07a mula:f07b mula:f07a biasa:f07b biasa:f07a biasa:f07b spm1:f07a contoh:f08 biasa:f08 biasa:f08 biasa:f08 biasa:f08 biasa:f08 spm1:f08');
  eq('4.8 k3 route', seq('k3'), 'teka semak:columns kenal0 contoh:f09 mula:f09 mula:f09 biasa:f09 biasa:f09 biasa:f09 spm1:f09 kenal1 contoh:f10a mula:f10b mula:f10a biasa:f10b biasa:f10a biasa:f10b spm1:f10a');
  eq('4.8 k4 route', seq('k4'), 'teka semak:linear semak:factorise kenal0 kenal1 contoh:f11a mula:f11b mula:f11a biasa:f11b biasa:f11a biasa:f11b spm1:f11b kenal2 kenal3 contoh:f13 mula:f13 mula:f13 apa:f13 biasa:f13 biasa:f13 biasa:f13 spm1:f13 contoh:f12 biasa:f12 biasa:f12 biasa:f12 biasa:f12 biasa:f12 spm1:f12');
  ok('4.8 the Murid never meets f10c (R0 and R3b only), f11a has no Gaya SPM K1, s13 asks Apa Diminta once', !R.acts.some((a) => a.fid === 'f10c') && !R.acts.some((a) => a.fid === 'f11a' && a.kind === 'spm1') && R.acts.filter((a) => a.kind === 'apa').length === 1);
  /* had k4[1] been placed after s11's first item step, s11's ladder would run before it */
  const late = toRoute(CARDS[3].plans[0]);
  late.segments[1].steps = [{ module: 'contoh', items: [{ family: 'f11a', n: 1 }] }, { module: 'kenal', screens: [0, 1] }];
  const R2 = route({ cards: [{ id: 'k4', hook: false, plans: [late] }], skills: { s11: { families: SK.s11.families, streak: 3 } }, rungs: (f) => FAM[f].rungs, asks: (f) => FAM[f].asks, fam2skill: fam2skill, r1: 2 });
  eq('4.8 a Kenal step placed after the item step of its skill is never shown: the ladder runs first, then the plan is skipped (APP js/core/ladder.js:223)', R2.acts.map((a) => a.kind), ['semak', 'semak', 'contoh', 'mula', 'mula', 'biasa', 'biasa', 'biasa', 'spm1']);
  eq('4.8 a skill\'s ladder for an always-right pupil: 7 acts with R1 (R0, 2 R1, 3 R2, R3a); 7 for a choice skill (R0, 5 R2, R3a)', [1 + T1.r1Correct + T1.streak + 1, 1 + T1.choiceStreak + 1], [7, 7]);

  /* ---------- 4.9 time ---------- */
  eq('4.9 Kelas screens per segment, L1 to L7', screensPer, [[10, 13, 20, 3], [11, 10, 15, 3], [11, 13, 16, 3], [11, 10, 17, 3], [11, 11, 17, 3], [13, 12, 13, 3], [11, 10, 15, 3]]);
  eq('4.9 screens per lesson, t4b02 and t4b01', [screensPer.map((s) => s.reduce((a, b) => a + b, 0)), T1.screens.map((s) => s.reduce((a, b) => a + b, 0))], [[46, 39, 43, 41, 42, 41, 39], [46, 50, 42, 45, 39, 37]]);
  [0, 1, 2, 3].forEach((i) => ok('4.9 segment ' + i + ': no t4b02 lesson has more screens than t4b01\'s most', Math.max(...screensPer.map((s) => s[i])) <= Math.max(...T1.screens.map((s) => s[i]))));
  eq('4.9 the largest segments: ulang 13, ajar 13 (t4b01 16), latih 20', [Math.max(...screensPer.map((s) => s[0])), Math.max(...screensPer.map((s) => s[1])), Math.max(...T1.screens.map((s) => s[1])), Math.max(...screensPer.map((s) => s[2]))], [13, 13, 16, 20]);
  eq('4.9 t4b01\'s largest segments: 13, 16, 20 and 3 screens', [0, 1, 2, 3].map((i) => Math.max(...T1.screens.map((s) => s[i]))), [13, 16, 20, 3]);
  eq('4.9 Latih solution lines, L1 to L7, rounded (L5 74.88)', [latihPer.map((x) => Math.round(x)), Math.round(100 * latihPer[4]) / 100], [[40, 50, 32, 42, 75, 45, 50], 74.88]);
  eq('4.9 lines of f09, f10a and f10b: means of their own R2 draws, measured in the 5.11-5.19 part', [FAM.f09.lines, FAM.f10a.lines, FAM.f10b.lines], [6.50, 6.04, 6.09]);
  eq('4.9 only L5\'s Latih asks more working than t4b01\'s heaviest (52.5)', [latihPer.map((x, i) => x > Math.max(...T1.latih) ? 'L' + (i + 1) : null).filter((x) => x), Math.max(...T1.latih)], [['L5'], 52.5]);
  eq('4.9 the other six t4b02 Latih segments at most 50 lines; t4b01 from 31.5 to 52.5', [Math.max(...latihPer.filter((x, i) => i !== 4)), Math.min(...T1.latih), Math.max(...T1.latih)], [50, 31.5, 52.5]);
  eq('4.9 L1: 3 + 2 + 20 + 2 + 1 + 12 = 40 lines', [3 * FAM.f01a.lines + 2 * FAM.f01b.lines + 5 * FAM.f02.lines, 2 * FAM.f01a.lines + 1 * FAM.f01b.lines + 3 * FAM.f02.lines], [25, 15]);
  eq('4.9 items per lesson, t4b01', T1.items, [26, 29, 24, 28, 24, 23]);
  eq('4.9 a carried skill adds one screen to ulang (APP js/core/lesson.js:30-33): L6 then has 14', screensPer[5][0] + 1, 14);

  /* ---------- 4.10 prerequisite checks ---------- */
  eq('4.10 r1: in 52 806 the 8 is the digit (m04), 100 its place value (m03), 800 its digit value (the key); r2: 7^0 = 1, so 0 is m06', [Number('52806'[2]), Math.pow(10, 2), Number('52806'[2]) * Math.pow(10, 2), Math.pow(7, 0)], [8, 100, 800, 1]);
  { const BS = [2, 3, 4, 5, 6, 7, 8, 9], LO = BS.map((b) => Math.max(20, b * b)), HI = BS.map((b) => (b === 2 ? 255 : 400));
    eq('4.10 divide: d from 2 to 9 and N from 20 to 400, the range of f05\'s first division (b from 2 to 9; N from max(20, b^2) to 400, or 255 for b = 2; section 5.7)', [Math.min(...BS), Math.max(...BS), Math.min(...LO), Math.max(...HI), LO.every((l, i) => l <= HI[i])], [2, 9, 20, 400, true]); }
  /* f11b: the second case of B7 (ARC shared/generators/t4b02.js:489-492): n from 4 to 9, each digit from 1 to n - 1;
     the equation a2 n^2 + a1 n + a0 = V less its common factor g = gcd(a2, a1, V - a0) (:477-480) */
  let wsum = 0, needA = 0, negOther = true;
  for (let n = 4; n <= 9; n++) {
    const w = 1 / 6 / Math.pow(n - 1, 3);
    for (let a2 = 1; a2 < n; a2++) for (let a1 = 1; a1 < n; a1++) for (let a0 = 1; a0 < n; a0++) {
      const V = a2 * n * n + a1 * n + a0, g = gcd(gcd(a2, a1), V - a0);
      wsum += w; if (a2 / g > 1) needA += w;
      if (!(-(a1 + a2 * n) / a2 < 0)) negOther = false;
    }
  }
  eq('4.10 f11b: 58.6% keep a leading coefficient above 1 after the common factor is taken out (exact)', (100 * needA / wsum).toFixed(1), '58.6');
  ok('4.10 f11b: the other root is always negative', negOther);
  let v2 = 0, v2A = 0;
  for (let seed = 1; v2 < 20000; seed++) {
    const P = G.specs.b7.gen(K.rng(seed));
    if (P.v !== 2) continue;
    v2++;
    const d = P.s.split('').map(Number), a2 = d[0], a1 = d[1], a0 = d[2], V = fromB(P.s, P.n), g = gcd(gcd(a2, a1), V - a0);
    if (a2 / g > 1) v2A++;
  }
  ok('4.10 f11b: the archive generator itself, 20000 seeded items of its second case, within 1.5 points of 58.6%', Math.abs(100 * v2A / v2 - 58.6) < 1.5, (100 * v2A / v2).toFixed(1));
  const rf = (function (s) { return function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), 1 | t); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })(20261224);
  const FD = [];
  for (let i = 0; i < 5000; i++) FD.push(factoriseDraw(rf));
  ok('4.10 pre.f2b02.factorise draws only a = 1, both kinds', FD.every((P) => P.a === 1) && FD.some((P) => P.kind === 'dos') && FD.some((P) => P.kind === 'tri'));
  /* Q9's seeded sample of the second case of B7 (seeds 1 to 3000, as section 2 counts it) */
  let q9n = 0, q9A = 0;
  for (let seed = 1; seed <= 3000; seed++) {
    const P = G.specs.b7.gen(K.rng(seed));
    if (P.v !== 2) continue;
    q9n++;
    const d = P.s.split('').map(Number), V = fromB(P.s, P.n), g = gcd(gcd(d[0], d[1]), V - d[2]);
    if (d[0] / g > 1) q9A++;
  }
  eq('4.10 Q9 sample: 909 of 1498 (60.7%)', [q9A, q9n, (100 * q9A / q9n).toFixed(1)], [909, 1498, '60.7']);
  eq('4.10 t4b01.f09a: a from 2 to 5 (APP content/t4-b01/families.js:1041)', [2, 3, 4, 5].every((a) => a > 1), true);
  eq('4.10 checks per lesson, the two reused in L6 only', PLANS.map((x) => [].concat(...x.p.segments[0].steps.filter((st) => st.module === 'semak-asas').map((st) => items(st).map((r) => r.fam))).filter((f) => /f1b06|f2b02/.test(f)).length), [0, 0, 0, 0, 0, 2, 0]);
  eq('4.10 without the four new checks, the ulang steps left per lesson', PLANS.map((x) => x.p.segments[0].steps.filter((st) => st.module !== 'semak-asas' || items(st).some((r) => /f1b06|f2b02/.test(r.fam))).length), [0, 2, 2, 2, 2, 3, 2]);
  eq('4.10 one shared pack pre would hold 12 checks (t4b01 8 + 4 new)', T1.prereqs + 4, 12);
  eq('4.10 indices up to n = 5: the sixth digit of a base-two numeral is worth 2^5 = 32, and 9^5 = 59049 fits the six-digit keypad', [Math.pow(2, 5), toB(32, 2).length, toB(63, 2).length <= T1.keypad, Math.pow(9, 5), String(Math.pow(9, 5)).length <= T1.keypad], [32, 6, true, 59049, true]);

  /* 4.10, G1 and 7.7 :553-556: Tanya's ready questions for the six checks in t4b02's run. Copy of APP js/core/tanya.js:16-31
     (the stop words, words()) and :73-74, :80 (a glossary term counts when all its words are in the title, in either language).
     A check has no card (APP js/core/items.js:37) and no principle lists it, so its questions come only from its slips and from
     the terms in its title. The slips its distractors name: linear t4b01.m18 and m27 (APP content/prereq/families.js:59-60),
     factorise t4b01.m10, m23 and m28 (:34-39), as F.familyMis gives them; the four new ones as §4.10 designs them, columns
     without its optional m22. Titles: APP content/packs.js:6 (pack pre) and §4.10. */
  { const STOP = {};
    ('yang dan dari ini itu apa apakah bagaimana macam mana kenapa mengapa ialah adalah untuk dengan saya aku kita kami awak kamu ' +
      'nak hendak mahu boleh tak tidak ada atau juga pun lagi sudah dah cikgu tolong soalan jawapan sahaja hanya dalam pada oleh jika ' +
      'kalau bila maka sebab kerana perlu harus cara buat sini situ the and are was were what which how why for you this that with can ' +
      'could please teacher question answer about from not then when there here does did get find work out into its our your ' +
      'salah betul faham tahu wrong right correct understand know').split(' ').forEach((w) => { STOP[w] = 1; });
    const words = (t) => String(t || '').replace(/\$[^$]*\$/g, ' ').replace(/\\[a-zA-Z]+/g, ' ').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])-([a-z])/g, '$1$2')
      .split(/[^a-z]+/).filter((w) => w.length >= 3 && !STOP[w]);
    const inTitle = (list, tw) => list.length > 0 && list.every((w) => tw.indexOf(w) >= 0);
    const TITLE = {
      'pre.f1b06.linear': ['Persamaan linear', 'Linear equations'],
      'pre.f2b02.factorise': ['Faktorkan ungkapan kuadratik', 'Factorise a quadratic expression'],
      'pre.f0b00.placevalue': ['Nilai tempat dan nilai digit dalam asas sepuluh', 'Place value and digit value in base ten'],
      'pre.f0b00.divide': ['Pembahagian dengan baki', 'Division with a remainder'],
      'pre.f0b00.columns': ['Tambah dan tolak dalam bentuk lazim', 'Column addition and subtraction'],
      'pre.f3b01.indices': ['Indeks: $b^{n}$ dan $b^{0} = 1$', 'Indices: $b^{n}$ and $b^{0} = 1$'] };
    const NAMED = {
      'pre.f1b06.linear': ['t4b01.m18', 't4b01.m27'], 'pre.f2b02.factorise': ['t4b01.m10', 't4b01.m23', 't4b01.m28'],
      'pre.f0b00.placevalue': ['t4b02.m04', 't4b02.m03'], 'pre.f0b00.divide': [], 'pre.f0b00.columns': [],
      'pre.f3b01.indices': ['t4b02.m06', 't4b01.m34'] };
    const terms = (c) => D.glossary.filter((g) => inTitle(words(g[0]), words(TITLE[c][0])) || inTitle(words(g[1]), words(TITLE[c][1]))).map((g) => g[0]);
    const ids = D.pre.map((x) => x[0]);
    eq('4.10 Tanya: glossary terms in each check\'s title (linear, factorise, placevalue, divide, columns, indices)', ids.map((c) => terms(c).length), [0, 0, 4, 1, 1, 0]);
    eq('4.10 Tanya: divide\'s one term is baki / remainder', terms('pre.f0b00.divide'), ['baki']);
    ok('4.10 Tanya: no principle lists a check', D.principles.every((x) => x[1].every((f) => !/^pre\./.test(f))));
    eq('G1: with the chapter\'s own slips alone, the checks that have no Tanya question', ids.filter((c) => !NAMED[c].some((m) => /^t4b02\./.test(m)) && !terms(c).length), ['pre.f1b06.linear', 'pre.f2b02.factorise']);
    ok('G1: with the slips its checks name as well, every check has one to three questions', ids.every((c) => { const q = (NAMED[c].length ? 1 : 0) + (terms(c).length ? 1 : 0); return q >= 1 && q <= 3; }));
    const t1 = [...new Set([].concat(...ids.map((c) => NAMED[c])).filter((m) => /^t4b01\./.test(m)))].sort();
    eq('7.7 :553-555: the t4b01 ids that t4b02\'s checks name', t1, ['t4b01.m10', 't4b01.m18', 't4b01.m23', 't4b01.m27', 't4b01.m28', 't4b01.m34']);
    eq('7.7 :553-555: slips in t4b02\'s run, its 27 and those six', D.mis.length + t1.length, 33);
  }

  /* ---------- 4.11 principles and Kenapa? ---------- */
  eq('4.11 principle ids p01 to p25', D.principles.map((p) => p[0]), Array.from({ length: 25 }, (_, i) => 'p' + String(i + 1).padStart(2, '0')));
  eq('4.11 strands cover p01 to p25 once', [].concat(...D.strands.map((s) => s[1])), Array.from({ length: 25 }, (_, i) => i + 1));
  eq('4.11 seven strands', D.strands.length, 7);
  D.principles.forEach(([id, ub]) => ok('4.11 ' + id + ' used_by names families', ub.length >= 1 && ub.every((f) => !!FAM[f])));
  /* Tanya's rules question lists every principle whose used_by holds the family (APP js/core/tanya.js:78, :87); the test allows 1 to 4 (APP tests/unit.test.cjs:563) */
  eq('4.11 every family is in one to four used_by lists', Object.keys(FAM).filter((f) => { const k = D.principles.filter((p) => p[1].indexOf(f) >= 0).length; return k < 1 || k > 4; }), []);
  eq('4.11 Kenapa? rows', D.kenapa.length, 11);
  D.kenapa.forEach(([f, kz]) => {
    const pr = (id) => D.principles.filter((p) => 't4b02.' + p[0] === id)[0];
    ok('4.11 Kenapa ' + f + ': the rule and two foils are distinct principles whose used_by holds ' + f, [kz.rule].concat(kz.foils).every((id) => pr(id) && pr(id)[1].indexOf(f) >= 0) && new Set([kz.rule].concat(kz.foils)).size === 3);
  });
  const explained = [].concat(...PLANS.map((x) => [].concat(...x.p.segments.map((g) => [].concat(...g.steps.map((st) => items(st).filter((r) => r.explain).map((r) => r.fam))))))).sort();
  eq('4.11 the 11 explain flags are on the 11 Kenapa? families, once each', explained, D.kenapa.map((x) => x[0]).sort());

  /* ---------- 4.12 glossary: each term on its archive line (ARC content:762-778), in order ---------- */
  const GL = textOf('src/tools/content_t4b02.py');
  D.glossary.forEach(([ms, en], i) => ok('4.12 glossary ' + en + ' / ' + ms + ' at ARC content:' + (762 + i), GL[761 + i].indexOf('("' + en + ' · ' + ms + '"') >= 0, GL[761 + i].slice(0, 60)));
  eq('4.12 one term is spelled the same in both languages (digit)', D.glossary.filter(([ms, en]) => ms.toLowerCase() === en.toLowerCase()).map((g) => g[0]), ['digit']);
  ok('4.12 ARC content:778 defines regroup with membawa and mengambil', /membawa 1/.test(GL[777]) && /mengambil 1/.test(GL[777]) && /carrying 1/.test(GL[777]) && /borrowing 1/.test(GL[777]));

  /* ---------- 4.13 Paper 2 in parts ---------- */
  D.paper2.forEach((f) => ok('4.13 ' + f + ': part marks add up to the family marks, and part mark lines to the part marks', FAM[f].parts.reduce((a, p) => a + p[1], 0) === FAM[f].marks && FAM[f].parts.every((p) => p[2].split(' ').reduce((a, m) => a + (/^[KNP]1$/.test(m) ? 1 : 0), 0) === p[1])));
  eq('4.13 marks and parts', D.paper2.map((f) => FAM[f].marks + ':' + FAM[f].parts.length), ['5:3', '3:2', '4:2', '5:2', '5:2', '6:3']);
  /* the parts with a confirm (section 5): every part but the last needs one (APP tests/unit.test.cjs:390); no part is a show part */
  const CONFIRM = { f03: ['a', 'b', 'c'], f06: ['a'], f10c: ['a', 'b'], f11a: ['a'], f11b: ['a'], f13: ['a', 'b'] };
  D.paper2.forEach((f) => ok('4.13 ' + f + ': every part but the last has a confirm', FAM[f].parts.slice(0, -1).every((p) => CONFIRM[f].indexOf(p[0]) >= 0)));
  eq('4.13 archive schemes: x1 total 5, x4 total 6; B8 marks 5 (Q11)', [/\], 5\)/.test(GL.slice(616, 618).join(' ')) || /, 5\) \+/.test(GL.slice(616, 619).join(' ')), /\], 6\) \+ "<\/div>"\)/.test(GL[695]), G.specs.b8.marks], [true, true, 5]);

  /* ---------- 4.14 Explorer tasks, parked ---------- */
  eq('4.14 x1: 23 in fives = 43_5', toB(23, 5), '43');
  eq('4.14 x2: 26 = 222_3, 27 = 1000_3', [toB(26, 3), toB(27, 3)], ['222', '1000']);
  eq('4.14 x3: 44 = 101100_2; read downward 1101_2 = 13; 45 = 101101_2 reads the same both ways', [toB(44, 2), fromB('1101', 2), toB(45, 2) === toB(45, 2).split('').reverse().join('')], ['101100', 13, true]);
  eq('4.14 x4: 1011100_2 = 92 = 134_8; from the left 560_8 = 368', [fromB('1011100', 2), groupR('1011100', 3), fromB('560', 8)], [92, '134', 368]);
  eq('4.14 x5: 243_5 + 132_5 = 430_5; x6: 402_5 - 143_5 = 204_5', [addCols('243', '132', 5, 'b'), subCols('402', '143', 5, 'b')], ['430', '204']);
  eq('4.14 Explorer tasks per card, and their Kelas use', D.explorer.map((x) => x[0] + ':' + x[2] + ':kenal' + x[3].join() + ':q' + (x[4] + 1)), ['x1:k1:kenal0:q1', 'x2:k1:kenal2:q2', 'x3:k2:kenal0:q1', 'x4:k2:kenal3:q2', 'x5:k3:kenal0:q1', 'x6:k3:kenal1:q2']);
  eq('4.14 no teroka step in any plan', PLANS.filter((x) => x.p.segments.some((g) => g.steps.some((st) => st.module === 'teroka'))).length, 0);

  /* ---------- 4.15 decisions ---------- */
  ok('4.15 f11a: no R3a; f11b carries the R3a of s11', FAM.f11a.rungs.indexOf('R3a') < 0 && FAM.f11b.rungs.indexOf('R3a') >= 0);
  const B7SRC = textOf('shared/generators/t4b02.js');
  ok('4.15 B7 second answer: toB of the given value V for an unknown digit, fromB(t, n) for an unknown base (ARC gen:502-503)', /P\.v === 1 \? toB\(b7V\(P\), P\.c\) : String\(fromB\(P\.t, P\.n\)\)/.test(B7SRC[502]));
  let v1Free = true, v1n = 0, v2Needs = true, v2n = 0;
  for (let seed = 1; seed <= 4000; seed++) {
    const P = G.specs.b7.gen(K.rng(seed)), sec = G.specs.b7.fields[1].fn(P), txt = JSON.stringify(G.specs.b7.text(P));
    if (P.v === 1) {
      v1n++;
      const V = fromB(P.s, P.b);
      /* the value V is printed in the question, and the second answer is V in base c: k is not needed */
      if (!(sec === Number(toB(V, P.c)) && txt.indexOf(String(V)) >= 0)) v1Free = false;
    } else {
      v2n++;
      if (sec !== fromB(P.t, P.n)) v2Needs = false;
    }
  }
  ok('4.15 B7 unknown digit: the second answer is the given value written in base c, so it needs no k (archive generator, 4000 seeds)', v1Free && v1n > 1500, v1n);
  ok('4.15 B7 unknown base: the second answer is the value of t in base n, so it needs n', v2Needs && v2n > 1500, v2n);
  ok('4.15 family ids f01a and f07a, not f01 and f07 (APP js/kelas.js:343-344)', !FAM.f01 && !FAM.f07 && !!FAM.f01a && !!FAM.f07a);
  eq('4.15 Kenal checks with a figure (G14), and families with a figure', [allKenal.filter((x) => x.figure).length, Object.keys(FAM).filter((f) => FAM[f].figure).length], [5, 5]);

  /* ---------- ARC lines cited in section 4 ---------- */
  const CITE = [
    ['src/tools/content_t4b02.py', 200, 200, /"minutes": \{"n1": 6/], ['src/tools/content_t4b02.py', 206, 206, /prediction/],
    ['src/tools/content_t4b02.py', 229, 234, /2\.1\.4/], ['src/tools/content_t4b02.py', 247, 253, /TP\(6\)/],
    ['src/tools/content_t4b02.py', 258, 258, /52&nbsp;806/],
    ['src/tools/content_t4b02.py', 259, 259, /\("a", "8", "8"\), \("b", "100", "100"\), \("c", "800", "800"\)\], "c"/], ['src/tools/content_t4b02.py', 263, 263, /\("a", "0", "0"\), \("b", "1", "1"\), \("c", "7", "7"\)\], "b"/], ['src/tools/content_t4b02.py', 262, 265, /7<sup>0<\/sup>/],
    ['src/tools/content_t4b02.py', 323, 331, /23 marbles/], ['src/tools/content_t4b02.py', 332, 338, /Five itself is written/],
    ['src/tools/content_t4b02.py', 339, 344, /N\("212", 3\)/], ['src/tools/content_t4b02.py', 347, 351, /digit demi digit/],
    ['src/tools/content_t4b02.py', 368, 380, /Digit value and number value/], ['src/tools/content_t4b02.py', 382, 387, /bentuk cerakinan/],
    ['src/tools/content_t4b02.py', 388, 390, /2&nbsp;×&nbsp;125&nbsp;=&nbsp;250/], ['src/tools/content_t4b02.py', 401, 416, /from the bottom up/],
    ['src/tools/content_t4b02.py', 417, 429, /Method 2: by place values/], ['src/tools/content_t4b02.py', 419, 419, /ambil setiap nilai tempat/],
    ['src/tools/content_t4b02.py', 427, 427, /mengandungi satu 27[\s\S]*boleh mengambil nilainya/], ['src/tools/content_t4b02.py', 430, 433, /"q3", "19 written in base 3 is"/],
    ['src/tools/content_t4b02.py', 436, 436, /Atau ambil nilai tempat terbesar/], ['src/tools/content_t4b02.py', 441, 448, /11200/],
    ['src/tools/content_t4b02.py', 447, 448, /A shortcut exists only when one base is a power of the other[\s\S]*Jalan pintas hanya wujud apabila satu asas ialah kuasa bagi asas yang lain/],
    ['src/tools/content_t4b02.py', 449, 462, /group3/], ['src/tools/content_t4b02.py', 463, 470, /N\('35', 8\)/],
    ['src/tools/content_t4b02.py', 469, 470, /N\('11101', 2\)/], ['src/tools/content_t4b02.py', 471, 474, /"q4"/],
    ['src/tools/content_t4b02.py', 481, 493, /73 \+ 42 = 115/], ['src/tools/content_t4b02.py', 494, 509, /102 − 48 = 54/],
    ['src/tools/content_t4b02.py', 524, 525, /a few kinds/], ['src/tools/content_t4b02.py', 526, 534, /2 × \{n\} \+ 1 = 13/],
    ['src/tools/content_t4b02.py', 535, 539, /\{n\} = −\{FR\(11, 2\)\}/], ['src/tools/content_t4b02.py', 540, 546, /= 59/],
    ['src/tools/content_t4b02.py', 547, 551, /8 packets to a box/], ['src/tools/content_t4b02.py', 564, 568, /TP\(6\)/],
    ['src/tools/content_t4b02.py', 596, 618, /"P1"/], ['src/tools/content_t4b02.py', 674, 696, /"N1"\)\], 6\)/],
    ['src/tools/content_t4b02.py', 742, 743, /44 read downward/], ['src/tools/content_t4b02.py', 745, 756, /"sub"/],
    ['src/tools/content_t4b02.py', 762, 778, /regroup · mengumpul semula/], ['src/tools/content_t4b02.py', 778, 778, /membawa 1/],
    ['src/tools/content_t4b02.py', 810, 816, /Slides 9–11/],
    ['shared/generators/t4b02.js', 161, 162, /passes 1 on and keeps/], ['shared/generators/t4b02.js', 193, 193, /marks: 3/],
    ['shared/generators/t4b02.js', 262, 265, /A term with no digit in front/], ['shared/generators/t4b02.js', 272, 278, /a place value that is missing gets the digit 0/],
    ['shared/generators/t4b02.js', 468, 544, /S\.b7 = \{/], ['shared/generators/t4b02.js', 477, 480, /common factor/],
    ['shared/generators/t4b02.js', 482, 482, /marks: 5/], ['shared/generators/t4b02.js', 489, 492, /K\.ri\(r, 4, 9\)/],
    ['shared/generators/t4b02.js', 502, 503, /toB\(b7V\(P\), P\.c\)/], ['shared/generators/t4b02.js', 540, 540, /A base is a whole number greater than each of its digits/],
    ['shared/generators/t4b02.js', 563, 563, /marks: 5/], ['shared/generators/t4b02.js', 588, 590, /add in base/],
    ['DECISIONS.md', 52, 52, /44 → 101100₂/], ['DECISIONS.md', 100, 111, /mengumpul semula/], ['DECISIONS.md', 104, 104, /1 dikumpul semula/],
    ['LICENSE.md', 3, 3, /Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia/], ['AI_USAGE.md', 22, 24, /Form 4 Chapter 2/],
    ['DECISIONS.md', 34, 34, /The AI model is named in the commit trailers only \(`Assisted-by:`\), not in the files/],
    ['shared/generators/core.js', 15, 15, /function rng\(seed\)/],
    ['shared/generators/t4b02.js', 2, 2, /Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia/],
    ['src/tools/content_t4b02.py', 195, 195, /"Number Bases", "Asas Nombor"/], ['src/tools/content_t4b02.py', 198, 198, /SK 2\.1, with four learning standards \(SP 2\.1\.1 to 2\.1\.4\)/],
    ['src/tools/content_t4b02.py', 236, 243, /OUTCOMES = \[[\s\S]*by grouping the digits/], ['src/tools/content_t4b02.py', 258, 261, /"r1", "What is the value of the digit 8 in 52&nbsp;806\?"/],
    ['src/tools/content_t4b02.py', 258, 265, /"r1"[\s\S]*"r2", "Find the value of 7<sup>0<\/sup>\."/], ['src/tools/content_t4b02.py', 327, 328, /FIG\(A, "collect", f"The same 23 marbles/],
    ['src/tools/content_t4b02.py', 332, 334, /The digits of base \{b\}[\s\S]*uses exactly \{b\} digits/], ['src/tools/content_t4b02.py', 335, 336, /Why is there no digit 5 in base five\?/],
    ['src/tools/content_t4b02.py', 337, 338, /Five itself is written \{N\('10', 5\)\}/], ['src/tools/content_t4b02.py', 364, 380, /five times the place on its right[\s\S]*DEF\("Place value"/],
    ['src/tools/content_t4b02.py', 382, 384, /FIG\(A, "placechart"[\s\S]*add up to the number value, 329/], ['src/tools/content_t4b02.py', 385, 390, /expanded form[\s\S]*2&nbsp;×&nbsp;125&nbsp;=&nbsp;250/],
    ['src/tools/content_t4b02.py', 391, 394, /"q2"[\s\S]*3 × 25 = 75/], ['src/tools/content_t4b02.py', 396, 398, /Number value = the sum of the digit values/],
    ['src/tools/content_t4b02.py', 401, 413, /one round of collecting[\s\S]*Why from the bottom up\?/], ['src/tools/content_t4b02.py', 410, 411, /FIG\(A, "ladder"[\s\S]*45&nbsp;=&nbsp;\{N\('101101', 2\)\}/],
    ['src/tools/content_t4b02.py', 455, 456, /FIG\(A, "group3", "Grouping in threes from the right/], ['src/tools/content_t4b02.py', 486, 487, /FIG\(A, "carry", f"\{N\('243', 5\)\} \+ \{N\('132', 5\)\}/],
    ['src/tools/content_t4b02.py', 547, 559, /A packing situation[\s\S]*which base does it ask for\?/], ['src/tools/content_t4b02.py', 649, 672, /Example 3[\s\S]*"N1"\)\], 4\)/],
    ['src/tools/content_t4b02.py', 718, 721, /"a4", "Which two bases can be converted into each other by grouping the digits in threes\?"/],
    ['src/tools/content_t4b02.py', 726, 729, /"a6", "Which number is the largest\?"[\s\S]*8 \+ 4 \+ 1 = 13[\s\S]*12 \+ 2 = 14[\s\S]*9 \+ 6 \+ 0 = 15/],
    ['src/tools/content_t4b02.py', 762, 762, /Asas yang kita gunakan setiap hari/], ['src/tools/content_t4b02.py', 810, 811, /one lesson of about 65 minutes: slides 1-5/],
    ['src/tools/content_t4b02.py', 816, 816, /Slides 9–11 \(addition, subtraction, an unknown digit or base\)/]
  ];
  CITE.forEach(([p, a, b, re]) => {
    const L = textOf(p);
    ok('ARC ' + p + ':' + a + (b > a ? '-' + b : '') + ' holds ' + re, b <= L.length && re.test(L.slice(a - 1, b).join('\n')));
  });

  /* ---------- end ---------- */
  if (fails.length) { fails.forEach((f) => console.log('§4: FAIL ' + f)); console.log('§4: ' + fails.length + ' of ' + count + ' checks failed'); process.exitCode = 1; }
  else console.log('§4: ALL OK (' + count + ' checks)');
})();

(function () {
  /* ---------- part §5.1-5.10: §5.1 to §5.10 ---------- */
  /* BRIEF_T4B02 §5.1 to §5.10 (families f01a, f01b, f02, f03, f04, f05, f06, f07a, f07b): every number the section states,
   * recomputed. Each family is re-implemented as the section specifies it. Rates are exact: each generator's draw
   * distribution is enumerated with its weights (uniform draws; a redraw by rejection renormalises), and the port of each
   * archive generator draws the archive's own items for the same seeds (ARC shared/generators/t4b02.js, ARC core.js rng).
   * Keys are computed two ways: by the section's rule and by the archive field or parseInt/toString. Every hint, goal and
   * shown line is tested on every item of its space with the players' give-away rule (re-implemented) and with a stricter
   * digit-string test.
   * Node built-ins only. Prints "§5.1-5.10: ALL OK (<n> checks)" or each failure (and sets process.exitCode = 1).
   * BRIEF_DUMP=1 also prints the example items and the measured numbers. */
  const path = require('path');
  const ARC = process.env.ARC_DIR || path.resolve(__dirname, '..', '..');
  const GEN = require(path.join(ARC, 'shared/generators/t4b02.js'));
  const K = require(path.join(ARC, 'shared/generators/core.js'));
  const S = GEN.specs;
  const DUMP = !!process.env.BRIEF_DUMP;


  let checks = 0;
  const fails = [];
  function ok(label, cond, got) {
    checks++;
    if (!cond) fails.push(label + (got === undefined ? '' : ' (got ' + JSON.stringify(got) + ')'));
    return !!cond;
  }
  const OUT = {};
  const put = (k, v) => { OUT[k] = v; return v; };
  const pct1 = (x) => Math.round(1000 * x) / 10;          // a share as a percentage with one decimal
  function eqPct(label, share, want) { ok(label + ' = ' + want + '%', pct1(share) === want, pct1(share)); }

  /* the archive generators' line ranges as the section cites them, and the split of B1 to B8 over the 18 families */
  {
    const lines = arcRead(ARC, 'shared/generators/t4b02.js').split('\n');
    const R = [[185, 234], [236, 283], [285, 307], [309, 335], [337, 393], [395, 466], [468, 544], [546, 605]];
    ok('archive: B1 to B8 start and end at the cited lines', R.every(([a, z], i) => lines[a - 1].indexOf('---- B' + (i + 1) + ' ·') >= 0 && lines[z - 1] === '  };' && (i === 7 || z < R[i + 1][0])));
    const SPLIT = { B1: ['f02', 'f03'], B2: ['f04'], B3: ['f05'], B4: ['f06'], B5: ['f07a', 'f07b'], B6: ['f09', 'f10a', 'f10b', 'f10c'], B7: ['f11a', 'f11b'], B8: ['f13'], new: ['f01a', 'f01b', 'f08', 'f12'] };
    const fams = [].concat.apply([], Object.keys(SPLIT).map((k) => SPLIT[k]));
    ok('archive: the split covers 18 distinct families', fams.length === 18 && new Set(fams).size === 18 && GEN.order.join() === 'b1,b2,b3,b4,b5,b6,b7,b8');
    const C = arcRead(ARC, 'src/tools/content_t4b02.py').split('\n');
    const at = { 347: 'Reading a numeral', 354: 'QC("q1"', 391: 'QC("q2"', 471: 'QC("q4"', 464: "N('53', 8)", 469: "N('35', 8)", 596: 'Example 1', 617: 'SCHEME(', 620: 'Example 2', 706: 'MCQ("a1"', 710: 'MCQ("a2"', 714: 'MCQ("a3"', 732: 'SLIP("c1"', 751: '("octal"' };
    ok('archive content: the cited lines hold the cited items', Object.keys(at).every((n) => C[n - 1].indexOf(at[n]) >= 0), Object.keys(at).filter((n) => C[n - 1].indexOf(at[n]) < 0));
  }

  /* ---------- numerals (as ARC shared/generators/t4b02.js:40-47) ---------- */
  function toB(v, b) { let s = ''; do { s = (v % b) + s; v = Math.floor(v / b); } while (v > 0); return s; }
  function fromB(s, b) { let v = 0; for (const c of String(s)) v = v * b + (c.charCodeAt(0) - 48); return v; }
  function dg(s, p) { return p < s.length ? s.charCodeAt(s.length - 1 - p) - 48 : 0; }
  function pow(b, p) { let v = 1; while (p-- > 0) v *= b; return v; }
  function round(s) { return /^[1-9]0+$/.test(s); }
  const rev = (s) => String(s).split('').reverse().join('');
  const strip = (s) => String(s).replace(/^0+(?=\d)/, '');
  const typed = (s) => Number(strip(s));                   // the digit string as the int slot holds it (ML.parseNum drops leading zeros)
  const noZeros = (s) => s.replace(/0/g, '');
  const digitsOK = (s, b) => String(s).split('').every((c) => +c < b);
  const zeros = (k) => '0'.repeat(Math.max(0, k));
  function allNumerals(b, len) {                            // every numeral of base b with len digits, no leading 0
    const out = [];
    const rec = (pre) => { if (pre.length === len) { out.push(pre); return; } for (let d = pre ? 0 : 1; d < b; d++) rec(pre + d); };
    rec(''); return out;
  }
  const EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];        // ARC t4b02.js:31
  const MS = ['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'];   // ARC t4b02.js:32
  const ORD = [['first', 'pertama'], ['second', 'kedua'], ['third', 'ketiga'], ['fourth', 'keempat'], ['fifth', 'kelima'], ['sixth', 'keenam'], ['seventh', 'ketujuh']];  // ARC :33
  const T = (ms, en) => ({ ms: ms, en: en });
  const W = (b) => T(MS[b], EN[b]);
  const NB = (s, b) => s + '_{' + b + '}';
  const $ = (x) => '$' + x + '$';

  /* the section's wording, with placeholders {name}: fill(t, vars) puts in the values of one item; a pair {ms, en}
     gives each language its own word */
  function fill(t, v) {
    const one = (str, lang) => str.replace(/\{([A-Za-z][A-Za-z0-9]*)\}/g, (m0, k) => {
      if (!(k in v)) return m0;
      const x = v[k]; return (x && typeof x === 'object') ? x[lang] : String(x);
    });
    return T(one(t.ms, 'ms'), one(t.en, 'en'));
  }
  const unfilled = (t) => /\{[A-Za-z][A-Za-z0-9]*\}/.test(t.ms + t.en);

  /* ---------- the TeX subset of the players (APP js/core/tex.js:5-14): commands used here, then plain tokens ---------- */
  function texOK(x) {
    const r = String(x).replace(/\\(times|to|quad)\b|\\;|\\,/g, ' ');
    return !/\\/.test(r) && /^[0-9A-Za-z+\-=(),_^{} ]*$/.test(r);
  }
  function mathsOf(t) { const out = []; String(t).replace(/\$([^$]*)\$/g, (m0, x) => { out.push(x); return m0; }); return out; }
  const proseOK = (s) => s.split('$').every((seg, i) => i % 2 === 1 || !/[\\^_{}]/.test(seg));   // no TeX outside $...$
  function textTeXOK(t) { return [t.ms, t.en].every((s) => (s.split('$').length % 2 === 1) && mathsOf(s).every(texOK) && proseOK(s)) && JSON.stringify(mathsOf(t.ms)) === JSON.stringify(mathsOf(t.en)); }
  const noPronoun = (t) => !/\b(kamu|awak|anda)\b/i.test(t.ms);

  /* ---------- the players' seeded generator (APP content/lib/mathlib.js:20-41) = the archive's (ARC core.js:15-23) ---------- */
  function rng(seed) {
    let t = seed >>> 0;
    function next() { t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }
    return {
      next: next,
      int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
      pick: (a) => a[Math.floor(next() * a.length)],
      shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); const x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
    };
  }
  function numeral(R, b, len) { let s = String(R.int(1, b - 1)); while (s.length < len) s += R.int(0, b - 1); return s; }   // ARC t4b02.js:44

  /* ---------- the players' give-away rule (APP js/core/items.js:202-232), re-implemented; TX.numTex of a whole number
     is String(v) (APP js/core/tex.js:143-145, content/lib/mathlib.js:45-48) ---------- */
  function leaks(list, slots, ans, strict) {
    const src = list.filter(Boolean).map((x) => typeof x === 'string' ? x : (x.ms || '') + ' ' + (x.en || '')).join(' ')
      .replace(/\^\{[^}]*\}|\^[0-9]/g, ' ');
    if (!src) return false;
    const esc = (w) => String(w).replace(/[\\{}()[\]^$.*+?|]/g, '\\$&');
    return (slots || []).some((sl) => {
      const v = ans[sl.k]; if (v === undefined) return false;
      if (sl.type === 'choice') {
        const o = (sl.opts || []).filter((x) => x.k === v)[0];
        return !!o && [o.t.ms, o.t.en].some((w) => !!w && new RegExp('(^|[^\\p{L}])' + esc(w) + '([^\\p{L}]|$)', 'iu').test(src));
      }
      return (Array.isArray(v) ? v : [v]).some((x) => {
        if (typeof x !== 'number' || (!strict && Math.abs(x) <= 1)) return false;
        return new RegExp((x < 0 ? '(^|[^0-9.])' : '(^|[^0-9.\\u2212-])') + esc(String(x)) + '([^0-9.]|$)').test(src);
      });
    });
  }
  function statesAll(list, slots, ans) {
    const vals = [];
    (slots || []).forEach((sl) => { const v = ans[sl.k]; if (v === undefined) return; (Array.isArray(v) ? v : [v]).forEach((x) => { const a = {}; a[sl.k] = x; vals.push({ sl: sl, a: a }); }); });
    const telling = vals.some((p) => { const x = p.a[p.sl.k]; return typeof x !== 'number' || Math.abs(x) > 1; });
    return telling && vals.every((p) => leaks(list, [p.sl], p.a, true));
  }
  /* this section's stricter test: the key's digit string anywhere, with or without its base, a full stop after it included */
  function holds(list, key) {
    const src = list.filter(Boolean).map((x) => typeof x === 'string' ? x : (x.ms || '') + ' ' + (x.en || '')).join(' ').replace(/\^\{[^}]*\}|\^[0-9]/g, ' ');
    return new RegExp('(^|[^0-9])' + String(key) + '([^0-9]|$)').test(src);
  }
  const selfTests = [
    leaks(['So the roots are $x = -5$ and $x = 2$.'], [{ k: 'x1', type: 'int' }, { k: 'x2', type: 'int' }], { x1: -5, x2: 2 }, false),
    !leaks(['Substitute $x = -4$.'], [{ k: 'v', type: 'int' }], { v: 4 }, false),
    !leaks(['Substitute $x = -1$: $(-1)^{2}$ is positive.'], [{ k: 'v', type: 'int' }], { v: 2 }, false),
    leaks(['dalam $2304_{5}$'], [{ k: 'v', type: 'int' }], { v: 5 }, false),            // G24: a base subscript reads as a number
    !leaks(['ialah 5^{2} = 25.'], [{ k: 'v', type: 'int' }], { v: 25 }, false) && holds(['ialah 5^{2} = 25.'], 25),   // a full stop hides 25 from the players' rule
    statesAll(['So the roots are $x = -5$ and $x = 2$.'], [{ k: 'x1', type: 'int' }, { k: 'x2', type: 'int' }], { x1: -5, x2: 2 })
  ];
  ok('give-away rule: the players\' own cases (APP tests/unit.test.cjs:105-110), G24, and the full-stop gap', selfTests.every(Boolean), selfTests);

  /* ---------- archive wording as the players would hold it: bi(en, ms) (ARC core.js:27) split by language, text outside
     both spans shared, mth/eqn spans as $...$, <sub>/<sup> as _{} and ^{}, screen-reader spans dropped ---------- */
  function spanAt(html, i) {
    const re = /<span\b[^>]*>|<\/span>/g; re.lastIndex = i; let depth = 0, m;
    while ((m = re.exec(html))) { if (m[0][1] === '/') { depth--; if (!depth) return { inner: html.slice(html.indexOf('>', i) + 1, m.index), end: re.lastIndex }; } else depth++; }
    return null;
  }
  function arcTeX(html) {
    let x = html, prev;
    do { prev = x; x = x.replace(/<span class="vh">(?:(?!<span|<\/span>)[\s\S])*<\/span>/g, ''); } while (x !== prev);
    do { prev = x; x = x.replace(/<span class="vh">(?:<span class="(?:en|ms)">[^<]*<\/span>)*<\/span>/g, ''); } while (x !== prev);
    const parts = { en: '', ms: '', both: '' };
    let i = 0;
    while (i < x.length) {
      const m = /<span class="(en|ms)">/.exec(x.slice(i));
      if (!m) { parts.both += x.slice(i); break; }
      parts.both += x.slice(i, i + m.index);
      const sp = spanAt(x, i + m.index);
      parts[m[1]] += sp.inner; i = sp.end;
    }
    const conv = (h) => h.replace(/<span class="(?:mth|eqn)">([\s\S]*?)<\/span>/g, (m0, y) => ' $' + y + '$ ')
      .replace(/<sub>([^<]*)<\/sub>/g, '_{$1}').replace(/<sup>([^<]*)<\/sup>/g, '^{$1}').replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ').replace(/×/g, '\\times').replace(/÷/g, '\\div').replace(/\s+/g, ' ').replace(/ ([.,:])/g, '$1').trim();
    /* the porting rule: a formula written in prose (8 = 2<sup>3</sup>) and a times sign in prose go between $...$ */
    const prose = (x) => x.split('$').map((seg, i) => i % 2 ? seg : seg.replace(/(\d+ = \d+\^\{\d+\})/g, '$$$1$$').replace(/\\times/g, '$$\\times$$')).join('$');
    return T(prose(conv(parts.ms + ' ' + parts.both)), prose(conv(parts.en + ' ' + parts.both)));
  }
  /* a say carried from an archive solution: its words, in each language, are found in the solution as the players would hold it */
  function inArc(html, t) { const a = arcTeX(html); return norm(a.ms).indexOf(norm(t.ms)) >= 0 && norm(a.en).indexOf(norm(t.en)) >= 0; }
  const norm = (s) => s.replace(/\$/g, '').replace(/\\;|\\quad/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,:;])/g, '$1').trim();
  const sameText = (a, b) => norm(a.ms) === norm(b.ms) && norm(a.en) === norm(b.en);

  /* ---------- weighted spaces ---------- */
  function share(list, pred, cond) {
    let a = 0, t = 0;
    list.forEach((x) => { if (cond && !cond(x)) return; t += x.w; if (pred(x)) a += x.w; });
    return a / t;
  }
  function renorm(list) { const t = list.reduce((a, x) => a + x.w, 0); return list.map((x) => Object.assign({}, x, { w: x.w / t })); }
  function repeatChance(ps, k) {                           // the chance that k draws repeat an item: 1 - k! e_k(p)
    const e = [1].concat(new Array(k).fill(0));
    ps.forEach((p) => { for (let j = k; j >= 1; j--) e[j] += e[j - 1] * p; });
    let f = 1; for (let j = 2; j <= k; j++) f *= j;
    return 1 - f * e[k];
  }
  const uniformRepeat = (n, k) => { let q = 1; for (let i = 0; i < k; i++) q *= (n - i) / n; return 1 - q; };

  /* a distractor list in priority order: a value already given (the key first) is skipped, so the first id keeps a shared
     value, as t4b01's f02cands does (APP content/t4-b01/families.js:218-227) */
  function cands(key, list) {
    const seen = {}; seen[key] = 1; const out = [];
    list.forEach((c) => { if (c.v === null || c.v === undefined || Number.isNaN(c.v)) return; if (seen[c.v]) return; seen[c.v] = 1; out.push(c); });
    return out;
  }
  /* the R3a option rule of this section for a numeral answer: a candidate with a digit not less than the base is skipped
     (only m26, the base-ten value, can hold one: every other candidate is built from digits of the base) */
  function plausible(key, list, b) {
    return list.filter((c) => digitsOK(String(c.v), b));
  }

  /* ---------- worked lines: checks shared by every family ----------
     R1 (APP js/murid.js:1104-1109) shows the lines before the open line, then the open line (goal, else say);
     the R2 bottom-out (APP js/murid.js:1215-1223) shows every line, the last blankable one open (F.faded, familylib.js:121-126) */
  const lineText = (s) => [s.say, s.math ? $(s.math) : null, s.text].filter(Boolean);
  function openShows(s) { return s.goal ? [s.goal] : [s.say]; }
  /* `base`: an answer equal to the base is not looked for in the other lines, which name the base as the stem does
     (a place value at u = 1 is the base itself; G24) */
  const shownOK = (vals, base) => vals.every((x) => x !== base);
  function fadeCheck(steps, k, base) {
    const idx = []; steps.forEach((s, i) => { if (s.blank) idx.push(i); });
    const open = idx.slice(Math.max(0, idx.length - k)), bad = [];
    open.forEach((oi) => {
      const s = steps[oi], sl = s.blank.slots, ans = s.blank.answer;
      const before = steps.slice(0, oi).filter((x, i) => open.indexOf(i) < 0).reduce((a, x) => a.concat(lineText(x)), []);
      if (shownOK(Object.values(ans), base) && leaks(before, sl, ans, false)) bad.push(s.id + ': a line before states it');
      if (leaks(openShows(s), sl, ans, true)) bad.push(s.id + ': its goal states it');
      if (!s.goal && statesAll([s.say], sl, ans)) bad.push(s.id + ': its say states it');
    });
    return bad;
  }
  function bottomCheck(steps, base) {
    const idx = []; steps.forEach((s, i) => { if (s.blank) idx.push(i); });
    const oi = idx[idx.length - 1], s = steps[oi], bad = [];
    const others = steps.filter((x, i) => i !== oi).reduce((a, x) => a.concat(lineText(x)), []);
    if (shownOK(Object.values(s.blank.answer), base) && leaks(others, s.blank.slots, s.blank.answer, false)) bad.push(s.id + ': another line states it');
    if (leaks(openShows(s), s.blank.slots, s.blank.answer, true)) bad.push(s.id + ': its goal states it');
    if (!s.goal && statesAll([s.say], s.blank.slots, s.blank.answer)) bad.push(s.id + ': its say states it');
    return bad;
  }
  function blankCount(steps) { return steps.filter((s) => s.blank).length; }
  function stepsTeXOK(steps) { return steps.every((s) => textTeXOK(s.say) && (!s.goal || textTeXOK(s.goal)) && (!s.text || textTeXOK(s.text)) && (!s.math || texOK(s.math)) && noPronoun(s.say) && (!s.goal || noPronoun(s.goal))); }
  /* the Cari Silap shape (APP content/lib/familylib.js:22-28, :341-367): every line after the planted one is carried or
     unaffected; the fix line is the first planted or carried line with a blank */
  function csCheck(steps, es) {
    if (new Set(steps.map((s) => s.id)).size !== steps.length) return 'a step id repeats';     // ids are unique within an item (5.1)
    const i = steps.findIndex((s) => s.id === es.stepId); if (i < 0) return 'no planted line';
    const later = steps.slice(i + 1).map((s) => s.id), cov = (es.carry || []).map((c) => c.stepId).concat(es.unaffected || []);
    if (later.some((id) => cov.indexOf(id) < 0) || cov.some((id) => later.indexOf(id) < 0)) return 'later lines not all carried or unaffected';
    const fix = [es.stepId].concat((es.carry || []).filter((c) => !c.drop).map((c) => c.stepId)).map((id) => steps.find((s) => s.id === id)).find((s) => s && s.blank);
    return fix ? fix : 'no fix line';
  }

  /* ---------- the families' TeX ---------- */
  const row = (s, b, sh) => s.split('').map((c, i) => c + ' \\to ' + b + '^{' + (s.length - 1 - i + (sh || 0)) + '}').join(',\\; ');
  const expd = (s, b) => s.split('').map((c, i) => c + ' \\times ' + b + '^{' + (s.length - 1 - i) + '}').join(' + ');
  const powVals = (s, b, zero0) => s.split('').map((c, i) => { const p = s.length - 1 - i; return b + '^{' + p + '} = ' + (zero0 && p === 0 ? 0 : pow(b, p)); }).join(',\\; ');
  const pvf = (s, b, zero0) => s.split('').map((c, i) => { const p = s.length - 1 - i; return c + ' \\times ' + (zero0 && p === 0 ? 0 : pow(b, p)); }).join(' + ');
  const dvals = (s, b, zero0) => s.split('').map((c, i) => { const p = s.length - 1 - i; return +c * (zero0 && p === 0 ? 0 : pow(b, p)); });
  function ladder(N, b) { const out = []; let v = N; do { const q = Math.floor(v / b); out.push(v + ' = ' + q + ' \\times ' + b + ' + ' + (v % b)); v = q; } while (v > 0); return out.join(',\\quad '); }

  /* ======================================================================================================
   * f01a · recognising a number in base b (new)
   * ====================================================================================================== */
  const F01A = {
    stem: T('Antara yang berikut, yang manakah ialah nombor dalam asas {B}?', 'Which of these is a number in base {B}?'),
    h: [T('Dalam asas {B}, setiap digit mesti kurang daripada {b}: digitnya dari 0 hingga {b1}.', 'In base {B} every digit must be less than {b}: the digits run from 0 to {b1}.'),
      T('Nombor {B} sendiri ditulis $10_{{b}}$, maka digit {b} tidak digunakan dalam asas {B}.', 'The number {B} itself is written $10_{{b}}$, so the digit {b} is not used in base {B}.'),
      T('Semak setiap digit dalam setiap pilihan, termasuk digit yang paling kiri.', 'Check every digit of every option, the leftmost digit included.')],
    say: T('Dalam asas {B}, digitnya dari 0 hingga {b1}, dan nombor {B} ditulis $10_{{b}}$. Hanya satu pilihan yang setiap digitnya kurang daripada {b}:',
      'In base {B} the digits run from 0 to {b1}, and the number {B} is written $10_{{b}}$. Only one option has every digit less than {b}:'),
    goal: T('Pilih angka yang setiap digitnya kurang daripada {b}.', 'Choose the numeral whose digits are all less than {b}.')
  };
  function f01aGen(R) {
    const b = R.int(2, 9), L = R.int(3, 5); let key;
    do { key = numeral(R, b, L); } while (round(key) || key.indexOf(String(b - 1)) < 0);
    const set = (s, i, d) => s.slice(0, i) + d + s.slice(i + 1);
    const w1 = set(key, R.int(1, L - 1), b);
    let w2;
    if (b <= 8) w2 = set(key, R.int(1, L - 1), R.int(b + 1, 9));
    else { const ps = R.shuffle(Array.from({ length: L - 1 }, (_, i) => i + 1)).slice(0, 2); w2 = set(set(key, ps[0], 9), ps[1], 9); }
    const w3 = set(key, 0, R.int(b, 9));
    const two = R.shuffle([0, 1, 2]).slice(0, 2);
    return { b: b, L: L, key: key, w: [w1, w2, w3], two: two, order: R.shuffle([0, 1, 2]) };
  }
  function f01aVars(P) { return { B: W(P.b), b: P.b, b1: P.b - 1 }; }
  (function () {
    let pairs = 0, plain = 0; const sp = [];
    for (let b = 2; b <= 9; b++) for (let L = 3; L <= 5; L++) {
      const all = allNumerals(b, L).filter((s) => !round(s)), keep = all.filter((s) => s.indexOf(String(b - 1)) >= 0);
      plain += all.length; pairs += keep.length;
      all.forEach((s) => sp.push({ b: b, s: s, w: 1 / 24 / all.length }));
    }
    put('f01a.keys', pairs); put('f01a.plain', plain);
    ok('f01a: keys (b, numeral) holding b - 1 = 58944, of 120432 non-round numerals (48.9%)', pairs === 58944 && plain === 120432 && pct1(pairs / plain) === 48.9, [pairs, plain]);
    eqPct('f01a: plain draws whose numeral holds the digit b - 1', share(sp, (x) => x.s.indexOf(String(x.b - 1)) >= 0), 62.6);
    let bad = 0, leak = 0, tex = 0;
    for (let sd = 1; sd <= 20000; sd++) {
      const P = f01aGen(rng(sd)), o = [P.key].concat(P.w);
      if (!(digitsOK(P.key, P.b) && P.key.indexOf(String(P.b - 1)) >= 0 && P.w.every((w) => !digitsOK(w, P.b) && w.length === P.L) && new Set(o).size === 4 && +P.w[2][0] >= P.b)) bad++;
      const v = f01aVars(P), shown = F01A.h.concat([F01A.goal, F01A.say, F01A.stem]).map((h) => fill(h, v));
      const sl = [{ k: 'pick', type: 'choice', opts: [{ k: 'k', t: T($(NB(P.key, P.b)), $(NB(P.key, P.b))) }] }];
      if (leaks(F01A.h.map((h) => fill(h, v)).concat([fill(F01A.goal, v)]), sl, { pick: 'k' }, false) || holds(F01A.h.map((h) => fill(h, v)).concat([fill(F01A.goal, v)]), P.key)) leak++;
      if (!shown.every((t) => textTeXOK(t) && !unfilled(t) && noPronoun(t))) tex++;
    }
    ok('f01a: 20000 draws: the key is valid and holds b - 1; the three wrong options are invalid, as long as the key, and the four texts differ', bad === 0, bad);
    ok('f01a: no hint and no goal names the key or holds its digits (20000 draws)', leak === 0, leak);
    ok('f01a: every string fills, uses the TeX subset and no pronoun', tex === 0, tex);
    ok('f01a: (1/3)^5 = 0.0041 is within max_guess_chance 0.02; (1/2)^5 = 0.03125 is not', Math.round(Math.pow(1 / 3, 5) * 10000) / 10000 === 0.0041 && Math.pow(1 / 3, 5) <= 0.02 && Math.pow(1 / 2, 5) === 0.03125 && 0.03125 > 0.02);
    const P = f01aGen(rng(11));
    put('f01a.example', P);
    ok('f01a example: base six, key 4353, wrong 4653 (m01, the digit 6), 4383 (m01, a digit above 6), 7353 (m01, the leftmost digit)', P.b === 6 && P.key === '4353' && P.w.join() === '4653,4383,7353', P);
  })();

  /* ======================================================================================================
   * f01b · reading a numeral (new)
   * ====================================================================================================== */
  function msWords(n) {
    const u = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan'];
    if (n === 0) return 'sifar';
    const th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, r = n % 100, parts = [];
    if (th) parts.push(th === 1 ? 'seribu' : u[th] + ' ribu');
    if (h) parts.push(h === 1 ? 'seratus' : u[h] + ' ratus');
    if (r) parts.push(r < 10 ? u[r] : r === 10 ? 'sepuluh' : r === 11 ? 'sebelas' : r < 20 ? u[r - 10] + ' belas' : u[Math.floor(r / 10)] + ' puluh' + (r % 10 ? ' ' + u[r % 10] : ''));
    return parts.join(' ');
  }
  function enWords(n) {
    const o = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const teen = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, r = n % 100, parts = [];
    if (th) parts.push(o[th] + ' thousand');
    if (h) parts.push(o[h] + ' hundred');
    const rs = !r ? '' : r < 10 ? o[r] : r < 20 ? teen[r - 10] : tens[Math.floor(r / 10)] + (r % 10 ? '-' + o[r % 10] : '');
    return parts.join(' ') + (rs ? (parts.length ? ' and ' : '') + rs : '');
  }
  const F01B = {
    stem: T('Bagaimanakah ${s}_{{b}}$ dibaca?', 'How is ${s}_{{b}}$ read?'),
    h: [T('Angka ini dalam asas {B}, bukan asas sepuluh: digitnya tidak dibaca sebagai puluh, ratus atau ribu.', 'This numeral is in base {B}, not base ten: its digits are not read as tens, hundreds or thousands.'),
      T('Baca angka itu digit demi digit dari kiri, kemudian sebut asasnya.', 'Read the numeral digit by digit from the left, then say its base.')],
    say: T('Angka dalam asas selain sepuluh dibaca digit demi digit, diikuti asasnya.', 'A numeral in a base other than ten is read digit by digit, followed by its base.'),
    goal: T('Pilih cara angka itu dibaca.', 'Choose how the numeral is read.'),
    text: T('${s}_{{b}}$ dibaca “{key}”.', '${s}_{{b}}$ is read “{key}”.')
  };
  function f01bReadings(s, b) {
    const d = (str, L) => str.split('').map((c) => L[+c]).join(' ');
    return {
      key: T(d(s, MS) + ' asas ' + MS[b], d(s, EN) + ' base ' + EN[b]),
      d: [{ mis: 'm02', t: T(msWords(+s), enWords(+s)) }, { mis: 'm02', t: T(msWords(+s) + ' asas ' + MS[b], enWords(+s) + ' base ' + EN[b]) },
        { mis: null, t: T(d(rev(s), MS) + ' asas ' + MS[b], d(rev(s), EN) + ' base ' + EN[b]) }]
    };
  }
  (function () {
    let n = 0, bad = 0, leak = 0, tex = 0;
    for (let b = 2; b <= 9; b++) (b === 2 ? [3, 4] : [2, 3]).forEach((L) => allNumerals(b, L).filter((s) => !round(s) && s !== rev(s)).forEach((s) => {
      n++;
      const r = f01bReadings(s, b), all = [r.key].concat(r.d.map((d) => d.t));
      if (new Set(all.map((t) => t.ms)).size !== 4 || new Set(all.map((t) => t.en)).size !== 4) bad++;
      const v = { B: W(b), s: s, b: b }, sl = [{ k: 'pick', type: 'choice', opts: [{ k: 'k', t: r.key }] }];
      const hs = F01B.h.map((h) => fill(h, v)).concat([F01B.goal]);
      if (leaks(hs, sl, { pick: 'k' }, false)) leak++;
      if (!hs.concat([fill(F01B.stem, v), F01B.say, fill(F01B.text, Object.assign({}, v, { key: r.key }))]).every((t) => textTeXOK(t) && !unfilled(t) && noPronoun(t))) tex++;
    }));
    put('f01b.items', n);
    { let mx = 0; for (let b = 2; b <= 9; b++) (b === 2 ? [3, 4] : [2, 3]).forEach((L) => allNumerals(b, L).filter((s) => !round(s) && s !== rev(s)).forEach((s) => { mx = Math.max(mx, +s); }));
      ok('f01b: the largest numeral read in base-ten words is 1110 (seribu seratus sepuluh)', mx === 1110 && msWords(1110) === 'seribu seratus sepuluh', mx); }
    ok('f01b: numerals (b, s) = 1637', n === 1637, n);
    ok('f01b: in every item the key and the three wrong readings are four distinct texts, in each language', bad === 0, bad);
    ok('f01b: no hint and no goal names the key reading', leak === 0, leak);
    ok('f01b: every string fills, uses the TeX subset and no pronoun', tex === 0, tex);
    ok('f01b: number words: 43, 1110, 210, 17, 11, 887',
      msWords(43) === 'empat puluh tiga' && enWords(43) === 'forty-three' && msWords(1110) === 'seribu seratus sepuluh' && enWords(1110) === 'one thousand one hundred and ten'
      && msWords(210) === 'dua ratus sepuluh' && enWords(210) === 'two hundred and ten' && msWords(17) === 'tujuh belas' && msWords(11) === 'sebelas' && msWords(887) === 'lapan ratus lapan puluh tujuh');
    const r = f01bReadings('43', 5);
    put('f01b.example', r);
    ok('f01b: 43 in base five is an item (two digits, not round, not a palindrome)', !round('43') && '43' !== rev('43') && digitsOK('43', 5));
    ok('f01b example: 43 in base five', r.key.ms === 'empat tiga asas lima' && r.key.en === 'four three base five' && r.d[0].t.ms === 'empat puluh tiga' && r.d[1].t.en === 'forty-three base five' && r.d[2].t.ms === 'tiga empat asas lima');
  })();

  /* ======================================================================================================
   * B1 space (ARC t4b02.js:194-201): f02 and f03
   * ====================================================================================================== */
  function b1Make(R) {
    const b = R.int(2, 9), len = b === 2 ? R.int(4, 7) : b <= 6 ? R.int(3, 5) : R.int(3, 4); let s; const c = [];
    do { s = numeral(R, b, len); } while (round(s));
    for (let p = 1; p < len; p++) if (dg(s, p) > 1) c.push(p);
    if (!c.length) for (let p = 1; p < len; p++) if (dg(s, p)) c.push(p);
    return { b: b, s: s, u: R.pick(c) };
  }
  const B1 = [];
  for (let b = 2; b <= 9; b++) {
    const lens = b === 2 ? [4, 5, 6, 7] : b <= 6 ? [3, 4, 5] : [3, 4];
    lens.forEach((len) => {
      const all = allNumerals(b, len).filter((s) => !round(s));
      all.forEach((s) => {
        let c = []; for (let p = 1; p < len; p++) if (dg(s, p) > 1) c.push(p);
        if (!c.length) for (let p = 1; p < len; p++) if (dg(s, p)) c.push(p);
        c.forEach((u) => B1.push({ b: b, s: s, u: u, w: 1 / 8 / lens.length / all.length / c.length }));
      });
    });
  }
  (function () {
    let same = 0;
    for (let sd = 1; sd <= 3000; sd++) { const a = b1Make(rng(sd)), z = S.b1.gen(K.rng(sd)); if (a.b === z.b && a.s === z.s && a.u === z.u) same++; }
    ok('B1: the port draws the archive\'s items for the same seeds (3000)', same === 3000, same);
    let d2 = 0; const NS = 20000;
    for (let sd = 1; sd <= NS; sd++) { const P = S.b1.gen(K.rng(100000 + sd)); if (dg(P.s, P.u) >= 2) d2++; }
    ok('B1: 20000 archive draws agree with the enumerated share of a digit of 2 or more (within 1 point)', Math.abs(100 * d2 / NS - 100 * share(B1, (x) => dg(x.s, x.u) >= 2)) < 1, 100 * d2 / NS);
  })();

  /* ---------- slot labels (f02, f03: the archive's field labels, ARC t4b02.js:208-210, with " =") ---------- */
  const LBL = { pv: T('nilai tempat =', 'place value ='), dv: T('nilai digit =', 'digit value ='), val: T('nilai nombor itu =', 'value of the number ='),
    num: T('nombor itu dalam asas {B} =', 'the number in base {B} ='), ten: T('nilainya dalam asas sepuluh =', 'its value in base ten =') };
  ok('labels: f02 and f03 labels are the archive field labels (ARC t4b02.js:208-210) with " ="', ['pv', 'dv', 'val'].every((k, i) => { const f = S.b1.fields[i], l = typeof f.label === 'function' ? f.label({ b: 5, s: '2413', u: 2 }).map((x) => x.replace(/, (in base|dalam asas) \d+$/, '')) : f.label; return LBL[k].en === l[0] + ' =' && LBL[k].ms === l[1] + ' ='; }));
  ok('labels: every base 2 to 9 fills the numeral label; no label uses a pronoun or TeX', [2, 3, 4, 5, 6, 7, 8, 9].every((b) => { const t = fill(LBL.num, { B: W(b) }); return !unfilled(t) && noPronoun(t) && textTeXOK(t) && !/\$/.test(t.ms + t.en); }) && noPronoun(LBL.ten));
  {
    /* the titles and key texts the section writes, and the labels of f07a's and f07b's slots */
    const TITLES = [T('Mengenal pasti nombor dalam asas b', 'Recognising a number in base b'), T('Membaca angka', 'Reading a numeral'),
      T('Nilai tempat dan nilai digit', 'Place value and digit value'), T('Nilai nombor', 'The number value'),
      T('Daripada nilai tempat kepada angka', 'From place values to a numeral'), T('Asas sepuluh kepada asas lain', 'Base ten to another base'),
      T('Melalui asas sepuluh', 'Through base ten'), T('Asas dua kepada asas lapan dan asas empat', 'Base two to base eight and base four'),
      T('Asas lapan kepada asas dua dan asas empat', 'Base eight to base two and base four')];
    const KEYS = [T('nilai tempat $25$; nilai digit $75$', 'place value $25$; digit value $75$'), T('(a) $25$ (b) $100$ (c) $358_{10}$', '(a) $25$ (b) $100$ (c) $358_{10}$'),
      T('$2413_{5} = 358_{10}$', '$2413_{5} = 358_{10}$'), T('$2 + 2 \\times 3^{3} + 3^{2} = 2102_{3} = 65_{10}$', '$2 + 2 \\times 3^{3} + 3^{2} = 2102_{3} = 65_{10}$'),
      T('$52_{10} = 310_{4}$', '$52_{10} = 310_{4}$'), T('(a) $140_{10}$ (b) $2030_{4}$', '(a) $140_{10}$ (b) $2030_{4}$'), T('$352_{6} = 140_{10} = 2030_{4}$', '$352_{6} = 140_{10} = 2030_{4}$'),
      T('$1011100_{2} = 134_{8} = 1130_{4}$', '$1011100_{2} = 134_{8} = 1130_{4}$'), T('$53_{8} = 101011_{2} = 223_{4}$', '$53_{8} = 101011_{2} = 223_{4}$')];
    ok('the section\'s titles and key texts use the TeX subset and no pronoun', TITLES.concat(KEYS).every((t) => textTeXOK(t) && noPronoun(t)));
    ok('the key texts hold the example answers', 2 * 27 + 9 + 2 === 65 && fromB('2102', 3) === 65 && fromB('2413', 5) === 358 && toB(52, 4) === '310' && fromB('352', 6) === 140 && toB(140, 4) === '2030'
      && fromB('1011100', 2) === 92 && toB(92, 8) === '134' && toB(92, 4) === '1130' && fromB('53', 8) === 43 && toB(43, 2) === '101011' && toB(43, 4) === '223');
    ok('the n1 and n2 labels are the numeral label in bases eight, four and two', [[8, 'nombor itu dalam asas lapan =', 'the number in base eight ='], [4, 'nombor itu dalam asas empat =', 'the number in base four ='], [2, 'nombor itu dalam asas dua =', 'the number in base two =']].every(([b, ms, en]) => { const t = fill(LBL.num, { B: W(b) }); return t.ms === ms && t.en === en; }));
  }
  /* ---------- f02 ---------- */
  const F02 = {
    stem: T('Bagi nombor ${s}_{{b}}$, nyatakan nilai tempat dan nilai digit bagi digit {d}, iaitu digit {ordL} dari kiri.', 'For the number ${s}_{{b}}$, state the place value and the digit value of the digit {d}, the {ordL} digit from the left.'),
    stem3a: T('Nyatakan nilai digit bagi digit {d}, iaitu digit {ordL} dari kiri, dalam nombor ${s}_{{b}}$.', 'State the digit value of the digit {d}, the {ordL} digit from the left, in the number ${s}_{{b}}$.'),
    h: [T('Nilai tempat dikira dari kanan. Tempat paling kanan ialah tempat sa, dan setiap tempat ke kiri bernilai {B} kali tempat di sebelah kanannya.',
      'Place values are counted from the right. The place furthest to the right is the ones place, and each place to the left is worth {B} times the place on its right.'),
    T('Digit {d} itu ialah digit {ord} dari kanan. Tempat pertama dari kanan mempunyai kuasa 0, maka kuasa bagi tempat digit itu ialah satu kurang daripada kedudukannya.',
      'That {d} is the {ord} digit from the right. The first place from the right has the power 0, so the power for its place is one less than its position.'),
    T('Nilai digit ialah hasil darab digit itu dengan nilai tempatnya.', 'The digit value of a digit is the digit multiplied by its place value.')],
    sayRow: T('Padankan setiap digit dengan kuasa {b}, dari kanan, bermula dengan ${b}^{0}$:', 'Match each digit with a power of {b}, from the right, starting with ${b}^{0}$:'),
    sayRowCS: T('Padankan setiap digit dengan kuasa {b}, dari kanan:', 'Match each digit with a power of {b}, from the right:'),
    sayPower: T('Digit {d} itu berada di tempat ${b}^{{u}}$.', 'That {d} is in the ${b}^{{u}}$ place.'),
    sayPv: T('Nilai tempatnya:', 'Its place value:'),
    goalPv: T('Hitung nilai kuasa itu.', 'Work out that power.'),
    sayDv: T('Nilai digitnya ialah hasil darab digit itu dengan nilai tempatnya:', 'Its digit value is the digit multiplied by its place value:'),
    goalDv: T('Darab digit itu dengan nilai tempatnya.', 'Multiply the digit by its place value.')
  };
  function f02Vars(P) { const i = P.s.length - 1 - P.u; return { B: W(P.b), b: P.b, s: P.s, d: dg(P.s, P.u), u: P.u, ord: T(ORD[P.u][1], ORD[P.u][0]), ordL: T(ORD[i][1], ORD[i][0]) }; }
  function f02Keys(P) { const d = dg(P.s, P.u), pv = pow(P.b, P.u); return { d: d, pv: pv, dv: d * pv }; }
  function f02Ds(P) {
    const k = f02Keys(P), up = pow(P.b, P.u + 1);
    return {
      dv: cands(k.dv, [{ mis: 'm03', v: k.pv }, { mis: 'm04', v: k.d }, { mis: 'm05', v: k.d * up }]),
      pv: cands(k.pv, [{ mis: 'm03', v: k.dv }, { mis: 'm04', v: k.d }, { mis: 'm05', v: up }])
    };
  }
  const SL_PV = { k: 'pv', type: 'int' }, SL_DV = { k: 'dv', type: 'int' }, SL_VAL = { k: 'val', type: 'int' };
  function f02Steps(P, sh) {
    const v = f02Vars(P), k = f02Keys(P), u = P.u + (sh || 0), pv = pow(P.b, u);
    return [
      { id: 'row', stage: 'faham', say: fill(sh ? F02.sayRowCS : F02.sayRow, v), math: row(P.s, P.b, sh) },
      { id: 'power', stage: 'bentuk', say: fill(F02.sayPower, Object.assign({}, v, { u: u })) },
      { id: 'pv', stage: 'selesai', mark: 'P1', say: F02.sayPv, math: P.b + '^{' + u + '} = ' + pv, goal: F02.goalPv, blank: { slots: [SL_PV], answer: { pv: k.pv } } },
      { id: 'dv', stage: 'selesai', mark: 'K1 N1', say: F02.sayDv, math: k.d + ' \\times ' + pv + ' = ' + k.d * pv, goal: F02.goalDv, blank: { slots: [SL_DV], answer: { dv: k.dv } }, why: 'p05' }
    ];
  }
  (function () {
    const F2 = B1.filter((P) => dg(P.s, P.u) >= 2), F2w = renorm(F2);
    let keyOK = 0, distOK = 0, leakH = 0, lines = 0, linesRaw = 0, cs = 0, tex = 0, pvMin = 1e9, pvMax = 0, dvMin = 1e9, dvMax = 0;
    F2.forEach((P) => {
      const k = f02Keys(P), V = parseInt(P.s, P.b);
      if (k.pv === S.b1.fields[0].fn(P) && k.dv === S.b1.fields[1].fn(P) && k.dv === Math.floor(V / pow(P.b, P.u)) % P.b * pow(P.b, P.u)) keyOK++;
      const ds = f02Ds(P);
      if (ds.dv.every((d) => d.v !== k.dv) && ds.pv.every((d) => d.v !== k.pv)) distOK++;
      pvMin = Math.min(pvMin, k.pv); pvMax = Math.max(pvMax, k.pv); dvMin = Math.min(dvMin, k.dv); dvMax = Math.max(dvMax, k.dv);
      const v = f02Vars(P), hs = F02.h.map((h) => fill(h, v)), sl = [SL_PV, SL_DV], ans = { pv: k.pv, dv: k.dv };
      if (leaks(hs, sl, ans, false) || holds(hs, k.pv) || holds(hs, k.dv)) leakH++;
      const st = f02Steps(P);
      if (fadeCheck(st, 1, P.b).length || fadeCheck(st, 2, P.b).length || bottomCheck(st, P.b).length) lines++;
      if (fadeCheck(st, 1).length || fadeCheck(st, 2).length || bottomCheck(st).length) linesRaw++;
      const st2 = f02Steps(P, 1), fix = csCheck(st, { stepId: 'row', carry: [{ stepId: 'power' }, { stepId: 'pv' }, { stepId: 'dv' }] });
      if (typeof fix === 'string' || fix.id !== 'pv' || st2[2].math === st[2].math || String(k.pv).length > 6) cs++;
      if (!stepsTeXOK(st) || !stepsTeXOK(st2) || ![fill(F02.stem, v), fill(F02.stem3a, v)].concat(hs).every((t) => textTeXOK(t) && !unfilled(t) && noPronoun(t))) tex++;
    });
    ok('f02: pv and dv by the rule = the archive fields (ARC t4b02.js:208-209) and the parseInt form, every item', keyOK === F2.length, keyOK);
    ok('f02: no distractor equals its key, every item', distOK === F2.length, distOK);
    ok('f02: no hint states pv or dv, in any item', leakH === 0, leakH);
    ok('f02: R1 fades 1 and 2 and the R2 bottom-out state no open answer before it is typed (the base itself exempt)', lines === 0, lines);
    ok('f02: without the exemption, the items flagged are exactly those with u = 1 (the place value is the base)', linesRaw === F2.filter((P) => P.u === 1).length, [linesRaw, F2.filter((P) => P.u === 1).length]);
    eqPct('f02: draws (ok passed) with u = 1', share(F2w, (P) => P.u === 1), 34.2);
    ok('f02: Cari Silap: the planted row changes the place value, the fix line is pv, at most 6 digits', cs === 0, cs);
    ok('f02: every string fills, uses the TeX subset and no pronoun', tex === 0, tex);
    ok('f02: pv from 3 to 1296, dv from 6 to 6480', pvMin === 3 && pvMax === 1296 && dvMin === 6 && dvMax === 6480, [pvMin, pvMax, dvMin, dvMax]);
    put('f02.items', F2.length);
    ok('f02: B1 items (b, s, u) = 61192; with a digit of 2 or more (ok at every rung) 60016', B1.length === 61192 && F2.length === 60016, [B1.length, F2.length]);
    eqPct('f02: B1 draws that pass ok (a digit of 2 or more)', share(B1, (P) => dg(P.s, P.u) >= 2), 81.7);
    ok('f02: readiness holds exactly when the digit is 2 or more, so R3a readiness is 100% under ok; the options are m03, m04, m05', B1.every((P) => (f02Ds(P).dv.length >= 3) === (dg(P.s, P.u) >= 2)) && F2.every((P) => f02Ds(P).dv.map((d) => d.mis).join() === 'm03,m04,m05' && f02Ds(P).pv.length === 3));
    eqPct('f02: B1 draws in base two (every one has the digit 1, so none passes ok)', share(B1, (P) => P.b === 2), 12.5);
    ok('f02: no base-two item passes ok', F2.every((P) => P.b !== 2));
    eqPct('f02: B1 draws whose digit is 1', share(B1, (P) => dg(P.s, P.u) === 1), 18.3);
    ok('f02: the archive hints 1 and 3 (ARC t4b02.js:213-214, :219) state the place value, by the players\' rule, exactly when u = 1', F2.every((P) => leaks([arcTeX(S.b1.hints[0](P)), arcTeX(S.b1.hints[2](P))], [SL_PV], { pv: f02Keys(P).pv }, false) === (P.u === 1)));
    let h2 = 0; B1.forEach((P) => { if (leaks([arcTeX(S.b1.hints[1](P))], [SL_PV], { pv: f02Keys(P).pv }, false)) h2++; });
    ok('f02: the archive hint 2 (ARC t4b02.js:216-218) states the place value in every B1 item', h2 === B1.length, h2);
    ok('f02: q2 and a2 (ARC src/tools/content_t4b02.py:391-394, :710-713): 3 in 2304 base five: 25, 75; 6 in 3620 base seven: 49, 294', f02Keys({ b: 5, s: '2304', u: 2 }).dv === 75 && f02Keys({ b: 7, s: '3620', u: 2 }).pv === 49 && f02Keys({ b: 7, s: '3620', u: 2 }).dv === 294);
    const P = { b: 5, s: '2304', u: 2 }, k = f02Keys(P), ds = f02Ds(P);
    ok('f02 example: 2304 base five, digit 3: pv 25, dv 75; dv options m03 25, m04 3, m05 375; pv list m03 75, m04 3, m05 125; it is a B1 item',
      k.pv === 25 && k.dv === 75 && ds.dv.map((d) => d.v).join() === '25,3,375' && ds.pv.map((d) => d.v).join() === '75,3,125' && B1.some((x) => x.b === 5 && x.s === '2304' && x.u === 2));
    const st = f02Steps(P), st2 = f02Steps(P, 1);
    put('f02.exampleSteps', st.map((s) => [s.id, s.say.ms, s.math || '']));
    ok('f02 example: pv line 5^2 = 25, dv line 3 x 25 = 75; marks P1 + K1 N1 = 3', st[2].math === '5^{2} = 25' && st[3].math === '3 \\times 25 = 75' && st.reduce((t, x) => t + (x.mark ? x.mark.split(' ').length : 0), 0) === 3);
    ok('f02 example lines: row, the planted row (m05) and its carried place value 125 and digit value 375', st[0].math === '2 \\to 5^{3},\\; 3 \\to 5^{2},\\; 0 \\to 5^{1},\\; 4 \\to 5^{0}' && st2[0].math === '2 \\to 5^{4},\\; 3 \\to 5^{3},\\; 0 \\to 5^{2},\\; 4 \\to 5^{1}' && st2[2].math === '5^{3} = 125' && st2[3].math === '3 \\times 125 = 375', [st[0].math, st2[0].math, st2[2].math, st2[3].math]);
  })();

  /* ---------- f03 ---------- */
  const F03 = {
    stem: T('Hitung nilai nombor ${s}_{{b}}$ dalam asas sepuluh.', 'Find the value of the number ${s}_{{b}}$ in base ten.'),
    h1: T('Nilai tempat dalam asas {B} ialah kuasa {b}. Dari kanan: ${b}^{0} = 1$, kemudian ${b}^{1}$, ${b}^{2}$ dan seterusnya.', 'The place values in base {B} are powers of {b}. From the right: ${b}^{0} = 1$, then ${b}^{1}$, ${b}^{2}$ and so on.'),
    h2: T('Nilai nombor itu ialah hasil tambah nilai digit bagi semua digitnya: ${expd}$', 'The value of the number is the sum of the digit values of all its digits: ${expd}$'),
    h3: T('Darab setiap digit dengan nilai tempatnya, kemudian tambahkan. Tempat paling kanan ialah tempat sa, kerana ${b}^{0} = 1$.',
      'Multiply each digit by its place value, then add. The place furthest to the right is the ones place, because ${b}^{0} = 1$.'),
    sayPlaces: T('Nilai tempat dalam asas {B}, dari kanan, ialah kuasa {b}:', 'The place values in base {B}, from the right, are powers of {b}:'),
    sayExpand: T('Tulis nombor itu dalam bentuk cerakinan:', 'Write the number in expanded form:'),
    sayValues: T('Nilai setiap kuasa:', 'The value of each power:'),
    sayDigits: T('Darab setiap digit dengan nilai tempatnya:', 'Multiply each digit by its place value:'),
    sayVal: T('Tambah semua nilai digit:', 'Add all the digit values:'),
    goalVal: T('Tambah semua nilai digit.', 'Add all the digit values.'),
    sayPv: T('Digit {d} itu berada di tempat ${b}^{{u}}$, maka nilai tempatnya:', 'That {d} is in the ${b}^{{u}}$ place, so its place value is:'),
    sayDv: T('Nilai digitnya:', 'Its digit value:'),
    pstem: T('Diberi nombor ${s}_{{b}}$.', 'Given the number ${s}_{{b}}$.'),
    pa: T('Nyatakan nilai tempat bagi digit {d}, iaitu digit {ordL} dari kiri.', 'State the place value of the digit {d}, the {ordL} digit from the left.'),
    pb: T('Nyatakan nilai digit bagi digit itu.', 'State the digit value of that digit.'),
    pc: T('Hitung nilai nombor itu dalam asas sepuluh.', 'Find the value of the number in base ten.'),
    ca: T('Nilai tempat bagi digit {d} itu ialah ${pv}$.', 'The place value of that {d} is ${pv}$.'),
    cb: T('Nilai digitnya ialah ${dv}$.', 'Its digit value is ${dv}$.'),
    cc: T('Nilai nombor itu ialah ${V}_{10}$.', 'The value of the number is ${V}_{10}$.')
  };
  function f03Vars(P) { return Object.assign(f02Vars(Object.assign({ u: 1 }, P)), { expd: expd(P.s, P.b) }); }
  function f03Ds(P) {
    const V = fromB(P.s, P.b), d0 = dg(P.s, 0);
    return cands(V, [{ mis: 'm05', v: P.b * V }, { mis: 'm06', v: d0 ? V - d0 : null }, { mis: 'm07', v: Number(P.s) },
      { mis: 'm08', v: P.s.indexOf('0') >= 0 ? fromB(noZeros(P.s), P.b) : null }]);
  }
  function f03Steps(P, rung, z0) {
    const v = f03Vars(P), V = fromB(P.s, P.b), sum = dvals(P.s, P.b, z0);
    const tail = [
      { id: 'expand', stage: 'bentuk', mark: 'K1', say: F03.sayExpand, math: NB(P.s, P.b) + ' = ' + expd(P.s, P.b) },
      { id: 'values', stage: 'bentuk', say: F03.sayValues, math: powVals(P.s, P.b, z0) },
      { id: 'digits', stage: 'selesai', say: F03.sayDigits, math: pvf(P.s, P.b, z0) },
      { id: 'val', stage: 'selesai', mark: 'N1', say: F03.sayVal, math: '= ' + sum.join(' + ') + ' = ' + sum.reduce((a, x) => a + x, 0), goal: F03.goalVal, blank: { slots: [SL_VAL], answer: { val: V } }, why: 'p06' }
    ];
    if (rung !== 'R3b') return [{ id: 'places', stage: 'faham', say: fill(F03.sayPlaces, v), math: P.s.split('').map((c, i) => P.b + '^{' + i + '}').join(',\\; ') }].concat(tail);
    const k = f02Keys(P), pv2 = Object.assign({}, v, f02Vars(P));
    return [
      { id: 'pv', stage: 'selesai', mark: 'P1', say: fill(F03.sayPv, pv2), math: P.b + '^{' + P.u + '} = ' + k.pv, goal: F02.goalPv, blank: { slots: [SL_PV], answer: { pv: k.pv } } },
      { id: 'dv', stage: 'selesai', mark: 'K1 N1', say: F03.sayDv, math: k.d + ' \\times ' + k.pv + ' = ' + k.dv, goal: F02.goalDv, blank: { slots: [SL_DV], answer: { dv: k.dv } } }
    ].concat(tail);
  }
  (function () {
    const m = new Map();
    B1.forEach((P) => { const k = P.b + '|' + P.s; m.set(k, (m.get(k) || 0) + P.w); });
    const SP = Array.from(m.entries()).map(([k, w]) => ({ b: +k.split('|')[0], s: k.split('|')[1], w: w }));
    put('f03.items', SP.length);
    ok('f03: R0 to R3a items (b, s) = 24978', SP.length === 24978, SP.length);
    let keyOK = 0, distOK = 0, leakH = 0, carried = 0, lines = 0, cs = 0, tex = 0, min = 1e9, max = 0;
    SP.forEach((P) => {
      const V = fromB(P.s, P.b), A = { b: P.b, s: P.s, u: 1 };
      if (V === S.b1.fields[2].fn(A) * 1 && V === parseInt(P.s, P.b)) keyOK++;
      const ds = f03Ds(P); if (ds.every((d) => d.v !== V)) distOK++;
      min = Math.min(min, V); max = Math.max(max, V);
      const v = f03Vars(P), hs = [fill(F03.h1, v), fill(F03.h2, v), fill(F03.h3, v)];
      if (sameText(hs[0], arcTeX(S.b1.hints[0](A))) && sameText(hs[1], arcTeX(S.b1.hints[2](A)))) carried++;
      if (leaks(hs, [SL_VAL], { val: V }, false) || holds(hs, V) || leaks([arcTeX(S.b1.hints[0](A)), arcTeX(S.b1.hints[2](A))], [SL_VAL], { val: V }, false)) leakH++;
      const st = f03Steps(P, 'R2');
      if (blankCount(st) !== 1 || fadeCheck(st, 1).length || bottomCheck(st).length) lines++;
      if (dg(P.s, 0)) {
        const bad = f03Steps(P, 'R0', true), fix = csCheck(bad, { stepId: 'values', carry: [{ stepId: 'digits' }, { stepId: 'val' }] });
        if (typeof fix === 'string' || fix.id !== 'val' || !/= 0$/.test(bad[2].math) || !new RegExp('= ' + (V - dg(P.s, 0)) + '$').test(bad[4].math)) cs++;
      }
      if (!stepsTeXOK(st) || ![fill(F03.stem, v)].concat(hs).every((t) => textTeXOK(t) && !unfilled(t) && noPronoun(t))) tex++;
    });
    ok('f03: val by the rule = the archive field (ARC t4b02.js:210) and parseInt, every item', keyOK === SP.length, keyOK);
    ok('f03: no distractor equals the key', distOK === SP.length, distOK);
    ok('f03: hints 1 and 2 are the archive hints 1 and 3 (ARC t4b02.js:213-214, :219) in TeX, every item', carried === SP.length, carried);
    ok('f03: no hint states val, in any item (the archive form checked too)', leakH === 0, leakH);
    ok('f03: R1 fade 1 and the R2 bottom-out state no open answer', lines === 0, lines);
    ok('f03: Cari Silap (m06): the planted b^0 = 0 and the carried sum, fix line val', cs === 0, cs);
    ok('f03: every string fills, uses the TeX subset and no pronoun', tex === 0, tex);
    ok('f03: val from 9 to 7775', min === 9 && max === 7775, [min, max]);
    eqPct('f03: R3a readiness (three distinct wrong values)', share(SP, (P) => f03Ds(P).length >= 3), 100);
    eqPct('f03: ones digit 0 (m06 silent; m08 is the third option)', share(SP, (P) => dg(P.s, 0) === 0), 21.1);
    ok('f03: the options are m05, m06, m07 when the ones digit is not 0, and m05, m07, m08 when it is', SP.every((P) => f03Ds(P).slice(0, 3).map((d) => d.mis).join() === (dg(P.s, 0) ? 'm05,m06,m07' : 'm05,m07,m08')));
    const r3b = B1.filter((P) => dg(P.s, P.u) >= 2);
    put('f03.itemsR3b', r3b.length);
    let un = 0;
    r3b.forEach((P) => {
      const st = f03Steps(P, 'R3b'), last = st[st.length - 1];
      if (fadeCheck(st, 1).length || !(last.mark && last.blank)) un++;
      if (st.filter((s) => s.mark).reduce((t, s) => t + s.mark.split(' ').length, 0) !== 5) un++;
    });
    { let bad = 0; r3b.forEach((P) => { const k = f02Keys(P), v = Object.assign(f03Vars(P), f02Vars(P), { pv: k.pv, dv: k.dv, V: fromB(P.s, P.b) });
        const ts = ['pstem', 'pa', 'pb', 'pc', 'ca', 'cb', 'cc'].map((x) => fill(F03[x], v)).concat(f03Steps(P, 'R3b').map((x) => x.say));
        if (!ts.every((t) => textTeXOK(t) && !unfilled(t) && noPronoun(t))) bad++; });
      ok('f03: R3b stem, part asks, confirms and says fill, use the TeX subset and no pronoun (60016 items)', bad === 0, bad); }
    ok('f03: the places say is the archive\'s (ARC t4b02.js:223), every item', SP.every((P) => inArc(S.b1.solution({ b: P.b, s: P.s, u: 1 }), fill(F03.sayPlaces, f03Vars(P)))));
    ok('f03: R3b parts: (a) pv 1 mark, (b) dv 2, (c) expand, values, digits, val 2', (() => { const st = f03Steps({ b: 5, s: '2413', u: 2 }, 'R3b'), by = {}; st.forEach((x) => { by[x.id] = x; }); const mk = (ids) => ids.reduce((t, id) => t + (by[id].mark ? by[id].mark.split(' ').length : 0), 0); return mk(['pv']) === 1 && mk(['dv']) === 2 && mk(['expand', 'values', 'digits', 'val']) === 2 && ['pv', 'dv', 'val'].every((id) => !!by[id].blank); })());
    ok('f03: R3b items (b, s, u) with a digit of 2 or more = 60016; marks P1 + K1 N1 + K1 + N1 = 5 in each; the last line has a mark and a blank (skrip-belum-lengkap)', r3b.length === 60016 && un === 0, [r3b.length, un]);
    ok('f03: x1 (ARC src/tools/content_t4b02.py:596-618): 3021 base four, digit 3: 64, 192, 201', pow(4, 3) === 64 && 3 * 64 === 192 && fromB('3021', 4) === 201);
    const P = { b: 5, s: '2413', u: 2 }, V = fromB(P.s, P.b), ds = f03Ds(P), k = f02Keys(P);
    put('f03.example', [V, ds, k]);
    ok('f03 example: 2413 base five = 358; options m05 1790, m06 355, m07 2413; R3b digit 4: 25, 100', V === 358 && ds.slice(0, 3).map((d) => d.v).join() === '1790,355,2413' && ds.length === 3 && k.pv === 25 && k.dv === 100 && B1.some((x) => x.b === 5 && x.s === '2413' && x.u === 2));
    const bad = f03Steps(P, 'R0', true);
    ok('f03 example Cari Silap: 5^0 = 0, sum 355', bad[2].math === '5^{3} = 125,\\; 5^{2} = 25,\\; 5^{1} = 5,\\; 5^{0} = 0' && bad[4].math === '= 250 + 100 + 5 + 0 = 355', [bad[2].math, bad[4].math]);
    put('f03.exampleSteps', f03Steps(P, 'R0').map((s) => [s.id, s.math]));
    ok('f03 example lines (R0 and R3b)', (() => { const r = f03Steps(P, 'R0').map((x) => x.math), q = f03Steps(P, 'R3b').map((x) => x.math); return r.join('|') === ['5^{0},\\; 5^{1},\\; 5^{2},\\; 5^{3}', '2413_{5} = 2 \\times 5^{3} + 4 \\times 5^{2} + 1 \\times 5^{1} + 3 \\times 5^{0}', '5^{3} = 125,\\; 5^{2} = 25,\\; 5^{1} = 5,\\; 5^{0} = 1', '2 \\times 125 + 4 \\times 25 + 1 \\times 5 + 3 \\times 1', '= 250 + 100 + 5 + 3 = 358'].join('|') && q[0] === '5^{2} = 25' && q[1] === '4 \\times 25 = 100' && q.length === 6; })());
  })();

  /* ======================================================================================================
   * f04 · B2 (ARC t4b02.js:241-248)
   * ====================================================================================================== */
  function b2Make(R, rung) {
    const b = R.int(2, 9), H = b === 2 ? R.int(3, 4) : b <= 6 ? R.int(2, 4) : R.int(2, 3); let s;
    do { s = numeral(R, b, H + 1); } while (s.slice(1).indexOf('0') < 0 || !/[1-9]/.test(s.slice(1)));
    const pw = []; for (let p = H; p >= 0; p--) if (dg(s, p)) pw.push(p);
    let ord = pw;
    if (R.int(0, 2) === 0 || rung === 'R3a') { ord = R.shuffle(pw); if (ord.join() === pw.join()) ord = ord.slice(1).concat([ord[0]]); }
    return { b: b, s: s, ord: ord };
  }
  function perms(a) { if (a.length <= 1) return [a.slice()]; const out = []; a.forEach((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).forEach((p) => out.push([x].concat(p)))); return out; }
  const B2 = [];
  for (let b = 2; b <= 9; b++) {
    const Hs = b === 2 ? [3, 4] : b <= 6 ? [2, 3, 4] : [2, 3];
    Hs.forEach((H) => {
      const all = allNumerals(b, H + 1).filter((s) => s.slice(1).indexOf('0') >= 0 && /[1-9]/.test(s.slice(1)));
      all.forEach((s) => {
        const pw = []; for (let p = H; p >= 0; p--) if (dg(s, p)) pw.push(p);
        const w0 = 1 / 8 / Hs.length / all.length;
        B2.push({ b: b, s: s, ord: pw, sh: false, w: w0 * 2 / 3 });
        const ps = perms(pw), by = new Map();
        ps.forEach((p) => { const o = p.join() === pw.join() ? p.slice(1).concat([p[0]]) : p; by.set(o.join(), (by.get(o.join()) || 0) + 1 / ps.length); });
        by.forEach((q, k) => B2.push({ b: b, s: s, ord: k.split(',').map(Number), sh: true, w: w0 / 3 * q }));
      });
    });
  }
  function term(d, p, b) { const x = p === 1 ? String(b) : b + '^{' + p + '}'; return p === 0 ? String(d) : d === 1 ? x : d + ' \\times ' + x; }   // ARC t4b02.js:237
  const b2expr = (P) => P.ord.map((p) => term(dg(P.s, p), p, P.b)).join(' + ');
  const F04 = {
    stem: T('Ungkapkan ${expr}$ sebagai nombor dalam asas {B}. Kemudian, hitung nilainya dalam asas sepuluh.', 'Express ${expr}$ as a number in base {B}. Then find its value in base ten.'),
    stem3a: T('Ungkapkan ${expr}$ sebagai nombor dalam asas {B}.', 'Express ${expr}$ as a number in base {B}.'),
    sayOrder: T('Susun sebutan mengikut tertib, daripada kuasa yang tertinggi:', 'Put the terms in order, from the highest power down:'),
    sayInOrder: T('Sebutan itu sudah mengikut tertib, daripada kuasa yang tertinggi:', 'The terms are already in order, from the highest power down:'),
    sayFill: T('Tulis setiap nilai tempat dari ${b}^{{H}}$ hingga ${b}^{0}$; nilai tempat yang tiada diberi digit 0:', 'Write every place value from ${b}^{{H}}$ down to ${b}^{0}$; a place value that is missing gets the digit 0:'),
    sayNum: T('Tulis digit-digit itu, daripada kuasa yang tertinggi:', 'Write the digits, from the highest power down:'),
    goalNum: T('Tulis satu digit bagi setiap tempat, termasuk 0.', 'Write one digit for each place, 0 included.'),
    sayPvf: T('Nilainya dalam asas sepuluh:', 'Its value in base ten:'),
    sayVal: T('Tambah nilai digit itu:', 'Add the digit values:'),
    goalVal: T('Tambah semua nilai digit.', 'Add all the digit values.')
  };
  const SL_NUM = { k: 'num', type: 'int' };
  function f04Steps(P, plant) {
    const b = P.b, s = P.s, H = s.length - 1, inOrder = P.ord.join() === P.ord.slice().sort((x, y) => y - x).join(), sorted = Object.assign({}, P, { ord: P.ord.slice().sort((x, y) => y - x) });
    const n = plant ? noZeros(s) : s, V = fromB(n, b), dv = dvals(n, b);
    return [
      { id: 'order', stage: 'faham', say: inOrder ? F04.sayInOrder : F04.sayOrder, math: b2expr(sorted) },
      { id: 'fill', stage: 'bentuk', mark: 'K1', say: fill(F04.sayFill, { b: b, H: H }), math: b2expr(sorted) + ' = ' + expd(s, b) },
      { id: 'num', stage: 'selesai', mark: 'N1', say: F04.sayNum, math: NB(n, b), goal: F04.goalNum, blank: { slots: [SL_NUM], answer: { num: typed(s) } }, why: 'p07' },
      { id: 'pvf', stage: 'bentuk', say: F04.sayPvf, math: pvf(n, b) },
      { id: 'val', stage: 'selesai', mark: 'N1', say: F04.sayVal, math: '= ' + dv.join(' + ') + ' = ' + V, goal: F04.goalVal, blank: { slots: [SL_VAL], answer: { val: fromB(s, b) } } }
    ];
  }
  function f04Ds(P) {
    const s = P.s, key = typed(s), V = fromB(s, P.b);
    const ones = s.split('').some((c, i) => c === '1' && i < s.length - 1);
    return {
      num: cands(key, [{ mis: 'm08', v: typed(noZeros(s)) }, { mis: 'm09', v: P.sh ? typed(P.ord.map((p) => dg(s, p)).join('')) : null },
        { mis: 'm10', v: ones ? typed(s.split('').map((c, i) => (c === '1' && i < s.length - 1) ? '0' : c).join('')) : null }, { mis: 'm26', v: V }]),
      val: cands(V, [{ mis: 'm07', v: Number(s) }])
    };
  }
  (function () {
    let same = 0;
    for (let sd = 1; sd <= 3000; sd++) { const a = b2Make(rng(sd)), z = S.b2.gen(K.rng(sd)); if (a.b === z.b && a.s === z.s && a.ord.join() === z.ord.join()) same++; }
    ok('B2: the port draws the archive\'s items for the same seeds (3000)', same === 3000, same);
    put('f04.items', B2.length);
    const SH = renorm(B2.filter((P) => P.sh));
    eqPct('f04: B2 draws with the terms out of order', share(B2, (P) => P.sh), 33.3);
    let keyOK = 0, distOK = 0, leakH = 0, carried = 0, lines = 0, cs = 0, tex = 0, numMax = 0, valMin = 1e9, valMax = 0, len = 0;
    B2.forEach((P) => {
      const key = typed(P.s), V = fromB(P.s, P.b);
      if (key === S.b2.fields[0].fn(P) * 1 && V === S.b2.fields[1].fn(P) * 1 && V === parseInt(P.s, P.b) && V.toString(P.b) === P.s) keyOK++;
      const ds = f04Ds(P); if (ds.num.every((d) => d.v !== key) && ds.val.every((d) => d.v !== V)) distOK++;
      numMax = Math.max(numMax, key); valMin = Math.min(valMin, V); valMax = Math.max(valMax, V); len = Math.max(len, P.s.length);
      const hs = S.b2.hints.map((h) => arcTeX(h(P)));
      if (leaks(hs, [SL_NUM, SL_VAL], { num: key, val: V }, false) || holds(hs, P.s) || holds(hs, V)) leakH++;
      const st = f04Steps(P);
      if (fadeCheck(st, 1).length || fadeCheck(st, 2).length || bottomCheck(st).length) lines++;
      const bad = f04Steps(P, true), fix = csCheck(bad, { stepId: 'num', carry: [{ stepId: 'pvf' }, { stepId: 'val' }] });
      if (typeof fix === 'string' || fix.id !== 'num') cs++;
      if (!stepsTeXOK(st) || !stepsTeXOK(bad) || ![fill(F04.stem, { expr: b2expr(P), B: W(P.b) })].concat(hs).every((t) => textTeXOK(t) && noPronoun(t))) tex++;
      if (sameText(fill(F04.stem, { expr: b2expr(P), B: W(P.b) }), arcTeX(S.b2.text(P)))) carried++;
    });
    ok('f04: num and val by the rule = the archive fields (ARC t4b02.js:255-256) and parseInt/toString, every item', keyOK === B2.length, keyOK);
    ok('f04: no distractor equals its key', distOK === B2.length, distOK);
    ok('f04: the archive hints (ARC t4b02.js:258-268) state neither answer, in any item', leakH === 0, leakH);
    ok('f04: the stem is the archive text (ARC t4b02.js:249-253) in TeX, every item', carried === B2.length, carried);
    ok('f04: the fill say (in order) is the archive\'s (ARC t4b02.js:272-273) and the value say is the archive\'s (:279), every item',
      B2.every((P) => { const sol = S.b2.solution(P), v = { b: P.b, H: P.s.length - 1 }, inOrder = !P.sh || P.ord.join() === P.ord.slice().sort((x, y) => y - x).join(); return (!inOrder || inArc(sol, fill(F04.sayFill, v))) && inArc(sol, F04.sayPvf); }));
    ok('f04: R1 fades 1 and 2 and the R2 bottom-out state no open answer before it is typed', lines === 0, lines);
    ok('f04: Cari Silap (m08): the fix line is the planted numeral line', cs === 0, cs);
    ok('f04: every string uses the TeX subset and no pronoun', tex === 0, tex);
    ok('f04: items 127888; num typed at most 55550 (5 digits); val from 9 to 7770', B2.length === 127888 && numMax === 55550 && len === 5 && valMin === 9 && valMax === 7770, [B2.length, numMax, len, valMin, valMax]);
    const ready = (P) => plausible(typed(P.s), f04Ds(P).num, P.b).length >= 3;
    eqPct('f04: R3a readiness (terms out of order; m08, m09, m10, m26 under the option rule)', share(SH, ready), 50.7);
    eqPct('f04: the same without m26', share(SH, (P) => plausible(typed(P.s), f04Ds(P).num.filter((d) => d.mis !== 'm26'), P.b).length >= 3), 30);
    eqPct('f04: out-of-order draws where m26 is skipped by the option rule', share(SH, (P) => { const d = f04Ds(P).num.filter((x) => x.mis === 'm26')[0]; return !!d && plausible(typed(P.s), [d], P.b).length === 0; }), 66.4);
    eqPct('f04: out-of-order draws where m09 gives m08\'s value', share(SH, (P) => typed(P.ord.map((p) => dg(P.s, p)).join('')) === typed(noZeros(P.s))), 29.4);
    const r3 = B2.filter((P) => P.sh && ready(P)).length;
    put('f04.itemsR3a', r3);
    ok('f04: R3a items = 67056 of the 117496 out-of-order items', r3 === 67056 && B2.filter((P) => P.sh).length === 117496, r3);
    ok('f04: m26 gives m08\'s value in 3 of the 10392 numerals', (() => { const ns = B2.filter((P) => !P.sh); return ns.length === 10392 && ns.filter((P) => typed(String(fromB(P.s, P.b))) === typed(noZeros(P.s))).length === 3; })());
    eqPct('f04: ready R3a draws whose options are m08, m09, m10', share(SH, (P) => plausible(typed(P.s), f04Ds(P).num, P.b).slice(0, 3).map((d) => d.mis).join() === 'm08,m09,m10', ready), 59.3);
    const P = { b: 3, s: '2102', ord: [0, 3, 2], sh: true }, ds = f04Ds(P);
    put('f04.example', [b2expr(P), ds]);
    ok('f04 example: 2 + 2 x 3^3 + 3^2 = 2102 base three = 65; m08 212, m09 221, m10 2002, m26 65 skipped (digits 6, 5); val m07 2102',
      b2expr(P) === '2 + 2 \\times 3^{3} + 3^{2}' && fromB('2102', 3) === 65 && ds.num.map((d) => d.mis + ':' + d.v).join() === 'm08:212,m09:221,m10:2002,m26:65'
      && plausible(2102, ds.num, 3).map((d) => d.v).join() === '212,221,2002' && ds.val[0].v === 2102 && B2.some((x) => x.b === 3 && x.s === '2102' && x.ord.join() === '0,3,2'));
    const st = f04Steps(P), bad = f04Steps(P, true);
    put('f04.exampleSteps', st.map((s) => [s.id, s.math]).concat(bad.map((s) => ['bad ' + s.id, s.math])));
    ok('f04 example: order, numeral and place-value lines; the planted place-value line; marks K1 + N1 + N1 = 3', st[0].math === '2 \\times 3^{3} + 3^{2} + 2' && st[2].math === '2102_{3}' && st[3].math === '2 \\times 27 + 1 \\times 9 + 0 \\times 3 + 2 \\times 1' && bad[3].math === '2 \\times 9 + 1 \\times 3 + 2 \\times 1' && st.reduce((t, x) => t + (x.mark ? x.mark.split(' ').length : 0), 0) === 3);
    ok('f04 example lines', st[1].math === '2 \\times 3^{3} + 3^{2} + 2 = 2 \\times 3^{3} + 1 \\times 3^{2} + 0 \\times 3^{1} + 2 \\times 3^{0}' && st[4].math === '= 54 + 9 + 0 + 2 = 65' && bad[2].math === '212_{3}' && bad[4].math === '= 18 + 3 + 2 = 23', [st[1].math, st[4].math, bad[2].math, bad[4].math]);
  })();

  /* ======================================================================================================
   * f05 · B3 (ARC t4b02.js:287-291)
   * ====================================================================================================== */
  function b3Make(R, rung) {
    const b = R.int(2, 9), hi = b === 2 ? (rung && rung !== 'R3a' ? 63 : 255) : 400; let N;
    do { N = R.int(Math.max(20, b * b), hi); } while (round(toB(N, b)));
    return { b: b, N: N };
  }
  function b3Space(cap) {
    const out = [];
    for (let b = 2; b <= 9; b++) {
      const lo = Math.max(20, b * b), hi = b === 2 ? (cap ? 63 : 255) : 400, all = [];
      for (let N = lo; N <= hi; N++) if (!round(toB(N, b))) all.push(N);
      all.forEach((N) => out.push({ b: b, N: N, w: 1 / 8 / all.length }));
    }
    return out;
  }
  const B3 = b3Space(false), B3c = b3Space(true);
  const pal = (P) => { const k = toB(P.N, P.b); return k === rev(k); };
  const F05 = {
    stem: T('Tukarkan ${N}_{10}$ kepada nombor dalam asas {B}.', 'Convert ${N}_{10}$ to a number in base {B}.'),
    h1: T('Gunakan pembahagian berulang dengan {b}. Langkah pertama: ${N} = {q} \\times {b} + {r}$.', 'Use repeated division by {b}. The first step is ${N} = {q} \\times {b} + {r}$.'),
    h3: T('Baca baki dari bawah ke atas: baki yang terakhir ialah digit pertama. Jawapannya sepatutnya mempunyai {L} digit.', 'Read the remainders from the bottom up: the last remainder is the first digit. The answer should have {L} digits.'),
    sayLadder: T('Pembahagian berulang dengan {b}:', 'Repeated division by {b}:'),
    sayNum: T('Baca baki dari bawah ke atas:', 'Read the remainders from the bottom up:'),
    goalNum: T('Tulis baki itu sebagai satu nombor dalam asas {B}.', 'Write the remainders as one number in base {B}.'),
    sayCheck: T('Semak: tukarkan jawapan itu kembali kepada asas sepuluh.', 'Check: convert the answer back to base ten.'),
    sayNumCS: T('Baca baki:', 'Read the remainders:')
  };
  function f05Vars(P) { const key = toB(P.N, P.b); return { B: W(P.b), b: P.b, N: P.N, q: Math.floor(P.N / P.b), r: P.N % P.b, L: key.length }; }
  function f05Steps(P, rung, plant) {
    const key = toB(P.N, P.b), v = f05Vars(P), shown = plant ? (rev(key).charAt(0) === '0' ? NB(P.N, 10) + ' = ' + NB(rev(key), P.b) + ' = ' + NB(strip(rev(key)), P.b) : NB(P.N, 10) + ' = ' + NB(rev(key), P.b)) : NB(P.N, 10) + ' = ' + NB(key, P.b);
    const st = [
      { id: 'ladder', stage: 'bentuk', mark: 'K1', say: fill(F05.sayLadder, v), math: ladder(P.N, P.b) },
      { id: 'num', stage: 'selesai', mark: 'K1 N1', say: plant ? F05.sayNumCS : F05.sayNum, math: shown, goal: fill(F05.goalNum, v), blank: { slots: [SL_NUM], answer: { num: typed(key) } }, why: 'p10' }
    ];
    if (rung !== 'R2') st.push({ id: 'check', stage: 'tafsir', say: F05.sayCheck, math: NB(key, P.b) + ' = ' + pvf(key, P.b) + ' = ' + P.N });
    return st;
  }
  function f05Ds(P) {
    const key = toB(P.N, P.b);
    return cands(typed(key), [{ mis: 'm11', v: typed(rev(key)) }, { mis: 'm12', v: typed(key.slice(1)) }, { mis: 'm08', v: key.indexOf('0') >= 0 ? typed(noZeros(key)) : null }]);
  }
  (function () {
    let same = 0;
    for (let sd = 1; sd <= 3000; sd++) { const a = b3Make(rng(sd)), z = S.b3.gen(K.rng(sd)); if (a.b === z.b && a.N === z.N) same++; }
    ok('B3: the port draws the archive\'s items for the same seeds (3000)', same === 3000, same);
    const sp = B3.filter((P) => !pal(P)), spc = B3c.filter((P) => !pal(P));
    put('f05.space', B3.length); put('f05.items', sp.length); put('f05.itemsCap', spc.length);
    ok('f05: archive space (b, N) 2704; palindromic keys refused: 2428 at R3a; 2254 at the other rungs (base two N from 20 to 63)', B3.length === 2704 && sp.length === 2428 && spc.length === 2254, [B3.length, sp.length, spc.length]);
    eqPct('f05: archive draws whose key is a palindrome', share(B3, pal), 10.3);
    eqPct('f05: archive draws whose key has more than 6 digits (base two, N 64 or more)', share(B3, (P) => toB(P.N, P.b).length > 6), 10.2);
    ok('f05: keys of more than 6 digits occur only in base two from N = 64', B3.every((P) => (toB(P.N, P.b).length > 6) === (P.b === 2 && P.N >= 64)));
    let keyOK = 0, distOK = 0, leakH = 0, carried = 0, lines = 0, cs = 0, tex = 0, six = 0;
    B3.forEach((P) => {
      const key = toB(P.N, P.b), k = typed(key);
      if (k === S.b3.fields[0].fn(P) * 1 && key === P.N.toString(P.b)) keyOK++;
      if (f05Ds(P).every((d) => d.v !== k)) distOK++;
      const v = f05Vars(P), hs = [fill(F05.h1, v), arcTeX(S.b3.hints[1](P)), fill(F05.h3, v)];
      if (leaks(hs, [SL_NUM], { num: k }, false) || holds(hs, key)) leakH++;
      if (sameText(fill(F05.stem, v), arcTeX(S.b3.text(P)))) carried++;
      const st = f05Steps(P, 'R2');
      if (fadeCheck(st, 1).length || bottomCheck(st).length) lines++;
      if (!stepsTeXOK(f05Steps(P, 'R0')) || !stepsTeXOK(f05Steps(P, 'R0', true)) || ![fill(F05.stem, v)].concat(hs).every((t) => textTeXOK(t) && noPronoun(t))) tex++;
    });
    B3c.forEach((P) => { if (toB(P.N, P.b).length > 6) six++; if (!pal(P)) { const bad = f05Steps(P, 'R0', true), fix = csCheck(bad, { stepId: 'num', carry: [{ stepId: 'check', drop: true }] }); if (typeof fix === 'string' || fix.id !== 'num') cs++; } });
    ok('f05: key by the rule = the archive field (ARC t4b02.js:293) and toString, every archive item', keyOK === B3.length, keyOK);
    ok('f05: no distractor equals the key', distOK === B3.length, distOK);
    ok('f05: no hint states the key (new hints 1 and 3, the archive hint 2), in any item', leakH === 0, leakH);
    ok('f05: the stem is the archive text (ARC t4b02.js:292) in TeX', carried === B3.length, carried);
    ok('f05: the ladder, reading and check says are the archive\'s (ARC t4b02.js:301, :87, :303), every item', B3.every((P) => { const sol = S.b3.solution(P); return inArc(sol, fill(F05.sayLadder, f05Vars(P))) && inArc(sol, F05.sayNum) && inArc(sol, F05.sayCheck); }));
    ok('f05: R1 fade 1 and the R2 bottom-out (no check line at R2) state no open answer', lines === 0, lines);
    ok('f05: Cari Silap (m11): the fix line is the planted line; every capped key has at most 6 digits', cs === 0 && six === 0, [cs, six]);
    ok('f05: the planted line says no rule: its words differ from the right line\'s, which name the reading order', F05.sayNumCS.ms !== F05.sayNum.ms && !/bawah|atas/.test(F05.sayNumCS.ms) && !/bottom|top/.test(F05.sayNumCS.en));
    ok('f05: the R2 steps have 2 lines (no check line), R0 and R1 have 3', f05Steps({ b: 4, N: 52 }, 'R2').length === 2 && f05Steps({ b: 4, N: 52 }, 'R0').length === 3);
    ok('f05: every string uses the TeX subset and no pronoun', tex === 0, tex);
    ok('f05: the archive hint 1 uses the division sign and hint 3 "Jawapan anda" (ARC t4b02.js:295, :297)', /÷/.test(S.b3.hints[0]({ b: 4, N: 52 })) && /Jawapan anda/.test(S.b3.hints[2]({ b: 4, N: 52 })));
    const spW = renorm(sp);
    eqPct('f05: R3a readiness of the archive draw', share(B3, (P) => f05Ds(P).length >= 3), 44.6);
    eqPct('f05: R3a readiness once palindromes are refused', share(spW, (P) => plausible(typed(toB(P.N, P.b)), f05Ds(P), P.b).length >= 3), 49.7);
    eqPct('f05: draws (palindromes refused) whose key has a 0', share(spW, (P) => toB(P.N, P.b).indexOf('0') >= 0), 53.9);
    eqPct('f05: of those, m08 gives m11\'s value', share(spW, (P) => { const k = toB(P.N, P.b); return typed(noZeros(k)) === typed(rev(k)); }, (P) => toB(P.N, P.b).indexOf('0') >= 0), 7.8);
    const r3 = sp.filter((P) => f05Ds(P).length >= 3).length;
    put('f05.itemsR3a', r3);
    ok('f05: R3a items = 1185', r3 === 1185, r3);
    eqPct('f05: base two keeps its share at R1 and R2 (one draw in eight)', share(B3c, (P) => P.b === 2), 12.5);
    ok('f05: 63 = 111111 in base two (6 digits), 64 needs 7', toB(63, 2) === '111111' && toB(64, 2).length === 7);
    ok('f05: c1 (ARC src/tools/content_t4b02.py:732-738): 52 = 310 in base four; read downward 013 = 13, and 13 in base four is 7', toB(52, 4) === '310' && rev('310') === '013' && fromB('13', 4) === 7);
    ok('f05: a3 (ARC src/tools/content_t4b02.py:714-717): 50 = 110010 in base two, an item at every rung; x2 (a) (:620-647): 87 = 10020 in base three, an item', toB(50, 2) === '110010' && sp.some((x) => x.b === 2 && x.N === 50) && spc.some((x) => x.b === 2 && x.N === 50) && toB(87, 3) === '10020' && sp.some((x) => x.b === 3 && x.N === 87) && spc.some((x) => x.b === 3 && x.N === 87));
    const P = { b: 4, N: 52 }, ds = f05Ds(P);
    put('f05.example', ds);
    ok('f05 example: 52 to base four = 310; m11 13, m12 10, m08 31', ds.map((d) => d.mis + ':' + d.v).join() === 'm11:13,m12:10,m08:31');
    const st = f05Steps(P, 'R0'), bad = f05Steps(P, 'R0', true);
    put('f05.exampleSteps', st.map((s) => [s.id, s.math]).concat([['bad num', bad[1].math]]));
    ok('f05 example: 52 in base four is an item at every rung; marks K1 + K1 N1 = 3', sp.some((x) => x.b === 4 && x.N === 52) && spc.some((x) => x.b === 4 && x.N === 52) && st.reduce((t, x) => t + (x.mark ? x.mark.split(' ').length : 0), 0) === 3);
    ok('f05 example lines', st[0].math === '52 = 13 \\times 4 + 0,\\quad 13 = 3 \\times 4 + 1,\\quad 3 = 0 \\times 4 + 3' && st[1].math === '52_{10} = 310_{4}' && bad[1].math === '52_{10} = 013_{4} = 13_{4}' && st[2].math === '310_{4} = 3 \\times 16 + 1 \\times 4 + 0 \\times 1 = 52', [st[0].math, st[1].math, bad[1].math, st[2].math]);
  })();

  /* ======================================================================================================
   * f06 · B4 (ARC t4b02.js:312-317)
   * ====================================================================================================== */
  const B5PAIRS = ['24', '28', '48', '39'];
  const pairOK = (m, n) => m !== n && B5PAIRS.indexOf(Math.min(m, n) + '' + Math.max(m, n)) < 0;
  function b4Make(R, rung) {
    const cap = rung && rung !== 'R3a'; let m, n, V;
    do { m = R.int(2, 9); n = R.int(2, 9); } while (!pairOK(m, n) || (cap && n === 2 && Math.max(20, m * m) > 63));
    const hi = cap && n === 2 ? 63 : 300;
    do { V = R.int(Math.max(20, m * m, n * n), hi); } while (round(toB(V, m)) || round(toB(V, n)));
    return { m: m, n: n, s: toB(V, m) };
  }
  function b4Space(cap) {
    const out = [], ps = [];
    for (let m = 2; m <= 9; m++) for (let n = 2; n <= 9; n++) if (pairOK(m, n) && !(cap && n === 2 && Math.max(20, m * m) > 63)) ps.push([m, n]);
    ps.forEach(([m, n]) => {
      const lo = Math.max(20, m * m, n * n), hi = cap && n === 2 ? 63 : 300, all = [];
      for (let V = lo; V <= hi; V++) if (!round(toB(V, m)) && !round(toB(V, n))) all.push(V);
      all.forEach((V) => out.push({ m: m, n: n, V: V, s: toB(V, m), w: 1 / ps.length / all.length }));
    });
    return out;
  }
  const B4 = b4Space(false), B4c = b4Space(true);
  const F06 = {
    stem: T('Tukarkan ${s}_{{m}}$ kepada nombor dalam asas sepuluh. Kemudian, tukarkan nilai itu kepada nombor dalam asas {Bn}.', 'Convert ${s}_{{m}}$ to a number in base ten. Then convert that value to a number in base {Bn}.'),
    stem3a: T('Tukarkan ${s}_{{m}}$ kepada nombor dalam asas {Bn}.', 'Convert ${s}_{{m}}$ to a number in base {Bn}.'),
    h3: T('Baca baki dari bawah ke atas. Setiap digit dalam asas {Bn} kurang daripada {n}, dan jawapannya sepatutnya mempunyai {L} digit.', 'Read the remainders from the bottom up. Every digit in base {Bn} is less than {n}, and the answer should have {L} digits.'),
    say1: T('Langkah 1 · asas {Bm} kepada asas sepuluh:', 'Step 1 · base {Bm} to base ten:'),
    say1CS: T('Langkah 1 · kepada asas sepuluh:', 'Step 1 · to base ten:'),
    sayTen: T('Tambah nilai digit itu:', 'Add the digit values:'),
    goalTen: T('Tambah semua nilai digit.', 'Add all the digit values.'),
    say2: T('Langkah 2 · asas sepuluh kepada asas {Bn}, melalui pembahagian berulang dengan {n}:', 'Step 2 · base ten to base {Bn}, by repeated division by {n}:'),
    sayNum: T('Baca baki dari bawah ke atas:', 'Read the remainders from the bottom up:'),
    goalNum: T('Tulis baki itu sebagai satu nombor dalam asas {Bn}.', 'Write the remainders as one number in base {Bn}.'),
    pstem: T('Diberi nombor ${s}_{{m}}$.', 'Given the number ${s}_{{m}}$.'),
    pa: T('Tukarkan nombor itu kepada nombor dalam asas sepuluh.', 'Convert the number to a number in base ten.'),
    pb: T('Seterusnya, tukarkan jawapan di (a) kepada nombor dalam asas {Bn}.', 'Hence, convert the answer in (a) to a number in base {Bn}.'),
    ca: T('Dalam asas sepuluh, nombor itu ialah ${V}_{10}$.', 'In base ten the number is ${V}_{10}$.')
  };
  const SL_TEN = { k: 'ten', type: 'int' };
  function f06Vars(P) { const V = fromB(P.s, P.m); return { s: P.s, m: P.m, n: P.n, Bm: W(P.m), Bn: W(P.n), L: toB(V, P.n).length }; }
  function f06Steps(P, plant) {
    const v = f06Vars(P), V = fromB(P.s, P.m), key = toB(V, P.n), U = plant ? Number(P.s) : V, wrong = toB(U, P.n);
    const ex = plant ? P.s.split('').map((c, i) => c + ' \\times 10^{' + (P.s.length - 1 - i) + '}').join(' + ') : expd(P.s, P.m);
    const dv = plant ? P.s.split('').map((c, i) => +c * pow(10, P.s.length - 1 - i)) : dvals(P.s, P.m);
    return [
      { id: 'expand', stage: 'bentuk', mark: 'K1', say: plant ? F06.say1CS : fill(F06.say1, v), math: NB(P.s, P.m) + ' = ' + ex, why: 'p12' },
      { id: 'ten', stage: 'selesai', mark: 'N1', say: F06.sayTen, math: '= ' + dv.join(' + ') + ' = ' + U, goal: F06.goalTen, blank: { slots: [SL_TEN], answer: { ten: V } } },
      { id: 'ladder', stage: 'bentuk', say: fill(F06.say2, v), math: ladder(U, P.n) },
      { id: 'num', stage: 'selesai', mark: 'N1', say: F06.sayNum, math: NB(U, 10) + ' = ' + NB(plant ? wrong : key, P.n), goal: fill(F06.goalNum, v), blank: { slots: [SL_NUM], answer: { num: typed(key) } } }
    ];
  }
  function f06Ds(P) {
    const V = fromB(P.s, P.m), key = toB(V, P.n), d0 = dg(P.s, 0);
    return {
      num: cands(typed(key), [{ mis: 'm07', v: strip(toB(Number(P.s), P.n)) }, { mis: 'm13', v: typed(P.s.split('').map((c) => toB(+c, P.n)).join('')) },
        { mis: 'm11', v: typed(rev(key)) }, { mis: 'm26', v: V }, { mis: 'm12', v: typed(key.slice(1)) }]),
      ten: cands(V, [{ mis: 'm05', v: P.m * V }, { mis: 'm06', v: d0 ? V - d0 : null }, { mis: 'm08', v: P.s.indexOf('0') >= 0 ? fromB(noZeros(P.s), P.m) : null }])
    };
  }
  (function () {
    let same = 0;
    for (let sd = 1; sd <= 3000; sd++) { const a = b4Make(rng(sd)), z = S.b4.gen(K.rng(sd)); if (a.m === z.m && a.n === z.n && a.s === z.s) same++; }
    ok('B4: the port draws the archive\'s items for the same seeds (3000)', same === 3000, same);
    let o6 = 0; const NS = 50000;
    for (let sd = 1; sd <= NS; sd++) { const z = S.b4.gen(K.rng(300000 + sd)); if (toB(fromB(z.s, z.m), z.n).length > 6) o6++; }
    put('f06.space', B4.length); put('f06.spaceCap', B4c.length);
    ok('f06: archive space (m, n, V) 11524; 10390 at every rung but R3a until G7', B4.length === 11524 && B4c.length === 10390, [B4.length, B4c.length]);
    eqPct('f06: archive draws whose num has more than 6 digits', share(B4, (P) => toB(P.V, P.n).length > 6), 9.5);
    ok('f06: 50000 archive draws agree (within 0.5 point)', Math.abs(100 * o6 / NS - 100 * share(B4, (P) => toB(P.V, P.n).length > 6)) < 0.5, 100 * o6 / NS);
    ok('f06: until G7 every num at R0, R1, R2 and R3b has at most 6 digits', B4c.every((P) => toB(P.V, P.n).length <= 6));
    let keyOK = 0, distOK = 0, leakH = 0, carried = 0, lines = 0, tex = 0;
    B4.forEach((P) => {
      const V = fromB(P.s, P.m), key = toB(V, P.n), A = { m: P.m, n: P.n, s: P.s };
      if (V === S.b4.fields[0].fn(A) * 1 && typed(key) === S.b4.fields[1].fn(A) * 1 && V === parseInt(P.s, P.m) && key === V.toString(P.n)) keyOK++;
      const ds = f06Ds(P); if (ds.num.every((d) => String(d.v) !== key) && ds.ten.every((d) => d.v !== V)) distOK++;
      const v = f06Vars(P), hs = [arcTeX(S.b4.hints[0](A)), arcTeX(S.b4.hints[1](A)), fill(F06.h3, v)];
      if (leaks(hs, [SL_TEN, SL_NUM], { ten: V, num: typed(key) }, false) || holds(hs, key) || holds(hs, V)) leakH++;
      const st = f06Steps(P);
      if (fadeCheck(st, 1).length || fadeCheck(st, 2).length || bottomCheck(st).length) lines++;
      if (!stepsTeXOK(st) || ![fill(F06.stem, v), fill(F06.stem3a, v), fill(F06.pstem, v), fill(F06.pb, v)].concat(hs).every((t) => textTeXOK(t) && noPronoun(t))) tex++;
      const sol = S.b4.solution(A), en1 = (sol.match(/Step 1 · [^<]*/) || [''])[0], ms1 = (sol.match(/Langkah 1 · [^<]*/) || [''])[0];
      if (norm(fill(F06.say1, v).en) === norm(en1) && norm(fill(F06.say1, v).ms) === norm(ms1)) carried++;
    });
    ok('f06: ten and num by the rule = the archive fields (ARC t4b02.js:320-321) and parseInt/toString, every item', keyOK === B4.length, keyOK);
    ok('f06: no distractor equals its key', distOK === B4.length, distOK);
    ok('f06: no hint states ten or num (archive hints 1 and 2, new hint 3), in any item', leakH === 0, leakH);
    ok('f06: the step 1 words are the archive\'s (ARC t4b02.js:330)', carried === B4.length, carried);
    ok('f06: the reading say is the archive\'s (ARC t4b02.js:87, :332), every item', B4.slice(0, 2000).every((P) => inArc(S.b4.solution({ m: P.m, n: P.n, s: P.s }), F06.sayNum)));
    ok('f06: R3b stem, part asks and confirm fill, use the TeX subset and no pronoun', B4c.every((P) => { const v = Object.assign(f06Vars(P), { V: P.V }); return ['pstem', 'pa', 'pb', 'ca'].every((x) => { const t = fill(F06[x], v); return textTeXOK(t) && !unfilled(t) && noPronoun(t); }); }));
    ok('f06: the step 2 words are the archive\'s (ARC t4b02.js:331)', B4.slice(0, 400).every((P) => { const sol = S.b4.solution({ m: P.m, n: P.n, s: P.s }), en2 = (sol.match(/Step 2 · [^<]*/) || [''])[0], ms2 = (sol.match(/Langkah 2 · [^<]*/) || [''])[0], v = f06Vars(P); return norm(fill(F06.say2, v).en) === norm(en2) && norm(fill(F06.say2, v).ms) === norm(ms2); }));
    ok('f06: a key has more than 6 digits exactly when n = 2 and the value is 64 or more', B4.every((P) => (toB(P.V, P.n).length > 6) === (P.n === 2 && P.V >= 64)));
    ok('f06: until G7 the only pair redrawn besides the B5 pairs is (9, 2), whose lowest value 81 is above 63', (() => { const out = []; for (let m = 2; m <= 9; m++) for (let n = 2; n <= 9; n++) if (pairOK(m, n) && n === 2 && Math.max(20, m * m) > 63) out.push(m + ',' + n); return out.join() === '9,2'; })());
    ok('f06: R1 fades 1 and 2 and the R2 bottom-out state no open answer before it is typed', lines === 0, lines);
    ok('f06: every string uses the TeX subset and no pronoun', tex === 0, tex);
    ok('f06: the archive stem (ARC t4b02.js:318) and hint 3 (:326) say "jawapan anda"', /jawapan anda/.test(S.b4.text({ m: 6, n: 4, s: '352' })) && /jawapan anda/.test(S.b4.hints[2]({ m: 6, n: 4, s: '352' })));
    const ready = (P) => plausible(typed(toB(P.V, P.n)), f06Ds(P).num, P.n).length >= 3;
    eqPct('f06: R3a readiness under the option rule', share(B4, ready), 99.9);
    eqPct('f06: R3a readiness without the option rule', share(B4, (P) => f06Ds(P).num.length >= 3), 100);
    eqPct('f06: ready draws whose options are m07, m13, m11', share(B4, (P) => plausible(typed(toB(P.V, P.n)), f06Ds(P).num, P.n).slice(0, 3).map((d) => d.mis).join() === 'm07,m13,m11', ready), 88.4);
    eqPct('f06: archive draws whose key is a palindrome (m11 silent)', share(B4, (P) => { const k = toB(P.V, P.n); return k === rev(k); }), 11);
    eqPct('f06: archive draws where m12 gives m13\'s value', share(B4, (P) => { const k = toB(P.V, P.n); return typed(k.slice(1)) === typed(P.s.split('').map((c) => toB(+c, P.n)).join('')); }), 0.2);
    ok('f06: m13 gives the key in 12 items, in the R3a space and at the other rungs; 330 in base five = 90 = 10100 in base three', [B4, B4c].every((L) => L.filter((P) => P.s.split('').map((c) => toB(+c, P.n)).join('') === toB(P.V, P.n)).length === 12) && fromB('330', 5) === 90 && toB(90, 3) === '10100' && '330'.split('').map((c) => toB(+c, 3)).join('') === '10100');
    const r3 = B4.filter(ready).length;
    put('f06.itemsR3a', r3);
    ok('f06: R3a items = 11516', r3 === 11516, r3);
    const csOK = (P) => P.s.length === 3 && P.n !== 2;
    eqPct('f06: draws (every rung but R3a) that take the planted m07 script', share(B4c, csOK), 47.2);
    let cs = 0, csLen = 0;
    B4c.filter(csOK).forEach((P) => { const bad = f06Steps(P, true), fix = csCheck(bad, { stepId: 'expand', carry: [{ stepId: 'ten' }, { stepId: 'ladder' }, { stepId: 'num' }] }); if (typeof fix === 'string' || fix.id !== 'ten') cs++; csLen = Math.max(csLen, toB(Number(P.s), P.n).length); });
    ok('f06: Cari Silap: the fix line is ten (at most 3 digits); the carried wrong numeral has at most 6 digits', cs === 0 && csLen === 6, [cs, csLen]);
    ok('f06: R3b parts: (a) expand, ten 2 marks, (b) ladder, num 1', (() => { const st = f06Steps({ m: 6, n: 4, s: '352' }), by = {}; st.forEach((x) => { by[x.id] = x; }); const mk = (ids) => ids.reduce((t, id) => t + (by[id].mark ? by[id].mark.split(' ').length : 0), 0); return mk(['expand', 'ten']) === 2 && mk(['ladder', 'num']) === 1 && !!by.ten.blank && !!by.num.blank; })());
    ok('f06: R3b: the last line (num) has a mark and a blank; marks 3', (() => { const st = f06Steps(B4c[0]), last = st[3]; return !!(last.mark && last.blank) && st.filter((s) => s.mark).reduce((t, s) => t + s.mark.split(' ').length, 0) === 3; })());
    ok('f06: k2 numbers: 352 base six = 140 = 2030 base four; 352 read as base ten gives 11200 base four; each digit on its own gives 3112',
      fromB('352', 6) === 140 && toB(140, 4) === '2030' && toB(352, 4) === '11200' && '352'.split('').map((c) => toB(+c, 4)).join('') === '3112');
    const P = { m: 6, n: 4, s: '352', V: 140 }, ds = f06Ds(P);
    put('f06.example', ds);
    ok('f06 example: num m07 11200, m13 3112, m11 302, m26 140, m12 30; ten m05 840, m06 138; all three options pass the rule', ds.num.map((d) => d.mis + ':' + d.v).join() === 'm07:11200,m13:3112,m11:302,m26:140,m12:30' && ds.ten.map((d) => d.mis + ':' + d.v).join() === 'm05:840,m06:138'
      && plausible(2030, ds.num, 4).slice(0, 3).map((d) => d.mis).join() === 'm07,m13,m11' && B4.some((x) => x.m === 6 && x.n === 4 && x.s === '352'));
    const st = f06Steps(P), bad = f06Steps(P, true);
    put('f06.exampleSteps', st.map((s) => [s.id, s.math]).concat(bad.map((s) => ['bad ' + s.id, s.math])));
    ok('f06 example: the ladder line of 140 by 4', st[2].math === '140 = 35 \\times 4 + 0,\\quad 35 = 8 \\times 4 + 3,\\quad 8 = 2 \\times 4 + 0,\\quad 2 = 0 \\times 4 + 2', st[2].math);
    ok('f06 example lines', st[0].math === '352_{6} = 3 \\times 6^{2} + 5 \\times 6^{1} + 2 \\times 6^{0}' && st[1].math === '= 108 + 30 + 2 = 140' && st[3].math === '140_{10} = 2030_{4}'
      && bad[0].math === '352_{6} = 3 \\times 10^{2} + 5 \\times 10^{1} + 2 \\times 10^{0}' && bad[1].math === '= 300 + 50 + 2 = 352' && bad[3].math === '352_{10} = 11200_{4}', [st[0].math, bad[0].math, bad[3].math]);
  })();

  /* ======================================================================================================
   * B5 (ARC t4b02.js:347-352): f07a is v0, f07b is v1
   * ====================================================================================================== */
  function groupsR(s, k) { const pad = (k - s.length % k) % k, t = zeros(pad) + s, g = []; for (let i = 0; i < t.length; i += k) g.push(t.slice(i, i + k)); return { pad: pad, g: g }; }   // ARC t4b02.js:338
  function groupsL(s, k) { const g = []; for (let i = 0; i < s.length; i += k) g.push(s.slice(i, i + k)); return g; }
  const joinVals = (g) => g.map((x) => fromB(x, 2)).join('');
  const groupTeX = (g) => g.map((x) => x + ' \\to ' + fromB(x, 2)).join(',\\quad ');
  const V0 = [];
  { const LW = { 6: 1, 7: 2, 8: 2, 9: 1, 10: 2 }; let Z = 0; const tmp = [];
    Object.keys(LW).forEach((L) => { L = +L; const all = allNumerals(2, L); all.forEach((s) => { if (!round(s)) { const w0 = LW[L] / 8 / all.length; Z += w0; tmp.push({ s: s, w0: w0 }); } }); });
    tmp.forEach((x) => V0.push({ s: x.s, w: x.w0 / Z })); }
  const F07A = {
    stem: T('Tukarkan ${s}_{2}$ kepada nombor dalam asas lapan dan kepada nombor dalam asas empat.', 'Convert ${s}_{2}$ to a number in base eight and to a number in base four.'),
    stem3a: T('Tukarkan ${s}_{2}$ kepada nombor dalam asas lapan.', 'Convert ${s}_{2}$ to a number in base eight.'),
    sayG3: T('$8 = 2^{3}$, maka kumpulkan tiga-tiga digit dari kanan; kumpulan paling kiri diberi sifar di hadapan:', '$8 = 2^{3}$, so group the digits in threes from the right; the group on the left gets zeros in front:'),
    sayG3full: T('$8 = 2^{3}$, maka kumpulkan tiga-tiga digit dari kanan:', '$8 = 2^{3}$, so group the digits in threes from the right:'),
    sayG3CS: T('$8 = 2^{3}$, maka kumpulkan tiga-tiga digit:', '$8 = 2^{3}$, so group the digits in threes:'),
    sayN1: T('Satu digit asas lapan bagi setiap kumpulan:', 'One base-eight digit for each group:'),
    goalN1: T('Tulis satu digit asas lapan bagi setiap kumpulan.', 'Write one base-eight digit for each group.'),
    sayG2: T('$4 = 2^{2}$, maka kumpulkan dua-dua digit dari kanan:', '$4 = 2^{2}$, so group the digits in pairs from the right:'),
    sayG2pad: T('$4 = 2^{2}$, maka kumpulkan dua-dua digit dari kanan; pasangan paling kiri diberi 0 di hadapan:', '$4 = 2^{2}$, so group the digits in pairs from the right; the pair on the left gets a 0 in front:'),
    sayN2: T('Satu digit asas empat bagi setiap pasangan:', 'One base-four digit for each pair:'),
    goalN2: T('Tulis satu digit asas empat bagi setiap pasangan.', 'Write one base-four digit for each pair.')
  };
  const SL_N1 = { k: 'n1', type: 'int' }, SL_N2 = { k: 'n2', type: 'int' };
  function f07aSteps(P, plant) {
    const V = fromB(P.s, 2), k1 = toB(V, 8), k2 = toB(V, 4), G3 = groupsR(P.s, 3), G2 = groupsR(P.s, 2), gl = groupsL(P.s, 3);
    return [
      { id: 'g3', stage: 'bentuk', mark: 'K1', say: plant ? F07A.sayG3CS : (G3.pad ? F07A.sayG3 : F07A.sayG3full), math: groupTeX(plant ? gl : G3.g), why: 'p14' },
      { id: 'n1', stage: 'selesai', mark: 'N1', say: F07A.sayN1, math: NB(P.s, 2) + ' = ' + NB(plant ? strip(joinVals(gl)) : k1, 8), goal: F07A.goalN1, blank: { slots: [SL_N1], answer: { n1: typed(k1) } } },
      { id: 'g2', stage: 'bentuk', mark: 'K1', say: G2.pad ? F07A.sayG2pad : F07A.sayG2, math: groupTeX(G2.g) },
      { id: 'n2', stage: 'selesai', mark: 'N1', say: F07A.sayN2, math: NB(P.s, 2) + ' = ' + NB(k2, 4), goal: F07A.goalN2, blank: { slots: [SL_N2], answer: { n2: typed(k2) } } }
    ];
  }
  function f07aDs(P) {
    const V = fromB(P.s, 2), k1 = toB(V, 8), k2 = toB(V, 4);
    const m15 = (k) => { const G = groupsR(P.s, k); if (!G.pad) return null; const g = G.g.slice(); g[0] = g[0].slice(G.pad) + zeros(G.pad); return typed(joinVals(g)); };
    const m17 = (k) => typed(groupsR(P.s, k).g.map((x) => fromB(x, 2)).reverse().join(''));
    const m14 = (k) => P.s.length % k ? typed(joinVals(groupsL(P.s, k))) : null;
    return {
      n1: cands(typed(k1), [{ mis: 'm14', v: m14(3) }, { mis: 'm15', v: m15(3) }, { mis: 'm17', v: m17(3) }, { mis: 'm18', v: typed(k2) }, { mis: 'm26', v: V }]),
      n2: cands(typed(k2), [{ mis: 'm14', v: m14(2) }, { mis: 'm15', v: m15(2) }, { mis: 'm17', v: m17(2) }, { mis: 'm18', v: typed(k1) }, { mis: 'm26', v: V }])
    };
  }
  (function () {
    let same = 0;
    for (let sd = 1; sd <= 4000; sd++) {
      const z = S.b5.gen(K.rng(sd)), R = rng(sd), v = R.int(0, 1); let s;
      if (v === 0) { do { s = numeral(R, 2, R.pick([6, 7, 7, 8, 8, 9, 10, 10])); } while (round(s)); } else { do { s = numeral(R, 8, R.int(2, 3)); } while (round(s)); }
      if (z.v === v && z.s === s) same++;
    }
    ok('B5: the port draws the archive\'s items for the same seeds (4000)', same === 4000, same);
    const c3 = (P) => P.s.length % 3 !== 0;
    const r3s = V0.filter(c3);
    put('f07a.items', V0.length);
    ok('f07a: items 987, of which 701 have a length that is not a multiple of 3', V0.length === 987 && r3s.length === 701, [V0.length, r3s.length]);
    let keyOK = 0, distOK = 0, leakH = 0, lines = 0, cs = 0, tex = 0, len6 = true;
    V0.forEach((P) => {
      const V = fromB(P.s, 2), k1 = toB(V, 8), k2 = toB(V, 4), A = { v: 0, s: P.s };
      if (typed(k1) === S.b5.fields[0].fn(A) * 1 && typed(k2) === S.b5.fields[1].fn(A) * 1 && k1 === parseInt(P.s, 2).toString(8) && k2 === parseInt(P.s, 2).toString(4)) keyOK++;
      if (k1.length > 6 || k2.length > 6) len6 = false;
      const ds = f07aDs(P); if (ds.n1.every((d) => d.v !== typed(k1)) && ds.n2.every((d) => d.v !== typed(k2))) distOK++;
      const hs = S.b5.hints.map((h) => arcTeX(h(A)));
      if (leaks(hs, [SL_N1, SL_N2], { n1: typed(k1), n2: typed(k2) }, false) || holds(hs, k1) || holds(hs, k2)) leakH++;
      if (!hs.every((t) => textTeXOK(t) && noPronoun(t))) tex++;
      const st = f07aSteps(P);
      if (fadeCheck(st, 1).length || fadeCheck(st, 2).length || bottomCheck(st).length) lines++;
      if (c3(P)) { const bad = f07aSteps(P, true), fix = csCheck(bad, { stepId: 'g3', carry: [{ stepId: 'n1' }], unaffected: ['g2', 'n2'] }); if (typeof fix === 'string' || fix.id !== 'n1' || bad[1].math === st[1].math) cs++; }
      if (!stepsTeXOK(st) || !stepsTeXOK(f07aSteps(P, true)) || ![fill(F07A.stem, P), fill(F07A.stem3a, P)].every((t) => textTeXOK(t) && noPronoun(t))) tex++;
    });
    ok('f07a: n1 and n2 by the rule = the archive fields (ARC t4b02.js:355-356) and parseInt/toString, every item', keyOK === V0.length, keyOK);
    ok('f07a: both keys fit 6 digits', len6);
    ok('f07a: no distractor equals its key', distOK === V0.length, distOK);
    ok('f07a: the archive hints (ARC t4b02.js:358-367) state neither answer, in any item', leakH === 0, leakH);
    ok('f07a: R1 fades 1 and 2 and the R2 bottom-out state no open answer before it is typed', lines === 0, lines);
    ok('f07a: Cari Silap (m14): grouping from the left changes n1 whenever the length is not a multiple of 3; fix line n1', cs === 0, cs);
    ok('f07a: every string uses the TeX subset and no pronoun', tex === 0, tex);
    ok('f07a: the stem is the archive text (ARC t4b02.js:353) in TeX', sameText(fill(F07A.stem, { s: '1011100' }), arcTeX(S.b5.text({ v: 0, s: '1011100' }))));
    const ready = (P) => plausible(typed(toB(fromB(P.s, 2), 8)), f07aDs(P).n1, 8).length >= 3;
    eqPct('f07a: R3a readiness (length not a multiple of 3; m14, m15, m17, m18, m26 under the option rule)', share(V0, ready, c3), 99.7);
    ok('f07a: the one item not ready is 11000011 (key 303: m14 = m15 = 603, m17 = the key, m26 = 195 skipped)', V0.filter((P) => c3(P) && !ready(P)).map((P) => P.s).join() === '11000011');
    ok('f07a: 11000011 = 195 = 303 in base eight; m14 = m15 = 603; m17 = 303; m26 195 skipped', (() => { const P = { s: '11000011' }, d = f07aDs(P).n1, by = {}; d.forEach((x) => { by[x.mis] = x.v; }); return fromB(P.s, 2) === 195 && toB(195, 8) === '303' && by.m18 === 3003 && by.m14 === 603 && by.m15 === undefined && by.m17 === undefined && by.m26 === 195 && !digitsOK('195', 8); })());
    ok('f07a: on n1, m14 = m15 in 9 of the 701 items and m14 = m17 in 5; the option keeps m14', (() => { let a = 0, c = 0; V0.filter(c3).forEach((P) => { const V = fromB(P.s, 2), G = groupsR(P.s, 3), g = G.g.slice(); let m15 = null; if (G.pad) { g[0] = g[0].slice(G.pad) + zeros(G.pad); m15 = typed(joinVals(g)); } const m14 = typed(joinVals(groupsL(P.s, 3))), m17 = typed(groupsR(P.s, 3).g.map((x) => fromB(x, 2)).reverse().join('')); if (m14 === m15) a++; if (m14 === m17) c++; }); return a === 9 && c === 5; })());
    eqPct('f07a: R3a draws whose options are m14, m15, m17', share(V0, (P) => plausible(typed(toB(fromB(P.s, 2), 8)), f07aDs(P).n1, 8).slice(0, 3).map((d) => d.mis).join() === 'm14,m15,m17', c3), 88.3);
    ok('f07a: m17 gives the key exactly when the key reads the same both ways: 68 items on n1, 68 on n2; 272 and 303 in base eight on n1', (() => {
      let a = 0, b = 0, rule = true;
      const rev = (x) => x.split('').reverse().join(''), m17 = (s, k) => typed(groupsR(s, k).g.map((x) => fromB(x, 2)).reverse().join(''));
      V0.forEach((P) => { const V = fromB(P.s, 2), k1 = toB(V, 8), k2 = toB(V, 4), x = m17(P.s, 3) === typed(k1), y = m17(P.s, 2) === typed(k2);
        if (x) a++; if (y) b++; if (x !== (k1 === rev(k1)) || y !== (k2 === rev(k2))) rule = false; });
      const on1 = (o) => { const s = toB(fromB(o, 8), 2); return V0.some((P) => P.s === s) && m17(s, 3) === typed(o); };
      return rule && a === 68 && b === 68 && on1('272') && on1('303'); })());
    ok('f07a: Example 2 (b), 10111010 = 272 in base eight: R3a options m14 562, m15 472, m18 2322', plausible(0, f07aDs({ s: '10111010' }).n1, 8).slice(0, 3).map((d) => d.mis + ' ' + d.v).join(', ') === 'm14 562, m15 472, m18 2322', plausible(0, f07aDs({ s: '10111010' }).n1, 8));
    eqPct('f07a: length not a multiple of 3', share(V0, c3), 75.2);
    ok('f07a: R3a items = 700', V0.filter((P) => c3(P) && ready(P)).length === 700);
    eqPct('f07a: draws whose length is a multiple of 3 (errorStep null)', share(V0, (P) => !c3(P)), 24.8);
    eqPct('f07a: odd length (m14 and m15 show on n2)', share(V0, (P) => P.s.length % 2 === 1), 37.5);
    ok('f07a: q4 numbers (ARC src/tools/content_t4b02.py:471-474): 11010 = 32 in base eight; from the left 62; reversed 23', toB(fromB('11010', 2), 8) === '32' && joinVals(groupsL('11010', 3)) === '62' && groupsR('11010', 3).g.map((x) => fromB(x, 2)).reverse().join('') === '23');
    ok('f07a: x2 (b) (ARC src/tools/content_t4b02.py:620-647): 10111010 is an item at every rung, R3a included', V0.some((x) => x.s === '10111010') && c3({ s: '10111010' }));
    { const CX = arcRead(ARC, 'src/tools/content_t4b02.py').split('\n');
      ok('f07a: Example 2 (b) (ARC src/tools/content_t4b02.py:633-634, :641-644): 10111010_2 = 186 = 272_8 = 2322_4; grouped from the left 562_8 = 370', fromB('10111010', 2) === 186 && toB(186, 8) === '272' && toB(186, 4) === '2322' && joinVals(groupsL('10111010', 3)) === '562' && fromB('562', 8) === 370
        && /N\('562', 8\)\}&nbsp;=&nbsp;370/.test(CX[632]) && /\{N\('272', 8\)\}\./.test(CX[640]) && /128 \+ 32 \+ 16 \+ 8 \+ 2 = 186/.test(CX[642])); }
    ok('f07a example: 1011100 is the Explorer numeral (ARC src/tools/content_t4b02.py:751-752): 92, 134 in base eight', fromB('1011100', 2) === 92 && toB(92, 8) === '134' && V0.some((x) => x.s === '1011100'));
    const P = { s: '1011100' }, ds = f07aDs(P);
    put('f07a.example', ds);
    ok('f07a example: 1011100 base two = 92 = 134 base eight = 1130 base four; n1 m14 560, m15 434, m17 431, m18 1130, m26 92; n2 m14 2320, m15 2130, m17 311, m18 134, m26 92',
      fromB(P.s, 2) === 92 && toB(92, 8) === '134' && toB(92, 4) === '1130' && ds.n1.map((d) => d.mis + ':' + d.v).join() === 'm14:560,m15:434,m17:431,m18:1130,m26:92'
      && ds.n2.map((d) => d.mis + ':' + d.v).join() === 'm14:2320,m15:2130,m17:311,m18:134,m26:92' && V0.some((x) => x.s === P.s));
    const st = f07aSteps(P), bad = f07aSteps(P, true);
    put('f07a.exampleSteps', st.map((s) => [s.id, s.math]).concat(bad.map((s) => ['bad ' + s.id, s.math])));
    ok('f07a example: n1 and n2 lines; both groupings padded (the padded says); marks 4', st[1].math === '1011100_{2} = 134_{8}' && st[3].math === '1011100_{2} = 1130_{4}' && st[0].say === F07A.sayG3 && st[2].say === F07A.sayG2pad && st.reduce((t, x) => t + (x.mark ? x.mark.split(' ').length : 0), 0) === 4);
    ok('f07a example lines', st[0].math === '001 \\to 1,\\quad 011 \\to 3,\\quad 100 \\to 4' && st[2].math === '01 \\to 1,\\quad 01 \\to 1,\\quad 11 \\to 3,\\quad 00 \\to 0' && bad[0].math === '101 \\to 5,\\quad 110 \\to 6,\\quad 0 \\to 0' && bad[1].math === '1011100_{2} = 560_{8}', [st[0].math, bad[0].math, bad[1].math]);
  })();

  /* ---------- f07b ---------- */
  const inner = (s) => s.slice(1).split('').some((c) => +c < 4);
  const V1all = [], V1 = [];
  [2, 3].forEach((L) => allNumerals(8, L).forEach((s) => { if (!round(s)) { V1all.push(s); if (inner(s)) V1.push({ s: s, w: 1 / 350 }); } }));
  function f07bGen(R) { const L = R.int(1, 350) <= 21 ? 2 : 3; let s; do { s = numeral(R, 8, L); } while (round(s) || !inner(s)); return { s: s }; }
  const F07B = {
    stem: T('Tukarkan ${s}_{8}$ kepada nombor dalam asas dua dan kepada nombor dalam asas empat.', 'Convert ${s}_{8}$ to a number in base two and to a number in base four.'),
    stem3: T('Tukarkan ${s}_{8}$ kepada nombor dalam asas empat, melalui asas dua.', 'Convert ${s}_{8}$ to a number in base four, through base two.'),
    stem3a: T('Tukarkan ${s}_{8}$ kepada nombor dalam asas dua.', 'Convert ${s}_{8}$ to a number in base two.'),
    sayTrip: T('$8 = 2^{3}$, maka tulis setiap digit sebagai tiga digit dalam asas dua, dengan nilai tempat 4, 2 dan 1:', '$8 = 2^{3}$, so write each digit as three digits in base two, with the place values 4, 2 and 1:'),
    sayTripCS: T('$8 = 2^{3}$, maka tulis setiap digit dalam asas dua:', '$8 = 2^{3}$, so write each digit in base two:'),
    sayN1front: T('Gabungkan kumpulan-kumpulan itu dan gugurkan sifar di hadapan:', 'Put the groups side by side and drop the zeros at the front:'),
    sayN1: T('Gabungkan kumpulan-kumpulan itu:', 'Put the groups side by side:'),
    goalN1: T('Tulis nombor itu dalam asas dua.', 'Write the number in base two.'),
    sayG2: F07A.sayG2, sayG2pad: F07A.sayG2pad, sayN2: F07A.sayN2, goalN2: F07A.goalN2
  };
  function f07bSteps(P, plant) {
    const V = fromB(P.s, 8), k1 = toB(V, 2), k2 = toB(V, 4), two = P.s.length === 2;
    const t3 = P.s.split('').map((c) => { const t = toB(+c, 2); return plant ? t : zeros(3 - t.length) + t; });
    const bin = strip(t3.join('')), G2 = groupsR(bin, 2), q = strip(joinVals(G2.g));
    return [
      { id: 'trip', stage: 'bentuk', mark: 'K1', say: plant ? F07B.sayTripCS : F07B.sayTrip, math: P.s.split('').map((c, i) => c + ' \\to ' + t3[i]).join(',\\quad ') },
      Object.assign({ id: 'n1', stage: 'selesai', mark: 'N1', say: +P.s[0] < 4 ? F07B.sayN1front : F07B.sayN1, math: NB(P.s, 8) + ' = ' + NB(bin, 2) }, two ? { goal: F07B.goalN1, blank: { slots: [SL_N1], answer: { n1: typed(k1) } } } : {}),
      { id: 'g2', stage: 'bentuk', mark: 'K1', say: G2.pad ? F07B.sayG2pad : F07B.sayG2, math: groupTeX(G2.g) },
      { id: 'n2', stage: 'selesai', mark: 'N1', say: F07B.sayN2, math: NB(P.s, 8) + ' = ' + NB(q, 4), goal: F07B.goalN2, blank: { slots: [SL_N2], answer: { n2: typed(k2) } } }
    ];
  }
  function f07bDs(P, rung) {
    const V = fromB(P.s, 8), k1 = toB(V, 2), k2 = toB(V, 4);
    const m16bin = P.s.split('').map((c) => toB(+c, 2)).join('');
    const m15bin = P.s.split('').map((c) => { const t = toB(+c, 2); return t + zeros(3 - t.length); }).join('');
    const G = groupsR(k1, 2); let m15q = null; if (G.pad) { const g = G.g.slice(); g[0] = g[0].slice(G.pad) + '0'; m15q = typed(joinVals(g)); }
    const out = {
      n1: cands(typed(k1), [{ mis: 'm16', v: typed(m16bin) }, { mis: 'm15', v: typed(m15bin) }, { mis: 'm07', v: typed(toB(Number(P.s), 2)) }, { mis: 'm26', v: V }]),
      n2: cands(typed(k2), [{ mis: 'm16', v: typed(toB(fromB(m16bin, 2), 4)) }, { mis: 'm15', v: m15q }, { mis: 'm13', v: typed(P.s.split('').map((c) => toB(+c, 4)).join('')) }, { mis: 'm14', v: k1.length % 2 ? typed(joinVals(groupsL(k1, 2))) : null }])
    };
    if ((rung === 'R1' || rung === 'R2') && P.s.length === 3) delete out.n1;      // values only on the slots the rung asks
    return out;
  }
  (function () {
    const two = V1.filter((P) => P.s.length === 2).length;
    put('f07b.items', V1.length);
    ok('f07b: 490 non-round octal numerals of 2 or 3 digits; 350 with a digit after the first below 4: 21 of 2 digits, 329 of 3', V1all.length === 490 && V1.length === 350 && two === 21, [V1all.length, V1.length, two]);
    let u2 = 0; const NS = 35000; const cnt = {};
    for (let sd = 1; sd <= NS; sd++) { const P = f07bGen(rng(sd)); if (P.s.length === 2) u2++; cnt[P.s] = (cnt[P.s] || 0) + 1; }
    ok('f07b: 35000 draws of the section\'s generator: two-digit share within 0.5 point of 6.0%, every one of the 350 items drawn', Math.abs(100 * u2 / NS - 6) < 0.5 && Object.keys(cnt).length === 350, [100 * u2 / NS, Object.keys(cnt).length]);
    ok('f07b: 21 / 350 = 6.0%', pct1(21 / 350) === 6);
    ok('f07b: 8 draws repeat an item with chance 7.7% (350, uniform), 45.3% (49), 78.3% (21)', pct1(uniformRepeat(350, 8)) === 7.7 && pct1(uniformRepeat(49, 8)) === 45.3 && pct1(uniformRepeat(21, 8)) === 78.3);
    const arc = []; let Z = 0;
    [2, 3].forEach((L) => { const all = allNumerals(8, L); all.forEach((s) => { if (!round(s) && inner(s)) { Z += 0.5 / all.length; arc.push({ s: s, w0: 0.5 / all.length }); } }); });
    const arcW = arc.map((x) => ({ s: x.s, w: x.w0 / Z }));
    eqPct('f07b: drawn as B5 draws (the length at every try), the two-digit share', share(arcW, (x) => x.s.length === 2), 33.8);
    eqPct('f07b: and 8 such draws repeat an item with chance', repeatChance(arcW.map((x) => x.w), 8), 17.1);
    let Z2 = 0, o6 = 0;
    [2, 3].forEach((L) => { const all = allNumerals(8, L); all.forEach((s) => { if (!round(s)) { Z2 += 0.5 / all.length; if (toB(fromB(s, 8), 2).length > 6) o6 += 0.5 / all.length; } }); });
    eqPct('f07b: archive v1 draws whose base-two key has more than 6 digits (every three-digit numeral)', o6 / Z2, 52.9);
    let keyOK = 0, distOK = 0, leakH = 0, lines = 0, cs = 0, tex = 0, n2len = 0, n1two = 0;
    V1.forEach((P) => {
      const V = fromB(P.s, 8), k1 = toB(V, 2), k2 = toB(V, 4), A = { v: 1, s: P.s };
      if (typed(k1) === S.b5.fields[0].fn(A) * 1 && typed(k2) === S.b5.fields[1].fn(A) * 1 && k1 === parseInt(P.s, 8).toString(2) && k2 === parseInt(P.s, 8).toString(4)) keyOK++;
      n2len = Math.max(n2len, k2.length); if (P.s.length === 2) n1two = Math.max(n1two, k1.length);
      const ds = f07bDs(P, 'R0'); if (ds.n1.every((d) => d.v !== typed(k1)) && ds.n2.every((d) => d.v !== typed(k2))) distOK++;
      const hs = S.b5.hints.map((h) => arcTeX(h(A)));
      if (leaks(hs, [SL_N1, SL_N2], { n1: typed(k1), n2: typed(k2) }, false) || holds(hs, k1) || holds(hs, k2)) leakH++;
      if (!hs.every((t) => textTeXOK(t) && noPronoun(t))) tex++;
      if (!inArc(S.b5.solution(A), +P.s[0] < 4 ? F07B.sayN1front : F07B.sayN1)) tex++;
      const st = f07bSteps(P);
      if (st[1].math !== NB(P.s, 8) + ' = ' + NB(k1, 2) || st[3].math !== NB(P.s, 8) + ' = ' + NB(k2, 4)) lines++;
      if (fadeCheck(st, 1).length || fadeCheck(st, 2).length || bottomCheck(st).length) lines++;
      const bad = f07bSteps(P, true), fix = csCheck(bad, { stepId: 'trip', carry: [{ stepId: 'n1' }, { stepId: 'g2' }, { stepId: 'n2' }] });
      if (typeof fix === 'string' || fix.id !== (P.s.length === 2 ? 'n1' : 'n2') || bad[1].math === st[1].math || String(fix.blank.answer[fix.id]).length > 6) cs++;
      if (!stepsTeXOK(st) || !stepsTeXOK(bad) || ![fill(F07B.stem, P), fill(F07B.stem3, P), fill(F07B.stem3a, P)].every((t) => textTeXOK(t) && noPronoun(t))) tex++;
      if (P.s.length === 3 && f07bDs(P, 'R2').n1) tex++;
    });
    ok('f07b: n1 and n2 by the rule = the archive fields (ARC t4b02.js:355-356) and parseInt/toString, every item; the worked lines agree', keyOK === V1.length && lines === 0, [keyOK, lines]);
    ok('f07b: no distractor equals its key', distOK === V1.length, distOK);
    ok('f07b: n2 has at most 5 digits; n1 of a two-digit numeral at most 6', n2len === 5 && n1two === 6, [n2len, n1two]);
    ok('f07b: 777 base eight = 511 = 13333 base four; 77 base eight = 111111 base two', toB(fromB('777', 8), 4) === '13333' && fromB('777', 8) === 511 && toB(fromB('77', 8), 2) === '111111');
    ok('f07b: the archive hints (ARC t4b02.js:358-367, v1) state neither answer, in any item', leakH === 0, leakH);
    ok('f07b: Cari Silap (m16): the fix line is n1 (two digits) or n2 (three), at most 6 digits', cs === 0, cs);
    { const csMis = ['m16', 'm13'], fam = {};
      V1.forEach((P) => ['R0', 'R2', 'R3a'].forEach((r) => { const ds = f07bDs(P, r); Object.keys(ds).forEach((k) => ds[k].forEach((d) => { fam[d.mis] = 1; })); }));
      const pool = Object.keys(fam).filter((id) => csMis.indexOf(id) < 0);
      ok('f07b: Cari Silap mis is [m16, m13]: m13 writes the planted n1 line in every item, and 3 or more other reasons remain', V1.every((P) => f07bSteps(P, true)[1].math === NB(P.s, 8) + ' = ' + NB(strip(P.s.split('').map((c) => toB(+c, 2)).join('')), 2)) && !!fam.m13 && pool.length >= 3, pool);
      /* the author's alternative, mis [m16]: Cari Silap draws three wrong reasons from the other ids (APP content/lib/familylib.js:348-351) */
      const pool16 = Object.keys(fam).filter((id) => id !== 'm16').sort();
      ok('f07b: under mis [m16], m13 is one of the five ids the three wrong reasons are drawn from', pool16.length === 5 && pool16.indexOf('m13') >= 0, pool16); }
    ok('f07b: every string uses the TeX subset and no pronoun; no n1 values at the three-digit R1 and R2 kind', tex === 0, tex);
    ok('f07b: the stem is the archive text (ARC t4b02.js:353) in TeX', sameText(fill(F07B.stem, { s: '53' }), arcTeX(S.b5.text({ v: 1, s: '53' }))));
    const ready = (P) => plausible(typed(toB(fromB(P.s, 8), 2)), f07bDs(P, 'R3a').n1, 2).length >= 3;
    eqPct('f07b: R3a readiness on n1 under the option rule', share(V1, ready), 90.9);
    eqPct('f07b: n1 draws where m15 gives the key or m16\'s value', share(V1, (P) => !f07bDs(P, 'R3a').n1.some((d) => d.mis === 'm15')), 9.1);
    ok('f07b: m15 is silent on n1 exactly when every digit below 4 after the first is 0 and the first digit is 4 or more (32 items)', V1.filter((P) => !f07bDs(P, 'R3a').n1.some((d) => d.mis === 'm15')).length === 32 && V1.every((P) => (!f07bDs(P, 'R3a').n1.some((d) => d.mis === 'm15')) === (+P.s[0] >= 4 && P.s.slice(1).split('').every((c) => +c >= 4 || c === '0'))));
    ok('f07b: m26 passes the option rule on n1 only for 12 and 13 in base eight (10 and 11)', V1.filter((P) => plausible(typed(toB(fromB(P.s, 8), 2)), f07bDs(P, 'R3a').n1.filter((d) => d.mis === 'm26'), 2).length > 0).map((P) => P.s).join() === '12,13');
    ok('f07b: m16 shows on n1 in every item', V1.every((P) => f07bDs(P, 'R3a').n1[0].mis === 'm16'));
    eqPct('f07b: n2: m13 gives m16\'s carried value', share(V1, (P) => { const m16 = typed(toB(fromB(P.s.split('').map((c) => toB(+c, 2)).join(''), 2), 4)), m13 = typed(P.s.split('').map((c) => toB(+c, 4)).join('')); return m16 === m13; }), 12);
    { const hit = V1.filter((P) => P.s.split('').map((c) => toB(+c, 4)).join('') === toB(fromB(P.s, 8), 4));
      ok('f07b: on n2, m13 gives the key in 28 items, each d0e in base eight with e from 4 to 7; 104 in base eight = 1010 in base four', hit.length === 28 && hit.every((P) => /^[1-7]0[4-7]$/.test(P.s)) && toB(fromB('104', 8), 4) === '1010', hit.length);
      eqPct('f07b: n2: m13 gives the key', share(V1, (P) => hit.indexOf(P) >= 0), 8); }
    const r3 = V1.filter(ready).length;
    put('f07b.itemsR3a', r3);
    ok('f07b: R3a items = 318', r3 === 318, r3);
    ok('f07b: every ready item\'s options are m16, m15, m07', V1.filter(ready).every((P) => plausible(0, f07bDs(P, 'R3a').n1, 2).slice(0, 3).map((d) => d.mis).join() === 'm16,m15,m07'));
    ok('f07b: notes numbers (ARC src/tools/content_t4b02.py:464-465, :469-470): 53 base eight = 101011 base two, with 3 as 11 it is 10111 = 23; 35 = 11101 = 131 base four',
      toB(fromB('53', 8), 2) === '101011' && fromB('10111', 2) === 23 && toB(fromB('35', 8), 2) === '11101' && toB(fromB('35', 8), 4) === '131');
    const P = { s: '53' }, ds = f07bDs(P, 'R0');
    put('f07b.example', ds);
    ok('f07b example: 53 base eight = 43 = 101011 base two = 223 base four; n1 m16 10111, m15 101110, m07 110101, m26 43; n2 m16 113 (m13 the same, tagged m16)',
      fromB('53', 8) === 43 && ds.n1.map((d) => d.mis + ':' + d.v).join() === 'm16:10111,m15:101110,m07:110101,m26:43' && ds.n2.map((d) => d.mis + ':' + d.v).join() === 'm16:113' && plausible(101011, ds.n1, 2).map((d) => d.mis).join() === 'm16,m15,m07');
    const st = f07bSteps(P), bad = f07bSteps(P, true);
    put('f07b.exampleSteps', st.map((s) => [s.id, s.math]).concat(bad.map((s) => ['bad ' + s.id, s.math])));
    ok('f07b example: right trip, n1 and n2 lines; the carried pairs; marks 4; 53 is an item', st[0].math === '5 \\to 101,\\quad 3 \\to 011' && st[1].math === '53_{8} = 101011_{2}' && st[3].math === '53_{8} = 223_{4}' && bad[2].math === '01 \\to 1,\\quad 01 \\to 1,\\quad 11 \\to 3' && st[1].say === F07B.sayN1 && st.reduce((t, x) => t + (x.mark ? x.mark.split(' ').length : 0), 0) === 4 && V1.some((x) => x.s === '53'));
    ok('f07b example lines', st[0].math === '5 \\to 101,\\quad 3 \\to 011' && st[2].math === '10 \\to 2,\\quad 10 \\to 2,\\quad 11 \\to 3' && bad[0].math === '5 \\to 101,\\quad 3 \\to 11' && bad[1].math === '53_{8} = 10111_{2}' && bad[3].math === '53_{8} = 113_{4}', [st[2].math, bad[3].math]);
  })();

  if (DUMP) console.log(JSON.stringify(OUT, null, 1));
  if (fails.length) { fails.forEach((f) => console.log('§5.1-5.10: FAIL ' + f)); console.log('§5.1-5.10: ' + fails.length + ' FAILED of ' + checks + ' checks'); process.exitCode = 1; }
  else console.log('§5.1-5.10: ALL OK (' + checks + ' checks)');
})();

(function () {
  /* ---------- part §5.11-5.19: §5.11 to §5.19 ---------- */
  /* BRIEF_T4B02 §5.11 to §5.19 (families f08, f09, f10a, f10b, f10c, f11a, f11b, f12, f13): every number those sections
   * state, recomputed. Each family is re-implemented as §5 specifies it and checked against the archive generators
   * (ARC shared/generators/t4b02.js) or an independent conversion (parseInt / toString).
   * Rates are measured on seeds 1 to 20000 of the archive's rng (ARC shared/generators/core.js:15, the same mulberry32
   * as the players' ML.rng, APP content/lib/mathlib.js:20-38), as §6.3 measures them.
   * Prints "§5.11-5.19: ALL OK (<n> checks)", or each failure and sets process.exitCode = 1. BRIEF_SHOW=1 also prints the numbers. */
  const path = require('path');
  const ARC = process.env.ARC_DIR || path.resolve(__dirname, '..', '..');
  const GEN = require(path.join(ARC, 'shared/generators/t4b02.js'));
  const K = require(path.join(ARC, 'shared/generators/core.js'));
  const S = GEN.specs;

  let checks = 0;
  const fails = [];
  function ok(label, cond, got) {
    checks++;
    if (!cond) fails.push(label + (got === undefined ? '' : ' (got ' + JSON.stringify(got) + ')'));
    return !!cond;
  }
  const NUM = {};
  /* a stated number: recorded, and checked against the value §5 prints */
  function says(key, got, want) { NUM[key] = got; ok('stated ' + key + ' = ' + want, String(got) === String(want), got); }
  const pct = (a, b) => (Math.round(1000 * a / b) / 10).toFixed(1);
  const NS = 20000;

  /* ---------- numerals (ARC shared/generators/t4b02.js:40-47) ---------- */
  function toB(v, b) { let s = ''; do { s = (v % b) + s; v = Math.floor(v / b); } while (v > 0); return s; }
  function fromB(s, b) { let v = 0; for (const c of String(s)) v = v * b + (c.charCodeAt(0) - 48); return v; }
  function dg(s, p) { return p < s.length ? s.charCodeAt(s.length - 1 - p) - 48 : 0; }
  function pow(b, p) { let v = 1; while (p-- > 0) v *= b; return v; }
  function round(s) { return /^[1-9]0+$/.test(s); }
  function strip(s) { return String(s).replace(/^0+(?=\d)/, ''); }
  const rev = (s) => strip(String(s).split('').reverse().join(''));
  const noZeros = (s) => (/0/.test(s) ? (String(s).replace(/0/g, '') || '0') : null);
  const maxDigit = (s) => Math.max.apply(null, String(s).split('').map(Number));
  const badDigit = (s, b) => String(s).split('').some((c) => +c >= b);
  const EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const MS = ['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'];
  const T = (ms, en) => ({ ms: ms, en: en });
  const m = (s) => '$' + s + '$';
  const N = (s, b) => s + '_{' + b + '}';

  /* ---------- random streams ---------- */
  /* the players' generator, re-implemented (APP content/lib/mathlib.js:15-19 hash, :20-38 rng); it is the archive's
     mulberry32 (checked below) */
  function hash(str) { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); } return h >>> 0; }
  function wrap(next) {
    return { next: next, int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)), pick: (a) => a[Math.floor(next() * a.length)],
      shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); const x = a[i]; a[i] = a[j]; a[j] = x; } return a; } };
  }
  function mlRng(seed) {
    let t = seed >>> 0;
    return wrap(function () { t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; });
  }
  const Rk = (i) => wrap(K.rng(i));                                                  // seed i of the archive's rng
  const seedOf = (fid, rung, sd) => hash('t4b02.' + fid + '|' + rung + '|' + sd);     // F.seedOf, APP content/lib/familylib.js:117
  (function () { const a = mlRng(12345), b = K.rng(12345); let same = true; for (let i = 0; i < 100; i++) if (a.next() !== b()) same = false;
    ok('players rng = archive rng; hashes agree', same && hash('abc') === K.hashStr('abc')); })();
  function numeral(R, b, len) { let s = String(R.int(1, b - 1)); while (s.length < len) s += R.int(0, b - 1); return s; }   // ARC t4b02.js:44

  /* ---------- reading numbers out of texts ---------- */
  /* the archive test's reading (ARC src/tests/test_generators.js:76-104): what a pupil sees in one language */
  function inLang(h, L) {
    const open = '<span class="' + (L === 'en' ? 'ms' : 'en') + '">'; let out = '', i = 0;
    for (;;) {
      const j = h.indexOf(open, i); if (j < 0) return out + h.slice(i);
      out += h.slice(i, j); const re = /<(\/?)span\b[^>]*>/g; re.lastIndex = j; let mm, depth = 0;
      while ((mm = re.exec(h))) { depth += mm[1] ? -1 : 1; if (!depth) break; }
      if (!mm) return out;
      i = re.lastIndex;
    }
  }
  function vis(h, L) {
    const t = inLang(h, L).replace(/<span class="vh"><span class="(?:en|ms)">[^<]*<\/span><\/span>/g, '').replace(/<span class="vh">[^<]*<\/span>/g, '');
    const st = [];
    return t.replace(/<(\/?)span\b([^>]*)>/g, (all, close, at) => { if (close) return st.pop() ? '' : all; const lang = /^ class="(?:en|ms)"$/.test(at); st.push(lang); return lang ? '' : all; });
  }
  const arcNumbers = (h, L) => vis(h, L).replace(/<\/?u>/g, '').replace(/<i>([kn])<\/i>/g, '$1').replace(/<sub>([^<]*)<\/sub>/g, '_$1 ').replace(/<sup>([^<]*)<\/sup>/g, ' ^$1 ')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').match(/[\dk]+(?:_[\dn]+)?|\^\d+/g) || [];
  const arcGivesUnknown = (h) => ['en', 'ms'].some((L) => /(?<![+−×\d] ?)<i>[kn]<\/i> = \d/.test(vis(h, L)));     // ARC src/tests/test_generators.js:323-325
  /* the same reading of the players' strings (TeX between $...$): 2304_{5} is the token 2304_5 */
  const texNumbers = (s) => String(s).replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 / $2 ').replace(/_\{([^{}]*)\}/g, '_$1 ').replace(/\^\{([^{}]*)\}/g, ' ^$1 ')
    .replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}$]/g, ' ').match(/[\dk]+(?:_[\dn]+)?|\^\d+/g) || [];
  const texGivesUnknown = (t) => [t.ms, t.en].some((s) => /(?<![+\-\d] ?)(?<!\\times )(?<![A-Za-z\\])[kn] = -?\d/.test(String(s)));
  /* a key of two digits or more is stated when a token is its digits, or its digits with its base (test :342-347) */
  const statesKey = (tokens, str, b) => String(str).length >= 2 && tokens.some((x) => x === String(str) || x === String(str) + '_' + b);
  const texStates = (t, str, b) => ['ms', 'en'].some((L) => statesKey(texNumbers(t[L]), str, b));
  const arcStates = (h, str, b) => ['en', 'ms'].some((L) => statesKey(arcNumbers(h, L), str, b));
  /* the players' give-away test, re-implemented (APP js/core/items.js:202-222; a whole number's numTex is its String);
     g24: subscripts dropped as powers are, as §7 G24 proposes */
  function leaks(list, slots, ans, strict, g24) {
    let src = list.filter(Boolean).map((x) => typeof x === 'string' ? x : (x.ms || '') + ' ' + (x.en || '')).join(' ').replace(/\^\{[^}]*\}|\^[0-9]/g, ' ');
    if (g24) src = src.replace(/_\{[^}]*\}|_[0-9a-z]/g, ' ');
    if (!src) return false;
    const esc = (w) => String(w).replace(/[\\{}()[\]^$.*+?|]/g, '\\$&');
    return (slots || []).some((sl) => {
      const v = ans[sl.k]; if (v === undefined) return false;
      if (sl.type === 'choice') {
        const o = (sl.opts || []).filter((x) => x.k === v)[0];
        return !!o && [o.t.ms, o.t.en].some((w) => !!w && new RegExp('(^|[^\\p{L}])' + esc(w) + '([^\\p{L}]|$)', 'iu').test(src));
      }
      return (Array.isArray(v) ? v : [v]).some((x) => {
        if (typeof x !== 'number' || (!strict && Math.abs(x) <= 1)) return false;
        return new RegExp((x < 0 ? '(^|[^0-9.])' : '(^|[^0-9.\\u2212-])') + esc(String(x)) + '([^0-9.]|$)').test(src);
      });
    });
  }

  /* ---------- column arithmetic in base b: right, and the misconceptions' forms ---------- */
  function addCols(A, B, b, mode) {
    const w = Math.max(A.length, B.length); let c = 0, out = '';
    for (let p = 0; p < w; p++) {
      const t0 = dg(A, p) + dg(B, p), t = t0 + c; let wd, co;
      if (mode === 'right') { wd = t % b; co = t >= b ? 1 : 0; }
      else if (mode === 'leave') { if (t >= 10) { wd = t - b; co = 1; } else { wd = t; co = 0; } }                         // m20
      else if (mode === 'nocarry') { wd = t0 >= b ? t0 - b : t0; co = 0; }                                               // m22
      else { const g = b - 1; if (g < 2) return null; if (t >= g) { wd = t - g; co = 1; if (wd >= g) return null; } else { wd = t; co = 0; } }   // m23
      out = String(wd) + out; c = co;
    }
    if (c) out = '1' + out;
    return strip(out);
  }
  /* the right addition, column by column, with one slip: at column `slip` the total is written as it is, unregrouped */
  function addRun(A, B, b, slip) {
    const w = Math.max(A.length, B.length), st = []; let c = 0;
    for (let p = 0; p < w; p++) {
      const xs = []; if (p < A.length) xs.push(dg(A, p)); if (p < B.length) xs.push(dg(B, p)); if (c) xs.push(1);
      const t = xs.reduce((u, x) => u + x, 0), keep = p === slip;
      st.push({ p: p, xs: xs, t: t, d: keep ? t : t % b, up: !keep && t >= b }); c = !keep && t >= b ? 1 : 0;
    }
    if (c) st.push({ p: w, last: true, d: 1 });
    return { steps: st, sum: strip(st.map((x) => x.d).reverse().join('')) };
  }
  /* the right subtraction (as ARC subCols, t4b02.js:127-143) with one optional slip: 'lend' leaves the first lender
     unreduced (m22), 'nine' makes the first crossed 0 hold 9 (m21) */
  function subRun(C, D, b, slip) {
    const L = C.length, cur = [], st = []; let firstLend = true, firstZero = true;
    for (let p = 0; p < L; p++) cur[p] = dg(C, p);
    for (let p = 0; p < L; p++) {
      const x = cur[p], y = p < D.length ? dg(D, p) : -1, o = { p: p, x: x, y: y, lent: x !== dg(C, p) };
      if (y > x) {
        let j = p + 1; while (j < L - 1 && cur[j] === 0) j++;
        o.j = j; o.zeros = [];
        if (!(slip === 'lend' && firstLend)) cur[j] -= 1;
        firstLend = false;
        for (let k = p + 1; k < j; k++) { o.zeros.push(k); cur[k] = slip === 'nine' && firstZero ? 9 : b - 1; firstZero = false; }
        cur[p] = x + b;
      }
      o.v = cur[p]; o.d = cur[p] - Math.max(y, 0); st.push(o);
    }
    for (let p = L - 1; p > 0 && st[p].d === 0; p--) st[p].front = true;
    return { steps: st, diff: strip(st.map((x) => x.d).reverse().join('')) };
  }
  function subCols(C, D, b, mode) {          // whole-answer forms of the misconceptions
    const L = C.length, cur = [], res = []; let crossed = false;
    for (let p = 0; p < L; p++) cur[p] = dg(C, p);
    for (let p = 0; p < L; p++) {
      const y = dg(D, p);
      if (cur[p] < y) {
        if (mode === 'nodec') cur[p] += b;                                                          // m22
        else {
          let j = p + 1; while (j < L - 1 && cur[j] === 0) j++;
          cur[j] -= 1;
          for (let k = p + 1; k < j; k++) { crossed = true; cur[k] = mode === 'zero9' ? 9 : mode === 'zeroB' ? b : b - 1; }   // m21, two forms
          cur[p] += b;
        }
      }
      res[p] = cur[p] - y;
    }
    if ((mode === 'zero9' || mode === 'zeroB') && !crossed) return null;
    if (mode === 'crossed') return crossed;
    let s = ''; for (let p = L - 1; p >= 0; p--) s += res[p];
    return strip(s);
  }
  const crosses = (C, D, b) => subCols(C, D, b, 'crossed');
  /* m23 in a subtraction: each regrouped 1 is worth b - 1, and a crossed 0 keeps b - 2; null in base two (as the
     addition form) and when the run needs a 1 that C no longer has (its value would be below 0) */
  function subBm1(C, D, b) {
    if (b === 2) return null;
    const L = C.length, cur = [], res = [];
    for (let p = 0; p < L; p++) cur[p] = dg(C, p);
    for (let p = 0; p < L; p++) {
      const y = dg(D, p);
      while (cur[p] < y) {
        let j = p + 1; while (j < L - 1 && cur[j] === 0) j++;
        if (j >= L || cur[j] <= 0) return null;
        cur[j] -= 1; for (let k = p + 1; k < j; k++) cur[k] = b - 2; cur[p] += b - 1;
      }
      res[p] = cur[p] - y;
    }
    let s = ''; for (let p = L - 1; p >= 0; p--) s += res[p];
    return strip(s);
  }
  function regroupsAdd(A, B, b) { for (let p = 0; p < Math.max(A.length, B.length); p++) if (dg(A, p) + dg(B, p) >= b) return true; return false; }   // ARC t4b02.js:396
  function regroupsSub(C, D) { for (let p = 0; p < D.length; p++) if (dg(C, p) < dg(D, p)) return true; return false; }                            // ARC t4b02.js:397
  function firstAddCol(A, B, b) { const w = Math.max(A.length, B.length); let p = 0; while (p < w && dg(A, p) + dg(B, p) < b) p++; return p; }        // ARC t4b02.js:402
  /* the column sentences in the players' TeX (ms), in the archive's words (ARC t4b02.js:118-125, :149-167); the
     subtraction is run again here only to know each lender's digit before and after (from, to) */
  const colT = (b, p) => '$' + b + '^{' + p + '}$';
  function addLinesTeX(A, B, b, slip) {
    return addRun(A, B, b, slip).steps.map((x) => {
      const col = 'Lajur ' + colT(b, x.p) + ': ';
      if (x.last) return col + 'hanya 1 yang dikumpul semula, maka tulis 1.';
      if (x.xs.length === 1) return col + 'tiada yang perlu ditambah, maka tulis ' + x.t + '.';
      const e = x.xs.join(' + ');
      if (x.up) return col + '$' + e + ' = ' + x.t + ' = ' + toB(x.t, b) + '_{' + b + '}$, maka tulis ' + (x.t - b) + ' dan kumpul semula 1 ke lajur ' + colT(b, x.p + 1) + '.';
      return col + '$' + e + ' = ' + x.t + '$, maka tulis ' + x.d + '.';
    });
  }
  function subLinesTeX(C, D, b, slip) {
    const L = C.length, cur = [], st = []; let firstLend = true, firstZero = true;
    for (let p = 0; p < L; p++) cur[p] = dg(C, p);
    for (let p = 0; p < L; p++) {
      const x = cur[p], y = p < D.length ? dg(D, p) : -1, o = { p: p, x: x, y: y, lent: x !== dg(C, p), zeros: [] };
      if (y > x) {
        let j = p + 1; while (j < L - 1 && cur[j] === 0) j++;
        o.j = j; o.from = cur[j];
        if (!(slip === 'lend' && firstLend)) cur[j] -= 1;
        o.to = cur[j]; firstLend = false;
        for (let k = p + 1; k < j; k++) { o.zeros.push(k); cur[k] = slip === 'nine' && firstZero ? 9 : b - 1; firstZero = false; }
        cur[p] = x + b;
      }
      o.v = cur[p]; o.d = cur[p] - Math.max(y, 0); st.push(o);
    }
    for (let p = L - 1; p > 0 && st[p].d === 0; p--) st[p].front = true;
    return st.map((o) => {
      const x = o.x, y = o.y, pre = o.lent ? 'selepas dikumpul semula, nilainya ' + x + '; ' : '';
      let ms;
      if (y < 0 && (o.lent || o.front)) ms = 'selepas dikumpul semula, nilainya ' + x + (o.front ? '' : ', maka tulis ' + x);
      else if (y < 0) ms = 'tiada yang perlu ditolak, maka tulis ' + x;
      else if (o.j == null) ms = pre + '$' + x + ' - ' + y + ' = ' + o.d + '$';
      else {
        const srm = 'lajur ' + colT(b, o.j) + ' (' + o.from + ' menjadi ' + o.to + ')', tail = '$' + x + ' + ' + b + ' = ' + o.v + '$, dan $' + o.v + ' - ' + y + ' = ' + o.d + '$';
        if (!o.zeros.length) ms = pre + x + ' kurang daripada ' + y + ', maka kumpul semula 1 daripada ' + srm + ': ' + tail;
        else {
          const zs = o.zeros.map((q) => colT(b, q)), many = zs.length > 1;
          ms = pre + x + ' kurang daripada ' + y + '. Lajur ' + (many ? zs.slice(0, -1).join(', ') + ' dan ' + zs[zs.length - 1] : zs[0]) + ' mempunyai 0, maka kumpul semula 1 daripada ' + srm + ': ' +
            (many ? 'setiap 0 menerima ' : '0 itu menerima ') + b + ', memberi 1 ke kanan dan tinggal ' + (b - 1) + '. Kemudian ' + tail;
        }
      }
      if (o.front) ms += '. Sifar di hadapan jawapan tidak ditulis';
      return 'Lajur ' + colT(b, o.p) + ': ' + ms + '.';
    });
  }
  /* TeX lines and the archive's HTML lines, both read as plain text */
  const plainTeX = (t) => t.replace(/\$/g, '').replace(/\^\{([^}]*)\}/g, '^$1').replace(/_\{([^}]*)\}/g, '_$1').replace(/ - /g, ' \u2212 ');
  const arcLines = (h) => vis(h, 'ms').split(/<li>/).slice(1).map((x) => x.replace(/<\/li>[\s\S]*$/, '').replace(/<sup>([^<]*)<\/sup>/g, '^$1').replace(/<sub>([^<]*)<\/sub>/g, '_$1').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim()).filter((x) => /^Lajur /.test(x));
  function firstSubCol(C, D) { let p = 0; while (p < D.length && dg(C, p) >= dg(D, p)) p++; return p; }                                            // ARC t4b02.js:403
  const firstCrosses = (C, D) => { const p = firstSubCol(C, D); return p + 1 < C.length - 1 && dg(C, p + 1) === 0; };

  /* distractor lists: priority order; a value already given (the key first) is skipped, so the first id wins
     (the seen-key pattern of APP content/t4-b01/families.js:218-227) */
  function cands(key, list, slot) {
    const seen = {}, out = []; seen[String(key)] = 1;
    list.forEach((d) => { if (d.v === null || d.v === undefined) return; const v = String(d.v); if (seen[v]) return; seen[v] = 1; out.push({ v: v, mis: d.mis, slot: d.slot || slot }); });
    return out;
  }

  /* =====================================================================================
   * f08 · choosing a conversion method
   * ===================================================================================== */
  const f08 = (function () {
    const G = (k, side) => ({ k: 'g' + k + side, m: 'group', size: k, side: side,
      t: T('kumpulkan ' + (k === 3 ? 'tiga-tiga' : 'dua-dua') + ' digit dari ' + (side === 'r' ? 'kanan' : 'kiri'), 'group the digits in ' + (k === 3 ? 'threes' : 'twos') + ' from the ' + (side === 'r' ? 'right' : 'left')) });
    const EACH = (n) => ({ k: 'each', m: 'each', t: T('tukar setiap digit kepada asas ' + MS[n] + ' secara berasingan', 'convert each digit to base ' + EN[n] + ' on its own') });
    const TEN = { k: 'ten', m: 'ten', t: T('tukar melalui asas sepuluh', 'convert through base ten') };
    const VIA = (j, k, side) => ({ k: 'v' + j + k + side, m: 'via', j: j, size: k, side: side,
      t: T('tulis setiap digit sebagai ' + (j === 3 ? 'tiga' : 'dua') + ' digit asas dua, kemudian kumpulkan ' + (k === 3 ? 'tiga-tiga' : 'dua-dua') + ' digit dari ' + (side === 'r' ? 'kanan' : 'kiri'),
        'write each digit as ' + (j === 3 ? 'three' : 'two') + ' base-two digits, then group them in ' + (k === 3 ? 'threes' : 'twos') + ' from the ' + (side === 'r' ? 'right' : 'left')) });
    const P2 = [2, 4, 8];
    function options(a, z) {
      if (a === 2 && z === 8) return { kind: '2-8', key: G(3, 'r'), wrong: [[G(2, 'r'), 'm18'], [G(3, 'l'), 'm14'], [G(2, 'l'), 'm18']] };
      if (a === 2 && z === 4) return { kind: '2-4', key: G(2, 'r'), wrong: [[G(3, 'r'), 'm18'], [G(2, 'l'), 'm14'], [G(3, 'l'), 'm18']] };
      if (a === 8 && z === 4) return { kind: '8-4', key: VIA(3, 2, 'r'), wrong: [[VIA(2, 2, 'r'), 'm18'], [EACH(4), 'm13'], [VIA(3, 2, 'l'), 'm14']] };
      if (a === 4 && z === 8) return { kind: '4-8', key: VIA(2, 3, 'r'), wrong: [[VIA(3, 3, 'r'), 'm18'], [EACH(8), 'm13'], [VIA(2, 3, 'l'), 'm14']] };
      return { kind: 'other', key: TEN, wrong: [[EACH(z), 'm13'], [G(3, 'r'), 'm13'], [G(2, 'r'), 'm13']] };
    }
    const OTHER = [];
    for (let a = 2; a <= 9; a++) for (let z = 2; z <= 9; z++) {
      if (a === z || (P2.indexOf(a) >= 0 && P2.indexOf(z) >= 0) || (a === 3 && z === 9) || (a === 9 && z === 3)) continue;
      OTHER.push([a, z]);
    }
    /* what a method gives for the numeral s of base a, aimed at base z; a group of digits is read as one digit */
    function apply(o, s, a, z) {
      const rd = a === 2 || o.m === 'via' ? 2 : a;
      const grp = (t, k, side) => { const out = []; if (side === 'r') t = '0'.repeat((k - t.length % k) % k) + t; for (let i = 0; i < t.length; i += k) out.push(fromB(t.substr(i, k), rd)); return strip(out.join('')); };
      if (o.m === 'ten') return toB(fromB(s, a), z);
      if (o.m === 'each') return strip(s.split('').map((d) => toB(+d, z)).join(''));
      if (o.m === 'group') return grp(s, o.size, o.side);
      return grp(s.split('').map((d) => { const x = toB(+d, 2); return '0'.repeat(Math.max(0, o.j - x.length)) + x; }).join(''), o.size, o.side);
    }
    const hints = [T('Adakah kedua-dua asas itu antara asas dua, empat dan lapan?', 'Are both bases among bases two, four and eight?'),
      T('$4 = 2^{2}$ dan $8 = 2^{3}$: satu digit asas empat bersamaan dua digit asas dua, dan satu digit asas lapan bersamaan tiga digit asas dua.',
        '$4 = 2^{2}$ and $8 = 2^{3}$: one base-four digit stands for two base-two digits, and one base-eight digit for three.'),
      T('Antara asas lain, digit tidak boleh dikumpulkan. Kumpulan digit asas dua sentiasa dibentuk dari kanan.',
        'Between other bases the digits cannot be grouped. Groups of base-two digits are always formed from the right.')];
    const GOAL = T('Pilih kaedah yang sepadan dengan hubungan antara kedua-dua asas.', 'Choose the method that matches how the two bases are related.');
    function gen(R) {
      const kind = R.pick(['2-8', '2-4', '4-8', 'other']);
      if (kind === '2-8') return { m: 2, n: 8 };
      if (kind === '2-4') return { m: 2, n: 4 };
      if (kind === '4-8') return R.int(0, 1) ? { m: 8, n: 4 } : { m: 4, n: 8 };
      const pr = R.pick(OTHER); return { m: pr[0], n: pr[1] };
    }
    return { OTHER: OTHER, options: options, apply: apply, hints: hints, GOAL: GOAL, gen: gen };
  })();

  /* =====================================================================================
   * f09 · addition (B6's A and B)
   * ===================================================================================== */
  const f09 = (function () {
    const sum = (P) => toB(fromB(P.A, P.b) + fromB(P.B, P.b), P.b);
    function gen(R, rung, o) {                 // ARC t4b02.js:412-414; under the int stopgap a sum over 6 digits is redrawn
      const b = R.int(2, 9), lo = b === 2 ? 4 : 3, hi = b === 2 ? 6 : 4; let A, B;
      do { A = numeral(R, b, R.int(lo, hi)); B = numeral(R, b, R.int(lo, hi)); }
      while (!regroupsAdd(A, B, b) || A === B || (o && o.cap && toB(fromB(A, b) + fromB(B, b), b).length > 6));
      return { b: b, A: A, B: B };
    }
    function hintsTeX(P) {                     // h1 = ARC t4b02.js:430-436 in TeX; h2 and h3 new
      const b = P.b, p = firstAddCol(P.A, P.B, b), x = dg(P.A, p), y = dg(P.B, p), t = x + y, a = fromB(P.A, b), c = fromB(P.B, b);
      return [T('Gunakan bentuk lazim, dari kanan. Dalam asas ' + MS[b] + ', jumlah lajur ' + b + ' atau lebih dikumpul semula, kerana ' + m(b + ' = ' + N('10', b)) + '. Dalam penambahan, pengumpulan semula yang pertama berlaku di lajur ' + m(b + '^{' + p + '}') + ': ' + m(x + ' + ' + y + ' = ' + t + ' = ' + N(toB(t, b), b)) + ', maka tulis ' + (t - b) + ' dan kumpul semula 1 ke lajur ' + m(b + '^{' + (p + 1) + '}') + '.',
        'Use column form, from the right. In base ' + EN[b] + ' a column total of ' + b + ' or more is regrouped, because ' + m(b + ' = ' + N('10', b)) + '. In the addition the first regrouping is in column ' + m(b + '^{' + p + '}') + ': ' + m(x + ' + ' + y + ' = ' + t + ' = ' + N(toB(t, b), b)) + ', so write ' + (t - b) + ' and regroup 1 to column ' + m(b + '^{' + (p + 1) + '}') + '.'),
      T('Teruskan ke kiri, lajur demi lajur: tambah 1 yang dikumpul semula kepada jumlah lajur seterusnya, dan kumpul semula lagi jika jumlah itu ' + b + ' atau lebih. Jika lajur paling kiri memberi 1 yang dikumpul semula, tulis 1 itu di hadapan jawapan.',
        'Go on to the left, column by column: add the regrouped 1 to the next column total, and regroup again if that total is ' + b + ' or more. If the leftmost column gives a regrouped 1, write that 1 in front of the answer.'),
      T('Untuk menyemak, tukarkan kedua-dua nombor kepada asas sepuluh: ' + m(N(P.A, b) + ' = ' + a) + ' dan ' + m(N(P.B, b) + ' = ' + c) + '. Jawapan mesti bernilai ' + m(a + ' + ' + c + ' = ' + (a + c)) + '.',
        'To check, change both numbers to base ten: ' + m(N(P.A, b) + ' = ' + a) + ' and ' + m(N(P.B, b) + ' = ' + c) + '. The answer must be worth ' + m(a + ' + ' + c + ' = ' + (a + c)) + '.')];
    }
    const goals = (b) => [T('Tambah digit lajur ini dan 1 yang dikumpul semula, jika ada. Jika jumlahnya ' + b + ' atau lebih, tulis jumlah itu tolak ' + b + ' dan kumpul semula 1 ke lajur seterusnya.',
      'Add the digits of this column and any regrouped 1. If the total is ' + b + ' or more, write the total minus ' + b + ' and regroup 1 to the next column.'),
      T('Tulis digit jawapan dari kiri ke kanan, dengan asasnya.', 'Write the digits of the answer from the left, with its base.')];
    const asks = (P) => [T('Hitung ' + m(N(P.A, P.b) + ' + ' + N(P.B, P.b)) + '. Berikan jawapan dalam asas ' + MS[P.b] + '.', 'Calculate ' + m(N(P.A, P.b) + ' + ' + N(P.B, P.b)) + '. Give the answer in base ' + EN[P.b] + '.'),
      T(m(N(P.A, P.b) + ' + ' + N(P.B, P.b) + ' ='), m(N(P.A, P.b) + ' + ' + N(P.B, P.b) + ' ='))];
    function ok(P) {                           // the leak rule
      const k = sum(P);
      if (hintsTeX(P).concat(goals(P.b), asks(P)).some((t) => texStates(t, k, P.b))) return false;
      return !arcStates(S.b6.hints[0](Object.assign({ C: '1', D: '1' }, P)), k, P.b);
    }
    const ds = (P) => cands(sum(P), [
      { v: String(Number(P.A) + Number(P.B)), mis: 'm19' }, { v: addCols(P.A, P.B, P.b, 'nocarry'), mis: 'm22' },
      { v: addCols(P.A, P.B, P.b, 'bm1'), mis: 'm23' }, { v: addCols(P.A, P.B, P.b, 'leave'), mis: 'm20' },
      { v: String(fromB(P.A, P.b) + fromB(P.B, P.b)), mis: 'm26' }], 'sum');
    /* Cari Silap: the first column whose total, with any regrouped 1, is from b to 9, written as it is (m20, also m19's line) */
    function errorStep(P) {
      const right = addRun(P.A, P.B, P.b, -1);
      const at = right.steps.filter((x) => !x.last && x.t >= P.b && x.t <= 9)[0];
      if (!at) return null;
      const wrong = addRun(P.A, P.B, P.b, at.p);
      const carried = wrong.steps.filter((x, i) => x.p > at.p && JSON.stringify(x) !== JSON.stringify(right.steps[i])).map((x) => x.p);
      return { col: at.p, mis: ['m20', 'm19'], wrong: wrong, carried: carried, answer: wrong.sum };
    }
    return { sum: sum, gen: gen, hintsTeX: hintsTeX, goals: goals, asks: asks, ok: ok, ds: ds, errorStep: errorStep };
  })();

  /* =====================================================================================
   * f10a, f10b · subtraction (new generators on B6's ranges)
   * ===================================================================================== */
  function subFamily(across) {
    const diff = (P) => toB(fromB(P.C, P.b) - fromB(P.D, P.b), P.b);
    function gen(R, rung) {
      const b = R.int(2, 9), lo = b === 2 ? 4 : 3, hi = b === 2 ? 6 : 4; let C, D, e;
      do { C = numeral(R, b, R.int(lo, hi)); D = numeral(R, b, R.int(lo, hi)); e = fromB(C, b) - fromB(D, b); }
      while (e < b || !regroupsSub(C, D) || (across ? !firstCrosses(C, D) : ((rung === 'R0' || rung === 'R1') && crosses(C, D, b))));
      return { b: b, C: C, D: D };
    }
    function hintsTeX(P) {                     // h1 and h3 new; h2 = ARC t4b02.js:437-449 in TeX
      const b = P.b, e = fromB(P.C, b), f = fromB(P.D, b), p = firstSubCol(P.C, P.D), x = dg(P.C, p), y = dg(P.D, p);
      let q = p + 1; while (q < P.C.length - 1 && dg(P.C, q) === 0) q++;
      const zs = []; for (let j = p + 1; j < q; j++) zs.push(m(b + '^{' + j + '}'));
      let en = '', ms = '';
      if (zs.length === 1) { en = ' The column on its left holds 0, so that column must first regroup 1 from the column on its own left.'; ms = ' Lajur di sebelah kirinya mempunyai 0, maka lajur itu perlu mengumpul semula 1 daripada lajur di sebelah kirinya dahulu.'; }
      else if (zs.length > 1) { en = ' Columns ' + zs.join(' and ') + ' on its left hold 0, so first regroup 1 from column ' + m(b + '^{' + q + '}') + ': each 0 on the way gets ' + b + ', passes 1 on and keeps ' + (b - 1) + '.'; ms = ' Lajur ' + zs.join(' dan ') + ' di sebelah kirinya mempunyai 0, maka kumpul semula 1 daripada lajur ' + m(b + '^{' + q + '}') + ' dahulu: setiap 0 di antaranya menerima ' + b + ', memberi 1 ke kanan dan tinggal ' + (b - 1) + '.'; }
      return [T('Gunakan bentuk lazim, dari kanan. Dalam penolakan, jika digit atas lebih kecil daripada digit di bawahnya, kumpul semula 1 daripada lajur di sebelah kirinya: 1 itu bernilai ' + b + ' dalam lajur ini, kerana ' + m(b + ' = ' + N('10', b)) + '.',
        'Use column form, from the right. In a subtraction, where a top digit is smaller than the digit below it, regroup 1 from the column on its left: that 1 is worth ' + b + ' in this column, because ' + m(b + ' = ' + N('10', b)) + '.'),
      T('Dalam penolakan, lajur pertama yang memerlukan pengumpulan semula ialah lajur ' + m(b + '^{' + p + '}') + ': ' + x + ' kurang daripada ' + y + ', maka kumpul semula 1 daripada lajur di sebelah kirinya. Nilai 1 itu ialah ' + b + ' dalam lajur ini, bukan sepuluh: ' + m(x + ' + ' + b + ' - ' + y + ' = ' + (x + b - y)) + '.' + ms,
        'In the subtraction the first column that needs regrouping is column ' + m(b + '^{' + p + '}') + ': ' + x + ' is less than ' + y + ', so regroup 1 from the column on its left. That 1 is worth ' + b + ' in this column, not ten: ' + m(x + ' + ' + b + ' - ' + y + ' = ' + (x + b - y)) + '.' + en),
      T('Untuk menyemak, tukarkan kedua-dua nombor kepada asas sepuluh: ' + m(N(P.C, b) + ' = ' + e) + ' dan ' + m(N(P.D, b) + ' = ' + f) + '. Jawapan mesti bernilai ' + m(e + ' - ' + f + ' = ' + (e - f)) + '.',
        'To check, change both numbers to base ten: ' + m(N(P.C, b) + ' = ' + e) + ' and ' + m(N(P.D, b) + ' = ' + f) + '. The answer must be worth ' + m(e + ' - ' + f + ' = ' + (e - f)) + '.')];
    }
    const goals = (b) => [T('Tolak digit bawah daripada digit atas. Jika digit atas lebih kecil, kumpul semula 1 daripada lajur di sebelah kiri; 1 itu bernilai ' + b + ' dalam lajur ini.',
      'Take the bottom digit from the top digit. If the top digit is smaller, regroup 1 from the column on the left; that 1 is worth ' + b + ' in this column.'),
      T('Tulis digit jawapan dari kiri ke kanan, dengan asasnya.', 'Write the digits of the answer from the left, with its base.')];
    const asks = (P) => [T('Hitung ' + m(N(P.C, P.b) + ' - ' + N(P.D, P.b)) + '. Berikan jawapan dalam asas ' + MS[P.b] + '.', 'Calculate ' + m(N(P.C, P.b) + ' - ' + N(P.D, P.b)) + '. Give the answer in base ' + EN[P.b] + '.'),
      T(m(N(P.C, P.b) + ' - ' + N(P.D, P.b) + ' ='), m(N(P.C, P.b) + ' - ' + N(P.D, P.b) + ' ='))];
    function ok(P) {
      const k = diff(P);
      if (hintsTeX(P).concat(goals(P.b), asks(P)).some((t) => texStates(t, k, P.b))) return false;
      return !arcStates(S.b6.hints[1](Object.assign({ A: '1', B: '1' }, P)), k, P.b);
    }
    const ds = (P) => cands(diff(P), across ? [
      { v: subCols(P.C, P.D, P.b, 'zero9'), mis: 'm21' }, { v: subCols(P.C, P.D, P.b, 'zeroB'), mis: 'm21' },
      { v: subCols(P.C, P.D, P.b, 'nodec'), mis: 'm22' }, { v: subBm1(P.C, P.D, P.b), mis: 'm23' }, { v: String(Number(P.C) - Number(P.D)), mis: 'm19' }] : [
      { v: String(Number(P.C) - Number(P.D)), mis: 'm19' }, { v: subCols(P.C, P.D, P.b, 'nodec'), mis: 'm22' }, { v: subBm1(P.C, P.D, P.b), mis: 'm23' },
      { v: String(fromB(P.C, P.b) - fromB(P.D, P.b)), mis: 'm26' }, { v: subCols(P.C, P.D, P.b, 'zero9'), mis: 'm21' }], 'diff');
    /* Cari Silap: f10a, the first lender left unreduced (m22); f10b, the first crossed 0 holding 9 (m21, also m19's line) */
    function errorStep(P) {
      const right = subRun(P.C, P.D, P.b), wrong = subRun(P.C, P.D, P.b, across ? 'nine' : 'lend');
      const p = firstSubCol(P.C, P.D), col = across ? p + 1 : right.steps[p].j;
      if (across && !(right.steps[p].zeros || []).length) return null;
      const carried = wrong.steps.filter((x, i) => x.p > col && JSON.stringify(x) !== JSON.stringify(right.steps[i])).map((x) => x.p);
      return { col: col, mis: across ? ['m21', 'm19'] : ['m22'], wrong: wrong, right: right, carried: carried, answer: wrong.diff };
    }
    return { diff: diff, gen: gen, hintsTeX: hintsTeX, goals: goals, asks: asks, ok: ok, ds: ds, errorStep: errorStep };
  }
  const f10a = subFamily(false), f10b = subFamily(true);

  /* =====================================================================================
   * f11a · an unknown digit (B7 v1)
   * ===================================================================================== */
  const f11a = (function () {
    const V = (P) => fromB(P.s, P.b), sec = (P) => toB(V(P), P.c), kOf = (P) => dg(P.s, P.p);
    function gen(R, rung, o) {                 // ARC t4b02.js:485-487; under the int stopgap c is redrawn while the answer has over 6 digits
      const b = R.int(3, 9), len = b <= 5 ? R.int(3, 4) : 3, s = numeral(R, b, len), p = R.int(0, len - 1); let c;
      do { c = R.int(2, 9); } while (c === b || round(toB(fromB(s, b), c)) || (o && o.cap && toB(fromB(s, b), c).length > 6));
      return { b: b, s: s, p: p, c: c };
    }
    const withK = (P) => { const i = P.s.length - 1 - P.p; return P.s.slice(0, i) + 'k' + P.s.slice(i + 1); };
    function kexp(P) { const t = []; for (let q = P.s.length - 1; q >= 0; q--) t.push((q === P.p ? 'k' : dg(P.s, q)) + ' \\times ' + P.b + '^{' + q + '}'); return t.join(' + '); }
    function kval(P) { const t = []; for (let q = P.s.length - 1; q >= 0; q--) { const w = pow(P.b, q); t.push(q === P.p ? (w === 1 ? 'k' : w + 'k') : String(dg(P.s, q) * w)); } return t.join(' + '); }
    function hintsTeX(P) {                     // ARC t4b02.js:506, :510-512, :516 in TeX, unchanged
      const lead = P.p === P.s.length - 1, num = N(withK(P), P.b);
      return [T('Tulis ' + m(num) + ' sebagai hasil tambah nilai digitnya: ' + m(num + ' = ' + kexp(P)), 'Write ' + m(num) + ' as the sum of its digit values: ' + m(num + ' = ' + kexp(P))),
        T('Maka ' + m(kval(P) + ' = ' + V(P)) + '. Selesaikan persamaan ini: ' + m('k') + ' mestilah satu digit dalam asas ' + MS[P.b] + ', iaitu nombor bulat dari ' + (lead ? 1 : 0) + ' hingga ' + (P.b - 1) + (lead ? ' (nombor tidak bermula dengan 0)' : '') + '.',
          'So ' + m(kval(P) + ' = ' + V(P)) + '. Solve this equation: ' + m('k') + ' must be a digit of base ' + EN[P.b] + ', a whole number from ' + (lead ? 1 : 0) + ' to ' + (P.b - 1) + (lead ? ' (a number never starts with 0)' : '') + '.'),
        T('Untuk asas ' + MS[P.c] + ', bahagikan ' + V(P) + ' dengan ' + P.c + ' berulang kali sehingga hasil bahagi menjadi 0, kemudian baca baki dari bawah ke atas.',
          'For base ' + EN[P.c] + ', divide ' + V(P) + ' by ' + P.c + ' again and again until the quotient is 0, then read the remainders from the bottom up.')];
    }
    const goals = (P) => [T('Selesaikan persamaan itu: ' + m('k') + ' mestilah satu digit dalam asas ' + MS[P.b] + '.', 'Solve the equation: ' + m('k') + ' must be a digit of base ' + EN[P.b] + '.'),
      T('Baca baki dari bawah ke atas, dan tulis asasnya.', 'Read the remainders from the bottom up, and write the base.')];
    const arcP = (P) => ({ v: 1, b: P.b, s: P.s, p: P.p, c: P.c });
    function ok(P) {
      const k2 = sec(P);
      if (hintsTeX(P).concat(goals(P)).some((t) => texStates(t, k2, P.c) || texGivesUnknown(t))) return false;
      return !S.b7.hints.some((h) => { const x = h(arcP(P)); return arcStates(x, k2, P.c) || arcGivesUnknown(x); });
    }
    function unkWrong(P, base, off) {          // k when every place value is base^(q + off); null unless whole
      let rest = 0; for (let q = 0; q < P.s.length; q++) if (q !== P.p) rest += dg(P.s, q) * pow(base, q + off);
      const k = (V(P) - rest) / pow(base, P.p + off);
      return Number.isInteger(k) ? k : null;
    }
    const ds = (P) => cands(kOf(P), [{ v: unkWrong(P, P.b, 1), mis: 'm05' }, { v: unkWrong(P, 10, 0), mis: 'm07' }], 'unk')
      .concat(cands(sec(P), [{ v: rev(sec(P)), mis: 'm11' }, { v: sec(P).length > 1 ? strip(sec(P).slice(1)) : null, mis: 'm12' },
        { v: String(V(P)), mis: 'm26' }, { v: noZeros(sec(P)), mis: 'm08' }], 'second'));
    /* Cari Silap (m05): the expansion with every place one power too high; the equation and k follow */
    function errorStep(P) {
      let rest = 0; for (let q = 0; q < P.s.length; q++) if (q !== P.p) rest += dg(P.s, q) * pow(P.b, q + 1);
      const w = pow(P.b, P.p + 1), num = V(P) - rest, g = K.gcd(Math.abs(num), w);
      return { mis: ['m05'], rest: rest, w: w, num: num, kNum: num / g, kDen: w / g, whole: num % w === 0 };
    }
    return { V: V, sec: sec, kOf: kOf, gen: gen, hintsTeX: hintsTeX, goals: goals, arcP: arcP, ok: ok, ds: ds, unkWrong: unkWrong, errorStep: errorStep, kexp: kexp, kval: kval, withK: withK };
  })();

  /* =====================================================================================
   * f11b · an unknown base (B7 v2)
   * ===================================================================================== */
  const f11b = (function () {
    const Vs = (P) => fromB(P.s, P.n), Vt = (P) => fromB(P.t, P.n);
    function gen(R) {                          // ARC t4b02.js:489-492
      const n = R.int(4, 9); let s = '', t;
      while (s.length < 3) s += R.int(1, n - 1);
      do { t = numeral(R, n, n <= 6 ? R.int(3, 4) : 3); } while (t === s || round(t) || String(fromB(t, n)) === s);
      return { n: n, s: s, t: t };
    }
    function quad(P) { const a2 = dg(P.s, 2), a1 = dg(P.s, 1), a0 = dg(P.s, 0), V = Vs(P); return { a2: a2, a1: a1, a0: a0, V: V, m: a1 + a2 * P.n, g: K.gcd(K.gcd(a2, a1), V - a0), big: Math.max(a2, a1, a0) }; }   // ARC t4b02.js:479-480
    function poly(a2, a1, a0) { return (a2 === 1 ? '' : a2) + 'n^{2} + ' + (a1 === 1 ? '' : a1) + 'n' + (a0 < 0 ? ' - ' + (-a0) : ' + ' + a0); }
    function nexp(t) { const out = []; for (let q = t.length - 1; q >= 0; q--) out.push(dg(t, q) + ' \\times n^{' + q + '}'); return out.join(' + '); }
    function hintsTeX(P) {                     // h1 = ARC t4b02.js:507-508 in TeX; h2 and h3 rewritten
      const Q = quad(P), e = m(poly(Q.a2, Q.a1, Q.a0) + ' = ' + Q.V), sn = N(P.s, 'n'), tn = N(P.t, 'n');
      return [T('Nilai tempat dalam asas ' + m('n') + ' ialah ' + m('n^{2}') + ', ' + m('n^{1}') + ' dan ' + m('n^{0} = 1') + '. Tulis ' + m(sn) + ' sebagai hasil tambah nilai digitnya dan samakan dengan ' + Q.V + '.',
        'The place values of base ' + m('n') + ' are ' + m('n^{2}') + ', ' + m('n^{1}') + ' and ' + m('n^{0} = 1') + '. Write ' + m(sn) + ' as the sum of its digit values and make it equal to ' + Q.V + '.'),
      T('Persamaannya ialah ' + e + '. Tolak ' + Q.V + ' daripada kedua-dua belah persamaan' + (Q.g > 1 ? ', bahagikan dengan faktor sepunya ' + Q.g : '') + ' dan faktorkan, atau cuba nombor bulat bagi ' + m('n') + '. ' + m('n') + ' ialah nombor bulat yang lebih besar daripada setiap digit, maka hanya satu punca boleh menjadi asas.',
        'The equation is ' + e + '. Subtract ' + Q.V + ' from both sides' + (Q.g > 1 ? ', divide by the common factor ' + Q.g : '') + ' and factorise, or try whole numbers for ' + m('n') + '. ' + m('n') + ' is a whole number greater than every digit, so only one root can be the base.'),
      T('Dengan nilai ' + m('n') + ' yang diperoleh, hitung ' + m(tn) + ' sebagai hasil tambah nilai digitnya: ' + m(nexp(P.t)) + '.',
        'With the value of ' + m('n') + ' found, work out ' + m(tn) + ' as the sum of its digit values: ' + m(nexp(P.t)) + '.')];
    }
    const goals = () => [T('Asas ialah nombor bulat yang lebih besar daripada setiap digitnya: pilih punca yang boleh menjadi asas.', 'A base is a whole number greater than each of its digits: choose the root that can be the base.'),
      T('Hitung setiap nilai digit dan tambahkan.', 'Work out each digit value and add.')];
    const arcP = (P) => ({ v: 2, n: P.n, s: P.s, t: P.t });
    function ok(P) {
      const k2 = String(Vt(P));
      if (hintsTeX(P).concat(goals()).some((t) => texStates(t, k2, 10) || texGivesUnknown(t))) return false;
      const h1 = S.b7.hints[0](arcP(P)); return !(arcStates(h1, k2, 10) || arcGivesUnknown(h1));
    }
    function ds(P) {
      const Q = quad(P), other = -Q.m / Q.a2, v = Vt(P), z = noZeros(P.t);
      return cands(v, [{ v: P.n * v, mis: 'm05' }, { v: v - dg(P.t, 0), mis: 'm06' }, { v: Number(P.t), mis: 'm07' }, { v: z === null ? null : fromB(z, P.n), mis: 'm08' }], 'second')
        .concat(Number.isInteger(other) ? [{ v: String(other), mis: 'm24', slot: 'unk' }] : []);
    }
    return { Vs: Vs, Vt: Vt, gen: gen, quad: quad, poly: poly, hintsTeX: hintsTeX, goals: goals, arcP: arcP, ok: ok, ds: ds };
  })();

  /* =====================================================================================
   * f12 · comparing numerals in different bases (gen repeats its draw until the look rules hold)
   * ===================================================================================== */
  const f12 = (function () {
    function rules(opts, kind) {               // the option each look rule picks, or -1 on a tie
      const big = kind === 'besar';
      function uniq(score) { const sc = opts.map(score), best = big ? Math.max.apply(null, sc) : Math.min.apply(null, sc), at = []; sc.forEach((x, i) => { if (x === best) at.push(i); }); return at.length === 1 ? at[0] : -1; }
      return [uniq((o) => o.s.length), uniq((o) => o.b), uniq((o) => maxDigit(o.s))];
    }
    function keyOf(opts, kind) { const vs = opts.map((o) => o.v); return vs.indexOf(kind === 'besar' ? Math.max.apply(null, vs) : Math.min.apply(null, vs)); }
    function good(opts, kind) {
      const vs = opts.map((o) => o.v); if (new Set(vs).size !== vs.length) return false;
      const k = keyOf(opts, kind), r = rules(opts, kind);
      if (r.indexOf(k) >= 0) return false;
      if (opts.length === 4) return r.every((x) => x >= 0) && new Set(r).size === 3;
      return opts.every((o, i) => i === k || r.indexOf(i) >= 0);
    }
    function gen(R, rung) {
      const n = rung === 'R3a' ? 4 : 3, kind = R.pick(['besar', 'kecil']); let opts, tries = 0;
      do { tries++; opts = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n).map((b) => { const v = R.int(10, 60); return { b: b, v: v, s: toB(v, b) }; }); } while (!good(opts, kind));
      return { kind: kind, opts: opts, tries: tries };
    }
    const tex = (o) => m(N(o.s, o.b));
    function hints(P) {
      const r = rules(P.opts, P.kind), first = P.opts[r.filter((x) => x >= 0)[0]], terms = [];
      for (let q = first.s.length - 1; q >= 0; q--) terms.push(dg(first.s, q) + ' \\times ' + first.b + '^{' + q + '}');
      return [T('Rupa angka tidak menentukan nilainya: bilangan digit, asas dan saiz digit boleh mengelirukan. Tukarkan setiap angka kepada asas sepuluh.',
        'The look of a numeral does not decide its value: the number of digits, the base and the size of the digits can all mislead. Change each numeral to base ten.'),
      T('Nilai nombor ialah hasil tambah nilai digit: darab setiap digit dengan nilai tempatnya, kemudian tambahkan.', 'The number value is the sum of the digit values: multiply each digit by its place value, then add.'),
      T('Contohnya, ' + m(N(first.s, first.b) + ' = ' + terms.join(' + ') + ' = ' + first.v) + '.', 'For example, ' + m(N(first.s, first.b) + ' = ' + terms.join(' + ') + ' = ' + first.v) + '.')];
    }
    const GOAL = T('Bandingkan nilai-nilai dalam asas sepuluh, kemudian pilih.', 'Compare the values in base ten, then choose.');
    return { rules: rules, keyOf: keyOf, good: good, gen: gen, tex: tex, hints: hints, GOAL: GOAL };
  })();

  /* =====================================================================================
   * f13 · a packing problem (B8 as it is)
   * ===================================================================================== */
  const f13 = (function () {
    function chainOf(A, B, b) { let c = 0, run = 0, best = 0; for (let p = 0; p < Math.max(A.length, B.length); p++) { c = dg(A, p) + dg(B, p) + c >= b ? 1 : 0; run = c ? run + 1 : 0; if (run > best) best = run; } return best; }   // ARC t4b02.js:560
    function gen(R) {                          // ARC t4b02.js:564-570
      const b = R.int(3, 9); let s = String(R.int(1, b - 2)); const chain = R.int(0, 1); let N2, n = 0;
      while (s.length < 4) s += R.int(0, b - 1);
      while (round(s)) { s = String(R.int(1, b - 2)); while (s.length < 4) s += R.int(0, b - 1); }
      do { N2 = R.int(b + 1, pow(b, 3)); n++; } while (chain && n < 50 && chainOf(s, toB(N2, b), b) < 2);
      return { b: b, s: s, N2: N2, it: R.int(0, 3) };
    }
    const T1 = (P) => fromB(P.s, P.b), newnum = (P) => toB(T1(P) + P.N2, P.b);
    function ds(P) {
      const key = newnum(P), b = P.b, N2s = String(P.N2), nb = N2s.split('').every((c) => +c < b);
      return cands(key, [{ v: rev(key), mis: 'm11' }, { v: noZeros(key), mis: 'm08' }, { v: strip(key.slice(1)), mis: 'm12' },
        { v: String(T1(P) + P.N2), mis: 'm26' }, { v: String(Number(P.s) + P.N2), mis: 'm27' }, { v: nb ? toB(T1(P) + fromB(N2s, b), b) : null, mis: 'm27' }], 'newnum')
        .concat(cands(T1(P), [{ v: b * T1(P), mis: 'm05' }, { v: T1(P) - dg(P.s, 0), mis: 'm06' }, { v: Number(P.s), mis: 'm07' }], 'total'))
        .concat(cands(P.s, [{ v: noZeros(P.s), mis: 'm08' }], 'num'));
    }
    const ITEM = [['pensel', 'batang', 'pencils'], ['guli', 'biji', 'marbles'], ['butang', 'biji', 'buttons'], ['pelekat', 'keping', 'stickers']];
    function hintsTeX(P) {                     // ARC t4b02.js:582-590 in TeX, unchanged
      const I = ITEM[P.it], b = P.b, z = P.s.indexOf('0') >= 0;
      return [T('Satu paket berisi ' + b + ' ' + I[1] + ' ' + I[0] + ', satu kotak berisi ' + m(b + ' \\times ' + b + ' = ' + b * b) + ' ' + I[1] + ' dan satu karton berisi ' + m(b + ' \\times ' + b + ' \\times ' + b + ' = ' + pow(b, 3)) + ' ' + I[1] + ': inilah nilai tempat ' + m(b + '^{1}') + ', ' + m(b + '^{2}') + ' dan ' + m(b + '^{3}') + ' dalam asas ' + MS[b] + '.',
        'A packet holds ' + b + ' ' + I[2] + ', a box ' + m(b + ' \\times ' + b + ' = ' + b * b) + ' and a carton ' + m(b + ' \\times ' + b + ' \\times ' + b + ' = ' + pow(b, 3)) + ': these are the place values ' + m(b + '^{1}') + ', ' + m(b + '^{2}') + ' and ' + m(b + '^{3}') + ' of base ' + EN[b] + '.'),
      T('Digit-digitnya, dari kiri, ialah bilangan karton, kotak, paket dan ' + I[0] + ' yang belum dibungkus' + (z ? '; jika tiada, digitnya ialah 0' : '') + '. Untuk bilangan dalam asas sepuluh, darab setiap digit dengan nilai tempatnya dan tambahkan.',
        'The digits, from the left, are the numbers of cartons, boxes, packets and loose ' + I[2] + (z ? '; where there are none, the digit is 0' : '') + '. For the number in base ten, multiply each digit by its place value and add.'),
      T('Tambahkan ' + P.N2 + ' kepada bilangan dalam asas sepuluh, kemudian tukarkan hasil tambah itu kepada asas ' + MS[b] + ' melalui pembahagian berulang dengan ' + b + '. Atau, tulis ' + P.N2 + ' dalam asas ' + MS[b] + ' dan tambah dalam asas ' + MS[b] + '.',
        'Add ' + P.N2 + ' to the number in base ten, then convert the sum to base ' + EN[b] + ' by repeated division by ' + b + '. Or write ' + P.N2 + ' in base ' + EN[b] + ' and add in base ' + EN[b] + '.')];
    }
    const goals = (P) => [T('Tulis bilangan karton, kotak, paket dan ' + ITEM[P.it][0] + ' yang belum dibungkus sebagai digit, dari kiri; tulis 0 jika tiada.', 'Write the numbers of cartons, boxes, packets and loose ' + ITEM[P.it][2] + ' as digits, from the left; write 0 where there are none.'),
      T('Darab setiap digit dengan nilai tempatnya, kemudian tambahkan.', 'Multiply each digit by its place value, then add.'),
      T('Baca baki dari bawah ke atas, dan tulis asasnya.', 'Read the remainders from the bottom up, and write the base.')];
    return { gen: gen, T1: T1, newnum: newnum, ds: ds, hintsTeX: hintsTeX, goals: goals };
  })();

  /* =====================================================================================
   * Populations: seeds 1..NS of the archive's rng
   * ===================================================================================== */
  const popB6 = [], popB7v1 = [], popB7v2 = [], popB8 = [];
  (function () {
    let same6 = 0, same7 = 0, same8 = 0;
    for (let i = 1; i <= NS; i++) {
      const P6 = S.b6.gen(K.rng(i)); popB6.push(P6);
      const q = f09.gen(Rk(i)); if (q.b === P6.b && q.A === P6.A && q.B === P6.B) same6++;
      const P7 = S.b7.gen(K.rng(i)), r = Rk(i), coin = r.int(0, 1), q7 = coin === 0 ? f11a.gen(r) : f11b.gen(r);
      if (P7.v === 1) { popB7v1.push(P7); if (coin === 0 && q7.b === P7.b && q7.s === P7.s && q7.p === P7.p && q7.c === P7.c) same7++; }
      else { popB7v2.push(P7); if (coin === 1 && q7.n === P7.n && q7.s === P7.s && q7.t === P7.t) same7++; }
      const P8 = S.b8.gen(K.rng(i)); popB8.push(P8);
      const q8 = f13.gen(Rk(i)); if (q8.b === P8.b && q8.s === P8.s && q8.N2 === P8.N2 && q8.it === P8.it) same8++;
    }
    ok('f09 gen = archive B6 addition draws (20000 seeds)', same6 === NS, same6);
    ok('f11a and f11b gens = archive B7 draws (20000 seeds)', same7 === NS, same7);
    ok('f13 gen = archive B8 draws (20000 seeds)', same8 === NS, same8);
  })();
  /* f10a and f10b: their own generators, seeded alike; F.define redraws while ok(P) (the leak rule) fails, with the same
     random stream (APP content/lib/familylib.js:93-112); `cut` counts the first draws that the leak rule refuses */
  const popSub = (F) => { const out = []; out.cut = 0; for (let i = 1; i <= NS; i++) { const R = Rk(i); let P = F.gen(R, 'R2'); if (!F.ok(P)) { out.cut++; do P = F.gen(R, 'R2'); while (!F.ok(P)); } out.push(P); } return out; };

  /* =====================================================================================
   * f08 checks
   * ===================================================================================== */
  (function () {
    const qs = [[2, 8], [2, 4], [8, 4], [4, 8]].concat(f08.OTHER);
    says('f08.questions', qs.length, 52);
    says('f08.other', f08.OTHER.length, 48);
    let bad = 0; const firstIds = {};
    qs.forEach((q) => {
      const o = f08.options(q[0], q[1]), all = [o.key].concat(o.wrong.map((w) => w[0]));
      if (new Set(all.map((x) => x.t.ms)).size !== 4 || new Set(all.map((x) => x.t.en)).size !== 4) bad++;
      firstIds[o.kind] = o.wrong.map((w) => w[1]).join(' ');
      let keyRight = true; const wrongSeen = o.wrong.map(() => false);
      for (let v = 1; v < 4096; v++) {
        const s = toB(v, q[0]), want = toB(v, q[1]);
        if (f08.apply(o.key, s, q[0], q[1]) !== want) keyRight = false;
        o.wrong.forEach((w, i) => { if (f08.apply(w[0], s, q[0], q[1]) !== want) wrongSeen[i] = true; });
      }
      if (!keyRight || wrongSeen.some((x) => !x)) bad++;
      const sl = [{ k: 'pick', type: 'choice', opts: all.map((x) => ({ k: x.k, t: x.t })) }];
      if (leaks(f08.hints.concat([f08.GOAL]), sl, { pick: o.key.k }, false)) bad++;
    });
    ok('f08: four distinct options; the key right for 1..4095; each wrong option wrong for some numeral; no hint names the key', bad === 0, bad);
    ok('f08: first ids by kind', JSON.stringify(firstIds) === JSON.stringify({ '2-8': 'm18 m14 m18', '2-4': 'm18 m14 m18', '8-4': 'm18 m13 m14', '4-8': 'm18 m13 m14', other: 'm13 m13 m13' }), firstIds);
    ok('f08: 35 in base eight = 11101 in base two = 131 in base four', parseInt('35', 8) === parseInt('11101', 2) && parseInt('131', 4) === 29 && f08.apply(f08.options(8, 4).key, '35', 8, 4) === '131');
    says('f08.guess.R2', Math.pow(1 / 3, 5).toFixed(4), '0.0041');
    const kinds = { '2-8': 0, '2-4': 0, '4-8': 0, other: 0 };
    for (let i = 1; i <= NS; i++) { const P = f08.gen(Rk(i)), kd = f08.options(P.m, P.n).kind; kinds[kd === '8-4' ? '4-8' : kd]++; }
    ok('f08: each kind is a quarter of the draws (20000 draws, within one point)', Object.keys(kinds).every((k) => Math.abs(kinds[k] / NS - 0.25) < 0.01), kinds);
  })();

  /* =====================================================================================
   * f09 checks
   * ===================================================================================== */
  (function () {
    const D = popB6.map((P) => ({ b: P.b, A: P.A, B: P.B }));
    let keyOK = 0, distOK = 0, ready = 0, m1920 = 0, rule1920 = 0, sil20 = 0, ruleSil = 0, m2226 = 0, m23 = 0, over6 = 0, b2 = 0, leakCut = 0;
    let csNull = 0, csBad = 0, anyBad = 0, twoBad = 0, threeBad = 0, valid3 = 0, valid2 = 0, notB2 = 0, simple = 0, v3small = 0, small = 0, m2223bad = 0, v3b2 = 0; const first3 = {};
    D.forEach((P) => {
      const k = f09.sum(P);
      if (Number(k) === S.b6.fields[0].fn(Object.assign({ C: '1', D: '1' }, P)) && k === (parseInt(P.A, P.b) + parseInt(P.B, P.b)).toString(P.b) && k === addRun(P.A, P.B, P.b, -1).sum) keyOK++;
      const ds = f09.ds(P); if (ds.every((d) => d.v !== k)) distOK++;
      if (ds.length >= 3) { ready++; const f3 = ds.slice(0, 3), id = f3.map((d) => d.mis).join(' '), nb = f3.filter((d) => badDigit(d.v, P.b)).length; first3[id] = (first3[id] || 0) + 1;
        if (nb >= 1) anyBad++; if (nb >= 2) twoBad++; if (nb >= 3) threeBad++; }
      if (ds.filter((d) => !badDigit(d.v, P.b)).length >= 3) { valid3++; if (P.b <= 5) v3small++; if (P.b === 2) v3b2++; }
      if (ds.filter((d) => !badDigit(d.v, P.b)).length >= 2) valid2++;
      if (P.b <= 5) small++;
      const v19 = String(Number(P.A) + Number(P.B)), v20 = addCols(P.A, P.B, P.b, 'leave');
      const plain = []; for (let p = 0; p < Math.max(P.A.length, P.B.length); p++) plain.push(dg(P.A, p) + dg(P.B, p));
      const right = addRun(P.A, P.B, P.b, -1).steps.filter((x) => !x.last).map((x) => x.t);
      if (v19 === v20) m1920++;
      if ((v19 === v20) === plain.every((t) => t < 10)) rule1920++;
      if (v20 === k) sil20++;
      if ((v20 === k) === right.every((t) => t < P.b || t >= 10)) ruleSil++;
      if (addCols(P.A, P.B, P.b, 'nocarry') === String(fromB(P.A, P.b) + fromB(P.B, P.b))) m2226++;
      if (addCols(P.A, P.B, P.b, 'bm1') !== null) m23++;
      if (badDigit(addCols(P.A, P.B, P.b, 'nocarry'), P.b) || (addCols(P.A, P.B, P.b, 'bm1') !== null && badDigit(addCols(P.A, P.B, P.b, 'bm1'), P.b))) m2223bad++;
      if (k.length > 6) { over6++; if (P.b !== 2) notB2++; }
      if (P.b === 2) b2++;
      if (!f09.ok(P)) leakCut++;
      if (P.b >= 3 && P.A.length === 3 && P.B.length === 3) simple++;
      const e = f09.errorStep(P); if (!e) csNull++; else if (e.answer === k) csBad++;
    });
    ok('f09: keys = ARC fields[0] = parseInt/toString = column run', keyOK === NS, keyOK);
    ok('f09: no distractor equals the key', distOK === NS, distOK);
    ok('f09: m19 = m20 exactly when every column digit sum is below ten', rule1920 === NS, rule1920);
    ok('f09: m20 = key exactly when no column total (with the regrouped 1) is from b to 9', ruleSil === NS, ruleSil);
    ok('f09: Cari Silap answer never the key', csBad === 0, csBad);
    ok('f09: m22 and m23 never hold a digit not less than the base', m2223bad === 0, m2223bad);
    says('f09.ready', pct(ready, NS), '99.9');
    says('f09.m19=m20', pct(m1920, NS), '73.4');
    says('f09.m20=key', pct(sil20, NS), '14.2');
    says('f09.m22=m26', pct(m2226, NS), '0.2');
    says('f09.m23applies', pct(m23, NS), '60.3');
    says('f09.over6', pct(over6, NS), '5.2');
    ok('f09: only base-two sums pass 6 digits', notB2 === 0, notB2);
    says('f09.maxLen', Math.max.apply(null, D.map((P) => f09.sum(P).length)), 7);
    says('f09.simple', pct(simple, NS), '21.9');
    says('f09.base2', pct(b2, NS), '12.3');
    says('f09.over6.ofBase2', pct(over6, b2), '41.9');
    says('f09.leakCut', leakCut, 0);
    says('f09.csNull', pct(csNull, NS), '14.2');
    says('f09.r3a.first3.m19m22m20', pct(first3['m19 m22 m20'] || 0, ready), '3.5');
    says('f09.r3a.first3.m19m22m23', pct(first3['m19 m22 m23'] || 0, ready), '60.4');
    says('f09.r3a.first3.m19m22m26', pct(first3['m19 m22 m26'] || 0, ready), '36.1');
    Object.keys(first3).forEach((k3) => { NUM['f09.first3 ' + k3] = pct(first3[k3], ready); });
    says('f09.r3a.oneBad', pct(anyBad, ready), '87.0');
    says('f09.r3a.twoBad', pct(twoBad, ready), '34.8');
    says('f09.r3a.threeBad', pct(threeBad, ready), '0.0');
    says('f09.r3a.valid3', pct(valid3, NS), '27.9');
    says('f09.r3a.valid2', pct(valid2, NS), '66.4');
    says('f09.small', pct(small, NS), '50.3');
    says('f09.rule.small', pct(v3small, valid3), '6.3');
    ok('f09: under the option rule of 5.1 no base-two sum is ready, so base two would leave Paper 1', v3b2 === 0, v3b2);
    let capOK = true; for (let i = 1; i <= 5000; i++) if (f09.sum(f09.gen(Rk(i), 'R2', { cap: true })).length > 6) capOK = false;
    ok('f09 int stopgap: no key over 6 digits', capOK);
    let lk = 0;
    ['R0', 'R1', 'R2', 'R3a'].forEach((r) => { for (let sd = 0; sd < 500; sd++) { const P = f09.gen(mlRng(seedOf('f09', r, sd)), r, { cap: true }); if (!f09.ok(P)) continue;
      if (leaks(f09.hintsTeX(P).concat(f09.goals(P.b)), [{ k: 'sum', type: 'int' }], { sum: Number(f09.sum(P)) }, false)) lk++; } });
    ok('f09: players leaks() finds no key in hints or goals (2000 items)', lk === 0, lk);
  })();

  /* =====================================================================================
   * f10a, f10b checks
   * ===================================================================================== */
  /* f10a and f10b: ok(P) refuses a draw exactly when the key is 10 (hint 1 writes b = 10 in base b), D (the stem and hint 3
     write D with its base), or the base-ten value of C or of D written as digits (hint 3); the item counts below use this
     rule, and it is checked against ok(P) on first draws at R0 and R2 */
  const leak4 = (C, D, b) => { const e = fromB(C, b), f = fromB(D, b), k = toB(e - f, b); return k === '10' || k === D || k === String(e) || k === String(f); };
  const SUBN = {};
  [['f10a', f10a], ['f10b', f10b]].forEach((pair) => {
    const id = pair[0], F = pair[1], D = popSub(F);
    let keyOK = 0, distOK = 0, ready = 0, cross = 0, z9zB = 0, anyBad = 0, twoBad = 0, threeBad = 0, len6 = 0, leakCut = D.cut, csNull = 0, csBad = 0, valid3 = 0, valid2 = 0, b2 = 0, b9 = 0, old3 = 0, simple = 0, v3small = 0, small = 0, m23a = 0, no23two = 0, m2223bad = 0, carriedCols = 0, m2326 = 0; const first3 = {};
    D.forEach((P) => {
      const k = F.diff(P);
      if (Number(k) === S.b6.fields[1].fn(Object.assign({ A: '1', B: '1' }, P)) && k === (parseInt(P.C, P.b) - parseInt(P.D, P.b)).toString(P.b) && k === subRun(P.C, P.D, P.b).diff) keyOK++;
      const ds = F.ds(P); if (ds.every((d) => d.v !== k)) distOK++;
      if (ds.length >= 3) { ready++; const id3 = ds.slice(0, 3).map((d) => d.mis).join(' '), nb = ds.slice(0, 3).filter((d) => badDigit(d.v, P.b)).length; first3[id3] = (first3[id3] || 0) + 1; if (nb >= 1) anyBad++; if (nb >= 2) twoBad++; if (nb >= 3) threeBad++; }
      if (ds.filter((d) => !badDigit(d.v, P.b)).length >= 3) { valid3++; if (P.b <= 5) v3small++; }
      if (ds.filter((d) => !badDigit(d.v, P.b)).length >= 2) valid2++;
      if (P.b <= 5) small++;
      if (subBm1(P.C, P.D, P.b) !== null) m23a++;
      if (badDigit(subCols(P.C, P.D, P.b, 'nodec'), P.b) || (subBm1(P.C, P.D, P.b) !== null && badDigit(subBm1(P.C, P.D, P.b), P.b))) m2223bad++;
      if (crosses(P.C, P.D, P.b)) cross++;
      if (P.b === 9) b9++;
      if (P.b >= 3 && P.C.length === 3 && P.D.length === 3) simple++;
      const a = subCols(P.C, P.D, P.b, 'zero9'); if (a !== null && a === subCols(P.C, P.D, P.b, 'zeroB')) z9zB++;
      if (k.length <= 6) len6++;
      if (!F.ok(P)) csBad++;
      if (P.b === 2) b2++;
      const e = F.errorStep(P); if (!e) csNull++; else if (e.answer === k) csBad++;
      if (F === f10b && e && e.carried.length) carriedCols++;
      if (subBm1(P.C, P.D, P.b) === String(fromB(P.C, P.b) - fromB(P.D, P.b))) m2326++;
      if (F === f10a) { const o3 = cands(k, [ds.filter((d) => d.mis === 'm19')[0], ds.filter((d) => d.mis === 'm22')[0], ds.filter((d) => d.mis === 'm26')[0], ds.filter((d) => d.mis === 'm21')[0]].filter(Boolean), 'diff').slice(0, 3); if (o3.length >= 3 && o3.filter((d) => badDigit(d.v, P.b)).length >= 2) no23two++; }
      if (F === f10b) { const o3 = cands(k, [ds.filter((d) => d.mis === 'm21')[0], ds.filter((d) => d.mis === 'm21')[1], ds.filter((d) => d.mis === 'm19')[0], ds.filter((d) => d.mis === 'm22')[0]].filter(Boolean), 'diff').slice(0, 3); if (o3.every((d) => badDigit(d.v, P.b))) old3++; }
    });
    ok(id + ': keys = ARC fields[1] = parseInt/toString = column run', keyOK === NS, keyOK);
    ok(id + ': no distractor equals the key', distOK === NS, distOK);
    ok(id + ': every key fits 6 digits', len6 === NS, len6);
    ok(id + ': Cari Silap answer never the key', csBad === 0, csBad);
    ok(id + ': m22 and m23 never hold a digit not less than the base', m2223bad === 0, m2223bad);
    if (F === f10b) ok('f10b: the planted 9 changes no later column, so Cari Silap carries the answer line only', carriedCols === 0, carriedCols);
    if (F === f10a) says('f10a.m23=m26', pct(m2326, NS), '0.2');   // f10b has no m26 candidate
    ok(id + ': m21 forms coincide exactly in base nine', z9zB === (F === f10b ? b9 : z9zB), [z9zB, b9]);
    Object.keys(first3).forEach((k3) => { NUM[id + '.first3 ' + k3] = pct(first3[k3], ready); });
    SUBN[id] = { first3: first3, readyN: ready, ready: pct(ready, NS), cross: pct(cross, NS), z9zB: pct(z9zB, NS), oneBad: pct(anyBad, ready), twoBad: pct(twoBad, ready), threeBad: pct(threeBad, ready), leakCut: leakCut, csNull: pct(csNull, NS), valid3: pct(valid3, NS), valid2: pct(valid2, NS), b2: pct(b2, NS), old3: pct(old3, ready), simple: pct(simple, NS), v3small: pct(v3small, valid3), small: pct(small, NS), m23a: pct(m23a, NS), no23two: pct(no23two, ready) };
    let r0 = true, s0 = 0, cut0 = 0, agree = 0;
    for (let i = 1; i <= NS; i++) {
      const R = Rk(i); let P = F.gen(R, 'R0'); if (F.ok(P) === !leak4(P.C, P.D, P.b)) agree++;
      if (!F.ok(P)) { cut0++; do P = F.gen(R, 'R0'); while (!F.ok(P)); }        // R0 drawn as popSub draws R2: again while ok(P) fails
      if (F === f10a ? crosses(P.C, P.D, P.b) : !firstCrosses(P.C, P.D)) r0 = false; if (P.b >= 3 && P.C.length === 3 && P.D.length === 3) s0++;
      const Q = F.gen(Rk(i), 'R2'); if (F.ok(Q) === !leak4(Q.C, Q.D, Q.b)) agree++;
    }
    SUBN[id].simpleR0 = pct(s0, NS); SUBN[id].leakCutR0 = cut0;
    ok(id + ': on ' + NS + ' first draws at R0 and at R2, ok(P) refuses a draw exactly when the key is 10, D, or the base-ten value of C or D', agree === 2 * NS, agree);
    ok(id + ' R0: ' + (F === f10a ? 'no regrouping crosses a 0' : 'the first regrouping crosses a 0'), r0);
    let lk = 0;
    ['R0', 'R1', 'R2', 'R3a'].forEach((r) => { for (let sd = 0; sd < 500; sd++) { const P = F.gen(mlRng(seedOf(id, r, sd)), r); if (!F.ok(P)) continue;
      if (leaks(F.hintsTeX(P).concat(F.goals(P.b)), [{ k: 'diff', type: 'int' }], { diff: Number(F.diff(P)) }, false)) lk++; } });
    ok(id + ': players leaks() finds no key in hints or goals (2000 items)', lk === 0, lk);
  });
  says('f10a.ready', SUBN.f10a.ready, '100.0');
  says('f10a.cross', SUBN.f10a.cross, '21.3');
  says('f10a.r3a.oneBad', SUBN.f10a.oneBad, '83.5');
  says('f10a.r3a.twoBad', SUBN.f10a.twoBad, '11.5');
  says('f10a.r3a.threeBad', SUBN.f10a.threeBad, '0.0');
  says('f10a.valid3', SUBN.f10a.valid3, '39.5');
  says('f10a.small', SUBN.f10a.small, '49.6');
  says('f10a.rule.small', SUBN.f10a.v3small, '18.5');
  says('f10a.m23applies', SUBN.f10a.m23a, '87.4');
  says('f10a.withoutM23.twoBad', SUBN.f10a.no23two, '60.6');
  says('f10a.valid2', SUBN.f10a.valid2, '88.5');
  says('f10a.leakCut', pct(SUBN.f10a.leakCut, NS), '1.5');
  says('f10a.leakCut.R0', pct(SUBN.f10a.leakCutR0, NS), '2.2');
  says('f10a.first3.m19m22m23', pct(SUBN.f10a.first3['m19 m22 m23'] || 0, SUBN.f10a.readyN), '87.4');
  says('f10a.first3.m19m22m26', pct(SUBN.f10a.first3['m19 m22 m26'] || 0, SUBN.f10a.readyN), '12.6');
  says('f10a.csNull', SUBN.f10a.csNull, '0.0');
  says('f10a.simpleR0', SUBN.f10a.simpleR0, '16.5');
  says('f10b.ready', SUBN.f10b.ready, '100.0');
  says('f10b.z9zB', SUBN.f10b.z9zB, '12.4');
  says('f10b.first3.m21m21m22', pct(SUBN.f10b.first3['m21 m21 m22'] || 0, SUBN.f10b.readyN), '87.7');
  says('f10b.first3.m21m22m23', pct(SUBN.f10b.first3['m21 m22 m23'] || 0, SUBN.f10b.readyN), '12.3');
  says('f10b.first3.m21m22m19', pct(SUBN.f10b.first3['m21 m22 m19'] || 0, SUBN.f10b.readyN), '0.1');
  says('f10b.r3a.oneBad', SUBN.f10b.oneBad, '67.8');
  says('f10b.r3a.twoBad', SUBN.f10b.twoBad, '20.8');
  says('f10b.valid3', SUBN.f10b.valid3, '71.0');
  says('f10b.small', SUBN.f10b.small, '49.9');
  says('f10b.rule.small', SUBN.f10b.v3small, '37.8');
  says('f10b.m23applies', SUBN.f10b.m23a, '84.5');
  says('f10b.valid2', SUBN.f10b.valid2, '92.0');
  says('f10b.leakCut', pct(SUBN.f10b.leakCut, NS), '1.0');
  says('f10b.leakCut.R0', pct(SUBN.f10b.leakCutR0, NS), '1.0');
  says('f10b.csNull', SUBN.f10b.csNull, '0.0');
  says('f10b.threeBad', SUBN.f10b.threeBad, '0.0');
  says('f10b.m19third.threeBad', SUBN.f10b.old3, '20.8');
  /* section 4.9: f09, f10a and f10b write one line per column, so their R2 bottom-out lines are means over their own R2 draws */
  { const mean = (xs) => (xs.reduce((a, v) => a + v, 0) / xs.length).toFixed(2);
    says('f09.lines', mean(popSub(f09).map((P) => 2 + addRun(P.A, P.B, P.b, -1).steps.length)), '6.50');
    says('f10a.lines', mean(popSub(f10a).map((P) => 2 + P.C.length)), '6.04');
    says('f10b.lines', mean(popSub(f10b).map((P) => 2 + P.C.length)), '6.09'); }

  /* =====================================================================================
   * f10c checks (B6 as it is)
   * ===================================================================================== */
  (function () {
    let over6 = 0, keyOK = 0;
    popB6.forEach((P) => {
      const sm = toB(fromB(P.A, P.b) + fromB(P.B, P.b), P.b), df = toB(fromB(P.C, P.b) - fromB(P.D, P.b), P.b);
      if (S.b6.fields[0].fn(P) === Number(sm) && S.b6.fields[1].fn(P) === Number(df)) keyOK++;
      if (sm.length > 6 || df.length > 6) over6++;
    });
    ok('f10c: keys = ARC fields', keyOK === NS, keyOK);
    ok('f10c: the difference never has more than 6 digits', popB6.every((P) => toB(fromB(P.C, P.b) - fromB(P.D, P.b), P.b).length <= 6));
    says('f10c.over6', pct(over6, NS), '5.2');
  })();

  /* =====================================================================================
   * f11a checks (B7 v1)
   * ===================================================================================== */
  (function () {
    const D = popB7v1.map((P) => ({ b: P.b, s: P.s, p: P.p, c: P.c })), n = D.length;
    let notC2 = 0, simple = 0, m05neg = 0; let keyOK = 0, distOK = 0, over6 = 0, k0 = 0, lead = 0, m08 = 0, m11m08 = 0, m05w = 0, m07w = 0, m0507 = 0, leakCut = 0, any = 0, anyG = 0, csWhole = 0, unexplained = 0; const hl = [0, 0, 0];
    D.forEach((P) => {
      const arc = S.b7.fields.map((f) => f.fn(f11a.arcP(P))), k = f11a.kOf(P), sc = f11a.sec(P);
      if (arc[0] === k && arc[1] === Number(sc) && sc === f11a.V(P).toString(P.c) && parseInt(P.s, P.b) === f11a.V(P)) keyOK++;
      const ds = f11a.ds(P); if (ds.every((d) => (d.slot === 'unk' ? Number(d.v) !== k : d.v !== sc))) distOK++;
      if (sc.length > 6) { over6++; if (P.c !== 2) notC2++; }
      if (P.s.length === 3 && P.p < 2 && k !== 0) simple++;
      if (k === 0) k0++;
      if (P.p === P.s.length - 1) lead++;
      if (noZeros(sc) !== null) { m08++; if (noZeros(sc) === rev(sc)) m11m08++; }
      const a = f11a.unkWrong(P, P.b, 1), b = f11a.unkWrong(P, 10, 0);
      if (a !== null) { m05w++; if (a < 0) m05neg++; } if (b !== null) m07w++; if (a !== null && a === b) m0507++;
      if (!f11a.ok(P)) leakCut++;
      const hs = f11a.hintsTeX(P), sl = [{ k: 'unk', type: 'int' }]; let x = false, y = false;
      hs.forEach((t, i) => { if (leaks([t], sl, { unk: k }, false)) { hl[i]++; x = true; } if (leaks([t], sl, { unk: k }, false, true)) y = true; });
      if (x) { const others = P.s.split('').filter((c, j) => j !== P.s.length - 1 - P.p).map(Number); if (!(others.indexOf(k) >= 0 || k === P.b - 1 || k === P.c)) unexplained++; }
      if (x) any++; if (y) anyG++;
      if (f11a.errorStep(P).whole) csWhole++;
    });
    ok('f11a: keys = ARC fields = parseInt/toString', keyOK === n, keyOK);
    ok('f11a: no distractor equals its key', distOK === n, distOK);
    says('f11a.pop', n, 10052);
    says('f11a.over6', pct(over6, n), '10.9');
    ok('f11a: only answers in base two pass 6 digits', notC2 === 0, notC2);
    { let mx = 0; for (let b = 3; b <= 9; b++) for (const len of (b <= 5 ? [3, 4] : [3])) mx = Math.max(mx, toB(pow(b, len) - 1, 2).length); says('f11a.maxLen', mx, 10); }
    says('f11a.simple', pct(simple, n), '42.7');
    says('f11a.k0', pct(k0, n), '13.4');
    says('f11a.klead', pct(lead, n), '31.4');
    says('f11a.m08', pct(m08, n), '48.4');
    says('f11a.m11=m08', pct(m11m08, m08), '7.7');
    says('f11a.m05whole', pct(m05w, n), '7.2');
    ok('f11a: k by m05 is negative whenever it is an integer', m05neg === m05w, [m05neg, m05w]);
    says('f11a.m07whole', pct(m07w, n), '38.1');
    says('f11a.m05=m07', m0507, 4);
    says('f11a.leakCut', leakCut, 0);
    ok('f11a: every flagged hint has k equal to another digit of s, to b - 1 or to c', unexplained === 0, unexplained);
    says('f11a.leaks.h1', pct(hl[0], n), '23.3');
    says('f11a.leaks.h2', pct(hl[1], n), '13.7');
    says('f11a.leaks.h3', pct(hl[2], n), '9.3');
    says('f11a.leaks.any', pct(any, n), '32.8');
    says('f11a.leaks.anyG24', pct(anyG, n), '32.8');
    says('f11a.cs.kwhole', pct(csWhole, n), '7.2');
    let capOK = true; for (let i = 1; i <= 5000; i++) if (f11a.sec(f11a.gen(Rk(i), 'R2', { cap: true })).length > 6) capOK = false;
    ok('f11a int stopgap: no answer over 6 digits', capOK);
  })();

  /* =====================================================================================
   * f11b checks (B7 v2)
   * ===================================================================================== */
  (function () {
    const D = popB7v2.map((P) => ({ n: P.n, s: P.s, t: P.t })), n = D.length;
    const f3b = {}; let keyOK = 0, distOK = 0, ready = 0, ready3 = 0, big = 0, g1 = 0, lead1 = 0, a2one = 0, whole = 0, m06s = 0, m08 = 0, oldHint = 0, leakCut = 0, neg = 0;
    D.forEach((P) => {
      const arc = S.b7.fields.map((f) => f.fn(f11b.arcP(P))), v = f11b.Vt(P), Q = f11b.quad(P);
      if (arc[0] === P.n && Number(arc[1]) === v && parseInt(P.t, P.n) === v && parseInt(P.s, P.n) === Q.V && Q.a2 * P.n * P.n + Q.a1 * P.n + Q.a0 === Q.V) keyOK++;
      const ds = f11b.ds(P), sec = ds.filter((d) => d.slot === 'second');
      if (sec.every((d) => d.v !== String(v)) && ds.filter((d) => d.slot === 'unk').every((d) => Number(d.v) !== P.n)) distOK++;
      if (sec.length >= 3) { ready++; const id3 = sec.slice(0, 3).map((d) => d.mis).join(' '); f3b[id3] = (f3b[id3] || 0) + 1; }
      if (sec.filter((d) => d.mis !== 'm08').length >= 3) ready3++;
      if (Q.big === P.n - 1) big++;
      if (Q.g > 1) g1++;
      if (Q.a2 / Q.g > 1) lead1++;
      if (Q.a2 === 1) a2one++;
      if (Number.isInteger(-Q.m / Q.a2)) whole++;
      if (-Q.m / Q.a2 < 0) neg++;
      if (dg(P.t, 0) === 0) m06s++;
      if (/0/.test(P.t)) m08++;
      if (/here greater than/.test(S.b7.hints[1](f11b.arcP(P)))) oldHint++;
      if (!f11b.ok(P)) leakCut++;
    });
    ok('f11b: keys = ARC fields = parseInt; the base solves the equation', keyOK === n, keyOK);
    ok('f11b: no distractor equals its key', distOK === n, distOK);
    ok('f11b: the archive hint 2 prints the bound in every item', oldHint === n, oldHint);
    ok('f11b: the other root is negative in every item', neg === n, neg);
    ok('f11b: a whole other root only with a leading coefficient of 1 after dividing', D.every((P) => { const Q = f11b.quad(P); return !Number.isInteger(-Q.m / Q.a2) || Q.a2 / Q.g === 1; }));
    says('f11b.pop', n, 9948);
    says('f11b.ready', pct(ready, n), '100.0');
    says('f11b.ready3', pct(ready3, n), '85.1');
    says('f11b.first3.m05m06m07', pct(f3b['m05 m06 m07'] || 0, ready), '85.1');
    Object.keys(f3b).forEach((k3) => { NUM['f11b.first3 ' + k3] = pct(f3b[k3], ready); });
    says('f11b.big=n-1', pct(big, n), '47.8');
    says('f11b.g>1', pct(g1, n), '29.0');
    says('f11b.lead>1', pct(lead1, n), '58.6');
    says('f11b.a2=1', pct(a2one, n), '20.7');
    says('f11b.otherWhole', pct(whole, n), '41.4');
    ok('f11b: a whole other root exactly when the leading coefficient is 1 after dividing', D.every((P) => { const Q = f11b.quad(P); return Number.isInteger(-Q.m / Q.a2) === (Q.a2 / Q.g === 1); }));
    says('f11b.m06silent', pct(m06s, n), '14.9');
    says('f11b.m08applies', pct(m08, n), '31.3');
    says('f11b.leakCut', leakCut, 0);
    ok('f11b: the rewritten hint 2 prints no bound; no pronoun in a rewritten hint', D.every((P) => { const h = f11b.hintsTeX(P); return !/lebih besar daripada \d|greater than \d/.test(h[1].ms + h[1].en) && !/\b(anda|kamu|awak)\b/.test(h[1].ms + h[2].ms); }));
    let lo = Infinity, hi = -Infinity;
    for (let nn = 4; nn <= 9; nn++) [3, 4].forEach((len) => { if (len === 4 && nn > 6) return; for (let v = pow(nn, len - 1); v < pow(nn, len); v++) { if (round(toB(v, nn))) continue; lo = Math.min(lo, v); hi = Math.max(hi, v); } });
    says('f11b.range', lo + '-' + hi, '17-1295');
  })();

  /* =====================================================================================
   * f12 checks
   * ===================================================================================== */
  (function () {
    ['R2', 'R3a'].forEach((r) => {
      let sumTries = 0, maxTries = 0, allOK = true, leak = false; const n12 = r === 'R3a' ? 5000 : NS;
      for (let i = 1; i <= n12; i++) {
        const P = f12.gen(Rk(i), r), k = f12.keyOf(P.opts, P.kind), rr = f12.rules(P.opts, P.kind), vs = P.opts.map((o) => o.v);
        sumTries += P.tries; maxTries = Math.max(maxTries, P.tries);
        const ext = P.kind === 'besar' ? Math.max.apply(null, vs) : Math.min.apply(null, vs);
        if (rr.indexOf(k) >= 0 || vs.filter((x) => x === ext).length !== 1 || !P.opts.every((o) => o.s === o.v.toString(o.b) && o.s.length >= 2 && o.s.length <= 6)) allOK = false;
        if (new Set(rr.filter((x) => x >= 0 && x !== k)).size !== (r === 'R3a' ? 3 : 2)) allOK = false;
        if (new Set(vs).size !== P.opts.length || P.opts.length !== (r === 'R3a' ? 4 : 3)) allOK = false;             // distinct values, so every R3a draw is ready
        const sl = [{ k: 'pick', type: 'choice', opts: P.opts.map((o, j) => ({ k: 'o' + j, t: T(f12.tex(o), f12.tex(o)) })) }];
        if (leaks(f12.hints(P).concat([f12.GOAL]), sl, { pick: 'o' + k }, false)) leak = true;
      }
      ok('f12 ' + r + ': distinct values (every R3a draw ready); no look rule picks the key; every wrong option picked by a rule; numerals of 2 to 6 digits', allOK);
      ok('f12 ' + r + ': no hint names the key', !leak);
      says('f12.' + r + '.meanTries', (sumTries / n12).toFixed(0), r === 'R3a' ? '300' : '11');
      says('f12.' + r + '.maxTries', maxTries, r === 'R3a' ? 3803 : 130);
    });
    const LEN = [], MD = [];
    for (let b = 2; b <= 9; b++) { LEN[b] = []; MD[b] = []; for (let v = 10; v <= 60; v++) { const s = toB(v, b); LEN[b][v] = s.length; MD[b][v] = maxDigit(s); } }
    /* distinct items with three options (R0, R2): every set of three bases with values 10..60, both kinds */
    let n3 = 0;
    for (let b1 = 2; b1 <= 9; b1++) for (let b2 = b1 + 1; b2 <= 9; b2++) for (let b3 = b2 + 1; b3 <= 9; b3++) {
      const bs = [b1, b2, b3];
      for (let v1 = 10; v1 <= 60; v1++) for (let v2 = 10; v2 <= 60; v2++) { if (v2 === v1) continue; for (let v3 = 10; v3 <= 60; v3++) { if (v3 === v1 || v3 === v2) continue;
        const vs = [v1, v2, v3];
        for (const big of [true, false]) {
          let k = 0; for (let i = 1; i < 3; i++) if (big ? vs[i] > vs[k] : vs[i] < vs[k]) k = i;
          let Lb = big ? -1 : 99, Lc = 0, Li = -1, Mb = big ? -1 : 99, Mc = 0, Mi = -1;
          for (let i = 0; i < 3; i++) { const l = LEN[bs[i]][vs[i]], d = MD[bs[i]][vs[i]];
            if (big ? l > Lb : l < Lb) { Lb = l; Lc = 1; Li = i; } else if (l === Lb) Lc++;
            if (big ? d > Mb : d < Mb) { Mb = d; Mc = 1; Mi = i; } else if (d === Mb) Mc++; }
          const r = [Lc === 1 ? Li : -1, big ? 2 : 0, Mc === 1 ? Mi : -1];
          if (r.indexOf(k) >= 0) continue;
          let all = true; for (let i = 0; i < 3; i++) if (i !== k && r.indexOf(i) < 0) all = false;
          if (all) n3++;
        } } }
    }
    says('f12.items3', n3, 1529713);
    /* a lower bound with four options: bases two, four, five and nine, largest only */
    let n4 = 0; const bs4 = [2, 4, 5, 9];
    for (let v1 = 10; v1 <= 60; v1++) for (let v2 = 10; v2 <= 60; v2++) for (let v3 = 10; v3 <= 60; v3++) for (let v4 = 10; v4 <= 60; v4++) {
      if (v1 === v2 || v1 === v3 || v1 === v4 || v2 === v3 || v2 === v4 || v3 === v4) continue;
      const vs = [v1, v2, v3, v4]; let k = 0; for (let i = 1; i < 4; i++) if (vs[i] > vs[k]) k = i;
      let L = -1, Lc = 0, Li = -1, M = -1, Mc = 0, Mi = -1;
      for (let i = 0; i < 4; i++) { const l = LEN[bs4[i]][vs[i]], d = MD[bs4[i]][vs[i]]; if (l > L) { L = l; Lc = 1; Li = i; } else if (l === L) Lc++; if (d > M) { M = d; Mc = 1; Mi = i; } else if (d === M) Mc++; }
      if (Lc !== 1 || Mc !== 1 || Li === k || Mi === k || k === 3 || Li === 3 || Mi === 3 || Li === Mi) continue;
      n4++;
    }
    says('f12.items4.bound', n4, 207210);
    const ex = [{ b: 2, v: 17, s: '10001' }, { b: 4, v: 28, s: '130' }, { b: 5, v: 37, s: '122' }, { b: 9, v: 10, s: '11' }];
    ok('f12 example: of 10001_2, 130_4, 122_5, 11_9 the largest is 122_5; the rules pick 10001_2, 11_9, 130_4', f12.good(ex, 'besar') && f12.keyOf(ex, 'besar') === 2 && JSON.stringify(f12.rules(ex, 'besar')) === '[0,3,1]' && ex.every((o) => parseInt(o.s, o.b) === o.v));
    { const t = []; for (let q = 2; q >= 0; q--) { const v = dg('130', q) * pow(4, q); if (v) t.push(v); } ok('f12 example: tenShort gives 130_4 = 16 + 12 = 28', t.join(' + ') + ' = ' + parseInt('130', 4) === '16 + 12 = 28'); }
    const h3 = f12.hints({ kind: 'besar', opts: ex })[2];
    ok('f12 example: hint 3 converts 10001_2 = 17', /10001_\{2\} = 1 \\times 2\^\{4\} \+ 0 \\times 2\^\{3\} \+ 0 \\times 2\^\{2\} \+ 0 \\times 2\^\{1\} \+ 1 \\times 2\^\{0\} = 17/.test(h3.en), h3.en);
    const deck = [{ b: 3, v: 35, s: '1022' }, { b: 6, v: 35, s: '55' }, { b: 2, v: 36, s: '100100' }];
    ok('deck exit question: 1022_3 = 55_6 = 35, 100100_2 = 36; not an f12 item', deck.every((o) => parseInt(o.s, o.b) === o.v) && !f12.good(deck, 'besar') && f12.rules(deck, 'besar')[0] === f12.keyOf(deck, 'besar'));
  })();

  /* =====================================================================================
   * f13 checks (B8 as it is)
   * ===================================================================================== */
  (function () {
    const D = popB8;
    let keyOK = 0, distOK = 0, ready = 0, m08 = 0, m11m08 = 0, m27b = 0, m27ab = 0, num08 = 0, anyBad = 0, twoBad13 = 0, threeBad13 = 0, leak = 0, valid3 = 0, valid2 = 0; const first3 = {}, rf3 = {}, rB = {}, allB = {};
    D.forEach((P) => {
      const arc = S.b8.fields.map((f) => f.fn(P)), key = f13.newnum(P);
      if (arc[0] === Number(P.s) && arc[1] === f13.T1(P) && arc[2] === Number(key) && key === (parseInt(P.s, P.b) + P.N2).toString(P.b) && key.length === 4 && P.s.length === 4) keyOK++;
      const ds = f13.ds(P), nn = ds.filter((d) => d.slot === 'newnum');
      if (nn.every((d) => d.v !== key) && ds.filter((d) => d.slot === 'total').every((d) => d.v !== String(f13.T1(P))) && ds.filter((d) => d.slot === 'num').every((d) => d.v !== P.s)) distOK++;
      if (nn.length >= 3) { ready++; const id = nn.slice(0, 3).map((d) => d.mis).join(' '); first3[id] = (first3[id] || 0) + 1; const nb3 = nn.slice(0, 3).filter((d) => badDigit(d.v, P.b)).length; if (nb3 >= 1) anyBad++; if (nb3 >= 2) twoBad13++; if (nb3 >= 3) threeBad13++; }
      const opt = nn.filter((d) => !badDigit(d.v, P.b)); allB[P.b] = (allB[P.b] || 0) + 1;
      if (opt.length >= 3) { const id = opt.slice(0, 3).map((d) => d.mis).join(' '); rf3[id] = (rf3[id] || 0) + 1; rB[P.b] = (rB[P.b] || 0) + 1; }
      if (nn.filter((d) => !badDigit(d.v, P.b)).length >= 3) valid3++;
      if (nn.filter((d) => !badDigit(d.v, P.b)).length >= 2) valid2++;
      if (noZeros(key) !== null) { m08++; if (noZeros(key) === rev(key)) m11m08++; }
      const N2s = String(P.N2); if (N2s.split('').every((c) => +c < P.b)) { m27b++; if (toB(f13.T1(P) + fromB(N2s, P.b), P.b) === String(Number(P.s) + P.N2)) m27ab++; }
      if (/0/.test(P.s)) num08++;
      const keys = [[P.s, P.b], [String(f13.T1(P)), 10], [key, P.b]];
      [S.b8.text(P)].concat(S.b8.hints.map((h) => h(P))).forEach((x) => keys.forEach((kb) => { if (arcStates(x, kb[0], kb[1])) leak++; }));
      if (leaks(f13.hintsTeX(P).concat(f13.goals(P)), [{ k: 'num', type: 'int' }, { k: 'total', type: 'int' }, { k: 'newnum', type: 'int' }], { num: Number(P.s), total: f13.T1(P), newnum: Number(key) }, false)) leak++;
    });
    ok('f13: keys = ARC fields = parseInt/toString; num and newnum have 4 digits', keyOK === NS, keyOK);
    ok('f13: no distractor equals its slot key', distOK === NS, distOK);
    ok('f13: neither the stem nor a hint nor a goal states a key', leak === 0, leak);
    says('f13.ready', pct(ready, NS), '100.0');
    says('f13.m08applies', pct(m08, NS), '57.8');
    says('f13.m11=m08', pct(m11m08, m08), '12.4');
    says('f13.m27b', pct(m27b, NS), '43.3');
    says('f13.m27a=m27b', pct(m27ab, m27b), '24.1');
    says('f13.num08', pct(num08, NS), '45.9');
    says('f13.simple', pct(NS - num08, NS), '54.1');
    says('f13.r3a.first3.m11m08m12', pct(first3['m11 m08 m12'] || 0, ready), '48.8');
    Object.keys(first3).forEach((k3) => { NUM['f13.first3 ' + k3] = pct(first3[k3], ready); });
    says('f13.valid3', pct(valid3, NS), '82.1');
    says('f13.valid2', pct(valid2, NS), '98.9');
    says('f13.r3a.twoBad', pct(twoBad13, ready), '1.5');
    says('f13.r3a.threeBad', pct(threeBad13, ready), '0.0');
    says('f13.r3a.oneBad', pct(anyBad, ready), '34.4');
    Object.keys(rf3).forEach((k3) => { NUM['f13.rule.first3 ' + k3] = pct(rf3[k3], valid3); });
    says('f13.rule.m11m08m12', pct(rf3['m11 m08 m12'] || 0, valid3), '59.4');
    says('f13.rule.m11m12m26', pct(rf3['m11 m12 m26'] || 0, valid3), '19.8');
    says('f13.rule.m11m12m27', pct(rf3['m11 m12 m27'] || 0, valid3), '19.4');
    says('f13.rule.other', pct(valid3 - (rf3['m11 m08 m12'] || 0) - (rf3['m11 m12 m26'] || 0) - (rf3['m11 m12 m27'] || 0), valid3), '1.4');
    says('f13.rule.base3', pct(rB[3] || 0, valid3), '10.9');
    says('f13.rule.base9', pct(rB[9] || 0, valid3), '17.0');
    says('f13.rule.ready3', pct(rB[3] || 0, allB[3]), '63.2');
    let tl = Infinity, th = -Infinity, nl = Infinity, nh = -Infinity, wh = -Infinity;
    for (let b = 3; b <= 9; b++) for (let v = pow(b, 3); v < pow(b, 4); v++) { const s = toB(v, b); if (+s[0] > b - 2 || round(s)) continue; tl = Math.min(tl, v); th = Math.max(th, v); nl = Math.min(nl, +s); nh = Math.max(nh, +s); wh = Math.max(wh, +toB(v + pow(b, 3), b)); }
    says('f13.totalRange', tl + '-' + th, '28-5831');
    says('f13.numRange', nl + '-' + nh, '1001-7888');
    says('f13.newnumMax', wh, 8888);
    ok('f13: the hook count 238 = 356 in base eight has no carton digit, so B8 never draws it', (238).toString(8) === '356');
    { let same = 0; for (let b = 3; b <= 9; b++) for (let v = pow(b, 3); v < pow(b, 4); v++) { const s0 = toB(v, b); if (+s0[0] > b - 2 || round(s0)) continue; for (let N2 = b + 1; N2 <= pow(b, 3); N2++) if (String(Number(s0) + N2) === toB(v + N2, b)) same++; }
      ok('f13: the planted m27 line (digits plus the count) never gives the key, so Cari Silap always has an error', same === 0, same); }
  })();

  /* =====================================================================================
   * Distinct items
   * ===================================================================================== */
  (function () {
    let n09 = 0, n09c = 0, nA02 = 0, nA2 = 0, nB = 0, n10c = 0, oA02 = 0, oA2 = 0, oB = 0; const cur = new Int8Array(8);
    for (let b = 2; b <= 9; b++) {
      const lo = b === 2 ? 4 : 3, hi = b === 2 ? 6 : 4, L = [];
      for (let len = lo; len <= hi; len++) for (let v = pow(b, len - 1); v < pow(b, len); v++) { const s = toB(v, b), d = new Int8Array(7); for (let p = 0; p < s.length; p++) d[p] = dg(s, p); L.push({ v: v, s: s, d: d, n: s.length, t: String(v) }); }
      let a09 = 0, a09c = 0, aA02 = 0, aA2 = 0, aB = 0, bA02 = 0, bA2 = 0, bB = 0;
      for (let i = 0; i < L.length; i++) {
        const X = L[i];
        for (let j = 0; j < L.length; j++) {
          const Y = L[j];
          if (i !== j) {
            const w = X.n > Y.n ? X.n : Y.n; let rg = false;
            for (let p = 0; p < w; p++) if (X.d[p] + Y.d[p] >= b) { rg = true; break; }
            if (rg) { a09++; if (X.v + Y.v < pow(b, 6)) a09c++; }
          }
          if (X.v - Y.v >= b) {
            let p0 = -1; for (let p = 0; p < Y.n; p++) if (X.d[p] < Y.d[p]) { p0 = p; break; }
            if (p0 < 0) continue;
            aA2++;
            const k = toB(X.v - Y.v, b), lk = k === '10' || k === Y.s || k === X.t || k === Y.t; if (!lk) bA2++;   // leak4: ok(P) refuses it
            /* the borrow run of subCols on digit arrays: does any regrouping cross a 0? */
            for (let p = 0; p < X.n; p++) cur[p] = X.d[p];
            let cr = false;
            for (let p = 0; p < X.n && !cr; p++) if (cur[p] < Y.d[p]) { let j = p + 1; while (j < X.n - 1 && cur[j] === 0) j++; if (j > p + 1) cr = true; else { cur[j]--; cur[p] += b; } }
            if (!cr) { aA02++; if (!lk) bA02++; }
            if (p0 + 1 < X.n - 1 && X.d[p0 + 1] === 0) { aB++; if (!lk) bB++; }
          }
        }
      }
      n09 += a09; n09c += a09c; nA02 += aA02; nA2 += aA2; nB += aB; n10c += a09 * aA2; oA02 += bA02; oA2 += bA2; oB += bB;
    }
    says('f09.items', n09, 59740094);
    says('f09.items.cap', n09c, 59738166);
    says('f10a.items.R0R1', oA02, 23286381);   // items after ok(P), by leak4, which the f10 checks compare with ok(P)
    says('f10a.items.R2R3a', oA2, 26490721);
    says('f10b.items', oB, 2538207);
    says('f10c.items.bound', n10c.toExponential(1), '7.6e+14');
    let n11 = 0, n11c = 0;
    for (let b = 3; b <= 9; b++) [3, 4].forEach((len) => { if (len === 4 && b > 5) return;
      for (let v = pow(b, len - 1); v < pow(b, len); v++) for (let c = 2; c <= 9; c++) { if (c === b || round(toB(v, c))) continue; n11 += len; if (toB(v, c).length <= 6) n11c += len; } });
    says('f11a.items', n11, 56380);
    says('f11a.items.cap', n11c, 48840);
    let n11b = 0;
    for (let n = 4; n <= 9; n++) for (let a = 1; a < n; a++) for (let b1 = 1; b1 < n; b1++) for (let c = 1; c < n; c++) { const s = '' + a + b1 + c;
      [3, 4].forEach((len) => { if (len === 4 && n > 6) return; for (let v = pow(n, len - 1); v < pow(n, len); v++) { const t = toB(v, n); if (t === s || round(t) || String(v) === s) continue; n11b++; } }); }
    says('f11b.items', n11b, 739434);
    let n13 = 0; for (let b = 3; b <= 9; b++) n13 += ((b - 2) * pow(b, 3) - (b - 2)) * (pow(b, 3) - b) * 4;
    says('f13.items', n13, 24089472);
  })();

  /* =====================================================================================
   * Example items (the numbers §5 prints)
   * ===================================================================================== */
  (function () {
    const o = f08.options(8, 4);
    ok('f08 example: base eight to base four, key and first three', o.key.k === 'v32r' && o.wrong.map((w) => w[1]).join(' ') === 'm18 m13 m14');
    const P9 = { b: 7, A: '1146', B: '4363' };
    ok('f09 example: ok(P)', f09.ok(P9) && regroupsAdd(P9.A, P9.B, 7));
    ok('f09 example: 426 + 1564 = 1990 = 5542_7', parseInt('1146', 7) === 426 && parseInt('4363', 7) === 1564 && f09.sum(P9) === '5542' && parseInt('5542', 7) === 1990);
    ok('f09 example: distractors', f09.ds(P9).map((d) => d.mis + '=' + d.v).join(' ') === 'm19=5509 m22=5432 m23=5553 m20=5539 m26=1990', f09.ds(P9));
    const e9 = f09.errorStep(P9);
    ok('f09 example: Cari Silap writes 9 in column 7^0; column 7^1 carried; answer 5539', e9.col === 0 && JSON.stringify(e9.carried) === '[1]' && e9.answer === '5539' && e9.wrong.steps[1].t === 10);
    ok('f09 example: hint 1 names 6 + 3 = 9 = 12_7', /6 \+ 3 = 9 = 12_\{7\}/.test(f09.hintsTeX(P9)[0].ms));
    ok('f09 example: hint 1 ends with the first regrouping, in column 7^0', f09.hintsTeX(P9)[0].ms.indexOf('berlaku di lajur $7^{0}$: $6 + 3 = 9 = 12_{7}$, maka tulis 2 dan kumpul semula 1 ke lajur $7^{1}$.') >= 0, f09.hintsTeX(P9)[0].ms);
    const PA = { b: 6, C: '4213', D: '1452' };
    ok('f10a example: R0 item (no crossing), ok', !crosses(PA.C, PA.D, 6) && f10a.ok(PA));
    ok('f10a example: 945 - 392 = 553 = 2321_6', parseInt('4213', 6) === 945 && parseInt('1452', 6) === 392 && f10a.diff(PA) === '2321');
    ok('f10a example: distractors', f10a.ds(PA).map((d) => d.mis + '=' + d.v).join(' ') === 'm19=2761 m22=3421 m23=2211 m26=553', f10a.ds(PA));
    const eA = f10a.errorStep(PA);
    ok('f10a example: Cari Silap in column 6^2 (2 kept), answer 2421', eA.col === 2 && eA.answer === '2421' && eA.wrong.steps[2].d === 4 && eA.right.steps[2].d === 3 && JSON.stringify(eA.carried) === '[]', eA);
    { const Q1 = { b: 6, C: '3344', D: '1452' }, Q2 = { b: 6, C: '1502', D: '1452' };
      ok('f10a: ok(P) refuses C = 2D (3344_6 = 784 = 2 x 392; the key is D, which the stem shows)', parseInt('3344', 6) === 2 * parseInt('1452', 6) && f10a.diff(Q1) === '1452' && regroupsSub(Q1.C, Q1.D) && !f10a.ok(Q1));
      ok('f10a: ok(P) refuses a difference of b (1502_6 - 1452_6 = 10_6, shown as 6 = 10_6 in hint 1)', f10a.diff(Q2) === '10' && regroupsSub(Q2.C, Q2.D) && !f10a.ok(Q2) && f10a.hintsTeX(Q2)[0].ms.indexOf('6 = 10_{6}') >= 0); }
    const PB = { b: 6, C: '3201', D: '1425' };
    ok('f10b example: ok; the first regrouping crosses a 0', firstCrosses(PB.C, PB.D) && f10b.ok(PB));
    ok('f10b example: 721 - 377 = 344 = 1332_6', parseInt('3201', 6) === 721 && parseInt('1425', 6) === 377 && f10b.diff(PB) === '1332');
    ok('f10b example: distractors', f10b.ds(PB).map((d) => d.mis + '=' + d.v).join(' ') === 'm21=1372 m21=1342 m22=2442 m23=1221 m19=1776', f10b.ds(PB));
    const eB = f10b.errorStep(PB);
    ok('f10b example: Cari Silap 9 in column 6^1, answer 1372', eB.col === 1 && eB.answer === '1372' && eB.wrong.steps[1].d === 7 && JSON.stringify(eB.carried) === '[]', eB);
    { /* the TeX renderer agrees with the archive's own lines for every right run used in 5.12 to 5.15 */
      const same = (A, B, C, D, b) => { const h = S.b6.solution({ b: b, A: A, B: B, C: C, D: D }), mine = addLinesTeX(A, B, b, -1).concat(subLinesTeX(C, D, b)).map(plainTeX);
        return JSON.stringify(arcLines(h)) === JSON.stringify(mine) ? true : JSON.stringify([arcLines(h), mine]); };
      for (const q of [['1146', '4363', '4213', '1452', 7], ['221', '140', '4213', '1452', 6], ['221', '140', '3201', '1425', 6], ['221', '140', '343', '215', 6], ['1011', '111', '402', '143', 5]]) {
        const r = same(q[0], q[1], q[2], q[3], q[4]); ok('column lines: the TeX renderer gives the archive lines for ' + q.join(', '), r === true, r); } }
    { const w9 = addLinesTeX('1146', '4363', 7, 0), wA = subLinesTeX('4213', '1452', 6, 'lend'), rA = subLinesTeX('4213', '1452', 6), wB = subLinesTeX('3201', '1425', 6, 'nine'), rB = subLinesTeX('3201', '1425', 6);
      ok('f09 example: the planted line and the carried column 7^1', w9[0] === 'Lajur $7^{0}$: $6 + 3 = 9$, maka tulis 9.' && w9[1].indexOf('$4 + 6 = 10 = 13_{7}$') >= 0, w9);
      ok('f10a example: the planted line in column 6^2', wA[2] === 'Lajur $6^{2}$: 2 kurang daripada 4, maka kumpul semula 1 daripada lajur $6^{3}$ (4 menjadi 3): $2 + 6 = 8$, dan $8 - 4 = 4$.', wA[2]);
      ok('f10a example: the right line in column 6^2', rA[2].indexOf('Lajur $6^{2}$: selepas dikumpul semula, nilainya 1; 1 kurang daripada 4, ') === 0 && /\$7 - 4 = 3\$\.$/.test(rA[2]), rA[2]);
      ok('f10a example: the first regrouping is in column 6^1, 1 + 6 - 5 = 2', firstSubCol('4213', '1452') === 1 && rA[1].indexOf('$1 + 6 = 7$, dan $7 - 5 = 2$') >= 0 && 1 + 6 - 5 === 2, rA[1]);
      ok('f10b example: the planted line and the right line in column 6^1', wB[1] === 'Lajur $6^{1}$: selepas dikumpul semula, nilainya 9; $9 - 2 = 7$.' && rB[1] === 'Lajur $6^{1}$: selepas dikumpul semula, nilainya 5; $5 - 2 = 3$.', [wB[1], rB[1]]);
      ok('f10c example: the first regroupings, 2 + 4 = 6 = 10_6 and 3 + 6 - 5 = 4', addLinesTeX('221', '140', 6, -1)[1].indexOf('$2 + 4 = 6 = 10_{6}$') >= 0 && subLinesTeX('343', '215', 6)[0].indexOf('$3 + 6 = 9$, dan $9 - 5 = 4$') >= 0); }
    { let lo = 9, hi = 0; for (let b = 2; b <= 9; b++) for (let v = 10; v <= 60; v++) { const n = toB(v, b).length; lo = Math.min(lo, n); hi = Math.max(hi, n); }
      ok('f12: a value from 10 to 60 has 2 to 6 digits in bases two to nine', lo === 2 && hi === 6, [lo, hi]); }
    ok('f12: a smaller base can need the same number of digits, 12 = 22_5 = 20_6 (so a6\'s last clause is false as a rule)', toB(12, 5) === '22' && toB(12, 6) === '20');
    ok('f11b example: 2n^2 + 3n - 90 = 0 and the other root -15/2; hint 3 expands 1045_n', 1 - 91 === -90 && -15 / 2 === -7.5 && f11b.hintsTeX({ n: 6, s: '231', t: '1045' })[2].ms.indexOf('1 \\times n^{3} + 0 \\times n^{2} + 4 \\times n^{1} + 5 \\times n^{0}') >= 0, f11b.hintsTeX({ n: 6, s: '231', t: '1045' })[2].ms);
    const P10 = S.b6.gen(K.rng(320));
    ok('f10c example: archive B6 seed 320 is 221_6 + 140_6 and 343_6 - 215_6', JSON.stringify(P10) === JSON.stringify({ b: 6, A: '221', B: '140', C: '343', D: '215' }), P10);
    ok('f10c example: 85 + 60 = 145 = 401_6; 135 - 83 = 52 = 124_6', parseInt('221', 6) === 85 && parseInt('140', 6) === 60 && f09.sum(P10) === '401' && parseInt('343', 6) === 135 && parseInt('215', 6) === 83 && f10a.diff(P10) === '124');
    ok('f10c example: sum distractors', f09.ds(P10).map((d) => d.mis + '=' + d.v).join(' ') === 'm19=361 m22=301 m23=411 m26=145', f09.ds(P10));
    ok('f10c example: difference distractors', f10a.ds(P10).map((d) => d.mis + '=' + d.v).join(' ') === 'm19=128 m22=134 m23=123 m26=52', f10a.ds(P10));
    ok('f10c example: first regrouping in column 6^1 (2 + 4 = 6 = 10_6); first borrow in column 6^0 (3 + 6 - 5 = 4)', firstAddCol('221', '140', 6) === 1 && firstSubCol('343', '215') === 0);
    ok('f10c: the archive Example 3 has 1011_2 + 111_2 = 10010_2 and 413_6 - 255_6 = 114_6', toB(parseInt('1011', 2) + parseInt('111', 2), 2) === '10010' && toB(parseInt('413', 6) - parseInt('255', 6), 6) === '114');
    const P11 = { b: 6, s: '142', p: 1, c: 3 };
    ok('f11a example: ok, k = 4, 62 = 2022_3', f11a.ok(P11) && f11a.V(P11) === 62 && f11a.kOf(P11) === 4 && f11a.sec(P11) === '2022' && !round('2022'));
    ok('f11a example: distractors', f11a.ds(P11).map((d) => d.slot + ':' + d.mis + '=' + d.v).join(' ') === 'unk:m07=-4 second:m11=2202 second:m12=22 second:m26=62 second:m08=222', f11a.ds(P11));
    const e11 = f11a.errorStep(P11);
    ok('f11a example: Cari Silap 216 + 36k + 12 = 62, k = -83/18', e11.rest === 228 && e11.w === 36 && e11.num === -166 && e11.kNum === -83 && e11.kDen === 18);
    ok('f11a example: 36 + 6k + 2 = 62, 6k = 24, k = 4; ladder 62 = 20 x 3 + 2, 20 = 6 x 3 + 2, 6 = 2 x 3 + 0, 2 = 0 x 3 + 2', f11a.kval(P11) === '36 + 6k + 2' && 62 - 38 === 24 && 20 * 3 + 2 === 62 && 6 * 3 + 2 === 20 && 2 * 3 === 6);
    const plainMs = (h) => vis(h, 'ms').replace(/<i>([kn])<\/i>/g, '$1').replace(/<sub>([^<]*)<\/sub>/g, '_$1').replace(/<[^>]+>/g, '');
    ok('f11a example: the stem is B7 text for 1k2_6 = 62 and base three', plainMs(S.b7.text(f11a.arcP(P11))) === 'Diberi bahawa 1k2_6 = 62_10, cari nilai k. Seterusnya, ungkapkan 1k2_6 sebagai nombor dalam asas tiga.', plainMs(S.b7.text(f11a.arcP(P11))));
    const P12 = { n: 6, s: '231', t: '1045' }, Q = f11b.quad(P12);
    ok('f11b example: the stem is B7 text for 231_n = 91 and 1045_n', plainMs(S.b7.text(f11b.arcP(P12))) === 'Diberi bahawa 231_n = 91_10, cari nilai n. Seterusnya, hitung nilai 1045_n dalam asas sepuluh.', plainMs(S.b7.text(f11b.arcP(P12))));
    ok('f11b example: ok; 2n^2 + 3n + 1 = 91; (n - 6)(2n + 15) = 0; 1045_6 = 216 + 24 + 5 = 245', f11b.ok(P12) && Q.V === 91 && Q.a2 === 2 && Q.a1 === 3 && Q.a0 === 1 && Q.m === 15 && Q.g === 1 && Q.big === 3 && f11b.Vt(P12) === 245 && 216 + 24 + 5 === 245 && 2 * 36 + 18 - 90 === 0);
    ok('f11b example: distractors', f11b.ds(P12).map((d) => d.mis + '=' + d.v).join(' ') === 'm05=1470 m06=240 m07=1045 m08=65', f11b.ds(P12));
    const P13 = { b: 8, s: '1306', N2: 75, it: 0 };
    ok('f13 example: 1306_8 = 512 + 192 + 0 + 6 = 710; 710 + 75 = 785 = 1421_8', f13.T1(P13) === 710 && 512 + 192 + 6 === 710 && f13.newnum(P13) === '1421' && parseInt('1421', 8) === 785);
    ok('f13 example: distractors', f13.ds(P13).map((d) => d.slot + ':' + d.mis + '=' + d.v).join(' ') === 'newnum:m11=1241 newnum:m12=421 newnum:m26=785 newnum:m27=1381 newnum:m27=1403 total:m05=5680 total:m06=704 total:m07=1306 num:m08=136', f13.ds(P13));
    ok('f13 example: 75 read in base eight is 61, 710 + 61 = 771 = 1403_8; ladder 785 = 98 x 8 + 1, 98 = 12 x 8 + 2, 12 = 1 x 8 + 4, 1 = 0 x 8 + 1',
      parseInt('75', 8) === 61 && toB(771, 8) === '1403' && 98 * 8 + 1 === 785 && 12 * 8 + 2 === 98 && 1 * 8 + 4 === 12);
    { const dv = []; for (let q = 3; q >= 0; q--) dv.push(dg('1306', q) * pow(8, q)); ok('f13 example: 8^1 = 8, 8^2 = 64, 8^3 = 512; digit values 512 + 192 + 0 + 6', pow(8, 1) === 8 && pow(8, 2) === 64 && pow(8, 3) === 512 && dv.join(' + ') === '512 + 192 + 0 + 6'); }
    { const dv = []; for (let q = 3; q >= 0; q--) dv.push(dg('1045', q) * pow(6, q)); ok('f11b example: 1045_6 = 216 + 0 + 24 + 5 = 245 (digit values with the 0)', dv.join(' + ') === '216 + 0 + 24 + 5' && parseInt('1045', 6) === 245 && parseInt('145', 6) === 65); }
    ok('f13 example: R3a options under the digit rule are 1241, 421 and 1403', f13.ds(P13).filter((d) => d.slot === 'newnum' && !badDigit(d.v, 8)).slice(0, 3).map((d) => d.v).join(' ') === '1241 421 1403');
    { const tx = vis(S.b8.text(P13), 'ms'); ok('f13 example: the stem has 1 karton, 3 kotak, tiada paket dan 6 batang pensel yang belum dibungkus, and 75 more', tx.indexOf('1 karton, 3 kotak, tiada paket dan 6 batang pensel yang belum dibungkus') >= 0 && tx.indexOf('75 batang pensel lagi') >= 0, tx); }
    ok('f13 example: a B8 draw (first digit 1 to 6, not round, 75 in 9 to 512)', +P13.s[0] >= 1 && +P13.s[0] <= 6 && !round(P13.s) && P13.N2 >= 9 && P13.N2 <= 512);
  })();

  /* =====================================================================================
   * The strings the families generate: the players' TeX subset, the same maths in both languages, no pronoun
   * ===================================================================================== */
  (function () {
    const ALLOWED = ['frac', 'sqrt', 'times', 'neq', 'Rightarrow', 'square', 'quad', 'to', 'pm', 'le', 'ge', 'cdot'];
    const maths = (x) => (x.match(/\$[^$]*\$/g) || []);
    let bad = [];
    function look(t, where) {
      if (!t || typeof t.ms !== 'string' || typeof t.en !== 'string') { bad.push(where + ': not {ms, en}'); return; }
      if (JSON.stringify(maths(t.ms)) !== JSON.stringify(maths(t.en))) bad.push(where + ': maths differ');
      maths(t.ms).forEach((x) => { (x.match(/\\[A-Za-z]+/g) || []).forEach((c) => { if (ALLOWED.indexOf(c.slice(1)) < 0) bad.push(where + ': ' + c); }); if (/\|/.test(x)) bad.push(where + ': |'); });
      if (/(^|[^\p{L}])(anda|kamu|awak)([^\p{L}]|$)/iu.test(t.ms)) bad.push(where + ': a pronoun in ms');
      if (/(^|[^\p{L}])(your|you)([^\p{L}]|$)/iu.test(t.en)) bad.push(where + ': you in en');
      if (/[\u2212\u00d7\u00f7]/.test(maths(t.ms).join(''))) bad.push(where + ': a Unicode sign inside TeX');
    }
    for (let i = 1; i <= 400; i++) {
      const R = Rk(i);
      f08.hints.concat([f08.GOAL]).forEach((t, j) => look(t, 'f08 ' + j));
      let P = f09.gen(R, 'R2'); f09.hintsTeX(P).concat(f09.goals(P.b), f09.asks(P)).forEach((t, j) => look(t, 'f09 ' + j));
      [f10a, f10b].forEach((F, k) => { const Q = F.gen(R, 'R2'); F.hintsTeX(Q).concat(F.goals(Q.b), F.asks(Q)).forEach((t, j) => look(t, 'f10' + 'ab'[k] + ' ' + j)); });
      P = f11a.gen(R, 'R2'); f11a.hintsTeX(P).concat(f11a.goals(P)).forEach((t, j) => look(t, 'f11a ' + j));
      P = f11b.gen(R, 'R2'); f11b.hintsTeX(P).concat(f11b.goals()).forEach((t, j) => look(t, 'f11b ' + j));
      P = f12.gen(R, 'R2'); f12.hints(P).concat([f12.GOAL]).forEach((t, j) => look(t, 'f12 ' + j));
      P = f13.gen(R, 'R2'); f13.hintsTeX(P).concat(f13.goals(P)).forEach((t, j) => look(t, 'f13 ' + j));
      /* the R3b confirms of section 5.16, 5.17 and 5.19, filled; pensel stands for {ms} and {en} */
      look(T('Bilangan pensel itu ialah ' + m(P.s + '_{' + P.b + '}') + '.', 'The number of pencils is ' + m(P.s + '_{' + P.b + '}') + '.'), 'f13 confirm a');
      look(T('Dalam asas sepuluh, bilangan pensel itu ialah ' + m(fromB(P.s, P.b) + '_{10}') + '.', 'In base ten the number of pencils is ' + m(fromB(P.s, P.b) + '_{10}') + '.'), 'f13 confirm b');
      { const Q = f11a.gen(Rk(i), 'R2'), k = m('k = ' + f11a.kOf(Q)); look(T('Maka ' + k + '.', 'So ' + k + '.'), 'f11a confirm'); }
      { const Q = f11b.gen(Rk(i)), n = m('n = ' + Q.n); look(T('Maka ' + n + '.', 'So ' + n + '.'), 'f11b confirm'); }
    }
    ok('generated hints, goals and stems: the TeX subset, one maths in both languages, no pronoun', bad.length === 0, bad.slice(0, 5));
  })();

  if (process.env.BRIEF_SHOW) Object.keys(NUM).forEach((k) => console.log(k + ' = ' + NUM[k]));
  if (fails.length) { fails.forEach((f) => console.log('§5.11-5.19: FAIL ' + f)); console.log('§5.11-5.19: ' + fails.length + ' failure(s) in ' + checks + ' checks'); process.exitCode = 1; }
  else console.log('§5.11-5.19: ALL OK (' + checks + ' checks)');
})();

(function () {
  /* ---------- part §6: §6 ---------- */
  /* BRIEF_T4B02.md section 6 (Misconceptions m01 to m27): every number the section states.
     1. The players' feedback test (APP tests/unit.test.cjs:564, with ML.textOf of APP content/lib/mathlib.js:111-129,
        re-implemented here) on all 27 feedback pairs (54 texts), and on the archive sentences that the five rewrites replace.
     2. One example per misconception, worked with the wrong procedure (its signature) and the right one.
     3. Shared values and rates on the archive generators B1 to B8 (ARC shared/generators/t4b02.js:185-605), seeds 1 to 20000
        with the archive's own rng (ARC shared/generators/core.js:15), before any ok(P) filter of the new families.
     4. The players' rules that the section describes (addRemedy, remedyActs, F.check with misHTML, F.mcq, f02cands),
        re-implemented with their APP lines, and run on small cases.
     APP = matematik/app/ on main at 1819cbd; ARC = matematik/ of the archive at 1dbbf01. */
  const path = require('path');
  const ARC = process.env.ARC_DIR || path.resolve(__dirname, '..', '..');
  const K = require(path.join(ARC, 'shared/generators/core.js'));
  const GS = require(path.join(ARC, 'shared/generators/t4b02.js')).specs;
  const ID = '§6';
  let checks = 0; const fails = [];
  function ok(label, cond, got) { checks++; if (!cond) fails.push(label + (arguments.length > 2 ? ' (got ' + JSON.stringify(got) + ')' : '')); }
  function eq(label, got, want) { ok(label + ' = ' + JSON.stringify(want), JSON.stringify(got) === JSON.stringify(want), got); }
  const pc = (a, b) => (100 * a / b).toFixed(1);

  /* ================= 1. the feedback test ================= */
  /* ML.texToText and ML.textOf, APP content/lib/mathlib.js:111-129 */
  function texToText(tex) {
    let s = String(tex);
    for (let i = 0; i < 4; i++) {
      s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, function (_, a, b) {
        const wrap = function (x) { return /^[-\w.]+$/.test(x) ? x : '(' + x + ')'; };
        return wrap(a) + '/' + wrap(b);
      });
      s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
    }
    const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
    s = s.replace(/\^\{([-0-9]+)\}/g, function (_, d) { return d.split('').map(function (c) { return sup[c]; }).join(''); });
    s = s.replace(/\^([0-9])/g, function (_, d) { return sup[d]; });
    s = s.replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\\square/g, '□').replace(/\\Rightarrow/g, '⇒').replace(/\\to/g, '→');
    s = s.replace(/\\times/g, '×').replace(/\\neq/g, '≠').replace(/\\pm/g, '±').replace(/\\le/g, '≤').replace(/\\ge/g, '≥')
      .replace(/\\cdot/g, '·').replace(/\\quad/g, '   ').replace(/\\[,;: ]/g, ' ').replace(/\\left|\\right/g, '');
    s = s.replace(/(^|[^\w])-/g, '$1−').replace(/ - /g, ' − ');
    return s;
  }
  function textOf(str) { return String(str).replace(/\$([^$]*)\$/g, function (_, m) { return texToText(m); }); }
  /* APP tests/unit.test.cjs:564: a slip's feedback fails when textOf(ms) + textOf(en) holds a digit 3 to 9 or two digits in a row */
  const failsTest = (fb) => /[3-9]|\d\d/.test(textOf(fb.ms) + textOf(fb.en));
  const mathOf = (s) => (String(s).match(/\$[^$]*\$/g) || []).slice().sort();

  /* the 27 entries as section 6.2 gives them; rw: one of the five feedback texts rewritten for the test */
  const MIS = {
    m01: { name: { ms: 'Digit yang tidak kurang daripada asas', en: 'A digit not less than the base' }, rw: true,
      fb: { ms: 'Asas $b$ menggunakan $b$ digit, iaitu dari 0 hingga $b - 1$; digit $b$ sendiri tidak pernah digunakan, kerana nombor $b$ ditulis dengan digit 1 diikuti digit 0.',
        en: 'Base $b$ uses the $b$ digits from 0 to $b - 1$; the digit $b$ itself is never used, because the number $b$ is written as the digit 1 followed by the digit 0.' } },
    m02: { name: { ms: 'Dibaca seperti nombor asas sepuluh', en: 'Read as a base-ten number' },
      fb: { ms: 'Angka dalam asas lain dibaca digit demi digit, diikuti asasnya.',
        en: 'A numeral in another base is read digit by digit, then its base.' } },
    m03: { name: { ms: 'Nilai tempat dan nilai digit tertukar', en: 'Place value and digit value swapped' },
      fb: { ms: 'Nilai tempat bagi sesuatu digit ialah nilai bagi tempat digit itu. Nilai digit ialah hasil darab digit itu dengan nilai tempatnya.',
        en: 'The place value of a digit is the value of the place it stands in. The digit value is the digit multiplied by its place value.' } },
    m04: { name: { ms: 'Digit dianggap sebagai nilainya', en: 'The digit taken as its value' },
      fb: { ms: 'Nilai digit ialah hasil darab digit itu dengan nilai tempatnya.',
        en: 'The digit value of a digit is the digit multiplied by its place value.' } },
    m05: { name: { ms: 'Tempat dikira bermula dengan $b^{1}$', en: 'Places counted from $b^{1}$' },
      fb: { ms: 'Tempat pertama di sebelah kanan ialah tempat sa dalam setiap asas, kerana $b^{0} = 1$.',
        en: 'The first place on the right is the ones place in every base, because $b^{0} = 1$.' } },
    m06: { name: { ms: '$b^{0}$ dianggap 0', en: '$b^{0}$ taken as 0' },
      fb: { ms: 'Sebarang nombor selain 0 dengan indeks 0 bernilai 1. Maka dalam setiap asas, tempat yang paling kanan, $b^{0}$, ialah tempat sa.',
        en: 'Any number other than 0 with the index 0 equals 1. So in every base the place furthest to the right, $b^{0}$, is the ones place.' } },
    m07: { name: { ms: 'Digit dibaca seperti asas sepuluh', en: 'Digits read as base ten' },
      fb: { ms: 'Angka dalam asas $b$ bukan nombor asas sepuluh yang mempunyai digit yang sama. Cari nilai nombornya dahulu: hasil tambah nilai digit, dalam asas sepuluh.',
        en: 'A numeral in base $b$ is not the base-ten number with the same digits. Find its number value first: the sum of the digit values, in base ten.' } },
    m08: { name: { ms: 'Sifar pemegang tempat digugurkan', en: 'A place-holding zero left out' },
      fb: { ms: 'Digit 0 tidak menambah nilai tetapi mengekalkan tempat: setiap tempat, daripada yang tertinggi, mesti mempunyai digit, termasuk 0.',
        en: 'A 0 adds nothing but keeps the places: every place, from the highest down, must have a digit, 0 included.' } },
    m09: { name: { ms: 'Digit mengikut susunan bertulis', en: 'Digits in the written order' },
      fb: { ms: 'Susun sebutan mengikut tertib dahulu, daripada kuasa yang tertinggi.',
        en: 'Put the terms in order first, from the highest power down.' } },
    m10: { name: { ms: 'Kuasa tanpa digit dianggap 0', en: 'A power with no digit taken as 0' },
      fb: { ms: 'Sebutan tanpa digit di hadapannya, seperti $b^{3}$, bermaksud $1 \\times b^{3}$.',
        en: 'A term with no digit in front, such as $b^{3}$, means $1 \\times b^{3}$.' } },
    m11: { name: { ms: 'Baki dibaca dari atas ke bawah', en: 'Remainders read from the top down' },
      fb: { ms: 'Baki pertama ialah digit sa. Sebab itulah baki dibaca dari bawah ke atas.',
        en: 'The first remainder is the ones digit. That is why the remainders are read from the bottom up.' } },
    m12: { name: { ms: 'Pembahagian terakhir tidak dibuat', en: 'Last division left out' },
      fb: { ms: 'Pembahagian berulang dengan $b$: berhenti apabila hasil bahagi menjadi 0, kemudian baca baki dari bawah ke atas.',
        en: 'Repeated division by $b$: stop when the quotient is 0, then read the remainders from the bottom up.' } },
    m13: { name: { ms: 'Setiap digit ditukar secara berasingan', en: 'Each digit converted on its own' },
      fb: { ms: 'Satu digit boleh ditukar secara berasingan hanya antara asas dua dengan asas empat atau lapan, kerana setiap digit menjadi satu kumpulan digit asas dua; antara asas empat dengan asas lapan, tukar melalui asas dua. Antara asas lain, tukar melalui asas sepuluh: cari nilai nombor dahulu, kemudian gunakan pembahagian berulang.',
        en: 'A digit can be converted on its own only between base two and base four or eight, because each digit becomes one group of base-two digits; between base four and base eight, go through base two. Between other bases, convert through base ten: find the number value first, then use repeated division.' } },
    m14: { name: { ms: 'Dikumpulkan dari kiri', en: 'Grouped from the left' },
      fb: { ms: 'Bukan dari kiri: kumpulan bermula dari digit sa di sebelah kanan.',
        en: 'Not from the left: the groups start at the ones digit, on the right.' } },
    m15: { name: { ms: 'Sifar ditulis di belakang kumpulan yang pendek', en: 'Zeros written behind the short group' },
      fb: { ms: 'Kumpulan yang pendek dilengkapkan dengan sifar di hadapannya, bukan di belakangnya, kerana sifar di hadapan tidak mengubah nilai.',
        en: 'A short group is filled with zeros in front of it, not behind it, because zeros in front do not change the value.' } },
    m16: { name: { ms: 'Sifar dalam kumpulan digugurkan', en: 'Zeros dropped inside a group' }, rw: true,
      fb: { ms: 'Setiap digit asas lapan menjadi tepat tiga digit asas dua, termasuk sifar di hadapannya. Hanya sifar di bahagian paling hadapan seluruh nombor itu boleh digugurkan.',
        en: 'Each base-eight digit becomes exactly three base-two digits, zeros in front included. Only the zeros at the very front of the whole number may be dropped.' } },
    m17: { name: { ms: 'Kumpulan ditulis dalam susunan terbalik', en: 'Groups written in reverse order' }, rw: true,
      fb: { ms: 'Setiap kumpulan memberi satu digit asas baharu, dan kumpulan itu kekal dalam tertib asalnya: kumpulan paling kanan memberi digit sa.',
        en: 'Each group gives one digit of the new base, and the groups keep their order: the group on the far right gives the ones digit.' } },
    m18: { name: { ms: 'Saiz kumpulan tidak sepadan dengan kuasa', en: 'Group size not matched to the power' }, rw: true,
      fb: { ms: 'Saiz kumpulan mengikut kuasa: lapan ialah dua kuasa tiga, maka kumpulkan tiga-tiga digit; empat ialah dua kuasa dua, maka kumpulkan dua-dua digit. Mulakan dari kanan.',
        en: 'The group size follows the power: eight is two to the power three, so group the digits in threes; four is two squared, so group them in twos. Start from the right.' } },
    m19: { name: { ms: '1 yang dikumpul semula dianggap sepuluh', en: 'Regrouped 1 taken as ten' },
      fb: { ms: 'Hanya saiz kumpulan yang berubah: dalam asas $b$, satu kumpulan ialah $b$, bukan sepuluh. Semak melalui asas sepuluh.',
        en: 'Only the size of a group changes: in base $b$ a group is $b$, not ten. Check through base ten.' } },
    m20: { name: { ms: 'Jumlah lajur dibiarkan dalam lajur', en: 'Column total left in the column' },
      fb: { ms: 'Jumlah lajur $b$ atau lebih: tulis jumlah itu tolak $b$, dan kumpul semula 1 ke kiri. Digit yang tidak kurang daripada asasnya menunjukkan ada kesilapan di mana-mana langkah.',
        en: 'A column total of $b$ or more: write the total minus $b$, and regroup 1 to the left. A digit that is not less than its base means there is a mistake somewhere.' } },
    m21: { name: { ms: 'Merentasi 0, digit 0 menjadi 9', en: 'Across a 0, the 0 becomes 9' }, rw: true,
      fb: { ms: 'Merentasi digit 0, setiap 0 menerima $b$, memberi 1 ke kanan dan tinggal $b - 1$, bukan sembilan seperti dalam asas sepuluh.',
        en: 'Across a 0, each 0 gets $b$, passes 1 on and keeps $b - 1$, not nine as in base ten.' } },
    m22: { name: { ms: '1 yang dikumpul semula digugurkan', en: 'Regrouped 1 dropped' },
      fb: { ms: 'Dalam penambahan, jumlah lajur $b$ atau lebih mengandungi satu kumpulan $b$: tulis bakinya dan kumpul semula 1 ke lajur seterusnya di sebelah kiri. Dalam penolakan, 1 yang dikumpul semula datang daripada lajur di sebelah kiri: tolak 1 itu daripada lajur tersebut.',
        en: 'In addition, a column total of $b$ or more holds one group of $b$: write what is left over and regroup 1 to the next column on the left. In subtraction, the regrouped 1 comes from the column on the left: take it away there.' } },
    m23: { name: { ms: 'Mengumpul semula mengikut digit terbesar', en: 'Regroups by the largest digit' },
      fb: { ms: 'Kumpul semula mengikut asas, $b$, bukan mengikut $b - 1$, iaitu digit terbesar.',
        en: 'Regroup by the base, $b$, not by $b - 1$, the largest digit.' } },
    m24: { name: { ms: 'Menyimpan punca yang tidak boleh menjadi asas', en: 'Keeps a root that cannot be a base' },
      fb: { ms: 'Setiap digit mesti kurang daripada asas, dan asas ialah nombor bulat: gunakan syarat ini untuk menyemak atau menolak sesuatu jawapan.',
        en: 'Every digit must be less than the base, and a base is a whole number: use this to check an answer, or to reject one.' } },
    m25: { name: { ms: 'Dibandingkan berdasarkan rupa', en: 'Compared by their look' },
      fb: { ms: 'Angka dalam asas berlainan tidak boleh dibandingkan dengan melihat rupanya sahaja. Tukarkan setiap angka kepada asas sepuluh dahulu.',
        en: 'Numerals in different bases cannot be compared by their look. Change each one to base ten first.' } },
    m26: { name: { ms: 'Jawapan dalam asas yang salah', en: 'Answer in the wrong base' },
      fb: { ms: 'Baca soalan sekali lagi: asas yang manakah diminta? Semak: setiap digit kurang daripada asas, dan jawapan itu memberi nilai asal apabila ditukar semula.',
        en: 'Read the question again: which base does it ask for? Check: every digit is less than the base, and the answer converts back.' } },
    m27: { name: { ms: 'Asas bercampur dalam satu hasil tambah', en: 'Bases mixed in one sum' },
      fb: { ms: 'Tambah kedua-dua bilangan dalam asas yang sama: tambah dalam asas sepuluh, kemudian tukarkan hasil tambah itu kepada asas $b$ melalui pembahagian berulang dengan $b$; atau tulis kedua-duanya dalam asas $b$ dan tambah dalam asas $b$.',
        en: 'Add the two counts in the same base: add in base ten, then convert the sum to base $b$ by repeated division by $b$; or write both in base $b$ and add in base $b$.' } }
  };
  const ids = Object.keys(MIS);
  eq('misconceptions', ids.length, 27);
  eq('feedback texts', ids.reduce((a, k) => a + (MIS[k].fb.ms ? 1 : 0) + (MIS[k].fb.en ? 1 : 0), 0), 54);
  ids.forEach((k) => ok(k + ': feedback passes the test of unit.test.cjs:564', !failsTest(MIS[k].fb), textOf(MIS[k].fb.ms) + ' | ' + textOf(MIS[k].fb.en)));
  eq('feedback texts that fail the test', ids.filter((k) => failsTest(MIS[k].fb)).length, 0);
  eq('rewritten for the test', ids.filter((k) => MIS[k].rw).join(' '), 'm01 m16 m17 m18 m21');
  ok('6.2: no name ends with a full stop, which the players add (APP js/core/widgets.js:82; APP js/kelas.js:330)', ids.every((k) => !/\.$/.test(MIS[k].name.ms) && !/\.$/.test(MIS[k].name.en)));
  ids.forEach((k) => { ['name', 'fb'].forEach((f) => {
    ok(k + ' ' + f + ': the same maths in ms and en', JSON.stringify(mathOf(MIS[k][f].ms)) === JSON.stringify(mathOf(MIS[k][f].en)));
    ok(k + ' ' + f + ': no TeX outside the players\' subset', !/\\(text|underline|cdots|tfrac)|aligned/.test(MIS[k][f].ms + MIS[k][f].en));
    ok(k + ' ' + f + ': no pronoun and no ambil, pinjam or bawa in the Malay', !/\b(kamu|awak|ambil|pinjam|bawa)\b/i.test(MIS[k][f].ms)); }); });

  /* the archive sentences the five rewrites replace, in pack form; each fails the test because of the part named */
  const ARCHIVE = {
    m01: { at: 'ARC src/tools/content_t4b02.py:360', parts: ['10'],
      fb: { ms: 'Asas $b$ menggunakan $b$ digit, iaitu dari 0 hingga $b - 1$; digit $b$ sendiri tidak pernah digunakan: $b$ ditulis sebagai $10_{b}$.',
        en: 'Base $b$ uses the $b$ digits from 0 to $b - 1$, never the digit $b$ itself: $b$ is written $10_{b}$.' } },
    m16: { at: 'ARC shared/generators/t4b02.js:361', parts: ['001', '010'],
      fb: { ms: 'Kekalkan tiga digit dalam setiap kumpulan, termasuk sifar: contohnya, 1 ditulis 001 dan 2 ditulis 010. Hanya sifar di bahagian paling hadapan nombor itu boleh digugurkan.',
        en: 'Keep three digits in every group, zeros included: for example, 1 is written 001 and 2 is written 010. Only the zeros at the very front of the whole number may be dropped.' } },
    m17: { at: 'ARC src/tools/content_t4b02.py:461-462', parts: ['4, 2, 1', '1, 8 and 64'],
      fb: { ms: 'Maka setiap kumpulan, yang dibaca dengan 4, 2, 1, memberi satu digit, dan kumpulan-kumpulan itu berada di tempat 1, 8 dan 64 bagi asas lapan.',
        en: 'So each group, read with 4, 2, 1, gives one digit, and the groups stand in the places 1, 8 and 64 of base eight.' } },
    m18: { at: 'ARC src/tools/content_t4b02.py:477-478', parts: ['8 = 2³', '4 = 2²'],
      fb: { ms: 'Asas 2 kepada asas 8: kumpulan tiga digit dari kanan, kerana $8 = 2^{3}$; lengkapkan kumpulan terakhir dengan sifar di hadapannya. Asas 2 dan asas 4: dua-dua digit, kerana $4 = 2^{2}$.',
        en: 'Base 2 to base 8: groups of three from the right, because $8 = 2^{3}$; fill the last group with zeros in front. Base 2 and base 4: pairs, because $4 = 2^{2}$.' } },
    m21: { at: 'ARC src/tools/content_t4b02.py:508-509', parts: ['not 9'],
      fb: { ms: 'Merentasi digit 0, digit 0 itu menjadi 5 dan kemudian 4 dalam asas lima, bukan 9 seperti dalam asas sepuluh.',
        en: 'Across a 0, the 0 becomes 5 and then 4 in base five, not 9 as in base ten.' } }
  };
  Object.keys(ARCHIVE).forEach((k) => {
    const A = ARCHIVE[k], t = textOf(A.fb.ms) + textOf(A.fb.en);
    ok(k + ': the archive sentence fails the test', failsTest(A.fb), t);
    A.parts.forEach((p) => ok(k + ': it fails at "' + p + '" (' + A.at + ')', t.indexOf(p) >= 0 && /[3-9]|\d\d/.test(p), t));
  });
  eq('m13: base three with base nine, 9 = 3^2', pw(3, 2), 9);
  ok('m01: textOf leaves the subscript as text, so 10_{b} keeps "10"', textOf('$10_{b}$') === '10_{b}', textOf('$10_{b}$'));
  ok('a power passes: textOf("$b^{3}$") is b³', textOf('$b^{3}$') === 'b³' && !/[3-9]|\d\d/.test(textOf('$b^{3}$')));
  ok('m18: the archive power 8 = 2³ still fails on the 8', /[3-9]/.test(textOf('$8 = 2^{3}$')), textOf('$8 = 2^{3}$'));

  /* ================= 2. numerals and the wrong procedures ================= */
  function toB(v, b) { if (!Number.isInteger(v) || v < 0) return null; let s = ''; do { s = (v % b) + s; v = Math.floor(v / b); } while (v > 0); return s; }
  function fromB(s, b) { let v = 0; for (const c of String(s)) v = v * b + (c.charCodeAt(0) - 48); return v; }
  function dg(s, p) { return p < s.length ? s.charCodeAt(s.length - 1 - p) - 48 : 0; }   /* the digit in the place b^p */
  function pw(b, p) { let v = 1; while (p-- > 0) v *= b; return v; }
  /* a typed answer as the players read it: ML.parseNum drops leading zeros (APP content/lib/mathlib.js:84-92) */
  const typed = (s) => (s == null ? null : parseFloat(String(s)));
  const rev = (s) => String(s).split('').reverse().join('');
  const noZeros = (s) => (/0/.test(s) ? (s.replace(/0/g, '') || '0') : null);
  const zs = (k) => '0'.repeat(Math.max(0, k));
  const bigDigit = (x, b) => x != null && String(x).split('').some((c) => +c >= b);
  const gv = (g) => fromB(g, 2);
  const W = {
    m10: (s) => { const t = s.split('').map((c, i) => (s.length - 1 - i >= 1 && c === '1' ? '0' : c)).join(''); return t === s ? null : t; },  /* a bare power read as digit 0 */
    m09: (s, ord) => ord.map((p) => String(dg(s, p))).join(''),                       /* digits in the written order of the terms */
    m11: (key) => rev(key),                                                             /* remainders read from the top down */
    m12: (key) => (key.length > 1 ? key.slice(1) : null),                               /* the last division left out */
    m13: (s, n) => s.split('').map((d) => toB(+d, n)).join(''),                         /* each digit converted on its own */
    m14: (bin, k) => { const g = []; for (let i = 0; i < bin.length; i += k) g.push(bin.substr(i, k)); return g.map(gv).join(''); },   /* grouped from the left */
    m15: (bin, k) => { const pad = (k - bin.length % k) % k; if (!pad) return null; const g = [bin.slice(0, k - pad) + zs(pad)], r = bin.slice(k - pad); for (let i = 0; i < r.length; i += k) g.push(r.substr(i, k)); return g.map(gv).join(''); },
    m15oct: (s) => s.split('').map((d) => { const t = toB(+d, 2); return t + zs(3 - t.length); }).join(''),   /* each octal digit padded behind */
    m16: (s) => s.split('').map((d) => toB(+d, 2)).join(''),                            /* each octal digit in its shortest base-two form */
    m17: (bin, k) => { const pad = (k - bin.length % k) % k, t = zs(pad) + bin, g = []; for (let i = 0; i < t.length; i += k) g.push(gv(t.substr(i, k))); return g.reverse().join(''); },
    add: (A, B, b, mode) => {                                                           /* column addition: right, m20, m22, m23 */
      const w = Math.max(A.length, B.length); let c = 0, out = '';
      for (let p = 0; p < w; p++) {
        const t0 = dg(A, p) + dg(B, p), t = t0 + c; let d, co;
        if (mode === 'right') { d = t % b; co = t >= b ? 1 : 0; }
        else if (mode === 'm20') { if (t >= 10) { d = t - b; co = 1; } else { d = t; co = 0; } }       /* only a total of ten or more is regrouped */
        else if (mode === 'm22') { d = t0 >= b ? t0 - b : t0; co = 0; }                                /* the regrouped 1 dropped */
        else if (mode === 'm23') { const g = b - 1; if (g < 2) return null; if (t >= g) { d = t - g; co = 1; if (d >= g) return null; } else { d = t; co = 0; } }
        out = String(d) + out; c = co;
      }
      if (c) out = '1' + out;
      return out.replace(/^0+(?=\d)/, '');
    },
    sub: (C, D, b, mode) => {                                                           /* column subtraction: right, m21 (two forms), m22 */
      const L = C.length, cur = [], res = []; let crossed = false;
      for (let p = 0; p < L; p++) cur[p] = dg(C, p);
      for (let p = 0; p < L; p++) {
        const y = dg(D, p);
        if (cur[p] < y) {
          if (mode === 'm22') cur[p] += b;                                                /* b added, nothing taken from the left */
          else {
            let j = p + 1; while (j < L - 1 && cur[j] === 0) j++;
            cur[j] -= 1;
            for (let q = p + 1; q < j; q++) { crossed = true; cur[q] = mode === 'm21' ? 9 : mode === 'm21b' ? b : b - 1; }
            cur[p] += b;
          }
        }
        res[p] = cur[p] - y;
      }
      if ((mode === 'm21' || mode === 'm21b') && !crossed) return null;
      let s = ''; for (let p = L - 1; p >= 0; p--) s += res[p];
      return s.replace(/^0+(?=\d)/, '');
    },
    m24: (s, n) => -(dg(s, 1) + dg(s, 2) * n) / dg(s, 2)                                 /* the other root of a2 n^2 + a1 n + a0 = V */
  };
  /* right procedures agree with JavaScript's own parseInt and toString on every base and a range of values */
  let agree = true; for (let b = 2; b <= 9; b++) for (let v = 0; v < 800; v++) if (toB(v, b) !== v.toString(b) || fromB(v.toString(b), b) !== v) agree = false;
  ok('toB and fromB agree with toString and parseInt', agree);
  let addOk = true; for (let b = 2; b <= 9; b++) for (let x = 0; x < 300; x += 7) for (let y = 0; y < 300; y += 11) {
    if (W.add(toB(x, b), toB(y, b), b, 'right') !== toB(x + y, b)) addOk = false;
    if (x >= y && W.sub(toB(x, b), toB(y, b), b, 'right') !== toB(x - y, b)) addOk = false; }
  ok('column addition and subtraction agree with base-ten arithmetic', addOk);

  /* ================= 3. the examples of 6.2 ================= */
  eq('m01 k1[0]: 23 in base three', toB(23, 3), '212');
  ok('m01 k1[0]: 72 and 23 hold a digit not less than three', bigDigit('72', 3) && bigDigit('23', 3) && !bigDigit('212', 3));
  eq('m01 k1[0]: 72 is 7 groups of three and 2 left over', 7 * 3 + 2, 23);
  eq('m02: 43 in base five', fromB('43', 5), 23);
  eq('m03: the 3 in 2304 base five, place value and digit value', [pw(5, 2), 3 * pw(5, 2)], [25, 75]);
  eq('m04 k1[2]: the digit value of the 2 in 2304 base five', 2 * pw(5, 3), 250);
  eq('m04 k1[2]: the option taken as the place value (m03)', pw(5, 3), 125);
  eq('m05: 2304 base five, and 5 times it', [fromB('2304', 5), 5 * fromB('2304', 5)], [329, 1645]);
  eq('m06 k1[3]: 312 base four, and less its ones digit', [fromB('312', 4), fromB('312', 4) - dg('312', 0)], [54, 52]);
  eq('m07 k2[2]: 21 base three to base two, and 21 read as twenty-one', [toB(fromB('21', 3), 2), toB(21, 2)], ['111', '10101']);
  eq('m08 k1[4]: 4 + 3 x 5^2 in base five, and with its 0 left out', [toB(4 + 3 * 25, 5), noZeros(toB(79, 5))], ['304', '34']);
  eq('m09 k1[4]: the digits of 4 + 3 x 5^2 in the written order', W.m09('304', [0, 2]), '43');
  eq('m10: 5^3 + 4 x 5 + 3 in base five', toB(125 + 20 + 3, 5), '1043');
  eq('m10: with the bare power read as 0, typed', typed(W.m10('1043')), 43);
  eq('m11 k2[0]: 30 in base four, read from the top down', [toB(30, 4), W.m11(toB(30, 4))], ['132', '231']);
  eq('m12 k2[0]: 30 in base four without the last division', W.m12(toB(30, 4)), '32');
  eq('m13 k2[2]: 21 base three, each digit to base two', W.m13('21', 2), '101');
  eq('m14 k2[3]: 11010 base two to base eight, right and from the left', [toB(fromB('11010', 2), 8), W.m14('11010', 3)], ['32', '62']);
  eq('m15: 10111010 base two to base eight, right and padded behind', [toB(fromB('10111010', 2), 8), W.m15('10111010', 3)], ['272', '472']);
  eq('m16: 53 base eight to base two, right and with zeros dropped', [toB(fromB('53', 8), 2), W.m16('53')], ['101011', '10111']);
  eq('m17 k2[3]: 11010 base two, groups reversed', W.m17('11010', 3), '23');
  eq('m18: 101101 base two to base four, and to base eight', [toB(fromB('101101', 2), 4), toB(fromB('101101', 2), 8)], ['231', '55']);
  eq('m19 k3[0]: 3 + 2 in base four, right and as in base ten', [W.add('3', '2', 4, 'right'), 3 + 2], ['11', 5]);
  eq('m20: 58 + 37 in base nine, right and with the column total left', [W.add('58', '37', 9, 'right'), W.add('58', '37', 9, 'm20')], ['106', '96']);
  eq('m21: 402 - 143 in base five, right and the two forms', [W.sub('402', '143', 5, 'right'), W.sub('402', '143', 5, 'm21'), W.sub('402', '143', 5, 'm21b')], ['204', '254', '214']);
  eq('m22 k3[1]: 40 - 15 in base six, right and with nothing taken from the left', [W.sub('40', '15', 6, 'right'), W.sub('40', '15', 6, 'm22')], ['21', '31']);
  eq('m19 k3[1]: 40 - 15 as in base ten', 40 - 15, 25);
  eq('m23 k3[0]: 3 + 2 in base four regrouped by three', W.add('3', '2', 4, 'm23'), '12');
  eq('m24 k4[1]: 211 base n = 37 gives 2n^2 + n - 36 = 0 with roots 4 and -9/2', [2 * 16 + 4 + 1, 2 * 4.5 * 4.5 - 4.5 - 36, (2 * 4 + 9) * (4 - 4)], [37, 0, 0]);
  eq('m24 k4[1]: the other root', W.m24('211', 4), -4.5);
  { const o = [['1101', 2], ['32', 4], ['120', 3]].map(([s, b]) => ({ s, b, v: fromB(s, b) }));
    eq('m25 k4[2]: the values', o.map((x) => x.v), [13, 14, 15]);
    const arg = (f) => o.reduce((m, x, i) => (f(x) > f(o[m]) ? i : m), 0);
    eq('m25 k4[2]: most digits, largest base, largest digit pick', [arg((x) => x.s.length), arg((x) => x.b), arg((x) => Math.max(...x.s.split('').map(Number)))].map((i) => o[i].s), ['1101', '32', '32']); }
  eq('m26: 352 base six to base four, and its base-ten value', [toB(fromB('352', 6), 4), fromB('352', 6)], ['2030', 140]);
  eq('m27: 2305 base six and 105 more', [toB(fromB('2305', 6) + 105, 6), Number('2305') + 105, toB(fromB('2305', 6) + fromB('105', 6), 6)], ['3002', 2410, '2414']);

  /* ================= 4. shares on the archive generators ================= */
  const N = 20000;
  const SLOTS = {   /* family -> generator, and per slot the key and the distractors in the order the families list them */
    f02: ['b1', (P) => { const b = P.b, u = P.u, d = dg(P.s, u); return {
      pv: { base: 10, key: pw(b, u), L: [['m03', d * pw(b, u)], ['m04', d], ['m05', pw(b, u + 1)]] },
      dv: { base: 10, key: d * pw(b, u), L: [['m03', pw(b, u)], ['m04', d], ['m05', d * pw(b, u + 1)]] } }; }],
    f03: ['b1', (P) => { const b = P.b, s = P.s, V = fromB(s, b), d0 = dg(s, 0); return {
      val: { base: 10, key: V, L: [['m05', b * V], ['m06', V - d0], ['m07', Number(s)], ['m08', /0/.test(s) ? fromB(noZeros(s), b) : null]] },
      val2: { base: 10, key: V, L: [['m06b', V - d0 + b * d0], ['m07', Number(s)]] } }; }],     /* m06's second form, b^0 taken as b: not a distractor */
    f04: ['b2', (P) => { const b = P.b, s = P.s, inOrder = P.ord.slice().sort((x, y) => y - x).join() === P.ord.join(); return {
      num: { base: b, key: typed(s), shuffled: !inOrder, L: [['m08', typed(noZeros(s))], ['m09', inOrder ? null : typed(W.m09(s, P.ord))], ['m10', typed(W.m10(s))], ['m26', fromB(s, b)]] } }; }],
    f05: ['b3', (P) => { const key = toB(P.N, P.b); return {
      num: { base: P.b, key: typed(key), zero: /0/.test(key), L: [['m11', typed(W.m11(key))], ['m12', typed(W.m12(key))], ['m08', typed(noZeros(key))]] } }; }],
    f06: ['b4', (P) => { const m = P.m, n = P.n, s = P.s, V = fromB(s, m), key = toB(V, n), d0 = dg(s, 0); return {
      num: { base: n, key: typed(key), L: [['m07', typed(toB(Number(s), n))], ['m13', typed(W.m13(s, n))], ['m11', typed(W.m11(key))], ['m26', V], ['m12', typed(W.m12(key))]] },
      ten: { base: 10, key: V, L: [['m05', m * V], ['m06', V - d0], ['m08', /0/.test(s) ? fromB(noZeros(s), m) : null]] } }; }],
    f07a: ['b5', (P) => { if (P.v !== 0) return null; const s = P.s, V = fromB(s, 2); return {
      n1: { base: 8, key: typed(toB(V, 8)), L: [['m14', typed(W.m14(s, 3))], ['m15', typed(W.m15(s, 3))], ['m17', typed(W.m17(s, 3))], ['m18', typed(toB(V, 4))], ['m26', V]] },
      n2: { base: 4, key: typed(toB(V, 4)), L: [['m14', typed(W.m14(s, 2))], ['m15', typed(W.m15(s, 2))], ['m17', typed(W.m17(s, 2))], ['m18', typed(toB(V, 8))], ['m26', V]] } }; }],
    f07b: ['b5', (P) => { if (P.v !== 1) return null; const s = P.s, V = fromB(s, 8), bin = toB(V, 2); return {
      n1: { base: 2, key: typed(bin), L: [['m16', typed(W.m16(s))], ['m15', typed(W.m15oct(s))], ['m07', typed(toB(Number(s), 2))], ['m26', V], ['m13', typed(W.m13(s, 2))]] },   /* m13 on n1: tag only */
      n2: { base: 4, key: typed(toB(V, 4)), L: [['m16', typed(toB(fromB(W.m16(s), 2), 4))], ['m15', typed(W.m15(bin, 2))], ['m13', typed(W.m13(s, 4))], ['m14', typed(W.m14(bin, 2))]] } }; }],
    f09: ['b6', (P) => { const b = P.b, a = fromB(P.A, b), c = fromB(P.B, b); return {
      sum: { base: b, key: typed(toB(a + c, b)), L: [['m19', Number(P.A) + Number(P.B)], ['m20', typed(W.add(P.A, P.B, b, 'm20'))], ['m22', typed(W.add(P.A, P.B, b, 'm22'))], ['m23', typed(W.add(P.A, P.B, b, 'm23'))], ['m26', a + c]] } }; }],
    f10a: ['b6', (P) => { const b = P.b, e = fromB(P.C, b), f = fromB(P.D, b); return {
      diff: { base: b, key: typed(toB(e - f, b)), L: [['m19', Number(P.C) - Number(P.D)], ['m22', typed(W.sub(P.C, P.D, b, 'm22'))], ['m26', e - f], ['m21', typed(W.sub(P.C, P.D, b, 'm21'))]] } }; }],
    f10b: ['b6', (P) => { const b = P.b; if (W.sub(P.C, P.D, b, 'm21') == null) return null; return {     /* ok(P): a regrouping crosses a 0 */
      diff: { base: b, key: typed(toB(fromB(P.C, b) - fromB(P.D, b), b)), L: [['m21', typed(W.sub(P.C, P.D, b, 'm21'))], ['m21b', typed(W.sub(P.C, P.D, b, 'm21b'))], ['m19', Number(P.C) - Number(P.D)], ['m22', typed(W.sub(P.C, P.D, b, 'm22'))]] } }; }],
    f11a: ['b7', (P) => { if (P.v !== 1) return null; const b = P.b, s = P.s, p = P.p, V = fromB(s, b), key = toB(V, P.c);
      let r10 = 0, rB = 0; for (let q = 0; q < s.length; q++) if (q !== p) { r10 += dg(s, q) * pw(10, q); rB += dg(s, q) * pw(b, q + 1); }
      return { unk: { base: 10, key: dg(s, p), L: [['m05', (V - rB) / pw(b, p + 1)], ['m07', (V - r10) / pw(10, p)]] },
        second: { base: P.c, key: typed(key), zero: /0/.test(key), L: [['m11', typed(W.m11(key))], ['m12', typed(W.m12(key))], ['m26', V], ['m08', typed(noZeros(key))]] } }; }],
    f11b: ['b7', (P) => { if (P.v !== 2) return null; const n = P.n, t = P.t, Vt = fromB(t, n); return {
      unk: { base: 10, key: n, L: [['m24', W.m24(P.s, n)]] },
      second: { base: 10, key: Vt, L: [['m05', n * Vt], ['m06', Vt - dg(t, 0)], ['m07', Number(t)], ['m08', /0/.test(t) ? fromB(noZeros(t), n) : null]] } }; }],
    f13: ['b8', (P) => { const b = P.b, s = P.s, T = fromB(s, b), T2 = T + P.N2, key = toB(T2, b), n2 = String(P.N2); return {
      newnum: { base: b, key: typed(key), zero: /0/.test(key), L: [['m11', typed(W.m11(key))], ['m08', typed(noZeros(key))], ['m12', typed(W.m12(key))], ['m26', T2], ['m27', Number(s) + P.N2],
        ['m27b', n2.split('').every((c) => +c < b) ? typed(toB(T + fromB(n2, b), b)) : null]] },
      total: { base: 10, key: T, L: [['m05', b * T], ['m06', T - dg(s, 0)], ['m07', Number(s)]] } }; }]
  };
  const ST = {};
  for (const fid of Object.keys(SLOTS)) {
    const [gid, fn] = SLOTS[fid];
    for (let seed = 1; seed <= N; seed++) {
      const R = fn(GS[gid].gen(K.rng(seed))); if (!R) continue;
      for (const slot of Object.keys(R)) {
        const F = R[slot], o = (ST[fid + ' ' + slot] = ST[fid + ' ' + slot] || { items: 0, shuffled: 0, zero: 0, app: {}, silent: {}, named: {}, big: {}, pair: {} });
        o.items++; if (F.shuffled) o.shuffled++; if (F.zero) o.zero++;
        const L = F.L.map(([id, v]) => [id, v == null || !isFinite(v) ? null : v]);
        const seenV = [F.key];   /* the f02cands pattern: the key first, then each value once, in list order */
        L.forEach(([id, v]) => {
          if (v == null) return;
          o.app[id] = (o.app[id] || 0) + 1;
          if (v === F.key) { o.silent[id] = (o.silent[id] || 0) + 1; return; }
          if (bigDigit(v, F.base)) o.big[id] = (o.big[id] || 0) + 1;
          if (seenV.indexOf(v) < 0) { o.named[id] = (o.named[id] || 0) + 1; seenV.push(v); }
        });
        for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
          const [a, x] = L[i], [c, y] = L[j];
          if (x != null && y != null && x !== F.key && x === y) { const k = a + '=' + c; o.pair[k] = (o.pair[k] || 0) + 1; }
        }
      }
    }
  }
  const pair = (fs, k) => pc((ST[fs].pair[k] || 0), ST[fs].items);
  const cnt = (fs, k) => ST[fs].pair[k] || 0;
  /* 6.3: the pairs, as shares of the family's items (the generator's variant, before ok(P)) */
  eq('items B5 v0 (f07a), B5 v1 (f07b), B7 v1 (f11a), B7 v2 (f11b)', [ST['f07a n1'].items, ST['f07b n1'].items, ST['f11a second'].items, ST['f11b second'].items], [10052, 9948, 10052, 9948]);
  eq('f02: no shared value on pv or dv', Object.keys(ST['f02 pv'].pair).length + Object.keys(ST['f02 dv'].pair).length, 0);
  eq('f03 val: no shared value among m05, m06, m07, m08', Object.keys(ST['f03 val'].pair).length, 0);
  eq('f03: m06 second form = m07', pair('f03 val2', 'm06b=m07'), '0.1');
  eq('f04 num: B2 items with shuffled terms', pc(ST['f04 num'].shuffled, N), '33.6');
  eq('f04 num: m08 = m09, of all items and of the shuffled ones', [pair('f04 num', 'm08=m09'), pc(cnt('f04 num', 'm08=m09'), ST['f04 num'].shuffled)], ['9.8', '29.3']);
  eq('f04 num: m08 = m26, m09 = m26', [pair('f04 num', 'm08=m26'), pair('f04 num', 'm09=m26')], ['0.6', '0.1']);
  eq('f04 num: only these three pairs', Object.keys(ST['f04 num'].pair).sort(), ['m08=m09', 'm08=m26', 'm09=m26']);
  eq('f05 num: m11 = m08, of all items and of those whose key has a 0', [pair('f05 num', 'm11=m08'), pc(cnt('f05 num', 'm11=m08'), ST['f05 num'].zero)], ['3.7', '7.2']);
  eq('f06 num: m07 = m13, m07 = m11, m13 = m11, m13 = m12', [pair('f06 num', 'm07=m13'), pair('f06 num', 'm07=m11'), pair('f06 num', 'm13=m11'), pair('f06 num', 'm13=m12')], ['0.2', '0.2', '0.3', '0.3']);
  eq('f06 num: only these four pairs', Object.keys(ST['f06 num'].pair).sort(), ['m07=m11', 'm07=m13', 'm13=m11', 'm13=m12']);
  eq('f06 ten: no pair', Object.keys(ST['f06 ten'].pair).length, 0);
  eq('f07a n1: m14 = m15, m14 = m17', [pair('f07a n1', 'm14=m15'), pair('f07a n1', 'm14=m17')], ['1.9', '1.1']);
  eq('f07a n2: m14 = m15, m14 = m17', [pair('f07a n2', 'm14=m15'), pair('f07a n2', 'm14=m17')], ['0.4', '0.6']);
  eq('f07a: only these pairs on n1 and n2', [Object.keys(ST['f07a n1'].pair).sort(), Object.keys(ST['f07a n2'].pair).sort()], [['m14=m15', 'm14=m17'], ['m14=m15', 'm14=m17']]);
  eq('f07b n1: m16 silent, and m13 = m16 in every other item', [pc(ST['f07b n1'].silent.m16, ST['f07b n1'].items), pair('f07b n1', 'm16=m13')], ['39.5', '60.5']);
  eq('f07b n1: m13 is never a value of its own', [cnt('f07b n1', 'm16=m13'), ST['f07b n1'].items - ST['f07b n1'].silent.m16], [6017, 6017]);
  eq('f07b n2: m16 = m13, m15 = m13, m15 = m14', [pair('f07b n2', 'm16=m13'), pair('f07b n2', 'm15=m13'), pair('f07b n2', 'm15=m14')], ['17.2', '3.7', '1.4']);
  eq('f07b n2: only these three pairs', Object.keys(ST['f07b n2'].pair).sort(), ['m15=m13', 'm15=m14', 'm16=m13']);
  eq('f09 sum: m19 = m20, m22 = m26', [pair('f09 sum', 'm19=m20'), pair('f09 sum', 'm22=m26')], ['73.4', '0.2']);
  eq('f09 sum: only these two pairs', Object.keys(ST['f09 sum'].pair).sort(), ['m19=m20', 'm22=m26']);
  eq('f09 sum: m20 silent, and m20 named on its own', [pc(ST['f09 sum'].silent.m20, N), pc(ST['f09 sum'].named.m20, N)], ['14.2', '12.4']);
  eq('f09 sum: m23 applies', pc(ST['f09 sum'].app.m23, N), '60.3');
  eq('f10a diff: no pair among m19, m21, m22 and m26 (m23 = m26 is checked in part §5.11-5.19, on f10a\'s own draws)', Object.keys(ST['f10a diff'].pair).length, 0);
  eq('f10b: B6 items where a regrouping crosses a 0', [ST['f10b diff'].items, pc(ST['f10b diff'].items, N)], [4293, '21.5']);
  eq('f10b diff: the two forms of m21 equal', [cnt('f10b diff', 'm21=m21b'), pair('f10b diff', 'm21=m21b')], [253, '5.9']);
  eq('f10b diff: only that pair', Object.keys(ST['f10b diff'].pair), ['m21=m21b']);
  eq('f11a unk: m05 = m07 in 4 items', cnt('f11a unk', 'm05=m07'), 4);
  eq('f11a second: m11 = m08, of all items and of those whose key has a 0', [pair('f11a second', 'm11=m08'), pc(cnt('f11a second', 'm11=m08'), ST['f11a second'].zero)], ['3.7', '7.7']);
  eq('f11a second: m11 = m26, m12 = m26, m26 = m08', [pair('f11a second', 'm11=m26'), pair('f11a second', 'm12=m26'), pair('f11a second', 'm26=m08')], ['0.2', '0.1', '0.1']);
  eq('f11a second: only these four pairs', Object.keys(ST['f11a second'].pair).sort(), ['m11=m08', 'm11=m26', 'm12=m26', 'm26=m08']);
  eq('f11b: no pair on unk or second', Object.keys(ST['f11b unk'].pair).length + Object.keys(ST['f11b second'].pair).length, 0);
  eq('f13 newnum: m11 = m08, of all items and of those whose key has a 0', [pair('f13 newnum', 'm11=m08'), pc(cnt('f13 newnum', 'm11=m08'), ST['f13 newnum'].zero)], ['7.2', '12.4']);
  eq('f13 newnum: the two forms of m27 equal; the second form applies', [pair('f13 newnum', 'm27=m27b'), pc(ST['f13 newnum'].app.m27b, N)], ['10.4', '43.3']);
  eq('f13 newnum: m11 = m27b, m11 = m27, m11 = m26 (items)', [cnt('f13 newnum', 'm11=m27b'), cnt('f13 newnum', 'm11=m27'), cnt('f13 newnum', 'm11=m26')], [24, 10, 2]);
  eq('f13 newnum: only these five pairs', Object.keys(ST['f13 newnum'].pair).sort(), ['m11=m08', 'm11=m26', 'm11=m27', 'm11=m27b', 'm27=m27b']);
  eq('f13 total: no pair', Object.keys(ST['f13 total'].pair).length, 0);
  /* 6.4: m24 on the int slot */
  { let neg = 0, whole = 0, n2 = 0; for (let seed = 1; seed <= N; seed++) { const P = GS.b7.gen(K.rng(seed)); if (P.v !== 2) continue; n2++; const x = W.m24(P.s, P.n); if (x < 0) neg++; if (Number.isInteger(x)) whole++; }
    eq('m24: the other root is negative, and a whole number', [pc(neg, n2), pc(whole, n2)], ['100.0', '41.4']); }
  /* 6.4: values that hold a digit not less than the slot's base (a numeral slot that refused them before matching would hide the id) */
  const bigShare = (fs, id) => pc(ST[fs].big[id] || 0, ST[fs].app[id] - (ST[fs].silent[id] || 0));
  eq('digit not less than b: m20 sum, m19 sum, m19 diff', [bigShare('f09 sum', 'm20'), bigShare('f09 sum', 'm19'), bigShare('f10a diff', 'm19')], ['100.0', '85.8', '83.8']);
  eq('digit not less than b: m21 first form, second form (f10b)', [bigShare('f10b diff', 'm21'), bigShare('f10b diff', 'm21b')], ['82.1', '30.2']);
  eq('digit not less than b: m26 in f06, f07b n1, f13; m27 first form', [bigShare('f06 num', 'm26'), bigShare('f07b n1', 'm26'), bigShare('f13 newnum', 'm26'), bigShare('f13 newnum', 'm27')], ['67.4', '97.6', '70.0', '67.3']);
  eq('digit not less than b: m18 on f07a n2 (the base-eight key in base four)', bigShare('f07a n2', 'm18'), '84.6');
  { const m26 = Object.keys(ST).filter((fs) => ST[fs].app.m26).map((fs) => [fs, +bigShare(fs, 'm26')]).sort((x, y) => x[1] - y[1]);
    eq('digit not less than b: m26 lowest and highest slot', [m26[0], m26[m26.length - 1]], [['f07a n1', 41.8], ['f07b n1', 97.6]]); }
  { const never = ['m11', 'm12', 'm13', 'm14', 'm15', 'm16', 'm17', 'm22', 'm23', 'm27b'], hits = [];
    Object.keys(ST).forEach((fs) => never.forEach((id) => { if (ST[fs].big[id]) hits.push(fs + ' ' + id); }));
    eq('digit not less than b: never for m11 to m17, m22, m23 or the second form of m27, on any slot', hits, []); }
  /* f07b: m16's groups are m13's in every B5 v1 item; f09: the planted m20 line is m19's line */
  { let same = 0, v1 = 0; for (let seed = 1; seed <= N; seed++) { const P = GS.b5.gen(K.rng(seed)); if (P.v !== 1) continue; v1++; if (W.m16(P.s) === W.m13(P.s, 2)) same++; }
    eq('f07b: m16 = m13 in every B5 v1 item', [same, v1], [9948, 9948]); }
  { let planted = 0, alike = 0, under10 = 0;
    for (let seed = 1; seed <= N; seed++) {
      const P = GS.b6.gen(K.rng(seed)), b = P.b, w = Math.max(P.A.length, P.B.length);
      const run = (mode) => { const out = []; let c = 0; for (let p = 0; p < w; p++) { const t = dg(P.A, p) + dg(P.B, p) + c; let d, co;
        if (mode === 'right') { d = t % b; co = t >= b ? 1 : 0; } else if (mode === 'm19') { d = t % 10; co = t >= 10 ? 1 : 0; } else { d = t >= 10 ? t - b : t; co = t >= 10 ? 1 : 0; }
        out.push([t, d, co]); c = co; } return out; };
      const R0 = run('right'), R19 = run('m19'), R20 = run('m20');
      const p = R20.findIndex((x, i) => x[1] !== R0[i][1] || x[2] !== R0[i][2]);   /* the first column where m20 departs: the planted line */
      if (p < 0) continue;
      planted++;
      if (R20[p][0] < 10) under10++;
      if (JSON.stringify(R19.slice(0, p + 1).map((x) => x.slice(1))) === JSON.stringify(R20.slice(0, p + 1).map((x) => x.slice(1))) || R19[p][1] === R20[p][1] && R19[p][2] === R20[p][2]) alike++;
    }
    eq('f09: in every sum where m20 errs, its first wrong column has a total under ten, and m19 writes that column the same', [under10 === planted, alike === planted, planted], [true, true, 17159]); }
  /* f13: m11 equal to either form of m27 */
  { let u = 0; for (let seed = 1; seed <= N; seed++) { const P = GS.b8.gen(K.rng(seed)), b = P.b, T = fromB(P.s, b), key = toB(T + P.N2, b), n2 = String(P.N2);
      const m11 = typed(W.m11(key)), a = Number(P.s) + P.N2, c = n2.split('').every((x) => +x < b) ? typed(toB(T + fromB(n2, b), b)) : null;
      if (m11 !== typed(key) && (m11 === a || m11 === c)) u++; }
    eq('f13 newnum: m11 = m27, either form (items)', u, 28); }
  /* m24: 211 base n = 2n^2 + n + 1, and 2n^2 + n - 36 = (2n + 9)(n - 4) */
  { let id = true; for (let n = -10; n <= 10; n++) if ((2 * n + 9) * (n - 4) !== 2 * n * n + n - 36 || fromB('211', 5) !== 2 * 25 + 5 + 1) id = false;
    ok('m24: (2n + 9)(n - 4) = 2n^2 + n - 36, and 211 base n = 2n^2 + n + 1', id); }
  /* f09: m20 is shared with m19, silent or named alone, nothing else */
  eq('f09 sum: m20 named alone + equal to m19 + silent = all items', ST['f09 sum'].named.m20 + cnt('f09 sum', 'm19=m20') + ST['f09 sum'].silent.m20, N);
  /* numbers the section quotes from the players (not computed here): t4b01's promote rule, 5% of an item's responses
     (APP content/packs.js:6, misconception_rules); F.familyMis samples 40 seeds per rung (APP content/lib/familylib.js:312);
     a review takes at most two warm-up items before the remedies (APP js/core/session.js:45) */
  const QUOTED = { promotePercent: 5, seedsPerRung: 40, warmUp: 2 };
  eq('quoted from the players', [QUOTED.promotePercent, QUOTED.seedsPerRung, QUOTED.warmUp], [5, 40, 2]);
  /* 6.4: m25 on random options (four numerals in four different bases from 2 to 9, four different values from 10 to 20) */
  { const r = K.rng(12345 + 10 * 100 + 20); let three = 0; const T = 20000;
    for (let t = 0; t < T; t++) {
      const bases = K.shuffle(r, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), vals = K.shuffle(r, Array.from({ length: 11 }, (_, i) => 10 + i)).slice(0, 4);
      const o = bases.map((b, i) => ({ b, v: vals[i], s: toB(vals[i], b) }));
      const top = o.reduce((m, x, i) => (x.v > o[m].v ? i : m), 0);
      const arg = (f) => { const best = Math.max(...o.map(f)), at = o.map((x, i) => (f(x) === best ? i : -1)).filter((i) => i >= 0); return at.length === 1 ? at[0] : -1; };
      const p = [arg((x) => x.s.length), arg((x) => x.b), arg((x) => Math.max(...x.s.split('').map(Number)))];
      if (p.every((x) => x >= 0 && x !== top) && new Set(p).size === 3) three++;
    }
    eq('m25: random options where the three look rules pick three different wrong options', pc(three, T), '4.7'); }

  /* ================= 5. the players' rules, re-implemented ================= */
  /* addRemedy, APP js/core/session.js:24-33; remedyActs, :34-40 (the review takes the first two, :45) */
  function addRemedy(state, misIds, CT) {
    state.remedy = state.remedy || [];
    (misIds || []).forEach(function (id) {
      const m = CT.mis[id]; if (!m || !m.remedy || !m.remedy.family) return;
      if (!CT.fam2skill[m.remedy.family]) return;
      if (state.remedy.some(function (r) { return r.mis === id; })) return;
      state.remedy.push({ mis: id, family: m.remedy.family, rung: m.remedy.rung || 'R0' });
    });
    if (state.remedy.length > 6) state.remedy = state.remedy.slice(-6);
  }
  const remedyActs = (state, max) => (state.remedy || []).slice(0, max == null ? 2 : max).map((r) => r.mis);
  { const CT = { mis: {}, fam2skill: { f06: 's06', f09: 's09' } };
    for (let i = 1; i <= 8; i++) CT.mis['x' + i] = { remedy: { family: i === 8 ? 'nofam' : (i % 2 ? 'f06' : 'f09') } };
    CT.mis.y = { remedy: {} };
    const st = {};
    addRemedy(st, ['x1', 'x1', 'y', 'x8'], CT);
    eq('addRemedy: an id is queued once; none without a remedy family or with a family no skill holds', st.remedy.map((r) => r.mis + ':' + r.rung), ['x1:R0']);
    addRemedy(st, ['x2', 'x3', 'x4', 'x5', 'x6', 'x7'], CT);
    eq('addRemedy: at most six kept, the newest', st.remedy.map((r) => r.mis), ['x2', 'x3', 'x4', 'x5', 'x6', 'x7']);
    eq('remedyActs: a review opens with the two oldest', remedyActs(st), ['x2', 'x3']); }
  /* F.check, APP content/lib/familylib.js:258-268 (ids of every matching distractor, in list order), and misHTML,
     APP js/core/widgets.js:79-84 (the name and feedback of the first id only) */
  { const ds = [{ values: { sum: 375 }, mis: ['m19'] }, { values: { sum: 375 }, mis: ['m20'] }, { values: { sum: 320 }, mis: ['m22'] }];
    const check = (v) => ds.filter((d) => Object.keys(d.values).every((k) => d.values[k] === v[k])).reduce((a, d) => a.concat(d.mis), []);
    const r = check({ sum: 375 });
    eq('F.check: two distractors with one value name both ids', r, ['m19', 'm20']);
    eq('misHTML: the first id is shown', r[0], 'm19'); }
  /* F.mcq, APP content/lib/familylib.js:129-143: the first distractor with a given text is kept */
  { const mcq = (key, ds) => { const seen = { [key]: 1 }, pool = []; ds.forEach((d) => { if (!seen[d.text]) { seen[d.text] = 1; pool.push(d); } }); if (pool.length < 3) throw new Error('fewer than 3'); return pool.slice(0, 3).map((d) => d.mis[0]); };
    eq('F.mcq: a later distractor with the same text is dropped', mcq('430', [{ text: '375', mis: ['m19'] }, { text: '375', mis: ['m20'] }, { text: '320', mis: ['m22'] }, { text: '1023', mis: ['m23'] }]), ['m19', 'm22', 'm23']);
    let threw = false; try { mcq('430', [{ text: '375', mis: ['m19'] }, { text: '375', mis: ['m20'] }, { text: '430', mis: ['m22'] }]); } catch (e) { threw = true; }
    ok('F.mcq: fewer than three distinct wrong texts throw', threw); }
  /* f02cands, APP content/t4-b01/families.js:218-227: the key seeds the seen-map, each wrong value is added once */
  { const cands = (key, list) => { const seen = { [key]: 1 }, out = []; list.forEach(([id, v]) => { if (v != null && !seen[v]) { seen[v] = 1; out.push(id); } }); return out; };
    eq('f02cands pattern on 58 + 37 base nine: m19 and m20 differ, both kept', cands(106, [['m19', 95], ['m20', 96], ['m22', 85]]), ['m19', 'm20', 'm22']);
    eq('f02cands pattern on 243 + 132 base five: m20 = m19 (375) is dropped', cands(430, [['m19', 375], ['m20', typed(W.add('243', '132', 5, 'm20'))], ['m22', typed(W.add('243', '132', 5, 'm22'))]]), ['m19', 'm22']);
    eq('243 + 132 base five: m19, m20, m22', [243 + 132, W.add('243', '132', 5, 'm20'), W.add('243', '132', 5, 'm22'), W.add('243', '132', 5, 'right')], [375, '375', '320', '430']);
    eq('58 + 37 base nine as in base ten', 58 + 37, 95); }
  /* where the ids show (section 6.2): families per id; every id has one, so the test reads all 54 texts */
  const FAMS = { m01: 'f01a', m02: 'f01b', m03: 'f02 f03', m04: 'f02 f03', m05: 'f02 f03 f06 f11a f11b f13', m06: 'f03 f06 f11b f13',
    m07: 'f03 f04 f06 f07b f11a f11b f13', m08: 'f03 f04 f05 f06 f11a f11b f13', m09: 'f04', m10: 'f04', m11: 'f05 f06 f11a f13', m12: 'f05 f06 f11a f13',
    m13: 'f06 f07b f08', m14: 'f07a f07b f08', m15: 'f07a f07b', m16: 'f07b', m17: 'f07a', m18: 'f07a f08', m19: 'f09 f10a f10b f10c', m20: 'f09 f10c',
    m21: 'f10a f10b f10c', m22: 'f09 f10a f10b f10c', m23: 'f09 f10a f10b f10c', m24: 'f11b', m25: 'f12', m26: 'f04 f06 f07a f07b f09 f10a f10c f11a f13', m27: 'f13' };
  eq('every id has a family', ids.filter((k) => !FAMS[k] || !FAMS[k].length), []);
  eq('m26 shows in nine families', FAMS.m26.split(' ').length, 9);
  const CHOICE = ['f01a', 'f01b', 'f08', 'f12'];
  eq('ids held only by choice families', ids.filter((k) => FAMS[k].split(' ').every((f) => CHOICE.indexOf(f) >= 0)), ['m01', 'm02', 'm25']);
  /* the entry (section 6.2): newman takes t4b01's five stage names (APP content/packs.js:6), one per id */
  const NEWMAN = { reading: ['m02'], comprehension: ['m01', 'm03', 'm04', 'm05', 'm06', 'm07', 'm10', 'm25'], transformation: ['m09', 'm13', 'm18', 'm27'],
    process: ['m08', 'm11', 'm12', 'm14', 'm15', 'm16', 'm17', 'm19', 'm20', 'm21', 'm22', 'm23'], encoding: ['m24', 'm26'] };
  eq('newman: each id has one of t4b01\'s five stages', [].concat(...Object.values(NEWMAN)).sort(), ids.slice().sort());

  if (fails.length) { fails.forEach((f) => console.log(ID + ': FAIL ' + f)); process.exitCode = 1; }
  else console.log(ID + ': ALL OK (' + checks + ' checks)');
})();

(function () {
  /* ---------- part §7: §7 ---------- */
  /* Checks every number that section 7 (Engine work) of BRIEF_T4B02.md states.
   * Sources:
   *   - the archive (ARC, branch at 1dbbf01), loaded or read from ARC_DIR: its generators, answer reader, Explorer,
   *     figure names and sizes;
   *   - the players' rules (APP, main at 1819cbd), re-implemented here with the APP line in a comment (never required);
   *   - the design of the t4b02 pack (sections 4 and 5 of the brief), written out below as data.
   * Seeded randomness only: the archive's own K.rng(seed), seeds 1..3000, as its tests use them. */
  const path = require('path');
  const fs = require('fs');
  const ARC = process.env.ARC_DIR || path.resolve(__dirname, '..', '..');

  let n = 0;
  const fails = [];
  function ok(label, condition, got) {
    n++;
    if (!condition) fails.push(label + (got === undefined ? '' : ' (got ' + JSON.stringify(got) + ')'));
  }
  const eq = (label, got, want) => ok(label + ' = ' + JSON.stringify(want), JSON.stringify(got) === JSON.stringify(want), got);
  const pct = (a, b) => (100 * a / b).toFixed(1) + '%';
  const read = (rel) => arcRead(ARC, rel);
  const lineOf = (rel, no) => read(rel).split('\n')[no - 1] || '';
  const lineHas = (rel, no, s) => ok('ARC ' + rel + ':' + no + ' holds ' + JSON.stringify(s), lineOf(rel, no).indexOf(s) >= 0, lineOf(rel, no).slice(0, 80));

  /* ================= 1. The design of t4b02 (sections 4 and 5) ================= */
  const LESSONS = [   // [lesson, plan, families, prerequisite checks, explain prompts, Kenal screens]
    ['L1', 'k1/1', ['f02', 'f01a', 'f01b'], ['pre.f0b00.placevalue', 'pre.f3b01.indices'], 1, 3],
    ['L2', 'k1/2', ['f02', 'f01a', 'f03', 'f04'], ['pre.f3b01.indices'], 2, 2],
    ['L3', 'k2/1', ['f03', 'f04', 'f05', 'f06'], ['pre.f0b00.divide', 'pre.f3b01.indices'], 2, 3],
    ['L4', 'k2/2', ['f05', 'f06', 'f07a', 'f07b', 'f08'], ['pre.f3b01.indices'], 1, 2],
    ['L5', 'k3/1', ['f07a', 'f08', 'f06', 'f09', 'f10a', 'f10b', 'f10c'], ['pre.f0b00.columns'], 2, 2],
    ['L6', 'k4/1', ['f09', 'f10a', 'f11a', 'f11b'], ['pre.f1b06.linear', 'pre.f2b02.factorise'], 2, 2],
    ['L7', 'k4/2', ['f11a', 'f11b', 'f13', 'f12'], ['pre.f3b01.indices', 'pre.f0b00.divide'], 1, 2]
  ];
  const SLOTS = {   // answer slots of every family (section 4.2): [key, type]
    f01a: [['pick', 'choice']], f01b: [['pick', 'choice']], f02: [['pv', 'int'], ['dv', 'int']], f03: [['val', 'int']],
    f04: [['num', 'numeral'], ['val', 'int']], f05: [['num', 'numeral']], f06: [['ten', 'int'], ['num', 'numeral']],
    f07a: [['n1', 'numeral'], ['n2', 'numeral']], f07b: [['n1', 'numeral'], ['n2', 'numeral']], f08: [['pick', 'choice']],
    f09: [['sum', 'numeral']], f10a: [['diff', 'numeral']], f10b: [['diff', 'numeral']], f10c: [['sum', 'numeral'], ['diff', 'numeral']],
    f11a: [['unk', 'int'], ['second', 'numeral']], f11b: [['unk', 'int'], ['second', 'int']], f12: [['pick', 'choice']],
    f13: [['num', 'numeral'], ['total', 'int'], ['newnum', 'numeral']]
  };
  const CARDS = { k1: ['s01', 's02', 's03', 's04'], k2: ['s05', 's06', 's07', 's08'], k3: ['s09', 's10'], k4: ['s11', 's12', 's13'] };
  const CHOICE_ONLY = ['s01', 's08', 's12'];
  const PRINCIPLES = 25, GLOSSARY = 17, MISCONCEPTIONS = 27, EXPLORER_TASKS = 6;
  const MULTI_PART = ['f03', 'f06', 'f10c', 'f11a', 'f11b', 'f13'];
  const SIMPLE = ['f02', 'f03', 'f04', 'f05', 'f06', 'f07a', 'f07b', 'f09', 'f10a', 'f11a', 'f11b', 'f13'];   // contoh items with simple: true
  const R3A = { s01: 1, s02: 1, s03: 1, s04: 1, s05: 1, s06: 1, s07: 1, s08: 1, s09: 1, s10: 1, s11: 1, s12: 1, s13: 1 };   // skills with an R3a family
  /* pack pre today: APP content/packs.js (MSPM_PACKS[0].checks), checked once against the file */
  const PRE_TODAY = ['pre.f1b01.integers', 'pre.f1b03.squares', 'pre.f1b05.terms', 'pre.f1b06.linear', 'pre.f1b10.area',
    'pre.f2b02.expand', 'pre.f2b02.factorise', 'pre.f2b07.coords'];

  const FAMS = Object.keys(SLOTS);
  eq('families', FAMS.length, 18);
  eq('lessons', LESSONS.length, 7);
  const lessonFams = new Set([].concat(...LESSONS.map((l) => l[2])));
  eq('families reached by the lessons', lessonFams.size, 18);
  const numeralFams = FAMS.filter((f) => SLOTS[f].some((s) => s[1] === 'numeral'));
  eq('families with a numeral answer (G6, G10)', numeralFams, ['f04', 'f05', 'f06', 'f07a', 'f07b', 'f09', 'f10a', 'f10b', 'f10c', 'f11a', 'f13']);
  eq('numeral families', numeralFams.length, 11);
  eq('numeral slots', [].concat(...FAMS.map((f) => SLOTS[f])).filter((s) => s[1] === 'numeral').length, 15);
  eq('int slots', [].concat(...FAMS.map((f) => SLOTS[f])).filter((s) => s[1] === 'int').length, 9);
  eq('choice families', FAMS.filter((f) => SLOTS[f].every((s) => s[1] === 'choice')), ['f01a', 'f01b', 'f08', 'f12']);
  const lessonsWithNumeral = LESSONS.filter((l) => l[2].some((f) => numeralFams.indexOf(f) >= 0)).map((l) => l[0]);
  eq('lessons with a numeral answer', lessonsWithNumeral, ['L2', 'L3', 'L4', 'L5', 'L6', 'L7']);
  eq('lessons with a numeral answer, count', lessonsWithNumeral.length, 6);
  const checks = [...new Set([].concat(...LESSONS.map((l) => l[3])))];
  eq('prerequisite checks', checks.length, 6);
  eq('checks reused from pack pre', checks.filter((c) => PRE_TODAY.indexOf(c) >= 0), ['pre.f1b06.linear', 'pre.f2b02.factorise']);
  eq('new checks', checks.filter((c) => PRE_TODAY.indexOf(c) < 0).length, 4);
  eq('pack pre today holds', PRE_TODAY.length, 8);
  eq('lessons with only reused checks (nothing blocks)', LESSONS.filter((l) => l[3].every((c) => PRE_TODAY.indexOf(c) >= 0)).map((l) => l[0]), ['L6']);
  eq('explain prompts', LESSONS.reduce((a, l) => a + l[4], 0), 11);
  ok('one or two explain prompts per lesson (APP tests/unit.test.cjs:361)', LESSONS.every((l) => l[4] >= 1 && l[4] <= 2));
  eq('Kenal screens', LESSONS.reduce((a, l) => a + l[5], 0), 16);
  const skills = [].concat(...Object.values(CARDS));
  eq('skills', skills.length, 13);
  eq('choice-only skills', CHOICE_ONLY.length, 3);
  eq('skills with streak 3', skills.filter((s) => CHOICE_ONLY.indexOf(s) < 0).length, 10);
  eq('card k1 skills', CARDS.k1.length, 4);
  eq('cards, so hooks', Object.keys(CARDS).length, 4);
  eq('multi-part Paper 2 families', MULTI_PART.length, 6);
  eq('families with a simple example (unit.test.cjs:367)', SIMPLE.length, 12);
  eq('skills with an R3a family (Gaya SPM items, unit.test.cjs:238)', Object.keys(R3A).length, 13);
  eq('route totals: hooks, Kenal, Explorer tasks, Gaya SPM', [Object.keys(CARDS).length, 16, 0, 13], [4, 16, 0, 13]);
  eq('principles, glossary, misconceptions, parked tasks', [PRINCIPLES, GLOSSARY, MISCONCEPTIONS, EXPLORER_TASKS], [25, 17, 27, 6]);
  /* badges: the catalogue of APP js/core/badges.js:29-32 (asas, <card>.sec, bab.sec, <card>.mas, bab.mas, ingat, silap) */
  const nCards = Object.keys(CARDS).length, badges = 1 + (nCards + 1) + (nCards + 1) + 1 + 1;
  eq('badges for 4 cards', badges, 13);
  eq('badge kinds', { asas: 1, sec: nCards + 1, mas: nCards + 1, ingat: 1, silap: 1 }, { asas: 1, sec: 5, mas: 5, ingat: 1, silap: 1 });
  /* Asas sedia comes in the lesson that first meets the last unchecked prerequisite */
  const seen = new Set(); let asasAt = null;
  LESSONS.forEach((l) => { l[3].forEach((c) => { if (!seen.has(c)) { seen.add(c); if (seen.size === checks.length) asasAt = l; } }); });
  eq('Asas sedia lesson', asasAt[0] + ' ' + asasAt[1], 'L6 k4/1');
  const order = [];
  ['k1', 'k2', 'k3', 'k4'].forEach((k) => { if (asasAt[1].slice(0, 2) === k) order.push('asas'); order.push(k + '.sec'); });
  eq('badge order on an always-right day', order.concat(['bab.sec']), ['k1.sec', 'k2.sec', 'k3.sec', 'asas', 'k4.sec', 'bab.sec']);
  eq('index of the last check (BG.CHECKS[i])', checks.length - 1, 5);
  eq('Asas progress one short', { have: checks.length - 1, need: checks.length }, { have: 5, need: 6 });

  /* t4b01 constants in the players' unit test (APP tests/unit.test.cjs), checked once against the file */
  const T4B01 = { skills: 13, streak3: 11, checks: 8, lessons: 6, promptsMin: 10, badges: 13, card1: 2, lastCheck: 7,
    hintSeconds: 5,        // unit.test.cjs:217
    simpleFamilies: 4,     // unit.test.cjs:367: t4b01.f02, f06a, f12a, f10
    figuresDrawn: 1000,    // unit.test.cjs:442: n > 1000
    findExample: [-9, 9]   // tests/auto.js:67-78
  };
  eq('t4b01 test constants quoted in 7.7', [T4B01.hintSeconds, T4B01.simpleFamilies, T4B01.figuresDrawn, T4B01.findExample], [5, 4, 1000, [-9, 9]]);
  /* the players' figure boxes: APP css/app.css:72 (360 px), js/kelas.js:338 (420 x 300, text 15), css/cetak.css:25 (62 mm) */
  const BOX = { murid: 360, kelas: [420, 300, 15], cetakMm: 62 };
  eq('players: figure boxes', BOX, { murid: 360, kelas: [420, 300, 15], cetakMm: 62 });
  eq('pv asked as a value', Math.pow(5, 2), 25);
  eq('t4b01 streak-3 skills (unit.test.cjs:156)', T4B01.skills - 2, T4B01.streak3);
  eq('t4b01 last check index (unit.test.cjs:493-495)', T4B01.checks - 1, T4B01.lastCheck);

  /* ================= 2. The archive generators (ARC shared/generators/t4b02.js) ================= */
  const K = require(path.join(ARC, 'shared/generators/core.js'));
  const G = require(path.join(ARC, 'shared/generators/t4b02.js'));
  const SEEDS = 3000;                                               // ARC src/tests/test_generators.js:21
  lineHas('src/tests/test_generators.js', 312, 's.gen(K.rng(seed))');
  lineHas('src/tests/test_generators.js', 350, 'str.length <= 12');
  const fld = (s, id) => s.fields.filter((f) => f.id === id)[0];
  function measure(spec, id, pick) {   // keys of one numeral field over seeds 1..3000
    const s = G.specs[spec], f = fld(s, id), r = { all: 0, over: 0, max: 0, maxB3: 0, overNot2: 0, byBase: {} };
    for (let seed = 1; seed <= SEEDS; seed++) {
      const P = s.gen(K.rng(seed));
      if (pick && !pick(P)) continue;
      const key = String(f.fn(P)), b = f.base ? +f.base(P) : 10;
      r.all++;
      if (key.length > 6) { r.over++; if (b !== 2) r.overNot2++; }
      r.max = Math.max(r.max, key.length);
      if (b >= 3 && b !== 10) r.maxB3 = Math.max(r.maxB3, key.length);
    }
    return r;
  }
  const b3 = measure('b3', 'num'), b4 = measure('b4', 'num'), b5 = measure('b5', 'n1'), b5v1 = measure('b5', 'n1', (P) => P.v === 1);
  const b5n2 = measure('b5', 'n2'), b5v0 = measure('b5', 'n1', (P) => P.v === 0);
  const b6s = measure('b6', 'sum'), b6d = measure('b6', 'diff'), b7 = measure('b7', 'second'), b7v1 = measure('b7', 'second', (P) => P.v === 1);
  const b2 = measure('b2', 'num'), b8a = measure('b8', 'num'), b8b = measure('b8', 'newnum');
  eq('B3 keys over 6 digits (f05)', [b3.over, pct(b3.over, b3.all)], [313, '10.4%']);
  eq('B4 keys over 6 digits (f06)', [b4.over, pct(b4.over, b4.all)], [262, '8.7%']);
  eq('B5 n1 keys over 6 digits', [b5.over, pct(b5.over, b5.all)], [820, '27.3%']);
  eq('B5 v1 (octal to binary) n1 over 6 digits (f07b)', [b5v1.all, b5v1.over, pct(b5v1.over, b5v1.all)], [1498, 820, '54.7%']);
  eq('B6 sums over 6 digits (f09, f10c)', [b6s.over, pct(b6s.over, b6s.all)], [156, '5.2%']);
  eq('B6 differences over 6 digits', b6d.over, 0);
  eq('B7 second over 6 digits', [b7.over, pct(b7.over, b7.all)], [170, '5.7%']);
  eq('B7 v1 second over 6 digits (f11a)', [b7v1.all, b7v1.over, pct(b7v1.over, b7v1.all)], [1502, 170, '11.3%']);
  eq('B5 v0 n1 (base eight) and n2 (base four) never over 6 digits', [b5v0.over, b5n2.over], [0, 0]);
  eq('B2, B8 numerals never over 6 digits (f04, f13)', [b2.over, b8a.over, b8b.over], [0, 0, 0]);
  eq('every key over 6 digits is base two', [b3, b4, b5, b6s, b7].reduce((a, r) => a + r.overNot2, 0), 0);
  eq('longest key, digits', Math.max(b3.max, b4.max, b5.max, b6s.max, b6d.max, b7.max, b2.max, b8a.max, b8b.max), 10);
  eq('longest key per field: B3, B4, B5 n1, B6 sum, B7 second', [b3.max, b4.max, b5.max, b6s.max, b7.max], [8, 9, 9, 7, 10]);
  eq('longest key in bases 3 to 9', Math.max(b3.maxB3, b4.maxB3, b5.maxB3, b5n2.maxB3, b6s.maxB3, b6d.maxB3, b7.maxB3, b2.maxB3, b8a.maxB3, b8b.maxB3), 6);
  ok('the longest key fits the archive bound of 12 digits', 10 <= 12);
  /* B1: the numeral with the underlined digit has at most 7 digits, so the seven ordinals of t4b02.js:33 suffice */
  let b1max = 0, b1min = 99; for (let seed = 1; seed <= SEEDS; seed++) { const L = G.specs.b1.gen(K.rng(seed)).s.length; b1max = Math.max(b1max, L); b1min = Math.min(b1min, L); }
  eq('B1 numeral length at most', b1max, 7);
  eq('B1 numeral lengths, 3 to 7', [b1min, b1max], [3, 7]);
  lineHas('shared/generators/t4b02.js', 33, '["seventh", "ketujuh"]');

  /* ================= 3. Numerals: the arithmetic the brief quotes ================= */
  const toB = (v, b) => { let s = ''; do { s = (v % b) + s; v = Math.floor(v / b); } while (v > 0); return s; };
  const fromB = (s, b) => s.split('').reduce((v, d) => v * b + (+d), 0);
  eq('six base-two digits hold at most', fromB('111111', 2), 63);
  eq('77 base eight in base two', [fromB('77', 8), toB(63, 2), toB(63, 2).length], [63, '111111', 6]);
  eq('777 base eight', [fromB('777', 8), toB(511, 2).length, toB(511, 4), toB(511, 4).length], [511, 9, '13333', 5]);
  eq('x1: 23 in base five', toB(23, 5), '43');
  eq('x2: 26 and 27 in base three', [toB(26, 3), toB(27, 3)], ['222', '1000']);
  eq('x3: 44 in base two', toB(44, 2), '101100');
  const rem44 = []; for (let v = 44; v > 0; v = Math.floor(v / 2)) rem44.push(v % 2);
  eq('x3: remainders read from the top down', [rem44.join(''), fromB(rem44.join('').replace(/^0+/, ''), 2)], ['001101', 13]);
  eq('x4: 1011100 base two', [fromB('1011100', 2), toB(92, 8)], [92, '134']);
  eq('x4: grouped from the left, 101 110 0', [String(fromB('101', 2)) + fromB('110', 2) + fromB('0', 2), fromB('560', 8)], ['560', 368]);
  eq('x5: 243 + 132 in base five', [fromB('243', 5), fromB('132', 5), toB(73 + 42, 5)], [73, 42, '430']);
  eq('x6: 402 - 143 in base five', [fromB('402', 5), fromB('143', 5), toB(102 - 48, 5)], [102, 48, '204']);
  eq('notes example: 45 in base two and eight', [toB(45, 2), toB(45, 8)], ['101101', '55']);
  eq('m19 example: 243 + 132 added as in base ten', 243 + 132, 375);

  /* ================= 4. The archive answer reader (ARC shared/course.js:369-420) ================= */
  lineHas('shared/course.js', 2, 'Universiti Teknologi Malaysia');
  const src = read('shared/course.js');
  const a = src.indexOf('  function parseNum(t)'), z = src.indexOf('  function numStr(');
  ok('course.js: reader found', a > 0 && z > a);
  const RD = new Function('bi', src.slice(a, z) + '\nreturn { readField: readField, whyHTML: whyHTML };')((en, ms) => ({ ms: ms, en: en }));
  const base4 = { id: 'num', base: () => 4, label: () => ['x', 'x'] };
  ['2122', '002122', ' 2122 ', '2 1 2 2', '2122₄', '2122_4', '2122_(4)', '2122(4)', '2122 base 4', '2122 asas 4', '２１２２'].forEach((t) =>
    eq('archive reads ' + JSON.stringify(t), RD.readField(base4, {}, t).v, 2122));
  const why = (t, fd) => { const r = RD.readField(fd || base4, {}, t); return r.m ? RD.whyHTML(r.m) : null; };
  eq('archive refuses 21224 in base 4', why('21224'), { ms: '4 bukan digit dalam asas 4.', en: '4 is not a digit of base 4.' });
  eq('archive refuses 21945 in base 4', why('21945'), { ms: '4, 5 dan 9 bukan digit dalam asas 4.', en: '4, 5 and 9 are not digits of base 4.' });
  eq('archive refuses 2122_5 in base 4', why('2122_5'), { ms: 'Berikan jawapan ini dalam asas 4, bukan asas 5.', en: 'Give this answer in base 4, not base 5.' });
  eq('archive refuses 2,122 in base 4', why('2,122'), { ms: 'Taip digit sahaja.', en: 'Type the digits only.' });
  eq('archive refuses -2122', why('-2122'), { ms: 'Taip digit sahaja.', en: 'Type the digits only.' });
  const int10 = { id: 'total', base: () => 10, int: true, label: () => ['x', 'x'] };
  eq('archive comma rule', [RD.readField(int10, {}, '2,193').v, why('21,93', int10)], [2193, { ms: 'Letakkan koma hanya di antara kumpulan tiga digit.', en: 'Put a comma only between groups of three digits.' }]);
  const pow = { id: 'pv', pow: true, int: true, label: () => ['x', 'x'] };
  eq('archive power forms', ['6^2', '6**2', '6²'].map((t) => RD.readField(pow, {}, t).v), [36, 36, 36]);
  eq('archive pow refusal', why('6*2', pow), { ms: 'Taip nombor atau kuasa.', en: 'Type a number or a power.' });
  lineHas('shared/course.js', 415, 'bukan digit dalam asas');
  lineHas('shared/course.js', 477, 'fd.rtol != null ? fd.rtol : 0.01');
  lineHas('shared/course.js', 484, 'ST.ex.att[id] = (ST.ex.att[id] || 0) + 1');
  lineHas('shared/generators/t4b02.js', 11, 'atol = rtol = 0');
  /* the archive's default tolerance would accept a wrong numeral: 1 % of 101100 */
  ok('1% of 101100 accepts 101101', Math.abs(101101 - 101100) <= 0.01 * 101100);

  /* the Explorer's own check of a typed numeral (ARC src/labs/bases.html:357-367) */
  const lab = read('src/labs/bases.html');
  const la = lab.indexOf('  function rng(b)'), lz = lab.indexOf('  function inv(');
  const checkNum = new Function(lab.slice(la, lz) + '\nreturn checkNum;')();
  eq('Explorer refuses a leading zero', checkNum('0101', 2, 10).m, ['A numeral does not start with 0.', 'Angka tidak boleh bermula dengan 0.']);
  eq('Explorer refuses a digit', checkNum('1021', 2, 10).m, ['2 is not a digit of base 2: use 0 and 1.', '2 bukan digit asas 2: gunakan 0 dan 1.']);
  lineHas('src/labs/bases.html', 6, 'Universiti Teknologi Malaysia');
  lineHas('src/labs/bases.html', 490, 'checkNum(inp.value, b, 4)');
  lineHas('src/labs/bases.html', 584, 'checkNum($("#ld-n").value, 10, 9)');
  lineHas('src/labs/bases.html', 654, 'checkNum($("#gp-s").value, 2, 10)');
  lineHas('src/labs/bases.html', 739, 'checkNum(ia.value, AR.b, 6)');
  lineHas('src/labs/bases.html', 496, 'BK.b === 5 && T === 23');
  lineHas('src/labs/bases.html', 496, 'BK.b === 3 && T === 27');
  lineHas('src/labs/bases.html', 625, 'N === 44 && n === 2');
  lineHas('src/labs/bases.html', 684, 'GP.s === "1011100" && GP.t === 8');
  lineHas('src/labs/bases.html', 836, 'AR.a === "243" && AR.d === "132"');
  lineHas('src/labs/bases.html', 837, 'AR.a === "402" && AR.d === "143"');
  eq('Explorer tabs', (lab.match(/role="tab" id="t-/g) || []).length, 3);
  lineHas('src/labs/bases.html', 249, '(1 to 999)');
  lineHas('src/labs/bases.html', 259, '(up to 10 digits)');
  lineHas('src/labs/bases.html', 254, 'Baki dibaca dari arah mana?');
  lineHas('src/labs/bases.html', 268, 'Kumpulan bermula dari hujung mana?');
  lineHas('src/labs/bases.html', 222, 'Ramal angka sebelum anda mengumpulkan blok');
  eq('Explorer file length', lab.split('\n').length - 1, 914);

  /* ================= 5. The proposed numeral slot (section 7.3) ================= */
  const W_MS = ['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'];   // ARC t4b02.js:32
  const W_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];            // ARC t4b02.js:31
  lineHas('shared/generators/t4b02.js', 32, '"sembilan", "sepuluh"');
  const andList = (d, w) => d.length === 1 ? String(d[0]) : d.slice(0, -1).join(', ') + ' ' + w + ' ' + d[d.length - 1];
  const MSG = {
    digits: () => ({ ms: 'Taip digit sahaja.', en: 'Type the digits only.' }),
    /* the base in words (section 9, rule 5); the archive printed the numeral (ARC shared/course.js:415) */
    big: (d, b) => ({ ms: andList(d, 'dan') + ' bukan digit dalam asas ' + W_MS[b] + '.', en: andList(d, 'and') + (d.length === 1 ? ' is not a digit' : ' are not digits') + ' of base ' + W_EN[b] + '.' }),
    lead: () => ({ ms: 'Angka tidak boleh bermula dengan 0.', en: 'A numeral does not start with 0.' })
  };
  /* read a typed numeral: full-width digits mapped, then digits only, then digits below the base, then the leading-zero rule */
  function readNumeral(raw, b, leading) {
    const s = String(raw).replace(/[\uFF10-\uFF19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/\s+/g, '');
    if (!/^\d+$/.test(s)) return { why: MSG.digits() };
    const big = [...new Set(s.split('').map(Number).filter((d) => d >= b))].sort((x, y) => x - y);
    if (big.length) return { why: MSG.big(big, b), big: big };
    if (/^0\d/.test(s) && leading === 'refuse') return { why: MSG.lead() };
    return { v: s.replace(/^0+(?=\d)/, '') };
  }
  const eqNumeral = (given, want) => given === want;
  /* the order at "Semak": a match with a distractor's values first, so that m19, m20, m21 and m26 are still named */
  function semak(raw, b, key, distractors, leading) {
    const s = String(raw).replace(/[\uFF10-\uFF19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/^0+(?=\d)/, '');
    const hit = distractors.filter((d) => d.v === s)[0];
    if (hit) return { ok: false, mis: hit.mis };
    const r = readNumeral(raw, b, leading);
    if (r.why) return { refused: r.why };
    return { ok: eqNumeral(r.v, key), mis: [] };
  }
  const worded = (m, b) => ({ ms: m.ms.replace('asas ' + b + '.', 'asas ' + W_MS[b] + '.'), en: m.en.replace('base ' + b + '.', 'base ' + W_EN[b] + '.') });
  eq('proposed: the archive message for one digit, base in words', readNumeral('21224', 4).why, worded(why('21224'), 4));
  eq('proposed: the archive message for several digits, base in words', readNumeral('21945', 4).why, worded(why('21945'), 4));
  eq('proposed: 21945 in base four', readNumeral('21945', 4).why, { ms: '4, 5 dan 9 bukan digit dalam asas empat.', en: '4, 5 and 9 are not digits of base four.' });
  eq('proposed: the archive message for other characters', readNumeral('2,122', 4).why, why('2,122'));
  eq('proposed: full-width digits', readNumeral('２１２２', 4).v, '2122');
  eq('proposed: leading zeros accepted', readNumeral('001011', 2).v, '1011');
  eq('proposed: leading zeros refused (Q3 option)', readNumeral('001011', 2, 'refuse').why, { ms: checkNum('0101', 2, 10).m[1], en: checkNum('0101', 2, 10).m[0] });
  const noRegroup = (A, B) => A.split('').map((d, i) => +d + +B[i]).join('');   // every column total left in its column
  eq('243 + 132 with the column totals left in place', noRegroup('243', '132'), '375');
  const D = [{ v: '375', mis: ['t4b02.m19', 't4b02.m20'] }];
  eq('proposed: 375 in base five is named before any refusal', semak('375', 5, '430', D), { ok: false, mis: ['t4b02.m19', 't4b02.m20'] });
  eq('proposed: 0375 matches the same distractor', semak('0375', 5, '430', D).mis, ['t4b02.m19', 't4b02.m20']);
  eq('proposed: 470 in base five is refused', semak('470', 5, '430', D).refused, { ms: '7 bukan digit dalam asas lima.', en: '7 is not a digit of base five.' });
  eq('proposed: 475 in base five names two digits', semak('475', 5, '430', D).refused, { ms: '5 dan 7 bukan digit dalam asas lima.', en: '5 and 7 are not digits of base five.' });
  eq('proposed: 0430 in base five is right', semak('0430', 5, '430', D).ok, true);
  /* the players today compare numbers, so a leading zero passes: APP content/lib/mathlib.js:84-93 */
  function parseNum(txt) {                       // APP content/lib/mathlib.js:84-92
    if (txt == null) return NaN; if (typeof txt === 'number') return txt;
    const s = String(txt).trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(',', '.');
    if (s === '') return NaN;
    const m = /^([+-]?\d*\.?\d+)\/([+-]?\d*\.?\d+)$/.exec(s);
    if (m) { const d = parseFloat(m[2]); return d === 0 ? NaN : parseFloat(m[1]) / d; }
    return /^[+-]?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
  }
  const numEq = (x, y) => isFinite(x) && isFinite(y) && Math.abs(x - y) <= 0.005 + 1e-9;   // APP mathlib.js:93
  eq('players: 01011 passes for 1011', numEq(parseNum('01011'), 1011), true);
  eq('players: 1021 for 1011 in base two is only wrong', numEq(parseNum('1021'), 1011), false);
  eq('players: a typed comma is a decimal point', parseNum('1,234'), 1.234);
  ok('players: only the first comma is replaced', isNaN(parseNum('1,234,567')));
  eq('players: a fraction and a plus sign', [parseNum('4244/2'), parseNum('+2122')], [2122, 2122]);
  /* the keypad today: APP js/core/widgets.js:117-118, :134, :209-210 */
  function typeKeys(type, keys) {
    let cur = '';
    keys.forEach((k0) => {
      const k = k0 === ',' ? '.' : k0;                                                    // widgets.js:134
      if (k === '.' || k === '/') { if (type !== 'num' || cur.indexOf('.') >= 0 || cur.indexOf('/') >= 0 || !/[0-9]$/.test(cur)) return; cur += k; }   // :117
      else if (/^[0-9]$/.test(k)) { if (cur.replace(/[^0-9]/g, '').length >= 6) return; cur += k; }   // :118
    });
    return cur;
  }
  eq('keypad cap: 8 digits typed', typeKeys('int', '10110110'.split('')), '101101');
  eq('keypad cap, digits kept', typeKeys('int', '10110110'.split('')).length, 6);
  eq('keyboard comma in an int box', typeKeys('int', ['1', ',', '2', '3', '4']), '1234');
  eq('keyboard comma in a num box', typeKeys('num', ['1', ',', '2', '3', '4']), '1.234');
  const KEYS = ['1', '2', '3', '4', '5', 'del', '6', '7', '8', '9', '0', '-'];          // widgets.js:209
  eq('keypad keys, int and num', [KEYS.length, KEYS.concat(['.', '/']).length], [12, 14]);
  const NUMERAL_KEYS = KEYS.filter((k) => k !== '-');
  eq('proposed numeral keypad: ten digits and delete', [NUMERAL_KEYS.length, NUMERAL_KEYS.filter((k) => /^\d$/.test(k)).length], [11, 10]);
  /* auto.js:59 adds 97 to a wrong typed value; on a digit string that appends "97" */
  eq('auto.js wrong value on a numeral', '101100' + 97, '10110097');
  ok('...which the refusal blocks in base two', !!readNumeral('10110097', 2).why);
  eq('auto.js clears with Backspaces (tests/auto.js:43)', 9 < 12, true);
  /* the answer checks in murid.js that start with complete(), checked once against the file */
  const GUARDS = [1075, 1121, 1186, 1232, 1383, 1418, 1448, 1516, 1549];
  eq('answer checks in murid.js', GUARDS.length, 9);
  const CHECKSLOTS = [1076, 1123, 1233, 1386, 1517, 1551], FCHECK = [1189, 1419];   // APP js/murid.js, checked once
  eq('checkSlots and F.check sites in murid.js', [CHECKSLOTS.length, FCHECK.length, CHECKSLOTS.length + FCHECK.length], [6, 2, 8]);
  const M26 = ['f04', 'f06', 'f07a', 'f07b', 'f09', 'f10a', 'f10c', 'f11a', 'f13'];   // families of t4b02.m26 (section 6)
  eq('families that can name m26', M26.length, 9);
  ok('m26 families all have a numeral answer', M26.every((f) => numeralFams.indexOf(f) >= 0));

  /* ================= 6. Speech and TeX (section 7.4) ================= */
  /* today: APP content/lib/mathlib.js:120-122 turns only digit indices into superscripts and has no rule for "_" */
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const today = (s) => s.replace(/\^\{([-0-9]+)\}/g, (_, d) => d.split('').map((c) => SUP[c]).join('')).replace(/\^([0-9])/g, (_, d) => SUP[d]);
  eq('today: a subscript is read raw', today('1011_{2}'), '1011_{2}');
  eq('today: a letter index is read raw', today('b^{n-1}'), 'b^{n-1}');
  eq('today: a digit index', today('6^{2}'), '6²');
  /* proposed (Q4): digit by digit, then the base in words; base ten read whole */
  function sayNumeral(d, b, lang) {
    const w = /^\d+$/.test(b) ? (lang === 'ms' ? W_MS : W_EN)[+b] : b;
    return d.split('').join(' ') + (lang === 'ms' ? ' asas ' : ' base ') + w;
  }
  const say = (tex, lang) => tex.replace(/([0-9a-z]+)_\{([0-9a-z]+)\}/g, (_, d, b) => sayNumeral(d, b, lang));
  eq('proposed: 1011_{2}', [say('1011_{2}', 'ms'), say('1011_{2}', 'en')], ['1 0 1 1 asas dua', '1 0 1 1 base two']);
  eq('proposed: 213_{n}', [say('213_{n}', 'ms'), say('213_{n}', 'en')], ['2 1 3 asas n', '2 1 3 base n']);
  eq('proposed: 2k1_{5}', [say('2k1_{5}', 'ms'), say('2k1_{5}', 'en')], ['2 k 1 asas lima', '2 k 1 base five']);
  /* a letter index: "kuasa" / "to the power" (ARC src/labs/bases.html:345), in brackets when it has more than one symbol */
  const idx = (tex, lang) => tex.replace(/\^\{([^}]*)\}/g, (_, e) => {
    if (/^[-0-9]+$/.test(e)) return '^{' + e + '}';
    const x = e.replace(/-/g, ' − ');
    return (lang === 'ms' ? ' kuasa ' : ' to the power ') + (e.length > 1 ? '(' + x + ')' : x);
  });
  eq('proposed: b^{n-1}', [idx('b^{n-1}', 'ms'), idx('b^{n-1}', 'en')], ['b kuasa (n − 1)', 'b to the power (n − 1)']);
  eq('proposed: b^{n}', idx('b^{n}', 'ms'), 'b kuasa n');
  lineHas('src/labs/bases.html', 345, 'bi(" to the power ", " kuasa ")');
  eq('proposed: 44_{10}', [say('44_{10}', 'ms'), say('44_{10}', 'en')], ['4 4 asas sepuluh', '4 4 base ten']);
  eq('archive say(): base ten also digit by digit (ARC src/tools/content_t4b02.py:90-94)', lineOf('src/tools/content_t4b02.py', 93).indexOf('" ".join(digits)') >= 0, true);
  /* the asked digit (N4): the archive's spoken words, counted from the left (ARC t4b02.js:186-191) */
  const ORD = [['first', 'pertama'], ['second', 'kedua'], ['third', 'ketiga'], ['fourth', 'keempat'], ['fifth', 'kelima'], ['sixth', 'keenam'], ['seventh', 'ketujuh']];
  const marked = (s, i, lang) => lang === 'ms' ? 'digit yang bergaris ialah digit ' + ORD[i][1] + ' dari kiri, iaitu ' + s.charAt(i)
    : 'the underlined digit is the ' + ORD[i][0] + ' digit from the left, which is ' + s.charAt(i);
  let same = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const P = G.specs.b1.gen(K.rng(seed)), i = P.s.length - 1 - P.u, t = G.specs.b1.text(P);
    if (t.indexOf('(' + marked(P.s, i, 'en') + ')') >= 0 && t.indexOf('(' + marked(P.s, i, 'ms') + ')') >= 0) same++;
  }
  eq('proposed marker reading = the archive words (B1, 300 seeds)', same, 300);
  eq('proposed: 5233 base six with the second digit marked', say('5233_{6}', 'ms') + ' (' + marked('5233', 1, 'ms') + ')',
    '5 2 3 3 asas enam (digit yang bergaris ialah digit kedua dari kiri, iaitu 2)');
  eq('proposed: the same in English', say('5233_{6}', 'en') + ' (' + marked('5233', 1, 'en') + ')',
    '5 2 3 3 base six (the underlined digit is the second digit from the left, which is 2)');
  /* G18 (APP tests/unit.test.cjs:564): no digit 3 to 9 and no two-digit number once maths is text */
  const g18 = (s) => !/[3-9]|\d\d/.test(s);
  eq('G18: b-words pass, a numeral fails', [g18('dalam asas b, satu kumpulan ialah b, bukan sepuluh'), g18('2150_{5}'), g18('1 0 1 1 asas dua')], [true, false, true]);
  /* G13: an unknown command loses its backslash (APP js/core/tex.js:58), so the render test (unit.test.cjs:72) cannot see it */
  const visible = '5' + '\\underline'.slice(1) + '2' + '33';
  eq('today: \\underline renders as a word', visible, '5underline233');
  eq('...and passes the render test', /\\[a-zA-Z]/.test(visible), false);
  /* G24: CT.leaks drops powers but not subscripts (APP js/core/items.js:202-220) */
  function leaks(text, x, dropSubs) {
    let s = text.replace(/\^\{[^}]*\}|\^[0-9]/g, ' ');
    if (dropSubs) s = s.replace(/_\{[^}]*\}|_[0-9a-z]/g, ' ');
    return new RegExp('(^|[^0-9.\\u2212-])' + x + '([^0-9.]|$)').test(s);
  }
  const L3 = [['$1011_{2}$ dalam asas sepuluh', 2], ['Tukar $44_{10}$ kepada asas 2.', 10], ['Tukar $1011_{2}$ kepada asas sepuluh.', 11]];
  eq('today: leaks', L3.map((x) => leaks(x[0], x[1], false)), [true, true, false]);
  eq('proposed: leaks with subscripts dropped', L3.map((x) => leaks(x[0], x[1], true)), [false, false, false]);
  /* the parabola's name today: APP js/core/fig.js:138 */
  const figName = (a, b, c) => 'Graf y = ' + a + 'x² + ' + b + 'x + ' + c;
  eq('today: the figure name', figName(1, -4, 3), 'Graf y = 1x² + -4x + 3');
  eq('today: the name of a figure that is not a parabola', figName(undefined, undefined, undefined), 'Graf y = undefinedx² + undefinedx + undefined');

  /* ================= 7. Figures (section 7.5) ================= */
  lineHas('src/figs/figs_t4b02.py', 25, 'NW, LO = 340, 14');
  lineHas('src/figs/figs_t4b02.py', 9, '640 px wide');
  lineHas('src/figs/figs_t4b02.py', 9, '13 px or more');
  const page = read('t4/bab-02/index.html').split('\n');
  const FIG = { collect: '23 biji guli', blocks: 'Blok asas lima', placechart: 'Carta nilai tempat', ladder: 'Pembahagian berulang',
    group3: 'Penukaran daripada asas dua', carry: '2 4 3 asas lima tambah' };
  const got = {};
  for (let no = 1047; no <= 1058; no++) {
    const m = /viewBox="0 0 (\d+) (\d+)" role="img" aria-label="([^"]*)" data-al-en="([^"]*)" data-al-ms="([^"]*)"/.exec(page[no - 1]);
    ok('ARC t4/bab-02/index.html:' + no + ' holds a named figure', !!m);
    if (!m) continue;
    const name = Object.keys(FIG).filter((k) => m[3].indexOf(FIG[k]) === 0)[0];
    (got[name] = got[name] || []).push({ w: +m[1], h: +m[2], ms: m[3], en: m[4], ms2: m[5] });
  }
  const SIZES = { collect: [306, 546], blocks: [238, 440], placechart: [324, 416], ladder: [364, 420], group3: [330, 444], carry: [252, 432] };
  Object.keys(SIZES).forEach((k) => {
    const v = got[k] || [];
    eq(k + ' wide and narrow', v.map((x) => x.w + 'x' + x.h), ['640x' + SIZES[k][0], '340x' + SIZES[k][1]]);
    ok(k + ': the same name in both forms, both languages', v.length === 2 && v[0].ms === v[1].ms && v[0].en === v[1].en && v[0].ms === v[0].ms2);
  });
  eq('archive figures', Object.keys(got).length, 6);
  const nm = (k, lang) => (got[k] || [{}])[0][lang] || '';
  /* the numbers in the names, recomputed */
  eq('placechart 2304 base five', [[3, 2, 1, 0].map((p) => Math.pow(5, p)), [2, 3, 0, 4].map((d, i) => d * Math.pow(5, 3 - i)), fromB('2304', 5)], [[125, 25, 5, 1], [250, 75, 0, 4], 329]);
  ok('placechart name reads 2 3 0 4 asas lima and 329', nm('placechart', 'ms').indexOf(sayNumeral('2304', '5', 'ms')) >= 0 && nm('placechart', 'en').indexOf(sayNumeral('2304', '5', 'en')) >= 0 && nm('placechart', 'ms').indexOf('329') >= 0);
  const q = [], r = []; for (let v = 45; v > 0; v = Math.floor(v / 2)) { r.push(v % 2); q.push(Math.floor(v / 2)); }
  eq('ladder 45 by 2', [q, r, r.slice().reverse().join('')], [[22, 11, 5, 2, 1, 0], [1, 0, 1, 1, 0, 1], '101101']);
  ok('ladder names end as quoted', nm('ladder', 'ms').indexOf('memberi 1 0 1 1 0 1 asas dua') >= 0 && nm('ladder', 'en').indexOf('give 1 0 1 1 0 1 base two') >= 0);
  ok('carry name as quoted', nm('carry', 'ms').indexOf('Maka hasil tambahnya ialah 4 3 0 asas lima') >= 0 && (nm('carry', 'ms').match(/kumpul semula 1/g) || []).length === 2);
  ok('ladder name reads 1 0 1 1 0 1 asas dua', nm('ladder', 'ms').indexOf(sayNumeral('101101', '2', 'ms')) >= 0 && nm('ladder', 'en').indexOf(sayNumeral('101101', '2', 'en')) >= 0);
  const grp = (s, k) => { const p = (k - s.length % k) % k, t = '0'.repeat(p) + s, g = []; for (let i = 0; i < t.length; i += k) g.push(fromB(t.slice(i, i + k), 2)); return [g.join(''), p]; };
  eq('group3', [grp('101101', 3), grp('1101011', 3)], [['55', 0], ['153', 2]]);
  ok('group3 name reads 5 5 asas lapan and 1 5 3 asas lapan', nm('group3', 'ms').indexOf(sayNumeral('55', '8', 'ms')) >= 0 && nm('group3', 'ms').indexOf(sayNumeral('153', '8', 'ms')) >= 0);
  const col = (A, B, b) => { let c = 0, out = '', sums = []; for (let p = 0; p < Math.max(A.length, B.length); p++) { const t = (+A[A.length - 1 - p] || 0) + (+B[B.length - 1 - p] || 0) + c; sums.push(t); out = (t % b) + out; c = t >= b ? 1 : 0; } return [c ? '1' + out : out, sums]; };
  eq('carry 243 + 132 in base five', col('243', '132', 5), ['430', [5, 8, 4]]);
  ok('carry name reads 4 3 0 asas lima and "kumpul semula 1"', nm('carry', 'ms').indexOf(sayNumeral('430', '5', 'ms')) >= 0 && nm('carry', 'ms').indexOf('kumpul semula 1') >= 0);
  eq('collect 23', [Math.floor(23 / 10), 23 % 10, Math.floor(23 / 5), 23 % 5], [2, 3, 4, 3]);
  ok('collect name reads 4 3 asas lima', nm('collect', 'ms').indexOf(sayNumeral('43', '5', 'ms')) >= 0);
  /* the players' sizes: APP fig.js:81 (320x240, 12.5), kelas.js:338 (420x300, 15), cetak.js:69 and :76 (260, h = 0.7 w) */
  eq('players: print figure height', Math.round(260 * 0.7), 182);
  /* text size at the players' containers: Murid 360 px (APP css/app.css:72), print 62 mm (css/cetak.css:25) */
  const px = (units, w, box) => +(units * box / w).toFixed(1);
  eq('Murid: narrow 14 units at 360 px, wide 13 at 360 px', [px(14, 340, 360), px(13, 640, 360)], [14.8, 7.3]);
  eq('archive: narrow 14 units in a 330 px column (figs_t4b02.py:12)', px(14, 340, 330), 13.6);
  const pt = (units, w) => +(units * 62 / w / 0.3528).toFixed(1);
  eq('print at 62 mm: narrow, wide, t4b01 parabola (pt)', [pt(14, 340), pt(13, 640), pt(12.5, 260)], [7.2, 3.6, 8.4]);
  eq('print at 62 mm: narrow heights (mm)', Object.keys(SIZES).map((k) => Math.round(SIZES[k][1] * 62 / 340)), [100, 80, 76, 77, 81, 79]);

  /* ================= result ================= */
  if (fails.length) { fails.forEach((f) => console.log('§7: FAIL ' + f)); console.log('§7: ' + fails.length + ' of ' + n + ' checks failed'); process.exitCode = 1; }
  else console.log('§7: ALL OK (' + n + ' checks)');
})();

(function () {
  /* ---------- part §8, 11, 12: §8, §11 and §12 ---------- */
  /* The numbers of §8 (review checklist), §11 (licence and records) and §12 (sources) of BRIEF_T4B02.md.
     Every number those sections state is recomputed here, and every quoted archive line is read back at the line
     the brief cites. Conversions use JavaScript's own parseInt(s, b) and Number.prototype.toString(b), never the
     archive's helpers. Players' rules are re-implemented with their APP line in a comment (APP is not on the
     archive branch); each re-implementation was checked once against the APP file at main 1819cbd. */
  const path = require('path');
  const fs = require('fs');
  const ARC = process.env.ARC_DIR || path.resolve(__dirname, '..', '..');
  const fails = [];
  let n = 0;
  function ok(label, condition, got) {
    n++;
    if (!condition) fails.push(label + (got === undefined ? '' : ' (got ' + JSON.stringify(got) + ')'));
  }
  const cache = {};
  function lines(rel) {
    if (!cache[rel]) cache[rel] = arcRead(ARC, rel).split('\n');
    return cache[rel];
  }
  function at(rel, from, to) { return lines(rel).slice(from - 1, (to || from)).join('\n'); }
  function has(rel, from, to, text) { ok(rel + ':' + from + (to && to !== from ? '-' + to : '') + ' holds "' + text + '"', at(rel, from, to).indexOf(text) >= 0); }
  const B = (v, b) => v.toString(b);            /* base-ten value -> numeral */
  const V = (s, b) => parseInt(s, b);           /* numeral -> base-ten value */
  const DEC = 'DECISIONS.md', AIU = 'AI_USAGE.md', LIC = 'LICENSE.md', RDM = 'README.md';
  const CON = 'src/tools/content_t4b02.py', GEN = 'shared/generators/t4b02.js', DECK = 'src/tools/deck_t4b02.py';

  /* ---- §8 intro: the review tally and its classes ---- */
  has(DEC, 47, 47, '89 findings');
  has(DEC, 47, 47, '84 were fixed, 2 rejected');
  has(DEC, 47, 47, '1 kept by decision');
  has(DEC, 47, 47, '2 fixed in part');
  ok('84 + 2 + 1 + 2 = 89', 84 + 2 + 1 + 2 === 89);
  ok('classes 43 + 23 + 16 + 7 = 89', 43 + 23 + 16 + 7 === 89);
  ok('content classes 43 + 23 = 66', 43 + 23 === 66);
  has(DEC, 55, 55, 'about 65 minutes');
  has(AIU, 25, 25, 'the author has not yet read the findings or the fixes');
  has(DEC, 95, 96, 'not checked against PRPM');

  /* ---- 8.1 mathematics ---- */
  has(CON, 345, 345, 'A smaller base never needs fewer digits, and often needs more: 23 takes five digits in base two');
  ok('23 takes five digits in base two', B(23, 2).length === 5, B(23, 2));
  ok('23 takes two digits in bases five, eight and ten', [5, 8, 10].every((b) => B(23, b).length === 2));
  let never = true, often = false;
  for (let v = 1; v <= 5000; v++) for (let b = 2; b <= 10; b++) for (let c = b + 1; c <= 10; c++) {
    if (B(v, b).length < B(v, c).length) never = false;
    if (B(v, b).length > B(v, c).length) often = true;
  }
  ok('a smaller base never needs fewer digits (n <= 5000, bases 2 to 10)', never);
  ok('a smaller base often needs more digits', often);
  has(CON, 447, 447, 'only when one base is a power of the other');
  const isPow = (x, y) => { for (let p = y; p <= x; p *= y) if (p === x) return true; return false; };
  ok('neither of 4 and 8 is a power of the other', !isPow(8, 4) && !isPow(4, 8));
  ok('yet both are powers of 2, so a shortcut exists', isPow(4, 2) && isPow(8, 2));
  has(CON, 457, 457, 'each group gives 4 + 0 + 1 = 5');
  ok('4 + 0 + 1 = 5 = 101 in base two', 4 + 0 + 1 === 5 && V('101', 2) === 5);
  has(CON, 464, 464, '5 is written 101 and 3 is written 011');
  ok('3 is 011 in a group of three', B(3, 2).padStart(3, '0') === '011');
  has(CON, 453, 453, 'write zeros in front of it');
  has(CON, 464, 464, 'Only the zeros at the very front');
  has(CON, 720, 720, 'worth from 0 to');
  ok('111 in base two = 7', V('111', 2) === 7);
  has(CON, 481, 481, 'not ten');
  has(CON, 482, 482, 'bukan sepuluh');
  has(CON, 508, 508, 'not twelve');
  has(CON, 509, 509, 'bukan dua belas');
  ok('10 in base five = 5', V('10', 5) === 5);
  ok('12 in base five = 7', V('12', 5) === 7);
  has(CON, 337, 337, 'Five itself is written');
  ok('10 in base b = b for b = 2 to 10', [2, 3, 4, 5, 6, 7, 8, 9, 10].every((b) => V('10', b) === b));
  has(CON, 508, 508, 'Across a 0, the 0 becomes 5 and then 4 in base five, not 9');
  ok('across a 0 in base five: 100 - 1 = 44 (the 0 becomes 4)', B(V('100', 5) - 1, 5) === '44');
  ok('across a 0 in base ten: 100 - 1 = 99 (the 0 becomes 9)', 100 - 1 === 99);
  has(CON, 535, 535, "N('213', n)");
  has(CON, 538, 538, 'is rejected');
  has(CON, 539, 539, 'tidak diterima');
  ok('213 in base 5 = 58', V('213', 5) === 58);
  const q1 = (x) => 2 * x * x + x - 55;
  ok('2n^2 + n + 3 = 58 is 2n^2 + n - 55 = 0', [0, 1, 2, 7].every((x) => 2 * x * x + x + 3 - 58 === q1(x)));
  ok('(2n + 11)(n - 5) = 2n^2 + n - 55', [-3, 0, 1, 4, 9].every((x) => (2 * x + 11) * (x - 5) === q1(x)));
  ok('roots 5 and -11/2', q1(5) === 0 && q1(-11 / 2) === 0);
  ok('n = 5 is a whole number greater than every digit of 213', 5 > 3);
  has(GEN, 539, 539, 'Divide both sides by');
  ok('821 in base 9 = 667', V('821', 9) === 667 && 8 * 81 + 2 * 9 + 1 === 667);
  const q2 = (x) => 8 * x * x + 2 * x - 666;
  ok('8n^2 + 2n + 1 = 667 is 8n^2 + 2n - 666 = 0', [0, 3, 9].every((x) => 8 * x * x + 2 * x + 1 - 667 === q2(x)));
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  ok('common factor of 8, 2 and 666 is 2', gcd(gcd(8, 2), 666) === 2);
  ok('(n - 9)(4n + 37) = 4n^2 + n - 333 = half of 8n^2 + 2n - 666', [-5, 0, 2, 9, 11].every((x) => (x - 9) * (4 * x + 37) === 4 * x * x + x - 333 && q2(x) === 2 * (4 * x * x + x - 333)));
  ok('n = 9, the other root -37/4 is not a base, and 9 > 8', q2(9) === 0 && q2(-37 / 4) === 0 && 9 > 8);
  has(CON, 447, 447, "N('11200', 4)");
  has(CON, 447, 447, "N('3112', 4)");
  ok('352 in base 6 = 140', V('352', 6) === 140 && 3 * 36 + 5 * 6 + 2 === 140);
  ok('140 = 2030 in base 4', B(140, 4) === '2030');
  ok('352 divided as a base-ten number gives 11200 in base 4', B(352, 4) === '11200');
  const byDigit = '352'.split('').map((d) => B(+d, 4)).join('');
  ok('digit by digit gives 3112 in base 4 = 214', byDigit === '3112' && V('3112', 4) === 214, byDigit);
  ok('both wrong answers differ from 2030', '11200' !== '2030' && '3112' !== '2030');
  has(CON, 469, 469, "{N('35', 8)} → 011 · 101 → {N('11101', 2)}");
  const tri = '35'.split('').map((d) => B(+d, 2).padStart(3, '0'));
  ok('35 in base 8 -> 011 · 101', tri.join(' ') === '011 101', tri);
  const bin = tri.join('').replace(/^0+/, '');
  ok('-> 11101 in base two', bin === '11101');
  const pad = bin.length % 2 ? '0' + bin : bin;
  const pairs = pad.match(/../g);
  ok('-> 01 · 11 · 01', pairs.join(' ') === '01 11 01', pairs);
  ok('-> 131 in base 4, all equal to 29', pairs.map((p) => V(p, 2)).join('') === '131' && V('35', 8) === 29 && V('11101', 2) === 29 && V('131', 4) === 29);
  ok('the glossary runs from line 762 to line 778', /^GLOSSARY = \[/.test(at(CON, 761)) && /^\]/.test(at(CON, 779)) && at(CON, 762).indexOf('base ten') >= 0);
  has(CON, 771, 771, "N('2304', 5)");
  ok('2304 in base 5 = 2 x 5^3 + 3 x 5^2 + 0 x 5^1 + 4 x 5^0 = 329', 2 * 125 + 3 * 25 + 0 * 5 + 4 * 1 === V('2304', 5) && V('2304', 5) === 329);
  has(CON, 778, 778, 'regroup · mengumpul semula');

  /* ---- 8.2 numbers chosen so that the usual wrong method gives a wrong answer ---- */
  const rems = (v, b) => { const r = []; while (v > 0) { r.push(v % b); v = Math.floor(v / b); } return r; };   /* first division first */
  const downward = (v, b) => rems(v, b).join('').replace(/^0+/, '');                                            /* read from the top down */
  ok('45 = 101101 in base two, a palindrome', B(45, 2) === '101101' && B(45, 2) === B(45, 2).split('').reverse().join(''));
  ok('the palindrome survives reading downward', downward(45, 2) === B(45, 2));
  ok('44 = 101100 in base two', B(44, 2) === '101100');
  ok('44 read downward gives 1101 = 13', downward(44, 2) === '1101' && V('1101', 2) === 13);
  ok('1011100 in base two = 134 in base 8', B(V('1011100', 2), 8) === '134');
  const fromLeft = (s) => s.match(/.{1,3}/g).map((g) => V(g, 2)).join('');                                    /* groups of three from the left */
  ok('1011100 grouped from the left gives 560 in base 8 = 368', fromLeft('1011100') === '560' && V('560', 8) === 368);
  has(DEC, 52, 52, '44 → 101100₂ (read downward it gives 1101₂ = 13)');
  has(DEC, 52, 52, '1011100₂ → 134₈ (grouped from the left it gives 560₈ = 368)');
  has(DEC, 52, 52, 'The first draft used palindromes');
  /* F.enough, re-implemented from APP content/lib/familylib.js:88-92: three distractor texts distinct from the key
     and from each other. A palindromic key makes the m11 text equal to the key's, so it does not count. */
  const enough = (key, ds) => { const seen = {}; let c = 0; seen[key] = 1; ds.forEach((d) => { if (!seen[d]) { seen[d] = 1; c++; } }); return c >= 3; };
  const mcq = (key, ds) => { const seen = {}, pool = []; seen[key] = 1; ds.forEach((d) => { if (!seen[d]) { seen[d] = 1; pool.push(d); } }); return pool.slice(0, 3); };   /* APP familylib.js:129-139 */
  const key = '101101', m11 = downward(45, 2);
  ok('with three distractors a palindromic key fails F.enough (f05 redraws)', enough(key, [m11, '10110', '1111']) === false);
  ok('with more than three it passes, and m11 is not among the options', enough(key, [m11, '10110', '1111', '55']) === true && mcq(key, [m11, '10110', '1111', '55']).indexOf(m11) < 0);
  has(CON, 641, 641, "{N('272', 8)}");
  has(CON, 633, 633, "Grouping from the left (101 · 110 · 10) would give {N('562', 8)}&nbsp;=&nbsp;370");
  ok('10111010 in base two = 186 = 272 in base 8', V('10111010', 2) === 186 && B(186, 8) === '272');
  ok('10111010 grouped from the left gives 562 in base 8 = 370', fromLeft('10111010') === '562' && V('562', 8) === 370);
  has(DECK, 362, 362, '1022 base 3 = 55 base 6 = 35, 100100 base 2 = 36');
  ok('1022 in base 3 = 35 and 55 in base 6 = 35', V('1022', 3) === 35 && V('55', 6) === 35);
  ok('100100 in base two = 36', V('100100', 2) === 36);
  has(GEN, 196, 196, '3000₆: the digit value would be the value of the number');
  ok('3000 in base 6: the digit value of 3 is the number value', 3 * Math.pow(6, 3) === V('3000', 6));
  has(GEN, 413, 413, 'A === B');
  has(GEN, 415, 416, 'neither answer is one of the four numbers of the question or a number that a hint prints');
  has(GEN, 46, 46, 'the generators draw again');

  /* ---- 8.3 hints and give-aways ---- */
  const K = require(path.join(ARC, 'shared/generators/core.js'));
  const G = require(path.join(ARC, 'shared/generators/t4b02.js'));
  const b1 = G.specs.b1;
  ok('B1 has three answer fields', b1.fields.length === 3, b1.fields.length);
  let draws = 0, told = 0;
  for (let seed = 1; seed <= 3000; seed++) {
    const P = b1.gen(K.rng(seed)), pv = Math.pow(P.b, P.u);
    const h = String(b1.hints[1](P)).replace(/<[^>]*>/g, '');
    draws++;
    if (new RegExp('= ' + pv + '(?![0-9])').test(h)) told++;
  }
  ok('B1 hint 2 states the place value in every draw (3000 seeds)', told === draws, told + '/' + draws);
  has(GEN, 216, 216, 'pv = mth(bp(P.b, P.u) + " = " + pow(P.b, P.u))');
  has(GEN, 514, 514, 'factorise');
  has(GEN, 365, 365, 'var pad = toB(fromB(P.s, b5from(P)), 2).length % 2 === 1');
  has(GEN, 441, 441, 'past the 0s on the left');
  has(CON, 601, 601, 'XSTEP(1');
  has(CON, 604, 604, '(("Digit", "Digit"), "3", "0", "2", "1")');
  has(CON, 608, 608, '3 × 64 = 192');
  ok('3021 in base 4: place value of 3 is 4^3 = 64, digit value 3 x 64 = 192, value 201', Math.pow(4, 3) === 64 && 3 * 64 === 192 && V('3021', 4) === 201);
  has(CON, 736, 736, "So {N('52', 10)}&nbsp;=&nbsp;{N('013', 4)} = {N('13', 4)}.");
  has(CON, 737, 737, 'Line 4. The remainders were read from the top down.');
  ok('52 = 310 in base 4; read downward 013 = 13 in base 4 = 7', B(52, 4) === '310' && rems(52, 4).join('') === '013' && V('13', 4) === 7);
  has(GEN, 187, 188, 'counted from the left so that the words');

  /* ---- 8.4 distractors ---- */
  has(DEC, 53, 53, 'four options, A to D, each wrong option a named mistake');
  has(DEC, 53, 53, 'SPM Paper 1 has four options');
  has(CON, 258, 259, '[("a", "8", "8"), ("b", "100", "100"), ("c", "800", "800")], "c"');
  ok('the 8 of 52 806 is in the hundreds place: 8 x 100 = 800', Math.floor(52806 / 100) % 10 === 8 && 8 * 100 === 800);
  has(CON, 392, 392, '[("a", "3", "3"), ("b", "75", "75"), ("c", "25", "25")], "b"');
  ok('the 3 of 2304 in base 5 is in the 5^2 = 25 place: 3 x 25 = 75', '2304'.charAt(1) === '3' && Math.pow(5, 2) === 25 && 3 * 25 === 75);
  has(CON, 714, 715, '"d"');
  ok('50 = 110010 in base two', B(50, 2) === '110010');
  ok('read downward: 10011 = 19', downward(50, 2) === '10011' && V('10011', 2) === 19);
  const remainders50 = rems(50, 2);
  ok('last division left out: 10010 = 18', remainders50.slice(0, -1).reverse().join('') === '10010' && V('10010', 2) === 18);
  ok('zeros left out: 111 = 7', B(50, 2).replace(/0/g, '') === '111' && V('111', 2) === 7);
  has(CON, 716, 716, 'leaves out the last division');
  const a6 = [['1101', 2], ['22', 5], ['32', 4], ['120', 3]];
  ok('1101_2 = 13, 22_5 = 12, 32_4 = 14, 120_3 = 15', a6.map(([s, b]) => V(s, b)).join(',') === '13,12,14,15');
  ok('the largest, 120_3, has neither the most digits, the largest base nor the largest first digit', '120'.length < '1101'.length && 3 < 5 && 1 < 3);
  has(CON, 728, 728, 'No quick rule gives the answer');

  /* ---- 8.5 Paper 2 marks ---- */
  const sch = at(CON, 617, 618), marks = (sch.match(/"[PKN]\d"/g) || []);
  ok('Example 1 scheme: P1, K1, N1, K1, N1', marks.map((m) => m.slice(1, 3)).join(' ') === 'P1 K1 N1 K1 N1', marks);
  ok('Example 1 scheme: 5 marks', marks.reduce((t, m) => t + Number(m.charAt(2)), 0) === 5);
  has(CON, 617, 617, '"(a) 4<sup>3</sup> or 64"');

  /* ---- 8.6 Malay ---- */
  has(DEC, 98, 98, '| English | Malay used | Note |');
  has(DEC, 104, 104, 'mengumpul semula; "1 dikumpul semula"');
  has(CON, 778, 778, 'membawa 1');
  has(CON, 778, 778, 'mengambil 1');
  has(CON, 380, 380, 'hasil darab');
  has(CON, 386, 386, 'didarab dengan nilai tempatnya');
  has(CON, 771, 771, 'didarab dengan nilai tempatnya');
  has(CON, 656, 656, '1 dikumpul semula dalam empat lajur berturut-turut');
  const sum = V('1011', 2) + V('111', 2);
  let carry = 0, run = 0, best = 0;
  for (let i = 0; i < 5; i++) { const t = (V('1011', 2) >> i & 1) + (V('111', 2) >> i & 1) + carry; carry = t >= 2 ? 1 : 0; run = carry ? run + 1 : 0; best = Math.max(best, run); }
  ok('1011 + 111 = 10010 in base two, a 1 regrouped in four columns in a row', B(sum, 2) === '10010' && best === 4, best);
  has(CON, 656, 656, '"1011", "+", "111", "10010", 2');
  has(CON, 676, 676, 'belum dibungkus');
  has(CON, 676, 676, 'Berapakah bilangan');
  has(CON, 654, 654, 'lajur demi lajur');
  has(GEN, 579, 579, 'sekarang');
  has(CON, 717, 717, 'diperoleh dengan membaca baki dari atas ke bawah');
  has(CON, 435, 435, 'hasil bahagi menjadi 0');
  has(DEC, 111, 111, '"empat tiga asas lima"');
  has(CON, 349, 349, 'tidak dibaca “empat puluh tiga”');
  ok('43 in base five is read digit by digit: 4 3', '43'.split('').join(' ') === '4 3');
  has(DEC, 65, 65, '*anda*');
  has(GEN, 518, 518, ' anda, hitung');
  has(CON, 747, 747, 'Pilih asas 3');
  has('src/labs/bases.html', 251, 251, 'Tukar kepada asas');

  /* ---- 8.7 accessibility of numerals ---- */
  has(GEN, 176, 176, ', dalam asas ');
  /* keypad cap, re-implemented from APP js/core/widgets.js:118: a digit key does nothing once the slot holds 6 digits */
  const CAP = 6, typeDigits = (s) => s.split('').reduce((cur, d) => (cur.replace(/[^0-9]/g, '').length >= CAP ? cur : cur + d), '');
  ok('the keypad keeps 6 digits', typeDigits('1000000') === '100000');
  ok('111111 in base two = 63, the largest base-two numeral of 6 digits', V('111111', 2) === 63 && B(64, 2).length === 7 && B(63, 2).length === 6);
  ok('6^2 = 36', Math.pow(6, 2) === 36);
  ok('1011 is a base-two numeral', /^[01]+$/.test('1011'));

  /* ---- 8.8 figures ---- */
  has('src/figs/figs_t4b02.py', 5, 5, 'Original drawings made from the mathematics');
  has('src/figs/figs_t4b02.py', 13, 14, 'read digit by digit with its base in words');
  has('src/figs/figs_t4b02.py', 44, 44, 'say("43", 5) -> ("4 3 base five", "4 3 asas lima")');
  has(CON, 312, 312, 'is crossed out; the small figure above it is the value of its column after regrouping');

  /* ---- 8.9 TP and marks ---- */
  has(DEC, 54, 54, 'B1 TP2, B2–B6 TP3, B7 TP4, B8 TP5');
  const tps = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'].map((k) => G.specs[k].tp);
  ok('generator TP levels are 2, 3, 3, 3, 3, 3, 4, 5', tps.join(',') === '2,3,3,3,3,3,4,5', tps);
  has('src/tools/sitelib.py', 118, 118, '(cadangan, belum disahkan)');
  has('src/tools/sitelib.py', 118, 118, '(suggested, unverified)');
  has(CON, 564, 564, '{TP(6)} Take a two-digit numeral in base 5');
  let mult = true;
  for (let a = 1; a <= 4; a++) for (let c = 1; c <= 4; c++) if (a !== c && Math.abs((5 * a + c) - (5 * c + a)) % 4) mult = false;
  ok('a two-digit base-five numeral minus its reverse is a multiple of 4', mult);
  ok('4 = b - 1 for base five', 5 - 1 === 4);

  /* ---- 8.10, 8.11 and §11: licence, holder line, rules ---- */
  has(CON, 5, 7, 'No sentence, worked example, exercise, answer or figure is copied from a');
  has(DEC, 34, 34, 'The AI model is named in the commit trailers only');
  has('src/tests/test_generators.js', 10, 10, 'neither the question nor a hint may show an answer');
  has('src/tests/test_generators.js', 9, 10, 'the base it names in');
  has(LIC, 3, 3, '2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia');
  has(GEN, 2, 2, 'Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia');
  has(CON, 2, 2, 'Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia');
  has(DEC, 14, 14, 'Copyright Act 1987 s.26(2)');
  has(DEC, 14, 14, 'course of employment');
  has(LIC, 18, 18, '"JEJAK Matematik, Ahmad Razin Zainal Abidin, Universiti Teknologi Malaysia"');
  has(LIC, 12, 12, 'the questions their generators produce');
  has(LIC, 45, 47, 'the generators');
  has(GEN, 1, 1, 'SPDX-License-Identifier: MIT');
  has('shared/course.js', 390, 390, 'function readField');
  has(LIC, 34, 36, 'scope and sequence only');
  has(LIC, 37, 38, 'No question is taken from an SPM paper or a trial paper');
  has(LIC, 39, 41, '"unverified"');
  has(LIC, 62, 64, 'have not yet been checked by an experienced SPM teacher');
  has(DEC, 16, 16, 'nothing');
  has(DEC, 17, 17, 'textbook');
  has(DEC, 18, 18, 'SPM teacher');
  has(DEC, 56, 56, '<meta name="robots" content="noindex">');
  has(RDM, 10, 10, 'noindex');
  has(DEC, 61, 61, '23 Dec 2026');
  has(RDM, 71, 71, 'node src/tests/test_generators.js');
  has(RDM, 75, 75, 'node src/tests/check_pages.cjs');
  has(RDM, 43, 43, 'src/tools/build.sh --pages');
  has(RDM, 48, 48, 'Playwright');
  has(CON, 12, 12, 'SK 2.1, SP 2.1.1 to 2.1.4');
  has(AIU, 28, 28, 'the official text not reached');
  has(AIU, 23, 23, 'the textbook was not open and nothing was copied from it');
  has(AIU, 33, 33, 'The textbook PDFs were not uploaded');

  if (fails.length) {
    fails.forEach((f) => console.log('§8, 11, 12: FAIL ' + f));
    process.exitCode = 1;
  } else {
    console.log('§8, 11, 12: ALL OK (' + n + ' checks)');
  }
})();

(function () {
  /* ---------- part §9, 10, A: §9, §10 and Appendix A ---------- */
  /* The numbers stated in §9, §10 and Appendix A of BRIEF_T4B02.md, checked against the archive.
     Run from matematik/ (or with ARC_DIR set to it). Node built-ins only. Archive files are read at the
     commit the brief cites (1dbbf01) when git can show it, else from the working tree; the review's
     "before" state is read from the parent of the fix commit (958ab72^). */
  const path = require('path');
  const ARC = process.env.ARC_DIR || path.resolve(__dirname, '..', '..');
  const fs = require('fs');
  const cp = require('child_process');

  let checks = 0;
  const fails = [];
  function ok(label, condition, got) {
    checks++;
    if (!condition) fails.push(label + (got === undefined ? '' : ' (got ' + JSON.stringify(got) + ')'));
    return !!condition;
  }

  function gitShow(rev, rel) {
    try {
      return cp.execFileSync('git', ['-C', ARC, 'show', rev + ':./' + rel], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 });
    } catch (e) { return null; }
  }
  const cache = {};
  function src(rel) {           // the file at 1dbbf01, as lines (index 0 is line 1)
    if (!cache[rel]) cache[rel] = (gitShow('1dbbf01', rel) || fs.readFileSync(path.join(ARC, rel), 'utf8')).split('\n');
    return cache[rel];
  }
  function before(rel) {        // the file before the review's fixes, or null without git history
    const k = 'before:' + rel;
    if (!(k in cache)) { const s = gitShow('958ab72^', rel); cache[k] = s === null ? null : s.split('\n'); }
    return cache[k];
  }
  function lines(L, a, b) { return L.slice(a - 1, (b || a)).join('\n'); }

  // numerals: value of a digit string in base b (null if a digit is not less than b), and n written in base b
  function V(d, b) {
    let v = 0;
    for (const ch of String(d)) { const x = parseInt(ch, 36); if (!(x >= 0 && x < b)) return null; v = v * b + x; }
    return v;
  }
  function T(n, b) { let s = ''; do { s = (n % b).toString(36) + s; n = Math.floor(n / b); } while (n > 0); return s; }
  function remainders(n, b) { const r = []; do { r.push(n % b); n = Math.floor(n / b); } while (n > 0); return r; } // first remainder first
  function strip0(s) { return s.replace(/^0+(?=.)/, ''); }
  function carriesAdd(x, y, b) {   // columns that receive a regrouped 1, from the right
    const a = x.split('').reverse(), c = y.split('').reverse(), out = [];
    let carry = 0;
    for (let i = 0; i < Math.max(a.length, c.length); i++) {
      const s = (+(a[i] || 0)) + (+(c[i] || 0)) + carry;
      carry = s >= b ? 1 : 0;
      if (carry) out.push(i + 1);
    }
    return out;
  }
  // an MCQ or QC block of content_t4b02.py, from the line that opens it: options and key
  function item(L, id) {
    const i = L.findIndex((l) => l.indexOf('("' + id + '"') >= 0 && /\b(MCQ|QC)\(/.test(l));
    if (i < 0) return null;
    const s = L.slice(i, i + 4).join(' ');
    const opts = {};
    const re = /\("([a-d])", (?:N\("(\w+)", (\d+)\)|"([^"]*)")/g;
    let m;
    while ((m = re.exec(s)) !== null) if (!(m[1] in opts)) opts[m[1]] = m[2] ? { d: m[2], b: +m[3] } : { t: m[4] };
    const key = (/\]\s*,\s*"([a-d])"/.exec(s) || [])[1];
    return { line: i + 1, text: s, opts: opts, key: key };
  }

  const C = 'src/tools/content_t4b02.py', D = 'src/tools/deck_t4b02.py', DEC = 'DECISIONS.md', X = 'src/labs/bases.html';
  const c = src(C), dk = src(D), dec = src(DEC), lab = src(X);
  const cB = before(C), dB = before(D);
  ok('the review state (958ab72^) can be read through git', cB !== null && dB !== null);

  // ---- Appendix A lead: the review's counts (ARC DECISIONS.md:47)
  const rv = /(\d+) findings \((\d+) blocker, (\d+) major, (\d+) minor, (\d+) nit\).*?(\d+) were fixed, (\d+) rejected.*?(\d+) kept by decision.*?and (\d+) fixed in part/.exec(lines(dec, 47));
  ok('DECISIONS.md:47 states the review counts', !!rv);
  if (rv) {
    const n = rv.slice(1).map(Number);
    ok('89 findings', n[0] === 89, n[0]);
    ok('2 + 23 + 45 + 19 = 89 by severity', n[1] + n[2] + n[3] + n[4] === n[0], n.slice(1, 5));
    ok('84 fixed, 2 rejected, 1 kept by decision, 2 fixed in part', n[5] === 84 && n[6] === 2 && n[7] === 1 && n[8] === 2, n.slice(5));
    ok('the outcomes add up to 89', n[5] + n[6] + n[7] + n[8] === n[0]);
  }

  // ---- §9.1: the archive's Chapter 2 table has twelve rows (ARC DECISIONS.md:100-111)
  ok('DECISIONS.md:98-99 is the table head', /^\| English \| Malay used \| Note \|$/.test(dec[97]) && /^\| --- \| --- \| --- \|$/.test(dec[98]), dec[97]);
  const rows = dec.slice(99, 111).filter((l) => /^\| [^|]+ \| [^|]+ \| [^|]+ \|$/.test(l));
  ok('twelve rows at DECISIONS.md:100-111', rows.length === 12 && !/^\|/.test(dec[111] || ''), rows.length);
  ok('base five digits run from 0 to 4 ("dari 0 hingga 4", :343-344)', /dari 0 hingga 4/.test(lines(c, 343, 344)) && V('4', 5) === 4 && V('5', 5) === null);
  ok('base eight digits run from 0 to 7 (DECISIONS.md:110)', V('7', 8) === 7 && V('8', 8) === null && /dari 0 hingga 7/.test(dec[109]));
  ok('43 in base five is read "empat tiga asas lima", not "empat puluh tiga" (:349): 43_5 = 23, not 43', V('43', 5) === 23 && /empat tiga asas lima/.test(c[348]));

  // ---- §9.2: seventeen glossary definitions (:762-778); U+2011 on five lines
  ok(':761 opens GLOSSARY and :779 closes it', /^GLOSSARY = \[/.test(c[760]) && /^\]/.test(c[778]), [c[760], c[778]]);
  const gl = c.slice(761, 778).filter((l) => /^\s*\("[^"]+ · [^"]+",/.test(l));
  ok('seventeen glossary entries at :762-778', gl.length === 17, gl.length);
  const nb = [];
  c.forEach((l, i) => { if (l.indexOf('\u2011') >= 0) nb.push(i + 1); });
  ok('U+2011 on exactly five lines: 845, 848, 869, 880, 884', JSON.stringify(nb) === '[845,848,869,880,884]', nb);
  ok('those lines are in the guide (GUIDE_JS, :842-905)', /^GUIDE_JS = /.test(c[841]) && nb.every((n) => n >= 842 && n <= 905));

  // ---- §9.4 and the rules: the maths inside the quoted fixes
  ok('the second group of three base-two digits has 8 times the place value of the first (:462)', Math.pow(2, 3) / Math.pow(2, 0) === 8 && /8 kali nilai tempat/.test(c[461]));
  ok('1011_2 + 111_2 = 10010_2', V('1011', 2) + V('111', 2) === V('10010', 2) && T(V('1011', 2) + V('111', 2), 2) === '10010');
  const cr = carriesAdd('1011', '111', 2);
  ok('a 1 is regrouped in four columns in a row (:656)', cr.length === 4 && cr[3] - cr[0] === 3 && /dalam empat lajur berturut-turut/.test(c[655]), cr);
  ok('402_5 - 143_5 = 204_5, with 2 + 5 = 7 in the ones, not twelve (ARC src/tools/deck_t4b02.py:339)', V('402', 5) - V('143', 5) === V('204', 5) && 2 + 5 === 7 && 2 + 10 === 12 && /bukan sepuluh/.test(dk[338]));
  ok(':509 says "bukan sepuluh" and "bukan dua belas"', /bukan sepuluh/.test(c[508]) && /bukan dua belas/.test(c[508]));

  // ---- §10: the archive's tests draw 3000 seeds through mulberry32
  const tg = src('src/tests/test_generators.js');
  ok('test_generators.js:21 sets SEEDS = 3000', /const SEEDS = 3000\b/.test(tg[20]), tg[20]);
  ok('test_generators.js:311-312 draws s.gen(K.rng(seed)) for seed 1..SEEDS', /for \(let seed = 1; seed <= SEEDS; seed\+\+\)/.test(tg[310]) && /s\.gen\(K\.rng\(seed\)\)/.test(tg[311]));
  const core = src('shared/generators/core.js');
  ok('core.js:15 is mulberry32 (constant 0x6D2B79F5)', /function rng\(seed\)/.test(core[14]) && /0x6D2B79F5/.test(core[14]));
  const K = require(path.join(ARC, 'shared/generators/core.js'));
  const G = require(path.join(ARC, 'shared/generators/t4b02.js'));
  const r1 = K.rng(1), r2 = K.rng(1);
  ok('the same seed gives the same draws', [1, 2, 3].every(() => r1() === r2()));
  const a = JSON.stringify(G.specs.b6.gen(K.rng(42))), b = JSON.stringify(G.specs.b6.gen(K.rng(42)));
  ok('a generator draw is fixed by its seed (B6, seed 42)', a === b);
  // the keypad's six-digit cap, re-implemented from APP js/core/widgets.js:118:
  //   else if (/^[0-9]$/.test(k)) { if (cur.replace(/[^0-9]/g, '').length >= 6) return; cur += k; }
  function keypad(keys) { let cur = ''; keys.forEach((k) => { if (/^[0-9]$/.test(k)) { if (cur.replace(/[^0-9]/g, '').length >= 6) return; cur += k; } }); return cur; }
  ok('the keypad stops at six digits', keypad('1011100'.split('')) === '101110' && keypad('101100'.split('')) === '101100', keypad('1011100'.split('')));

  // ---- Appendix A, can-do list: TP of B1-B8 and the six TP lines
  const tp = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'].map((id) => G.specs[id].tp);
  ok('B1 TP2, B2-B6 TP3, B7 TP4, B8 TP5 (generators)', JSON.stringify(tp) === '[2,3,3,3,3,3,4,5]', tp);
  ok('the can-do comment says the same (:245-246)', /B1 TP2, B2 to B6 TP3, B7 TP4, B8 TP5/.test(lines(c, 245, 246)));
  const cando = c.slice(247, 253).map((l) => (/^\s*\(TP\((\d)\)/.exec(l) || [])[1]);
  ok('six can-do lines TP(1) to TP(6) at :248-253', cando.join('') === '123456', cando);
  const candoB = (() => { if (!cB) return []; const i = cB.findIndex((l) => l.indexOf('CANDO = [') === 0); return cB.slice(i + 1, i + 7); })();
  ok('the review kept TP1 and TP2 and reworded TP3 to TP6', candoB.length === 6 && [0, 1].every((k) => candoB[k].trim() === c[247 + k].trim()) && [2, 3, 4, 5].every((k) => candoB[k].trim() !== c[247 + k].trim()));

  // ---- worked examples: scheme totals 5, 4, 4, 6, each equal to the sum of its marks; B8 is worth 5
  [['x1', 596, 618, 5], ['x2', 620, 647, 4], ['x3', 649, 672, 4], ['x4', 674, 696, 6]].forEach(([x, s, e, want]) => {
    const t = lines(c, s, e), i = t.indexOf('SCHEME(');
    const body = i >= 0 ? t.slice(i) : '';
    const tot = +((/\],\s*(\d+)\)/.exec(body) || [])[1]);
    const marks = (body.match(/"[PKN]\d"/g) || []).reduce((acc, m) => acc + +m[2], 0);
    ok('archive worked example ' + x + ': scheme total ' + want, tot === want, tot);
    ok('archive worked example ' + x + ': its marks add up to the total', marks === tot, marks);
  });
  ok('B8 carries 5 marks (Q11)', G.specs.b8.marks === 5, G.specs.b8.marks);
  // x2 (b) after and before
  ok('10111010_2 = 186 = 272_8', V('10111010', 2) === 186 && T(186, 8) === '272' && /N\('10111010', 2\)/.test(c[621]) && /N\('272', 8\)/.test(lines(c, 642, 645)) && /186/.test(lines(c, 642, 645)));
  const blk = (L, x, y) => { if (!L) return ''; const i = L.findIndex((l) => l.indexOf('    ' + x + ' = (') === 0), j = L.findIndex((l) => l.indexOf('    ' + y + ' = (') === 0); return i >= 0 && j > i ? L.slice(i, j).join('\n') : ''; };
  const x2B = blk(cB, 'e2', 'e3'), x2 = blk(c, 'e2', 'e3');
  ok('archive worked example x2 is :620-648', x2 === lines(c, 620, 648));
  ok('was 1101011_2 = 107 = 153_8', V('1101011', 2) === 107 && T(107, 8) === '153' && x2B.indexOf("N('1101011', 2)") >= 0 && x2B.indexOf("N('153', 8)") >= 0 && x2.indexOf("N('1101011', 2)") < 0);
  ok('87 = 10020_3 (x2 a)', T(87, 3) === '10020');
  ok('413_6 - 255_6 = 114_6 (x3 b)', V('413', 6) - V('255', 6) === V('114', 6));
  ok('2305_6 = 545, + 105 = 650 = 3002_6 = 2305_6 + 253_6 (x4)', V('2305', 6) === 545 && T(650, 6) === '3002' && V('253', 6) === 105);

  // ---- notes
  ok('10_5 = 5 ("Lima sendiri ditulis sebagai 10_5", :338)', V('10', 5) === 5 && /Lima sendiri ditulis sebagai \{N\('10', 5\)\}/.test(c[337]));
  let never = true;
  for (let n = 1; n <= 5000 && never; n++) for (let p = 2; p < 10; p++) if (T(n, p).length < T(n, p + 1).length) { never = false; break; }
  ok('a smaller base never needs fewer digits (n = 1..5000, bases 2..10)', never);
  let same = 0;
  for (let n = 1; n <= 5000; n++) if (T(n, 2).length === T(n, 3).length) same++;
  ok('but it does not always need more: some numbers take as many digits in base two as in base three', same > 0, same);
  const pv = [[376, '7', 7], [377, '9', 9]];
  pv.forEach(([ln, s, p]) => ok('the place-value row of base ' + s + ' is ' + [4, 3, 2, 1, 0].map((e) => Math.pow(p, e)).join(', ') + ' (:' + ln + ')',
    lines(c, 376, 377).indexOf('("' + s + '", ' + [4, 3, 2, 1, 0].map((e) => '"' + Math.pow(p, e) + '"').join(', ') + ')') >= 0));
  const q2 = item(c, 'q2'), q2B = cB && item(cB, 'q2');
  ok('q2: the 3 of 2304_5 stands at 5^2 = 25, digit value 75 (key b)', q2 && q2.opts.b.t === '75' && q2.key === 'b' && 3 * Math.pow(5, 2) === 75, q2 && q2.opts);
  ok("q2: option 15 became 25", q2 && q2.opts.c.t === '25' && q2B && q2B.opts.c.t === '15', [q2 && q2.opts.c, q2B && q2B.opts.c]);
  ok('352_6 = 140, but 352 = 11200_4 (:446-448)', V('352', 6) === 140 && T(352, 4) === '11200' && V('11200', 4) === 352 && /N\('11200', 4\)/.test(lines(c, 446, 448)));
  ok('35_8 = 11101_2 = 131_4 (:469-470)', V('35', 8) === 29 && T(29, 2) === '11101' && T(29, 4) === '131' && /N\('131', 4\)/.test(lines(c, 469, 470)));
  const sol = [];
  for (let n = 4; n <= 100; n++) if (2 * n * n + n + 3 === 58) sol.push(n);
  ok('213_n = 58 gives 2n^2 + n - 55 = (2n + 11)(n - 5) = 0, so n = 5 (:535-539)', JSON.stringify(sol) === '[5]' && V('213', 5) === 58 && [5, -5.5].every((n) => 2 * n * n + n - 55 === 0) && /N\('213', n/.test(lines(c, 535, 539)), sol);
  ok('q7 is set at TP6 (:564)', /QC\("q7", f"\{TP\(6\)\}/.test(c[563]));

  // ---- Part A, Part C, Recall
  const A = {}, AB = {};
  ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'].forEach((id) => { A[id] = item(c, id); AB[id] = cB && item(cB, id); });
  ok('every Part A item now has four options', Object.keys(A).every((id) => A[id] && Object.keys(A[id].opts).length === 4), Object.keys(A).map((id) => A[id] && Object.keys(A[id].opts).length));
  ok('every Part A item had three before the review', Object.keys(AB).every((id) => AB[id] && Object.keys(AB[id].opts).length === 3), Object.keys(AB).map((id) => AB[id] && Object.keys(AB[id].opts).length));
  ok('a1: 1203_4 became 1000_4, and 10_4 was added', AB.a1 && AB.a1.opts.b.d === '1203' && A.a1.opts.b.d === '1000' && A.a1.opts.d.d === '10');
  ok('a1: exactly one option is not a number in base 4, the key', A.a1 && Object.keys(A.a1.opts).filter((k) => V(A.a1.opts[k].d, 4) === null).join('') === A.a1.key, A.a1 && A.a1.key);
  ok('a2: the fourth option is 6, the digit alone', A.a2 && A.a2.opts.d.t === '6' && /N\('3620', 7\)/.test(A.a2.text));
  ok('a3: 45 became 50', AB.a3 && /N\('45', 10\)/.test(AB.a3.text) && /N\('50', 10\)/.test(A.a3.text));
  ok('a3: 45 = 101101_2 reads the same both ways', T(45, 2) === '101101' && T(45, 2) === T(45, 2).split('').reverse().join(''));
  const down50 = strip0(remainders(50, 2).join(''));
  ok('a3: 50 read downward gives 10011_2 = 19, a wrong option', down50 === '10011' && V(down50, 2) === 19 && Object.keys(A.a3.opts).some((k) => A.a3.opts[k].d === '10011' && k !== A.a3.key) && A.a3.opts[A.a3.key].d === T(50, 2), down50);
  ok('a4: the fourth option is base 2 and base 4; 111_2 = 7', A.a4 && /base 2 and base 4/.test(A.a4.opts.d.t) && V('111', 2) === 7 && /dari 0 hingga \{N\('111', 2\)\}/.test(c[720]));
  const a5 = A.a5 && A.a5.opts;
  ok('a5: 4_5 + 3_5 = 12_5 is the key', a5 && a5[A.a5.key].d === T(4 + 3, 5));
  ok('a5: adding as in base ten gives 7, not a numeral of base five', a5 && Object.keys(a5).some((k) => a5[k].d === String(4 + 3)) && V('7', 5) === null);
  ok('a5: dropping the regrouped 1 gives 2_5', a5 && Object.keys(a5).some((k) => a5[k].d === String((4 + 3) % 5)));
  ok('a5: regrouping by 4 gives 13_5', a5 && Object.keys(a5).some((k) => a5[k].d === String(Math.floor(7 / 4)) + String(7 % 4)));
  const a6 = A.a6 && A.a6.opts, a6v = a6 && Object.keys(a6).map((k) => V(a6[k].d, a6[k].b));
  ok('a6: 1101_2, 22_5, 32_4, 120_3 = 13, 12, 14, 15', a6 && ['1101/2', '22/5', '32/4', '120/3'].join() === Object.keys(a6).map((k) => a6[k].d + '/' + a6[k].b).join() && JSON.stringify(a6v) === '[13,12,14,15]', a6v);
  ok('a6: the largest is 120_3 = 15, the key', a6 && a6[A.a6.key].d === '120' && Math.max.apply(null, a6v) === 15);
  ok('c1: 52 read downward gives 013_4 = 13_4 = 7, not 310_4 (:736)', remainders(52, 4).join('') === '013' && V('13', 4) === 7 && T(52, 4) === '310' && /Maka \{N\('52', 10\)\}&nbsp;=&nbsp;\{N\('013', 4\)\} = \{N\('13', 4\)\}/.test(c[735]));
  const r1n = item(c, 'r1'), r1b = cB && item(cB, 'r1');
  ok('r1: option 80 became 100', r1n && r1b && r1b.opts.b.t === '80' && r1n.opts.b.t === '100', [r1b && r1b.opts.b, r1n && r1n.opts.b]);
  ok('r1: in 52 806 the 8 has place value 100 and digit value 800', Math.floor(52806 / 100) % 10 === 8 && 8 * 100 === 800 && r1n.opts[r1n.key].t === '800');

  // ---- Explorer tasks: 44 and 1011100_2, was 45 and 101101_2 (ARC DECISIONS.md:52)
  ok('the ladder task uses 44 and the octal task 1011100_2 (:749-751)', /NX\('44'/.test(lines(c, 749, 750)) && /NX\('1011100', 2\)/.test(c[750]));
  ok('the milestones are 44 in base 2 and 1011100 to base 8 (bases.html:625, :684)', /N === 44 && n === 2/.test(lab[624]) && /GP\.s === "1011100" && GP\.t === 8/.test(lab[683]));
  const d44 = strip0(remainders(44, 2).join(''));
  ok('44 = 101100_2; read downward it gives 1101_2 = 13', T(44, 2) === '101100' && d44 === '1101' && V(d44, 2) === 13);
  const g = (s, fromLeft) => { const out = []; if (fromLeft) { for (let i = 0; i < s.length; i += 3) out.push(s.slice(i, i + 3)); } else { for (let i = s.length; i > 0; i -= 3) out.unshift(s.slice(Math.max(0, i - 3), i)); } return out.map((x) => String(V(x, 2))).join(''); };
  ok('1011100_2 = 134_8 = 92; grouped from the left it gives 560_8 = 368', g('1011100', false) === '134' && V('134', 8) === 92 && V('1011100', 2) === 92 && g('1011100', true) === '560' && V('560', 8) === 368);
  ok('before: 45 = 101101_2 = 55_8, the same read either way', T(45, 2) === '101101' && g('101101', false) === '55' && g('101101', true) === '55' && cB && /N\('45', 10\)|\{N\('45'/.test(cB.join('\n')) && cB.join('\n').indexOf("N('55', 8)") >= 0);

  // ---- slides: twelve in slides() at :198-377; the cited lines lie in slides 8, 10, 11 and 12
  const starts = {};
  dk.forEach((l, i) => { const m = /^    # (\d+) · /.exec(l); if (m && i + 1 >= 198 && i + 1 <= 377) starts[+m[1]] = i + 1; });
  ok('slides() at deck :198 holds slides 1 to 12', /^def slides\(A\):/.test(dk[197]) && Object.keys(starts).join() === '1,2,3,4,5,6,7,8,9,10,11,12', Object.keys(starts));
  const inSlide = (n, a, b) => starts[n] <= a && b < (starts[n + 1] || 378);
  ok('deck :309 is in slide 8, :339 in slide 10, :355-361 in slide 11, :372-374 in slide 12', inSlide(8, 309, 309) && inSlide(10, 339, 339) && inSlide(11, 355, 361) && inSlide(12, 372, 374), starts);

  // ---- slides 11 and 12, after and before
  ok("slide 11 now uses 213_n = 58 (deck :355)", /N\('213', n\) \+ ' = ' \+ N\('58', 10\)/.test(dk[354]));
  const s11 = [];
  for (let n = 2; n <= 100; n++) if (2 * n + 1 === 13) s11.push(n);
  ok('slide 11 before: 21_n = 13 gave 2n + 1 = 13, n = 6', JSON.stringify(s11) === '[6]' && dB && dB.join('\n').indexOf("21<sub><i>n</i></sub> = 13<sub>10</sub>") >= 0);
  const e12 = [['1022', 3], ['55', 6], ['100100', 2]].map(([d, b]) => V(d, b));
  ok('slide 12 now: 1022_3 = 35, 55_6 = 35, 100100_2 = 36; the largest is 100100_2', JSON.stringify(e12) === '[35,35,36]' && /N\("1022", 3, True\), N\("55", 6, True\), N\("100100", 2, True\)/.test(dk[372]) && /paling/.test(dk[371]), e12);
  const e12b = [['2012', 3], ['135', 6], ['111011', 2]].map(([d, b]) => V(d, b));
  ok('slide 12 before: 2012_3 = 135_6 = 111011_2 = 59, one number', JSON.stringify(e12b) === '[59,59,59]' && dB && /N\("2012", 3, True\), N\("135", 6, True\), N\("111011", 2, True\)/.test(dB.join('\n')), e12b);

  if (fails.length) { fails.forEach((f) => console.log('§9, 10, A: FAIL ' + f)); process.exitCode = 1; }
  else console.log('§9, 10, A: ALL OK (' + checks + ' checks)');
})();
