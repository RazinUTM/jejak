/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   Property tests of the exercise generators, without a browser:  node src/tests/test_generators.js
   For every generator and 3000 seeds: the question is well formed in both languages, the key is finite and
   mathematically right (checked from the parameters, independently of the solution text), the same seed gives
   the same question, and there is enough variety. The seeds of three class set codes are frozen, so that a
   code printed on a worksheet keeps its numbers: if a generator must change, raise its version and re-freeze. */
"use strict";
const path = require("path"), assert = require("assert");
const K = require(path.join(__dirname, "../../shared/generators/core.js"));
const CH = { t4b01: require(path.join(__dirname, "../../shared/generators/t4b01.js")) };
const SEEDS = 3000, near = (x, y) => Math.abs(x - y) < 1e-9;
let fails = 0, checks = 0;
function ok(cond, msg) { checks++; if (!cond) { fails++; if (fails <= 25) console.error("FAIL", msg); } }

/* ---- the writing helpers ---- */
ok(K.poly(1, -1, 0) === "<i>x</i><sup>2</sup> − <i>x</i>", "poly(1,-1,0): " + K.poly(1, -1, 0));
ok(K.poly(-2, 0, 5) === "−2<i>x</i><sup>2</sup> + 5", "poly(-2,0,5): " + K.poly(-2, 0, 5));
ok(K.terms([[7, 0], [-3, 2], [4, 1]]) === "7 − 3<i>x</i><sup>2</sup> + 4<i>x</i>", "terms order");
ok(K.factor(1, -3) === "(<i>x</i> − 3)" && K.factor(2, 5) === "(2<i>x</i> + 5)", "factor");
ok(K.frac(6, 4).indexOf("<span>3</span><span>2</span>") > 0 && K.frac(-6, 3) === "−2" && K.frac(3, -4).charAt(0) === "−", "frac");
ok(K.n(-0) === "0" && K.n(-2.5) === "−2.5" && K.n(1 / 3) === "0.333", "n()");
ok(K.normCode(" 4a-1 x") === "4A1X" && K.normCode("abcdefghijklmnop").length === 10, "normCode");
{ const a = K.rng(42), b = K.rng(42); let same = true, inside = true; for (let i = 0; i < 1000; i++) { const u = a(), v = b(); if (u !== v) same = false; if (!(u >= 0 && u < 1)) inside = false; } ok(same && inside, "rng is deterministic and in [0, 1)"); }

/* ---- well-formed HTML in both languages ---- */
const BAD = [/NaN|undefined|Infinity|null|\[object/, /\+ −|− −|− \+|\+ \+/, /(^|[^0-9.])1<i>/, /(^|[^0-9.])0<i>/, /(^|[^(])--|\+-/, /<i><\/i>/];
function wellFormed(h, where) {
  ok(typeof h === "string" && h.length > 0, where + ": empty");
  BAD.forEach((re) => ok(!re.test(h), where + ": matches " + re + " in " + h.slice(0, 160)));
  const st = []; let m; const re = /<(\/?)([a-z0-9]+)[^>]*?(\/?)>/g;
  while ((m = re.exec(h))) { if (m[3] === "/" || m[2] === "circle" || m[2] === "path" || m[2] === "br") continue; if (m[1]) { const t = st.pop(); if (t !== m[2]) { ok(false, where + ": </" + m[2] + "> closes <" + t + ">"); return; } } else st.push(m[2]); }
  ok(st.length === 0, where + ": unclosed " + st.join(","));
  ok((h.match(/class="en"/g) || []).length === (h.match(/class="ms"/g) || []).length, where + ": en/ms spans differ");
}

/* ---- the mathematics of each key, from the parameters alone ---- */
const MATH = {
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
};
const MINVAR = { b1: 2000, b2: 400, b3: 500, b4: 60, b5: 300, b6: 100, b7: 60, b8: 100 };

Object.keys(CH).forEach((ch) => {
  const G = CH[ch];
  ok(G.chapter === ch && G.order.length === Object.keys(G.specs).length, ch + ": order lists every spec");
  G.order.forEach((id) => {
    const s = G.specs[id], seen = new Set(), where = ch + "." + id;
    ok(/^\d\.\d\.\d$/.test(s.sp) && s.tp >= 1 && s.tp <= 6 && s.marks > 0 && s.title.length === 2 && s.hints.length >= 2, where + ": meta");
    for (let seed = 1; seed <= SEEDS; seed++) {
      const P = s.gen(K.rng(seed)), again = s.gen(K.rng(seed));
      ok(JSON.stringify(P) === JSON.stringify(again), where + ": seed " + seed + " not deterministic");
      seen.add(JSON.stringify(P));
      MATH[id](P);
      wellFormed(s.text(P), where + " text #" + seed);
      wellFormed(s.solution(P), where + " solution #" + seed);
      s.hints.forEach((h, i) => wellFormed(h(P), where + " hint " + (i + 1) + " #" + seed));
      s.fields.forEach((f) => {
        const v = f.fn(P), lab = typeof f.label === "function" ? f.label(P) : f.label;
        ok(Array.isArray(lab) && lab.length === 2 && lab[0] && lab[1], where + ": label of " + f.id);
        if (f.options) ok(f.options.some((o) => o[0] === v), where + ": key of " + f.id + " is not an option");
        else ok(typeof v === "number" && isFinite(v), where + ": key of " + f.id + " = " + v);
      });
      (s.sets || []).forEach((g) => g.forEach((k) => ok(s.fields.some((f) => f.id === k), where + ": set names an unknown field " + k)));
    }
    ok(seen.size >= MINVAR[id], where + ": only " + seen.size + " different questions in " + SEEDS + " seeds");
    console.log(where.padEnd(10), "SP", s.sp, "TP" + s.tp, String(s.marks).padStart(2), "marks ·", String(seen.size).padStart(4), "different questions in", SEEDS, "seeds");
  });
});

/* ---- frozen: the numbers behind a class set code must not drift ---- */
const FROZEN = {
  "4A1|t4b01|b4":{p:-6,q:3,b:3,c:-18},
  "KELAS4B|t4b01|b5":{m:2,k:-3,q:-5,A:2,B:13,C:15,form:2},
  "SET7|t4b01|b8":{v:0,w:4,d:2,A:24,thing:1}
};
Object.keys(FROZEN).forEach((k) => { const [code, ch, id] = k.split("|"); const P = CH[ch].specs[id].gen(K.rng(K.seedFor(code, ch, id)));
  ok(JSON.stringify(P) === JSON.stringify(FROZEN[k]), "frozen set " + k + " changed: " + JSON.stringify(P)); });

console.log(fails ? "FAILED: " + fails + " of " + checks + " checks" : "generators OK: " + checks + " checks");
process.exit(fails ? 1 : 0);
