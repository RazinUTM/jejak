/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   Property tests of the exercise generators, without a browser:  node src/tests/test_generators.js
   For every chapter, every generator and 3000 seeds: the question is well formed in both languages, the key is
   finite and mathematically right (checked from the parameters, independently of the solution text), the same seed
   gives the same question, and there is enough variety. The keys of Chapter 2 (number bases) are checked against
   JavaScript's own parseInt(s, b) and Number.prototype.toString(b), never against the generators' helpers. Each
   question of Chapter 2 is also read back from its text, one language at a time: its numbers, and the base it names in
   words, must be those of the parameters and of the answer fields; neither the question nor a hint may show an answer;
   the flags of each field (base, int, pow) must say how the engine reads it.
   The seeds of three class set codes per chapter are frozen, so that a code printed on a worksheet keeps its
   numbers: if a generator must change, raise its version and re-freeze. */
"use strict";
const path = require("path"), assert = require("assert");
const K = require(path.join(__dirname, "../../shared/generators/core.js"));
const CH = {
  t4b01: require(path.join(__dirname, "../../shared/generators/t4b01.js")),
  t4b02: require(path.join(__dirname, "../../shared/generators/t4b02.js"))
};
const SEEDS = 3000, near = (x, y) => Math.abs(x - y) < 1e-9;
let fails = 0, checks = 0;
function ok(cond, msg) { checks++; if (!cond) { fails++; if (fails <= 25) console.error("FAIL", msg); } return !!cond; }

/* ---- the writing helpers ---- */
ok(K.poly(1, -1, 0) === "<i>x</i><sup>2</sup> − <i>x</i>", "poly(1,-1,0): " + K.poly(1, -1, 0));
ok(K.poly(-2, 0, 5) === "−2<i>x</i><sup>2</sup> + 5", "poly(-2,0,5): " + K.poly(-2, 0, 5));
ok(K.terms([[7, 0], [-3, 2], [4, 1]]) === "7 − 3<i>x</i><sup>2</sup> + 4<i>x</i>", "terms order");
ok(K.factor(1, -3) === "(<i>x</i> − 3)" && K.factor(2, 5) === "(2<i>x</i> + 5)", "factor");
ok(K.frac(6, 4).indexOf("<span>3</span><span>2</span>") > 0 && K.frac(-6, 3) === "−2" && K.frac(3, -4).charAt(0) === "−", "frac");
ok(K.n(-0) === "0" && K.n(-2.5) === "−2.5" && K.n(1 / 3) === "0.333", "n()");
ok(K.normCode(" 4a-1 x") === "4A1X" && K.normCode("abcdefghijklmnop").length === 10, "normCode");
{ const a = K.rng(42), b = K.rng(42); let same = true, inside = true; for (let i = 0; i < 1000; i++) { const u = a(), v = b(); if (u !== v) same = false; if (!(u >= 0 && u < 1)) inside = false; } ok(same && inside, "rng is deterministic and in [0, 1)"); }

/* ---- how the engine reads a typed answer: a copy of parseNum in shared/course.js ---- */
function parseNum(t) { var x = String(t == null ? "" : t).replace(/[−–]/g, "-").replace(/\s+/g, ""), one = /^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/;
  if (!x) return NaN; var q = x.split("/");
  if (q.length === 2 && one.test(q[0]) && /^(\d+([.,]\d*)?|[.,]\d+)$/.test(q[1])) { var d = parseFloat(q[1].replace(",", ".")); return d ? parseFloat(q[0].replace(",", ".")) / d : NaN; }
  return one.test(x) ? parseFloat(x.replace(",", ".")) : NaN; }
ok(parseNum("101 101") === 101101 && parseNum(" 2304 ") === 2304 && isNaN(parseNum("12a")) && parseNum("−3") === -3, "parseNum: a numeral is read as its digits, spaces dropped");

/* ---- well-formed HTML in both languages ---- */
const BAD = [/NaN|undefined|Infinity|null|\[object/, /\+ −|− −|− \+|\+ \+/, /(^|[^0-9.])1<i>/, /(^|[^0-9.])0<i>/, /(^|[^(])--|\+-/, /<i><\/i>/];
/* A numeral with its base: digits (one may be underlined, or the unknown digit k) and a subscript base (or the unknown
   base n), after the visually hidden word that a screen reader says ("2304 base 5"). In Chapter 2 each one is checked
   on its own (base 2 to 10, every digit below the base, no leading zero) and then masked, because the rule against "1x"
   above is about coefficients, not about the numeral 1k3₅. */
const VH = '<span class="vh"><span class="en"> base </span><span class="ms"> asas </span></span>';
const NUMERAL = /((?:\d|<u>\d<\/u>|<i>k<\/i>)+)<sub>(?:<span class="vh"><span class="en"> base <\/span><span class="ms"> asas <\/span><\/span>)?(\d+|<i>n<\/i>)<\/sub>/g;
const BLOCK = new Set(["p", "div", "table", "tr", "td", "th", "ul", "ol", "li", "h5"]);   /* none of these may open inside a <p> */
function wellFormed(h, where, ch) {
  ok(typeof h === "string" && h.length > 0, where + ": empty");
  let t = h;
  if (ch === "t4b02") t = h.replace(NUMERAL, (all, ds, base) => {
    const d = ds.replace(/<\/?u>/g, "").replace(/<i>k<\/i>/g, "k");
    if (base !== "<i>n</i>") ok(+base >= 2 && +base <= 10 && [...d].every((c) => c === "k" || +c < +base) && !(d.length > 1 && d[0] === "0"), where + ": not a numeral of base " + base + ": " + all);
    return "#";
  });
  BAD.forEach((re) => ok(!re.test(t), where + ": matches " + re + " in " + h.slice(0, 160)));
  if (ch === "t4b02") {
    ok(h.split("<sub>").length === h.split("<sub>" + VH).length, where + ": a base subscript without its hidden word: " + h.slice(0, 160));
    ok(!/opacity/.test(h), where + ": opacity (the zeros put in front of a group are drawn with the class muted)");
  }
  const st = []; let m; const re = /<(\/?)([a-z0-9]+)[^>]*?(\/?)>/g;
  while ((m = re.exec(h))) { if (m[3] === "/" || m[2] === "circle" || m[2] === "path" || m[2] === "br") continue; if (m[1]) { const t2 = st.pop(); if (t2 !== m[2]) { ok(false, where + ": </" + m[2] + "> closes <" + t2 + ">"); return; } } else { if (BLOCK.has(m[2]) && st.indexOf("p") >= 0) { ok(false, where + ": <" + m[2] + "> inside <p>"); return; } st.push(m[2]); } }
  ok(st.length === 0, where + ": unclosed " + st.join(","));
  ok((h.match(/class="en"/g) || []).length === (h.match(/class="ms"/g) || []).length, where + ": en/ms spans differ");
}

/* ---- the oracles of Chapter 2: JavaScript's own conversions ---- */
const valid = (s, b) => typeof s === "string" && /^\d+$/.test(s) && [...s].every((c) => +c < b) && parseInt(s, b).toString(b) === s;   /* parseInt alone stops at a bad digit */
const inB = (v, b) => Number(v.toString(b));          /* the key of a numeral field: the digits of v in base b, read as a base-ten integer */
const rdig = (s) => [...s].reverse().map(Number);      /* the digits from the right: the place b⁰ first */
const dsum = (v, b) => [...v.toString(b)].reduce((a, c) => a + +c, 0);
const round = (s) => /^[1-9]0+$/.test(s);              /* one digit then zeros (300₇): too easy to be an item */
const LANGS = ["en", "ms"];
const WORD = { en: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"],
  ms: ["sifar", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan", "sepuluh"] };
const ORDW = { en: ["first", "second", "third", "fourth", "fifth", "sixth", "seventh"], ms: ["pertama", "kedua", "ketiga", "keempat", "kelima", "keenam", "ketujuh"] };
/* one language of a bilingual string: each span of the other language is dropped, with everything inside it */
function inLang(h, L) {
  const open = '<span class="' + (L === "en" ? "ms" : "en") + '">'; let out = "", i = 0;
  for (;;) {
    const j = h.indexOf(open, i); if (j < 0) return out + h.slice(i);
    out += h.slice(i, j); const re = /<(\/?)span\b[^>]*>/g; re.lastIndex = j; let m, depth = 0;
    while ((m = re.exec(h))) { depth += m[1] ? -1 : 1; if (!depth) break; }
    if (!m) return out;   /* not closed: wellFormed says so */
    i = re.lastIndex;
  }
}
/* what a pupil sees in one language: without the hidden words (the base word of a subscript, the phrase of B1), and
   without the language spans themselves, whose words stay */
function vis(h, L) {
  const t = inLang(h, L).replace(/<span class="vh"><span class="(?:en|ms)">[^<]*<\/span><\/span>/g, "").replace(/<span class="vh">[^<]*<\/span>/g, "");
  const st = [];
  return t.replace(/<(\/?)span\b([^>]*)>/g, (all, close, at) => {
    if (close) return st.pop() ? "" : all;
    const lang = /^ class="(?:en|ms)"$/.test(at); st.push(lang); return lang ? "" : all;
  });
}
/* the numbers a pupil sees, one language: plain (36), a numeral with its base (2122_4, 2k3_5, 213_n), a power (^2) */
const numbers = (h, L) => vis(h, L).replace(/<\/?u>/g, "").replace(/<i>([kn])<\/i>/g, "$1").replace(/<sub>([^<]*)<\/sub>/g, "_$1 ").replace(/<sup>([^<]*)<\/sup>/g, " ^$1 ")
  .replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").match(/[\dk]+(?:_[\dn]+)?|\^\d+/g) || [];
/* every division ladder of a solution: each row v ÷ b gives its quotient and remainder, the next row divides that
   quotient, and the last quotient is 0 */
function ladders(h, where, id) {
  h.split('<div class="tbl">').forEach((tb) => {
    const rows = [...tb.matchAll(/<tr><td style="[^"]*">(\d+) ÷ (\d+)<\/td><td style="[^"]*">(\d+)<\/td><td style="[^"]*"><b>(\d+)<\/b><\/td><\/tr>/g)].map((m) => m.slice(1).map(Number));
    rows.forEach(([v, b, q, r], i) => { stat("ladder rows " + id);
      ok(q === Math.floor(v / b) && r === v % b && b === rows[0][1] && (i === 0 || v === rows[i - 1][2]) && (i < rows.length - 1 || q === 0), where + ": ladder row " + v + " ÷ " + b + " = " + q + " remainder " + r); });
  });
}
/* the one hint that gives an answer, by the lead's decision on G1/T1: hint 2 of B1 states the place value as a power
   and as its value (6² = 36), so that a pupil may type either; when the underlined digit is 1 (always in base two)
   the digit value is the same number */
const GIVES = { "t4b02.b1": (P, fid, i) => i === 1 && (fid === "pv" || (fid === "dv" && rdig(P.s)[P.u] === 1)) };
const STAT = {}, INTS = {};
function stat(k) { STAT[k] = (STAT[k] || 0) + 1; }

/* ---- the mathematics of each key, from the parameters alone ---- */
const MATH = {
  t4b01: {
    b1(P) { const s = [0, 0, 0]; P.ord.forEach((t) => { s[t[1]] += t[0]; }); ok(P.a !== 0 && s[2] === P.a && s[1] === P.b && s[0] === P.c, "b1 terms"); ok(!(P.ord[0][1] === 2 && (P.ord.length < 3 || P.ord[1][1] === 1)), "b1 already in general form"); ok(P.ord.length >= 2, "b1 one term only"); },
    b2(P) { const f = (x) => P.a * x * x + P.b * x + P.c; ok(f(P.x1) === P.v && f(P.x2) === P.v && P.x1 !== P.x2 && (P.x1 + P.x2) / 2 === P.h && near(-P.b / (2 * P.a), P.h), "b2 symmetric pair"); },
    b3(P) { ok(P.a !== 0 && near(-P.b / (2 * P.a), P.h) && Number.isInteger(P.b) && Number.isInteger(2 * P.h), "b3 axis"); },
    b4(P) { const f = (x) => x * x + P.b * x + P.c; ok(f(P.p) === 0 && f(P.q) === 0 && P.p !== P.q && P.p && P.q, "b4 roots"); },
    b5(P) { const f = (x) => P.A * x * x + P.B * x + P.C; ok(near(f(P.k / P.m), 0) && f(P.q) === 0 && !near(P.k / P.m, P.q) && P.B !== 0 && P.C !== 0 && K.gcd(K.gcd(P.A, P.B), P.C) === 1 && !Number.isInteger(P.k / P.m), "b5 roots " + JSON.stringify(P)); },
    b6(P) { const f = (x) => x * x + P.b * x + P.c; ok(f(P.p) === 0 && f(P.q) === 0 && P.p !== P.q, "b6 roots"); },
    b7(P) { const f = (x) => P.a * x * x + P.b * x + P.c; ok(f(P.p) === 0 && f(P.q) === 0 && f(0) === P.c && f(P.h) === P.k && Number.isInteger(P.h) && P.p < P.q && Math.abs(P.k) <= 18, "b7 features " + JSON.stringify(P)); },
    b8(P) {
      if (P.v === 0) ok(P.w > 0 && P.d > 0 && P.w * (P.w + P.d) === P.A, "b8 rectangle");
      else if (P.v === 1) { const h = (t) => -5 * t * t + P.u * t + P.h0; ok(h(P.T) === 0 && h(0) === P.h0 && P.T > 0 && P.u > 0 && h(-P.s) === 0, "b8 ball"); }
      else ok(P.x > 0 && P.x % 2 === P.odd && P.x * (P.x + 2) === P.N, "b8 consecutive");
    }
  },
  /* key(id): the key of a field; fd(id): the field; s: the spec. Each question is read back from what a pupil sees,
     in each language: its numbers, and the base it names in words, which must be the base of the answer field. */
  t4b02: {
    b1(P, key, fd, s) {
      const L = P.s.length, d = rdig(P.s)[P.u], i = L - 1 - P.u;   /* i: the place of the underlined digit from the left, the first being 0 */
      ok(P.b >= 2 && P.b <= 9 && valid(P.s, P.b) && (P.b === 2 ? L >= 4 && L <= 7 : L >= 3 && L <= 5) && !round(P.s), "b1 numeral " + JSON.stringify(P));
      ok(Number.isInteger(P.u) && P.u >= 1 && P.u < L && d > 0, "b1 the underlined digit is a 0 or the units " + JSON.stringify(P));
      ok(d > 1 || rdig(P.s).slice(1).every((x) => x <= 1), "b1 a 1 is underlined, but a digit of 2 or more could be " + JSON.stringify(P));
      ok(key("pv") === P.b ** P.u && key("dv") === d * P.b ** P.u && key("val") === parseInt(P.s, P.b) && fd("val").base(P) === 10, "b1 keys " + JSON.stringify(P));
      LANGS.forEach((g) => {
        const q = vis(s.text(P), g), m = q.match(/<span class="mth">(\d*)<u>(\d)<\/u>(\d*)<sub>(\d)<\/sub><\/span>/);
        ok(m && m[1] + m[2] + m[3] === P.s && m[3].length === P.u && +m[4] === P.b, "b1 (" + g + ") the question underlines another digit " + JSON.stringify(P));
        ok(q.endsWith(g === "en" ? " in base ten." : " dalam asas sepuluh."), "b1 (" + g + ") the value is not asked for in base ten " + JSON.stringify(P));
        /* a screen reader hears which digit is underlined, counted from the left, so that the words do not give its place value away */
        const say = g === "en" ? " (the underlined digit is the " + ORDW.en[i] + " digit from the left, which is " + d + ")" : " (digit yang bergaris ialah digit " + ORDW.ms[i] + " dari kiri, iaitu " + d + ")";
        ok(inLang(s.text(P), g).includes('</sub></span><span class="vh">' + say + "</span>"), "b1 (" + g + ") the hidden words after the numeral do not name the underlined digit " + JSON.stringify(P));
        /* hint 2 gives the place value in both forms, the power and its value: a pupil may type either */
        ok(vis(s.hints[1](P), g).includes(P.b + "<sup>" + P.u + "</sup> = " + P.b ** P.u), "b1 (" + g + ") hint 2 does not give the place value in both forms " + JSON.stringify(P));
      });
    },
    b2(P, key, fd, s) {
      const H = P.s.length - 1, r = rdig(P.s);
      ok(P.b >= 2 && P.b <= 9 && valid(P.s, P.b) && H >= 2 && H <= 4, "b2 numeral " + JSON.stringify(P));
      ok(r.slice(0, H).some((x) => x === 0) && r.slice(0, H).some((x) => x > 0), "b2 no missing place value, or a single term " + JSON.stringify(P));
      ok(key("num") === inB(parseInt(P.s, P.b), P.b) && fd("num").base(P) === P.b && key("val") === parseInt(P.s, P.b) && fd("val").base(P) === 10, "b2 keys " + JSON.stringify(P));
      LANGS.forEach((g) => {
        const m = vis(s.text(P), g).match(g === "en" ? /^Express <span class="mth">(.*?)<\/span> as a number in base (\w+)\. Then find its value in base ten\.$/
          : /^Ungkapkan <span class="mth">(.*?)<\/span> sebagai nombor dalam asas (\w+)\. Kemudian, hitung nilainya dalam asas sepuluh\.$/);
        if (!ok(m, "b2 (" + g + ") cannot read the question " + JSON.stringify(P))) return;
        /* the expression, term by term: d × b^p, b^p, d × b, b, d */
        const e = m[1], pw = []; let sum = 0;
        e.split(" + ").forEach((t) => {
          let x, dd, p;
          if ((x = t.match(/^(\d) × (\d)<sup>(\d)<\/sup>$/))) { dd = +x[1]; p = +x[3]; ok(+x[2] === P.b, "b2 base of " + t); }
          else if ((x = t.match(/^(\d)<sup>(\d)<\/sup>$/))) { dd = 1; p = +x[2]; ok(+x[1] === P.b, "b2 base of " + t); }
          else if ((x = t.match(/^(\d) × (\d)$/))) { dd = +x[1]; p = 1; ok(+x[2] === P.b, "b2 base of " + t); }
          else if (/^\d$/.test(t)) { if (+t === P.b) { dd = 1; p = 1; } else { dd = +t; p = 0; } }
          else { ok(false, "b2 cannot read the term " + t + " of " + e); return; }
          ok(dd >= 1 && dd < P.b && !(dd === 1 && /^1 × /.test(t)), "b2 the digit of " + t); sum += dd * P.b ** p; pw.push(p);
        });
        ok(sum === key("val") && inB(sum, P.b) === key("num") && WORD[g].indexOf(m[2]) === fd("num").base(P), "b2 (" + g + ") the question asks for " + e + " in base " + m[2] + " " + JSON.stringify(P));
        ok(Math.max(...pw) === H && new Set(pw).size === pw.length, "b2 powers " + e);
        if (g === "en" && pw.join() !== pw.slice().sort((x, y) => y - x).join()) stat("b2 out of order");
      });
    },
    b3(P, key, fd, s) {
      ok(P.b >= 2 && P.b <= 9 && Number.isInteger(P.N) && P.N >= 20 && P.N <= (P.b === 2 ? 255 : 400) && P.N.toString(P.b).length >= 3 && !round(P.N.toString(P.b)), "b3 range " + JSON.stringify(P));
      ok(key("num") === inB(P.N, P.b) && fd("num").base(P) === P.b, "b3 key " + JSON.stringify(P));
      LANGS.forEach((g) => {
        const m = vis(s.text(P), g).match(g === "en" ? /^Convert <span class="mth">(\d+)<sub>10<\/sub><\/span> to a number in base (\w+)\.$/ : /^Tukarkan <span class="mth">(\d+)<sub>10<\/sub><\/span> kepada nombor dalam asas (\w+)\.$/);
        ok(m && +m[1] === P.N && WORD[g].indexOf(m[2]) === fd("num").base(P), "b3 (" + g + ") question " + JSON.stringify(P));
      });
    },
    b4(P, key, fd, s) {
      const V = parseInt(P.s, P.m), pair = Math.min(P.m, P.n) + "-" + Math.max(P.m, P.n);
      ok(P.m >= 2 && P.m <= 9 && P.n >= 2 && P.n <= 9 && P.m !== P.n && ["2-4", "2-8", "4-8", "3-9"].indexOf(pair) < 0, "b4 bases " + JSON.stringify(P));
      ok(valid(P.s, P.m) && P.s.length >= 3 && V >= 20 && V <= 300 && V.toString(P.n).length >= 3 && !round(P.s) && !round(V.toString(P.n)), "b4 numeral " + JSON.stringify(P));
      ok(key("ten") === V && fd("ten").base(P) === 10 && key("num") === inB(V, P.n) && fd("num").base(P) === P.n, "b4 keys " + JSON.stringify(P));
      LANGS.forEach((g) => {
        const m = vis(s.text(P), g).match(g === "en" ? /^Convert <span class="mth">(\d+)<sub>(\d)<\/sub><\/span> to a number in base ten\. Then convert your answer to a number in base (\w+)\.$/
          : /^Tukarkan <span class="mth">(\d+)<sub>(\d)<\/sub><\/span> kepada nombor dalam asas sepuluh\. Kemudian, tukarkan jawapan anda kepada nombor dalam asas (\w+)\.$/);
        ok(m && m[1] === P.s && +m[2] === P.m && WORD[g].indexOf(m[3]) === fd("num").base(P), "b4 (" + g + ") question " + JSON.stringify(P));
      });
    },
    b5(P, key, fd, s) {
      const from = P.v === 0 ? 2 : 8, to = P.v === 0 ? 8 : 2, V = parseInt(P.s, from), odd = V.toString(2).length % 2 === 1;
      if (P.v === 0) { ok(valid(P.s, 2) && P.s.length >= 6 && P.s.length <= 10, "b5 binary " + P.s); stat("b5 binary"); if (P.s.length % 3) stat("b5 binary, padding for threes"); }
      else { ok(P.v === 1 && valid(P.s, 8) && P.s.length >= 2 && P.s.length <= 3, "b5 octal " + P.s); if (odd) stat("b5 octal, a 0 in front of the left pair"); }
      ok(!round(P.s), "b5 the numeral " + P.s + " is one digit and zeros");
      ok(key("n1") === inB(V, to) && fd("n1").base(P) === to && key("n2") === inB(V, 4) && fd("n2").base(P) === 4, "b5 keys " + JSON.stringify(P));
      LANGS.forEach((g) => {
        const m = vis(s.text(P), g).match(g === "en" ? /^Convert <span class="mth">(\d+)<sub>(\d)<\/sub><\/span> to a number in base (\w+) and to a number in base four\.$/
          : /^Tukarkan <span class="mth">(\d+)<sub>(\d)<\/sub><\/span> kepada nombor dalam asas (\w+) dan kepada nombor dalam asas empat\.$/);
        ok(m && m[1] === P.s && +m[2] === from && WORD[g].indexOf(m[3]) === fd("n1").base(P), "b5 (" + g + ") question " + JSON.stringify(P));
        /* hint 3 says that the pair on the left gets a 0 in front exactly when the number in base two has an odd number of digits */
        ok(vis(s.hints[2](P), g).includes(g === "en" ? "with a 0 in front of the pair on the left" : "dengan 0 di hadapan pasangan paling kiri") === odd, "b5 (" + g + ") hint 3 and the 0 in front of the pair on the left " + JSON.stringify(P));
      });
    },
    b6(P, key, fd, s) {
      const b = P.b, lo = b === 2 ? 4 : 3, hi = b === 2 ? 6 : 4, [A, B, C, D] = [P.A, P.B, P.C, P.D].map((x) => parseInt(x, b));
      ok(b >= 2 && b <= 9 && [P.A, P.B, P.C, P.D].every((x) => valid(x, b) && x.length >= lo && x.length <= hi) && P.A !== P.B, "b6 operands " + JSON.stringify(P));
      ok(key("sum") === inB(A + B, b) && key("diff") === inB(C - D, b) && fd("sum").base(P) === b && fd("diff").base(P) === b, "b6 keys " + JSON.stringify(P));
      ok(C > D && (C - D).toString(b).length >= 2, "b6 C > D, and the difference has two digits or more " + JSON.stringify(P));
      /* regrouping really needed: a column total of b or more (each carry lowers the digit sum by b − 1),
         a top digit less than the one below it (each borrow raises the digit sum of the difference by b − 1) */
      const a = rdig(P.A), c = rdig(P.B), e = rdig(P.C), f = rdig(P.D);
      ok(a.some((x, i) => x + (c[i] || 0) >= b) || c.some((x, i) => x + (a[i] || 0) >= b), "b6 the addition needs no regrouping " + JSON.stringify(P));
      ok(dsum(A + B, b) < dsum(A, b) + dsum(B, b), "b6 the addition needs no regrouping (digit sums) " + JSON.stringify(P));
      ok(f.some((x, i) => (e[i] || 0) < x), "b6 the subtraction needs no regrouping " + JSON.stringify(P));
      ok(dsum(C - D, b) > dsum(C, b) - dsum(D, b), "b6 the subtraction needs no regrouping (digit sums) " + JSON.stringify(P));
      const sum = (A + B).toString(b), dif = (C - D).toString(b);
      ok(sum !== dif, "b6 both answers are " + sum + " " + JSON.stringify(P));
      /* hint 2: the first column that regroups, and where its 1 comes from when the columns on its left hold 0 */
      let p = 0; while (f[p] !== undefined && e[p] >= f[p]) p++;
      let q = p + 1; while (q < e.length - 1 && e[q] === 0) q++;
      if (q > p + 2) stat("b6 hint 2, 0s in more than one column on the left");
      LANGS.forEach((g) => {
        const m = vis(s.text(P), g).match(g === "en" ? /^Calculate <span class="mth">(\d+)<sub>(\d)<\/sub> \+ (\d+)<sub>(\d)<\/sub><\/span> and <span class="mth">(\d+)<sub>(\d)<\/sub> − (\d+)<sub>(\d)<\/sub><\/span>\. Give each answer as a number in base (\w+)\.$/
          : /^Hitung <span class="mth">(\d+)<sub>(\d)<\/sub> \+ (\d+)<sub>(\d)<\/sub><\/span> dan <span class="mth">(\d+)<sub>(\d)<\/sub> − (\d+)<sub>(\d)<\/sub><\/span>\. Berikan setiap jawapan sebagai nombor dalam asas (\w+)\.$/);
        if (!ok(m, "b6 (" + g + ") cannot read the question " + JSON.stringify(P))) return;
        const given = [m[1], m[3], m[5], m[7]];
        ok(given.join() === [P.A, P.B, P.C, P.D].join() && [m[2], m[4], m[6], m[8]].every((x) => +x === b) && WORD[g].indexOf(m[9]) === b, "b6 (" + g + ") question " + JSON.stringify(P));
        ok(given.indexOf(sum) < 0 && given.indexOf(dif) < 0, "b6 (" + g + ") an answer (" + sum + ", " + dif + ") is one of the numbers of the question " + JSON.stringify(P));
        const h2 = vis(s.hints[1](P), g), col = '<span class="mth">' + b + "<sup>" + q + "</sup></span>";
        if (q === p + 1) ok(!/holds 0|hold 0|mempunyai 0/.test(h2), "b6 (" + g + ") hint 2 speaks of a 0 on the left " + JSON.stringify(P));
        else if (q === p + 2) ok(h2.includes(g === "en" ? "The column on its left holds 0, so that column must first regroup 1 from the column on its own left." : "Lajur di sebelah kirinya mempunyai 0, maka lajur itu perlu mengumpul semula 1 daripada lajur di sebelah kirinya dahulu."), "b6 (" + g + ") hint 2, one 0 on the left " + JSON.stringify(P));
        else ok(h2.includes(g === "en" ? "so first regroup 1 from column " + col + ":" : "maka kumpul semula 1 daripada lajur " + col + " dahulu:"), "b6 (" + g + ") hint 2 does not regroup from column " + b + "^" + q + " " + JSON.stringify(P));
      });
    },
    b7(P, key, fd, s) {
      stat("b7 variant " + P.v);
      if (P.v === 1) {   /* one unknown digit k in the place b^p */
        const b = P.b, L = P.s.length, V = parseInt(P.s, b), i = L - 1 - P.p, sols = [];
        ok(b >= 3 && b <= 9 && valid(P.s, b) && L >= 3 && L <= 4 && P.p >= 0 && P.p < L && P.c >= 2 && P.c <= 9 && P.c !== b, "b7 unknown digit " + JSON.stringify(P));
        for (let x = i === 0 ? 1 : 0; x < b; x++) if (parseInt(P.s.slice(0, i) + x + P.s.slice(i + 1), b) === V) sols.push(x);
        ok(sols.length === 1 && key("unk") === sols[0], "b7 not exactly one digit k " + JSON.stringify(P) + " " + sols);
        ok(key("second") === inB(V, P.c) && fd("second").base(P) === P.c && V.toString(P.c).length <= 12 && !round(V.toString(P.c)), "b7 second key " + JSON.stringify(P));
        LANGS.forEach((g) => {
          const m = vis(s.text(P), g).match(g === "en" ? /^Given that <span class="mth">((?:\d|<i>k<\/i>)+)<sub>(\d)<\/sub> = (\d+)<sub>10<\/sub><\/span>, find the value of <i>k<\/i>\. Hence, express <span class="mth">\1<sub>\2<\/sub><\/span> as a number in base (\w+)\.$/
            : /^Diberi bahawa <span class="mth">((?:\d|<i>k<\/i>)+)<sub>(\d)<\/sub> = (\d+)<sub>10<\/sub><\/span>, cari nilai <i>k<\/i>\. Seterusnya, ungkapkan <span class="mth">\1<sub>\2<\/sub><\/span> sebagai nombor dalam asas (\w+)\.$/);
          ok(m && m[1] === P.s.slice(0, i) + "<i>k</i>" + P.s.slice(i + 1) && +m[2] === b && +m[3] === V && WORD[g].indexOf(m[4]) === fd("second").base(P), "b7 (" + g + ") question " + JSON.stringify(P));
        });
      } else {           /* an unknown base n of a 3-digit numeral */
        const V = parseInt(P.s, P.n), sols = [];
        ok(P.v === 2 && P.n >= 4 && P.n <= 9 && P.s.length === 3 && valid(P.s, P.n) && [...P.s].every((c) => +c >= 1) && valid(P.t, P.n) && P.t.length >= 3 && P.t !== P.s && !round(P.t), "b7 unknown base " + JSON.stringify(P));
        for (let m = 2; m <= 36; m++) if (valid(P.s, m) && parseInt(P.s, m) === V) sols.push(m);
        ok(sols.length === 1 && sols[0] === P.n && key("unk") === P.n, "b7 not exactly one base n " + JSON.stringify(P) + " " + sols);
        ok(key("second") === parseInt(P.t, P.n) && fd("second").base(P) === 10 && String(key("second")) !== P.s, "b7 second key " + JSON.stringify(P));
        LANGS.forEach((g) => {
          const m = vis(s.text(P), g).match(g === "en" ? /^Given that <span class="mth">(\d+)<sub><i>n<\/i><\/sub> = (\d+)<sub>10<\/sub><\/span>, find the value of <i>n<\/i>\. Hence, find the value of <span class="mth">(\d+)<sub><i>n<\/i><\/sub><\/span> in base ten\.$/
            : /^Diberi bahawa <span class="mth">(\d+)<sub><i>n<\/i><\/sub> = (\d+)<sub>10<\/sub><\/span>, cari nilai <i>n<\/i>\. Seterusnya, hitung nilai <span class="mth">(\d+)<sub><i>n<\/i><\/sub><\/span> dalam asas sepuluh\.$/);
          ok(m && m[1] === P.s && +m[2] === V && m[3] === P.t, "b7 (" + g + ") question " + JSON.stringify(P));
        });
        /* the solution factorises a2 n² + a1 n + (a0 − V) as (n − n0)(a2 n + m), after taking out the common factor g */
        const [a2, a1, a0] = [...P.s].map(Number), g = K.gcd(K.gcd(a2, a1), V - a0), mm = a1 + a2 * P.n, sol = s.solution(P);
        ok(mm - a2 * P.n === a1 && mm * P.n === V - a0 && mm % g === 0, "b7 the factors of " + JSON.stringify(P));
        ok(sol.includes(K.factor(1, -P.n, "n") + K.factor(a2 / g, mm / g, "n") + " = 0") && (g === 1 || sol.includes(K.poly(a2 / g, a1 / g, (a0 - V) / g, "n") + " = 0")), "b7 the factorisation of " + JSON.stringify(P) + " (common factor " + g + ")");
        if (g > 1) stat("b7 common factor");
      }
    },
    b8(P, key, fd, s) {
      const b = P.b, T = parseInt(P.s, b), T2 = T + P.N2, t = s.text(P), I = ["pencils", "marbles", "buttons", "stickers"][P.it], Im = ["pensel", "guli", "butang", "pelekat"][P.it];
      ok(b >= 3 && b <= 9 && valid(P.s, b) && P.s.length === 4 && !round(P.s) && Number.isInteger(P.it) && P.it >= 0 && P.it <= 3, "b8 numeral " + JSON.stringify(P));
      ok(P.N2 >= b + 1 && P.N2 <= b ** 3 && T2.toString(b).length === 4, "b8 the new total needs a fifth place " + JSON.stringify(P));
      ok(key("num") === Number(P.s) && key("total") === T && key("newnum") === inB(T2, b) && fd("num").base(P) === b && fd("total").base(P) === 10 && fd("newnum").base(P) === b, "b8 keys " + JSON.stringify(P));
      /* the counts in the question, in both languages, are the digits: cartons, boxes, packets, loose items */
      const en = vis(t, "en"), ms = vis(t, "ms"), ce = (en.match(/It has (.*?)\. Express/) || [])[1] || "", cm = (ms.match(/ mempunyai (.*?)\. Ungkapkan/) || [])[1] || "";
      const read = (x, and, none) => x.replace(" " + and + " ", ", ").split(", ").map((c) => c.indexOf(none + " ") === 0 ? "0" : c.split(" ")[0]).join("");
      ok(read(ce, "and", "no") === P.s && read(cm, "dan", "tiada") === P.s && en.includes(" " + P.N2 + " more ") && ms.includes(" " + P.N2 + " "), "b8 the question gives other counts " + JSON.stringify(P) + " " + ce + " / " + cm);
      /* what is asked for, and in which base: the number, its value in base ten, then the new total (jumlah … sekarang) */
      const qe = en.match(new RegExp("Express the number of " + I + " as a number in base (\\w+), and find the number of " + I + " in base ten\\..* Express the new total of " + I + " as a number in base (\\w+)\\.$"));
      const qm = ms.match(new RegExp("Ungkapkan bilangan " + Im + " itu sebagai nombor dalam asas (\\w+), dan hitung bilangan " + Im + " itu dalam asas sepuluh\\..* Ungkapkan jumlah " + Im + " sekarang sebagai nombor dalam asas (\\w+)\\.$"));
      ok(qe && WORD.en.indexOf(qe[1]) === b && WORD.en.indexOf(qe[2]) === b && qm && WORD.ms.indexOf(qm[1]) === b && WORD.ms.indexOf(qm[2]) === b, "b8 the question asks for other numbers " + JSON.stringify(P));
      const lab = fd("newnum").label(P);
      ok(lab[0] === "new total of " + I + ", in base " + b && lab[1] === "jumlah " + Im + " sekarang, dalam asas " + b, "b8 the label of the new total: " + lab);
      const x = rdig(P.s), y = rdig(P.N2.toString(b)); let c = 0, run = 0, best = 0;
      for (let i = 0; i < 4; i++) { c = (x[i] || 0) + (y[i] || 0) + c >= b ? 1 : 0; run = c ? run + 1 : 0; best = Math.max(best, run); }
      if (best >= 2) stat("b8 chain of regrouping");
    }
  }
};
const MINVAR = {
  t4b01: { b1: 2000, b2: 400, b3: 500, b4: 60, b5: 300, b6: 100, b7: 60, b8: 100 },
  t4b02: { b1: 2300, b2: 1900, b3: 1750, b4: 2600, b5: 1000, b6: 2900, b7: 2900, b8: 2900 }   /* reached with version 1, rounded down (b6: all 3000 differ).
     b1 (2415 before review, now 2340) and b3 (1811, now 1792) lost a little on purpose: no numeral such as 3000₆, no
     answer such as 200₃, and B1 underlines a digit of 2 or more where the numeral has one */
};

Object.keys(CH).forEach((ch) => {
  const G = CH[ch];
  ok(G.chapter === ch && G.order.length === Object.keys(G.specs).length && G.version >= 1, ch + ": order lists every spec");
  G.order.forEach((id) => {
    const s = G.specs[id], seen = new Set(), where = ch + "." + id;
    ok(/^\d\.\d\.\d$/.test(s.sp) && s.tp >= 1 && s.tp <= 6 && s.marks > 0 && s.title.length === 2 && s.hints.length >= 2, where + ": meta");
    if (ch === "t4b02") ok(s.hints.length === 3 && s.sp.indexOf("2.1.") === 0, where + ": three hints, SP 2.1.x");
    for (let seed = 1; seed <= SEEDS; seed++) {
      const P = s.gen(K.rng(seed)), again = s.gen(K.rng(seed));
      ok(JSON.stringify(P) === JSON.stringify(again), where + ": seed " + seed + " not deterministic");
      seen.add(JSON.stringify(P));
      const fd = (fid) => s.fields.filter((f) => f.id === fid)[0], key = (fid) => fd(fid).fn(P);
      MATH[ch][id](P, key, fd, s);
      const sol = s.solution(P);
      wellFormed(s.text(P), where + " text #" + seed, ch);
      wellFormed(sol, where + " solution #" + seed, ch);
      s.hints.forEach((h, i) => wellFormed(h(P), where + " hint " + (i + 1) + " #" + seed, ch));
      if (ch === "t4b02") {
        ladders(sol, where + " solution #" + seed, id);
        /* the unknown is never given a value in a hint: no "n = 9, 10, …" to try, no "k = 4" (an equation such as
           54 + 9 + 3 + k = 67 is allowed: there k is a term, after an operator) */
        s.hints.forEach((h, i) => LANGS.forEach((g) => ok(!/(?<![+−×\d] ?)<i>[kn]<\/i> = \d/.test(vis(h(P), g)), where + " hint " + (i + 1) + " (" + g + ") gives the unknown a value #" + seed)));
      }
      s.fields.forEach((f) => {
        const v = f.fn(P), lab = typeof f.label === "function" ? f.label(P) : f.label;
        ok(Array.isArray(lab) && lab.length === 2 && lab[0] && lab[1], where + ": label of " + f.id);
        if (f.options) ok(f.options.some((o) => o[0] === v), where + ": key of " + f.id + " is not an option");
        else ok(typeof v === "number" && isFinite(v), where + ": key of " + f.id + " = " + v);
        /* the flags base, int and pow change how the engine reads an answer: Chapter 1 has none, so it reads as before */
        if (ch !== "t4b02") { ok(!("base" in f) && !("int" in f) && !("pow" in f), where + ": field " + f.id + " has a flag of Chapter 2"); return; }
        /* Chapter 2: every field is exact, and a numeral field is typed as its digits */
        ok(f.atol === 0 && f.rtol === 0 && Number.isSafeInteger(v) && v >= 0 && parseNum(String(v)) === v, where + ": field " + f.id + " (atol " + f.atol + ", rtol " + f.rtol + ", key " + v + ")");
        lab.forEach((l, i) => wellFormed(l, where + " label " + i + " of " + f.id + " #" + seed, ch));
        const b = typeof f.base === "function" ? f.base(P) : 10, str = String(v);
        /* a whole number in base ten may be typed in groups of three (int); the place value of B1 also as a power (pow) */
        ok(b !== 10 || f.int === true, where + ": " + f.id + " is a whole number in base ten without int: true (#" + seed + ")");
        ok(!!f.pow === (id === "b1" && f.id === "pv"), where + ": pow: true belongs to the place value of B1 only, not to " + f.id);
        if (f.int) INTS[where + "." + f.id] = (INTS[where + "." + f.id] || 0) + (b === 10 ? 1 : 0);
        /* neither the question nor a hint shows the key (of two digits or more): as its digits, or as the numeral with its base */
        if (str.length >= 2) LANGS.forEach((g) => {
          ok(!numbers(s.text(P), g).some((x) => x === str || x === str + "_" + b), where + " (" + g + "): the question shows the key " + str + " of " + f.id + " (#" + seed + ")");
          s.hints.forEach((h, i) => { if (!(GIVES[where] && GIVES[where](P, f.id, i)))
            ok(!numbers(h(P), g).some((x) => x === str || x === str + "_" + b), where + " hint " + (i + 1) + " (" + g + "): shows the key " + str + " of " + f.id + " (#" + seed + ")"); });
        });
        if (typeof f.base !== "function") return;
        const sh = f.show(P);
        ok(Number.isInteger(b) && b >= 2 && b <= 10 && valid(str, b) && v < 2 ** 53 && (b !== 2 || str.length <= 12), where + ": key " + str + " of " + f.id + " in base " + b);
        ok(sh === str + "<sub>" + VH + b + "</sub>", where + ": show of " + f.id + " is " + sh);
        ok(lab[0].endsWith(", in base " + b) && lab[1].endsWith(", dalam asas " + b), where + ": the label of " + f.id + " does not name base " + b + ": " + lab);
        ok(sol.indexOf(sh) >= 0, where + ": the solution of #" + seed + " never states " + sh);
      });
      (s.sets || []).forEach((g) => g.forEach((k) => ok(s.fields.some((f) => f.id === k), where + ": set names an unknown field " + k)));
    }
    ok(seen.size >= MINVAR[ch][id], where + ": only " + seen.size + " different questions in " + SEEDS + " seeds");
    console.log(where.padEnd(10), "SP", s.sp, "TP" + s.tp, String(s.marks).padStart(2), "marks ·", String(seen.size).padStart(4), "different questions in", SEEDS, "seeds");
  });
});

/* ---- Chapter 2: int: true is meaningful only on a field that holds a value in base ten (in some items at least:
   the second field of B7 is a numeral of base c in the unknown-digit variant) ---- */
Object.keys(INTS).forEach((k) => ok(INTS[k] > 0, k + ": int: true, but the field never holds a value in base ten"));
const INTW = "b1.pv b1.dv b1.val b2.val b4.ten b7.unk b7.second b8.total".split(" ").map((x) => "t4b02." + x).sort().join();   /* every value in base ten, and k, n */
ok(Object.keys(INTS).sort().join() === INTW, "t4b02: the fields with int: true are " + Object.keys(INTS).sort().join(", ") + ", not " + INTW);
["b1", "b2", "b3", "b4", "b7", "b8"].forEach((id) => ok(STAT["ladder rows " + id] > 0, "t4b02." + id + ": no division ladder was read in the solutions"));

/* ---- Chapter 2: the mix asked for by the build spec, over the 3000 seeds ---- */
const share = (k, of) => (STAT[k] || 0) / (of || SEEDS);
ok(share("b2 out of order") > 0.1 && share("b2 out of order") < 0.6, "b2: terms not in order in " + STAT["b2 out of order"] + " of " + SEEDS);
ok(share("b5 binary, padding for threes", STAT["b5 binary"]) > 0.5 && share("b5 binary") > 0.3 && share("b5 binary") < 0.7, "b5: binary numerals needing zeros in front " + STAT["b5 binary, padding for threes"] + " of " + STAT["b5 binary"]);
ok(share("b7 variant 1") > 0.3 && share("b7 variant 2") > 0.3, "b7: unknown digit " + STAT["b7 variant 1"] + ", unknown base " + STAT["b7 variant 2"]);
ok(share("b8 chain of regrouping") > 0.3 && share("b8 chain of regrouping") < 0.95, "b8: a chain of regrouping in " + STAT["b8 chain of regrouping"] + " of " + SEEDS);
/* the branches of the hints and solutions changed in review: each must be met in the 3000 seeds */
ok(STAT["b5 octal, a 0 in front of the left pair"] > 0.2 * (SEEDS - STAT["b5 binary"]), "b5: octal numerals whose pairs need a 0 in front " + STAT["b5 octal, a 0 in front of the left pair"]);
ok(STAT["b6 hint 2, 0s in more than one column on the left"] > 0, "b6: hint 2 never regroups across two 0s");
ok(STAT["b7 common factor"] > 0.1 * STAT["b7 variant 2"], "b7: a common factor taken out in " + STAT["b7 common factor"] + " of " + STAT["b7 variant 2"]);
console.log("t4b02 mix: terms out of order (b2)", STAT["b2 out of order"], "· binary needing zeros (b5)", STAT["b5 binary, padding for threes"] + "/" + STAT["b5 binary"],
  "· octal whose pairs need a 0 (b5)", STAT["b5 octal, a 0 in front of the left pair"] + "/" + (SEEDS - STAT["b5 binary"]),
  "· unknown digit/base (b7)", STAT["b7 variant 1"] + "/" + STAT["b7 variant 2"], "· common factor (b7)", STAT["b7 common factor"],
  "· 0s across two columns (b6 hint 2)", STAT["b6 hint 2, 0s in more than one column on the left"], "· chains of regrouping (b8)", STAT["b8 chain of regrouping"]);

/* ---- frozen: the numbers behind a class set code must not drift ---- */
const FROZEN = {
  "4A1|t4b01|b4":{p:-6,q:3,b:3,c:-18},
  "KELAS4B|t4b01|b5":{m:2,k:-3,q:-5,A:2,B:13,C:15,form:2},
  "SET7|t4b01|b8":{v:0,w:4,d:2,A:24,thing:1},
  "4A1|t4b02|b3":{b:4,N:154},
  "KELAS4B|t4b02|b6":{b:3,A:"1100",B:"202",C:"2000",D:"120"},
  "SET7|t4b02|b8":{b:9,s:"6254",N2:179,it:0}
};
Object.keys(FROZEN).forEach((k) => { const [code, ch, id] = k.split("|"); const P = CH[ch].specs[id].gen(K.rng(K.seedFor(code, ch, id)));
  ok(JSON.stringify(P) === JSON.stringify(FROZEN[k]), "frozen set " + k + " changed: " + JSON.stringify(P)); });

console.log(fails ? "FAILED: " + fails + " of " + checks + " checks" : "generators OK: " + checks + " checks");
process.exit(fails ? 1 : 0);
