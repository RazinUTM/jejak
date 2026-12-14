/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   JEJAK Matematik — exercise generators of Form 4 Chapter 1, Quadratic Functions and Equations in One Variable
   (Part B of the Exercises tab: new numbers at every attempt, or the numbers of a class set code).
   Each spec: { sp, tp, marks, title, gen(r) -> P, text(P), fields[], sets?, hints[], solution(P) }.
   The questions are written from the mathematics, in the style of the SPM paper; none is taken from a textbook
   or from a past paper. sp is the DSKP learning standard the question practises; tp is the performance level
   it is pitched at. The marks are suggestions and are not yet checked by an SPM teacher.
   Tested in Node by src/tests/test_generators.js (every seed gives a well-formed question whose key is right). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./core.js")); else root.JMGEN_T4B01 = factory(root.JMCORE);
})(typeof self !== "undefined" ? self : this, function (K) {
  "use strict";
  var bi = K.bi, n = K.n, par = K.par, poly = K.poly, terms = K.terms, factor = K.factor, frac = K.frac, mth = K.mth, eqn = K.eqn, vr = K.vr;
  var X2 = "<i>x</i><sup>2</sup>", EXACT = { atol: 0.001, rtol: 0 }, FRAC = { atol: 0.005, rtol: 0 };
  var SOLH = "<h5>" + bi("Solution with these numbers", "Penyelesaian dengan nombor ini") + "</h5>";
  function fld(id, label, fn, extra) { var f = { id: id, label: label, fn: fn, atol: EXACT.atol, rtol: 0 }; if (extra) Object.keys(extra).forEach(function (k) { f[k] = extra[k]; }); return f; }
  function p_(h) { return "<p>" + h + "</p>"; }
  function lead(a) { return a === 1 ? "" : a === -1 ? K.MINUS : n(a); }   /* a coefficient in front of a bracket: (x − 1), −(x − 1), 2(x − 1) */
  function pb(v) { return "(" + n(v) + ")"; }   /* a substituted value next to a coefficient: always in brackets, 5(3) not 53 */
  var S = {};

  /* ---- B1 · the values of a, b and c of an expression that is not written in the general form (SP 1.1.1) ---- */
  S.b1 = {
    sp: "1.1.1", tp: 2, marks: 3, title: ["Values of <i>a</i>, <i>b</i> and <i>c</i>", "Nilai <i>a</i>, <i>b</i> dan <i>c</i>"],
    gen: function (r) {
      var a = K.nz(r, -6, 6), b = K.ri(r, -9, 9), c = K.ri(r, -9, 9); if (!b && !c) c = K.nz(r, -9, 9);
      var x = K.pick(r, ["x", "p", "m", "t", "k", "y"]);
      var ord = K.shuffle(r, [[a, 2], [b, 1], [c, 0]].filter(function (t) { return t[0]; }));
      /* never already in the general form */
      if (ord[0][1] === 2 && (ord.length < 3 || ord[1][1] === 1)) ord.push(ord.shift());
      return { a: a, b: b, c: c, x: x, ord: ord };
    },
    text: function (P) {
      var g = mth("<i>a</i>" + vr(P.x) + "<sup>2</sup> + <i>b</i>" + vr(P.x) + " + <i>c</i>");
      return bi("Write the quadratic expression " + mth(terms(P.ord, P.x)) + " in the general form " + g + ". Then state the values of <i>a</i>, <i>b</i> and <i>c</i>.",
        "Tulis ungkapan kuadratik " + mth(terms(P.ord, P.x)) + " dalam bentuk am " + g + ". Kemudian nyatakan nilai <i>a</i>, <i>b</i> dan <i>c</i>.");
    },
    fields: [fld("a", ["<i>a</i>", "<i>a</i>"], function (P) { return P.a; }), fld("b", ["<i>b</i>", "<i>b</i>"], function (P) { return P.b; }), fld("c", ["<i>c</i>", "<i>c</i>"], function (P) { return P.c; })],
    hints: [
      function (P) { return bi("Arrange the terms from the highest power of " + vr(P.x) + " to the lowest: the squared term, then the term in " + vr(P.x) + ", then the constant.", "Susun sebutan daripada kuasa " + vr(P.x) + " yang tertinggi kepada yang terendah: sebutan kuasa dua, kemudian sebutan " + vr(P.x) + ", kemudian pemalar."); },
      function () { return bi("Each term keeps the sign in front of it when it is moved.", "Setiap sebutan membawa tanda di hadapannya apabila dipindahkan."); },
      function () { return bi("A term that is not there has the coefficient 0, and a term with no number in front has the coefficient 1 or −1.", "Sebutan yang tiada mempunyai pekali 0, dan sebutan tanpa nombor di hadapannya mempunyai pekali 1 atau −1."); }
    ],
    solution: function (P) {
      return SOLH + p_(bi("In the general form:", "Dalam bentuk am:") + eqn(terms(P.ord, P.x) + " = " + poly(P.a, P.b, P.c, P.x))) +
        p_(bi("So ", "Maka ") + mth("<i>a</i> = " + n(P.a) + ", <i>b</i> = " + n(P.b) + ", <i>c</i> = " + n(P.c)) + "." +
          (!P.b || !P.c ? " " + bi("The missing term has the coefficient 0.", "Sebutan yang tiada mempunyai pekali 0.") : ""));
    }
  };

  /* ---- B2 · two different inputs with the same output: a many-to-one relation, and the axis of symmetry (SP 1.1.2) ---- */
  S.b2 = {
    sp: "1.1.2", tp: 3, marks: 3, title: ["Two inputs, one output", "Dua input, satu output"],
    gen: function (r) {
      var a = K.pick(r, [1, -1, 2, -2, 3]), h = K.ri(r, -3, 3), k = K.ri(r, -6, 6), d = K.ri(r, 1, 3);
      return { a: a, b: -2 * a * h, c: a * h * h + k, h: h, x1: h - d, x2: h + d, v: a * d * d + k };
    },
    text: function (P) {
      var f = mth("<i>f</i>(<i>x</i>) = " + poly(P.a, P.b, P.c));
      return bi("Given the quadratic function " + f + ", find " + mth("<i>f</i>(" + n(P.x1) + ")") + " and " + mth("<i>f</i>(" + n(P.x2) + ")") + ". Then state the equation of the axis of symmetry of the graph.",
        "Diberi fungsi kuadratik " + f + ", cari " + mth("<i>f</i>(" + n(P.x1) + ")") + " dan " + mth("<i>f</i>(" + n(P.x2) + ")") + ". Kemudian nyatakan persamaan paksi simetri bagi graf itu.");
    },
    fields: [
      fld("f1", function (P) { var t = "<i>f</i>(" + n(P.x1) + ")"; return [t, t]; }, function (P) { return P.v; }),
      fld("f2", function (P) { var t = "<i>f</i>(" + n(P.x2) + ")"; return [t, t]; }, function (P) { return P.v; }),
      fld("h", ["axis of symmetry: <i>x</i>", "paksi simetri: <i>x</i>"], function (P) { return P.h; })
    ],
    hints: [
      function (P) { return bi("Substitute the value for every <i>x</i>. Square first: " + mth(par(P.x1) + "<sup>2</sup> = " + n(P.x1 * P.x1)) + ".", "Gantikan nilai itu pada setiap <i>x</i>. Kuasa duakan dahulu: " + mth(par(P.x1) + "<sup>2</sup> = " + n(P.x1 * P.x1)) + "."); },
      function () { return bi("Compare your two answers. Two points of the graph at the same height are equally far from the axis of symmetry.", "Bandingkan dua jawapan anda. Dua titik pada graf yang sama tinggi adalah sama jauh dari paksi simetri."); },
      function (P) { return bi("The axis of symmetry passes midway between them: " + mth("<i>x</i> = (" + n(P.x1) + " + " + par(P.x2) + ") ÷ 2") + ".", "Paksi simetri melalui titik tengah antara kedua-duanya: " + mth("<i>x</i> = (" + n(P.x1) + " + " + par(P.x2) + ") ÷ 2") + "."); }
    ],
    solution: function (P) {
      function line(x) { return eqn("<i>f</i>(" + n(x) + ") = " + lead(P.a) + pb(x) + "<sup>2</sup>" + (P.b ? (P.b < 0 ? " − " : " + ") + n(Math.abs(P.b)) + pb(x) : "") + (P.c ? (P.c < 0 ? " − " : " + ") + n(Math.abs(P.c)) : "") + " = " + n(P.v)); }
      return SOLH + p_(line(P.x1) + line(P.x2)) +
        p_(bi("Two different values of <i>x</i> give the same value of <i>f</i>(<i>x</i>): a quadratic function is a many-to-one relation.", "Dua nilai <i>x</i> yang berbeza memberi nilai <i>f</i>(<i>x</i>) yang sama: fungsi kuadratik ialah hubungan banyak kepada satu.")) +
        p_(bi("The two points are at the same height, so the axis of symmetry is midway between them:", "Kedua-dua titik itu sama tinggi, maka paksi simetri berada di tengah-tengahnya:") +
          eqn("<i>x</i> = " + '<span class="frac"><span>' + n(P.x1) + " + " + par(P.x2) + '</span><span>2</span></span>' + " = " + n(P.h)));
    }
  };

  /* ---- B3 · what a, b and c say about the graph (SP 1.1.3) ---- */
  var SHAPE = [["min", ["∪ , with a minimum point", "∪ , dengan titik minimum"]], ["max", ["∩ , with a maximum point", "∩ , dengan titik maksimum"]]];
  S.b3 = {
    sp: "1.1.3", tp: 3, marks: 3, title: ["Read the graph from the equation", "Baca graf daripada persamaan"],
    gen: function (r) {
      var a = K.pick(r, [1, -1, 2, -2, 3, -3]), h2 = K.ri(r, -6, 6), c = K.ri(r, -8, 8);
      return { a: a, b: -a * h2, c: c, h: h2 / 2 };
    },
    text: function (P) {
      var f = mth("<i>f</i>(<i>x</i>) = " + poly(P.a, P.b, P.c));
      return bi("Without drawing, describe the graph of " + f + ": state its shape, its <i>y</i>-intercept and the equation of its axis of symmetry.",
        "Tanpa melukis, huraikan graf " + f + ": nyatakan bentuknya, pintasan-<i>y</i> dan persamaan paksi simetrinya.");
    },
    fields: [
      { id: "s", label: ["shape", "bentuk"], options: SHAPE, fn: function (P) { return P.a > 0 ? "min" : "max"; } },
      fld("c", ["<i>y</i>-intercept", "pintasan-<i>y</i>"], function (P) { return P.c; }),
      fld("h", ["axis of symmetry: <i>x</i>", "paksi simetri: <i>x</i>"], function (P) { return P.h; }, FRAC)
    ],
    hints: [
      function () { return bi("The sign of <i>a</i> gives the shape: positive opens upward, negative opens downward.", "Tanda <i>a</i> menentukan bentuk: positif terbuka ke atas, negatif terbuka ke bawah."); },
      function () { return bi("On the <i>y</i>-axis, <i>x</i> = 0. Put <i>x</i> = 0 in the function: only <i>c</i> is left.", "Pada paksi-<i>y</i>, <i>x</i> = 0. Gantikan <i>x</i> = 0 dalam fungsi itu: hanya <i>c</i> yang tinggal."); },
      function () { return bi("The axis of symmetry is " + mth("<i>x</i> = −" + '<span class="frac"><span><i>b</i></span><span>2<i>a</i></span></span>') + ". Take care with the signs of <i>a</i> and <i>b</i>.", "Paksi simetri ialah " + mth("<i>x</i> = −" + '<span class="frac"><span><i>b</i></span><span>2<i>a</i></span></span>') + ". Berhati-hati dengan tanda <i>a</i> dan <i>b</i>."); }
    ],
    solution: function (P) {
      var up = P.a > 0;
      return SOLH + p_(mth("<i>a</i> = " + n(P.a)) + (up ? bi(" is positive, so the graph has the shape ∪ and a minimum point.", " adalah positif, maka graf berbentuk ∪ dan mempunyai titik minimum.") : bi(" is negative, so the graph has the shape ∩ and a maximum point.", " adalah negatif, maka graf berbentuk ∩ dan mempunyai titik maksimum."))) +
        p_(bi("When <i>x</i> = 0, ", "Apabila <i>x</i> = 0, ") + mth("<i>f</i>(0) = " + n(P.c)) + bi(": the <i>y</i>-intercept is ", ": pintasan-<i>y</i> ialah ") + n(P.c) + ".") +
        p_(bi("Axis of symmetry:", "Paksi simetri:") + eqn("<i>x</i> = −" + '<span class="frac"><span><i>b</i></span><span>2<i>a</i></span></span>' + " = −" + '<span class="frac"><span>' + par(P.b) + '</span><span>2' + pb(P.a) + '</span></span>' + " = " + frac(-P.b, 2 * P.a))) +
        p_(P.h === 0 ? bi("<i>b</i> = 0, so the axis of symmetry is the <i>y</i>-axis itself.", "<i>b</i> = 0, maka paksi simetri ialah paksi-<i>y</i> itu sendiri.")
          : (P.h > 0 ? bi("It lies to the right of the <i>y</i>-axis (<i>a</i> and <i>b</i> have opposite signs).", "Paksi itu terletak di sebelah kanan paksi-<i>y</i> (<i>a</i> dan <i>b</i> berlainan tanda).") : bi("It lies to the left of the <i>y</i>-axis (<i>a</i> and <i>b</i> have the same sign).", "Paksi itu terletak di sebelah kiri paksi-<i>y</i> (<i>a</i> dan <i>b</i> sama tanda).")));
    }
  };

  /* ---- B4 · roots by factorisation, a = 1 (SP 1.1.6) ---- */
  var ROOT = ["<i>x</i>", "<i>x</i>"];
  S.b4 = {
    sp: "1.1.6", tp: 3, marks: 3, title: ["Solve by factorisation", "Selesaikan dengan pemfaktoran"],
    gen: function (r) { var p = K.nz(r, -9, 9), q = p; while (q === p) q = K.nz(r, -9, 9); return { p: p, q: q, b: -(p + q), c: p * q }; },
    text: function (P) {
      var e = mth(poly(1, P.b, P.c) + " = 0");
      return bi("Solve the quadratic equation " + e + " by factorisation.", "Selesaikan persamaan kuadratik " + e + " dengan kaedah pemfaktoran.");
    },
    fields: [fld("x1", ROOT, function (P) { return Math.min(P.p, P.q); }), fld("x2", ["or <i>x</i>", "atau <i>x</i>"], function (P) { return Math.max(P.p, P.q); })],
    sets: [["x1", "x2"]],
    hints: [
      function (P) { return bi("Look for two numbers whose product is " + n(P.c) + " and whose sum is " + n(P.b) + ".", "Cari dua nombor yang hasil darabnya " + n(P.c) + " dan hasil tambahnya " + n(P.b) + "."); },
      function (P) { return bi("The two numbers are " + n(-P.p) + " and " + n(-P.q) + ". Write the left side as a product of two brackets.", "Dua nombor itu ialah " + n(-P.p) + " dan " + n(-P.q) + ". Tulis sebelah kiri sebagai hasil darab dua kurungan."); },
      function () { return bi("A product is zero only when one of its factors is zero: make each bracket equal to 0.", "Hasil darab bernilai sifar hanya apabila salah satu faktornya sifar: samakan setiap kurungan dengan 0."); }
    ],
    solution: function (P) {
      var lo = Math.min(P.p, P.q), hi = Math.max(P.p, P.q);
      return SOLH + p_(eqn(poly(1, P.b, P.c) + " = 0") + eqn(factor(1, -lo) + factor(1, -hi) + " = 0") +
          eqn(terms([[1, 1], [-lo, 0]]) + " = 0 &nbsp; " + bi("or", "atau") + " &nbsp; " + terms([[1, 1], [-hi, 0]]) + " = 0") + eqn("<i>x</i> = " + n(lo) + " &nbsp; " + bi("or", "atau") + " &nbsp; <i>x</i> = " + n(hi))) +
        p_(bi("Check: ", "Semak: ") + mth(pb(lo) + "<sup>2</sup>" + (P.b ? (P.b < 0 ? " − " : " + ") + n(Math.abs(P.b)) + pb(lo) : "") + (P.c < 0 ? " − " : " + ") + n(Math.abs(P.c)) + " = 0") + " ✓");
    }
  };

  /* ---- B5 · rearrange into the general form first, a ≠ 1 (SP 1.1.6) ---- */
  S.b5 = {
    sp: "1.1.6", tp: 4, marks: 4, title: ["General form first, then factorise", "Bentuk am dahulu, kemudian faktorkan"],
    gen: function (r) {
      var m, k, q, B;
      do { m = K.ri(r, 2, 5); k = K.nz(r, -7, 7); q = K.nz(r, -6, 6); B = -(m * q + k); } while (K.gcd(m, k) !== 1 || B === 0);
      return { m: m, k: k, q: q, A: m, B: B, C: k * q, form: K.ri(r, 0, 2) };   /* (mx − k)(x − q) = 0 */
    },
    text: function (P) {
      var e = P.form === 0 ? terms([[P.A, 2]]) + " = " + terms([[-P.B, 1], [-P.C, 0]]) : P.form === 1 ? terms([[P.A, 2], [P.B, 1]]) + " = " + n(-P.C) : "<i>x</i>" + factor(P.A, P.B) + " = " + n(-P.C);
      return bi("Solve the quadratic equation " + mth(e) + ".", "Selesaikan persamaan kuadratik " + mth(e) + ".");
    },
    fields: [fld("x1", ROOT, function (P) { return Math.min(P.k / P.m, P.q); }, FRAC), fld("x2", ["or <i>x</i>", "atau <i>x</i>"], function (P) { return Math.max(P.k / P.m, P.q); }, FRAC)],
    sets: [["x1", "x2"]],
    hints: [
      function () { return bi("Write the equation in the general form first: every term on the left, 0 on the right.", "Tulis persamaan itu dalam bentuk am dahulu: semua sebutan di sebelah kiri, 0 di sebelah kanan."); },
      function (P) { return bi("In the general form it is " + mth(poly(P.A, P.B, P.C) + " = 0") + ". One bracket starts with " + mth(n(P.m) + "<i>x</i>") + ", the other with <i>x</i>.", "Dalam bentuk am, persamaan itu ialah " + mth(poly(P.A, P.B, P.C) + " = 0") + ". Satu kurungan bermula dengan " + mth(n(P.m) + "<i>x</i>") + ", satu lagi dengan <i>x</i>."); },
      function (P) { return bi("The factors are " + mth(factor(P.m, -P.k) + factor(1, -P.q)) + ". Make each bracket equal to 0; a root may be a fraction.", "Faktornya ialah " + mth(factor(P.m, -P.k) + factor(1, -P.q)) + ". Samakan setiap kurungan dengan 0; punca boleh berbentuk pecahan."); }
    ],
    solution: function (P) {
      var or = " &nbsp; " + bi("or", "atau") + " &nbsp; ";
      return SOLH + p_(bi("General form:", "Bentuk am:") + eqn(poly(P.A, P.B, P.C) + " = 0") + bi("Factorise:", "Faktorkan:") + eqn(factor(P.m, -P.k) + factor(1, -P.q) + " = 0") +
          eqn(terms([[P.m, 1], [-P.k, 0]]) + " = 0" + or + terms([[1, 1], [-P.q, 0]]) + " = 0") + eqn("<i>x</i> = " + frac(P.k, P.m) + or + "<i>x</i> = " + n(P.q))) +
        p_(bi("Type a fraction with a slash, for example ", "Taip pecahan dengan garis condong, contohnya ") + (P.k < 0 ? "-" : "") + Math.abs(P.k) + "/" + P.m + ".");
    }
  };

  /* ---- B6 · what "root" means: one root is given, a constant is unknown (SP 1.1.5) ---- */
  S.b6 = {
    sp: "1.1.5", tp: 4, marks: 4, title: ["A root satisfies the equation", "Punca memuaskan persamaan"],
    gen: function (r) { var p = K.nz(r, -8, 8), q = p; while (q === p) q = K.nz(r, -8, 8); return { p: p, q: q, b: -(p + q), c: p * q, v: K.ri(r, 0, 1) }; },
    eq: function (P) {   /* v = 0: the constant is unknown; v = 1: the coefficient of x is unknown */
      return P.v === 0 ? terms([[1, 2], [P.b, 1]]) + " + <i>k</i> = 0" : X2 + " + <i>k</i><i>x</i>" + (P.c < 0 ? " − " : " + ") + n(Math.abs(P.c)) + " = 0";
    },
    text: function (P) {
      var e = mth(S.b6.eq(P));
      return bi("Given that " + mth("<i>x</i> = " + n(P.p)) + " is a root of the quadratic equation " + e + ", find the value of <i>k</i> and the other root.",
        "Diberi " + mth("<i>x</i> = " + n(P.p)) + " ialah satu punca bagi persamaan kuadratik " + e + ", cari nilai <i>k</i> dan punca yang satu lagi.");
    },
    fields: [fld("k", ["<i>k</i>", "<i>k</i>"], function (P) { return P.v === 0 ? P.c : P.b; }), fld("q", ["the other root: <i>x</i>", "punca yang satu lagi: <i>x</i>"], function (P) { return P.q; })],
    hints: [
      function (P) { return bi("A root is a value of <i>x</i> that makes the equation true. Substitute " + mth("<i>x</i> = " + n(P.p)) + ".", "Punca ialah nilai <i>x</i> yang menjadikan persamaan itu benar. Gantikan " + mth("<i>x</i> = " + n(P.p)) + "."); },
      function () { return bi("After substituting, the only unknown is <i>k</i>. Solve for it.", "Selepas penggantian, satu-satunya anu ialah <i>k</i>. Selesaikan untuk mendapatkannya."); },
      function (P) { return bi("Write the equation with your value of <i>k</i> and factorise. One bracket is " + mth(factor(1, -P.p)) + ".", "Tulis persamaan dengan nilai <i>k</i> anda dan faktorkan. Satu kurungan ialah " + mth(factor(1, -P.p)) + "."); }
    ],
    solution: function (P) {
      var sub = P.v === 0 ? pb(P.p) + "<sup>2</sup>" + (P.b ? (P.b < 0 ? " − " : " + ") + n(Math.abs(P.b)) + pb(P.p) : "") + " + <i>k</i> = 0"
        : pb(P.p) + "<sup>2</sup> + <i>k</i>" + pb(P.p) + (P.c < 0 ? " − " : " + ") + n(Math.abs(P.c)) + " = 0";
      var kval = P.v === 0 ? P.c : P.b;
      return SOLH + p_(bi("Substitute ", "Gantikan ") + mth("<i>x</i> = " + n(P.p)) + ":" + eqn(sub) + eqn("<i>k</i> = " + n(kval))) +
        p_(bi("The equation is ", "Persamaan itu ialah ") + mth(poly(1, P.b, P.c) + " = 0") + "." + eqn(factor(1, -P.p) + factor(1, -P.q) + " = 0") + eqn("<i>x</i> = " + n(P.p) + " &nbsp; " + bi("or", "atau") + " &nbsp; <i>x</i> = " + n(P.q))) +
        p_(bi("The other root is ", "Punca yang satu lagi ialah ") + mth("<i>x</i> = " + n(P.q)) + ".");
    }
  };

  /* ---- B7 · everything a sketch needs (SP 1.1.7) ---- */
  S.b7 = {
    sp: "1.1.7", tp: 4, marks: 5, title: ["What a sketch must show", "Apa yang mesti ada pada lakaran"],
    gen: function (r) {
      var a = K.pick(r, [1, -1, 1, -1, 2, -2]), p, q;
      do { p = K.ri(r, -5, 5); q = K.ri(r, -5, 5); } while (p >= q || (q - p) % 2 !== 0 || q - p > 6);
      var h = (p + q) / 2;
      return { a: a, p: p, q: q, b: -a * (p + q), c: a * p * q, h: h, k: -a * (q - p) * (q - p) / 4 };
    },
    text: function (P) {
      var f = mth("<i>f</i>(<i>x</i>) = " + poly(P.a, P.b, P.c)), tp = P.a > 0 ? ["minimum", "minimum"] : ["maximum", "maksimum"];
      return bi("You are going to sketch the graph of " + f + ". Find the <i>y</i>-intercept, the two <i>x</i>-intercepts, the equation of the axis of symmetry and the coordinates of the " + tp[0] + " point.",
        "Anda akan melakar graf " + f + ". Cari pintasan-<i>y</i>, dua pintasan-<i>x</i>, persamaan paksi simetri dan koordinat titik " + tp[1] + ".");
    },
    fields: [
      fld("c", ["<i>y</i>-intercept", "pintasan-<i>y</i>"], function (P) { return P.c; }),
      fld("x1", ["<i>x</i>-intercept", "pintasan-<i>x</i>"], function (P) { return P.p; }),
      fld("x2", ["and", "dan"], function (P) { return P.q; }),
      fld("h", ["axis of symmetry: <i>x</i>", "paksi simetri: <i>x</i>"], function (P) { return P.h; }),
      fld("k", function (P) { return P.a > 0 ? ["minimum point: <i>y</i>", "titik minimum: <i>y</i>"] : ["maximum point: <i>y</i>", "titik maksimum: <i>y</i>"]; }, function (P) { return P.k; })
    ],
    sets: [["x1", "x2"]],
    hints: [
      function () { return bi("<i>y</i>-intercept: put <i>x</i> = 0. <i>x</i>-intercepts: solve <i>f</i>(<i>x</i>) = 0 by factorisation.", "Pintasan-<i>y</i>: gantikan <i>x</i> = 0. Pintasan-<i>x</i>: selesaikan <i>f</i>(<i>x</i>) = 0 dengan pemfaktoran."); },
      function (P) { return bi(Math.abs(P.a) === 1 && P.a > 0 ? "The factors are " + mth(factor(1, -P.p) + factor(1, -P.q)) + "." : "Take out the common factor " + n(P.a) + " first: " + mth(lead(P.a) + factor(1, -P.p) + factor(1, -P.q) + " = 0") + ".",
        Math.abs(P.a) === 1 && P.a > 0 ? "Faktornya ialah " + mth(factor(1, -P.p) + factor(1, -P.q)) + "." : "Keluarkan faktor sepunya " + n(P.a) + " dahulu: " + mth(lead(P.a) + factor(1, -P.p) + factor(1, -P.q) + " = 0") + "."); },
      function () { return bi("The axis of symmetry is midway between the two <i>x</i>-intercepts. Substitute that <i>x</i> into <i>f</i>(<i>x</i>) for the <i>y</i>-coordinate of the turning point.", "Paksi simetri berada di tengah-tengah dua pintasan-<i>x</i>. Gantikan nilai <i>x</i> itu ke dalam <i>f</i>(<i>x</i>) untuk mendapatkan koordinat-<i>y</i> titik pusingan."); }
    ],
    solution: function (P) {
      var up = P.a > 0;
      return SOLH + p_(mth("<i>a</i> = " + n(P.a)) + (up ? bi(": shape ∪, minimum point.", ": bentuk ∪, titik minimum.") : bi(": shape ∩, maximum point.", ": bentuk ∩, titik maksimum.")) + " " + bi("<i>y</i>-intercept: ", "Pintasan-<i>y</i>: ") + mth("<i>f</i>(0) = " + n(P.c)) + ".") +
        p_(bi("<i>x</i>-intercepts, from <i>f</i>(<i>x</i>) = 0:", "Pintasan-<i>x</i>, daripada <i>f</i>(<i>x</i>) = 0:") + eqn(lead(P.a) + factor(1, -P.p) + factor(1, -P.q) + " = 0") + eqn("<i>x</i> = " + n(P.p) + " &nbsp; " + bi("or", "atau") + " &nbsp; <i>x</i> = " + n(P.q))) +
        p_(bi("Axis of symmetry, midway between them:", "Paksi simetri, di tengah-tengah kedua-duanya:") + eqn("<i>x</i> = " + '<span class="frac"><span>' + n(P.p) + " + " + par(P.q) + '</span><span>2</span></span>' + " = " + n(P.h))) +
        p_((up ? bi("Minimum point: ", "Titik minimum: ") : bi("Maximum point: ", "Titik maksimum: ")) + mth("<i>f</i>(" + n(P.h) + ") = " + n(P.k)) + bi(", so the point is ", ", maka titik itu ialah ") + mth("(" + n(P.h) + ", " + n(P.k) + ")") + ".") +
        K.sketch(P.a, P.b, P.c, { roots: [P.p, P.q] }) +
        p_('<span class="slipnote">' + bi("A sketch is not drawn to scale, but it must show the shape, the intercepts, the axis of symmetry and the turning point.", "Lakaran tidak dilukis mengikut skala, tetapi mesti menunjukkan bentuk, pintasan, paksi simetri dan titik pusingan.") + "</span>");
    }
  };

  /* ---- B8 · a situation: form the equation, solve it, and keep only the root that makes sense (SP 1.1.4, 1.1.8) ---- */
  var RECT = [["vegetable plot", "batas sayur"], ["carpet", "permaidani"], ["notice board", "papan kenyataan"]];
  S.b8 = {
    sp: "1.1.8", tp: 5, marks: 5, title: ["From a situation to an answer", "Daripada situasi kepada jawapan"],
    gen: function (r) {
      var v = K.ri(r, 0, 2);
      if (v === 0) { var w = K.ri(r, 3, 12), d = K.ri(r, 1, 8); return { v: 0, w: w, d: d, A: w * (w + d), thing: K.ri(r, 0, RECT.length - 1) }; }
      if (v === 1) { var T = K.ri(r, 3, 6), s = K.ri(r, 1, 2); return { v: 1, T: T, s: s, u: 5 * (T - s), h0: 5 * T * s }; }
      var odd = K.ri(r, 0, 1), x = 2 * K.ri(r, 2, 7) + odd; return { v: 2, odd: odd, x: x, N: x * (x + 2) };
    },
    text: function (P) {
      if (P.v === 0) { var t = RECT[P.thing];
        return bi("The length of a rectangular " + t[0] + " is " + n(P.d) + " m more than its width. Its area is " + n(P.A) + " m<sup>2</sup>. Find the width and the length of the " + t[0] + ".",
          "Panjang sebuah " + t[1] + " berbentuk segi empat tepat ialah " + n(P.d) + " m lebih daripada lebarnya. Luasnya ialah " + n(P.A) + " m<sup>2</sup>. Cari lebar dan panjang " + t[1] + " itu."); }
      if (P.v === 1) { var h = mth("<i>h</i> = " + terms([[-5, 2], [P.u, 1], [P.h0, 0]], "t"));
        return bi("A ball is thrown upward from the top of a building. Its height, <i>h</i> metres, above the ground after <i>t</i> seconds is " + h + ". Find the height from which the ball is thrown, and the time it takes to reach the ground.",
          "Sebiji bola dilontar ke atas dari puncak sebuah bangunan. Tinggi bola itu, <i>h</i> meter, dari permukaan tanah selepas <i>t</i> saat ialah " + h + ". Cari ketinggian tempat bola itu dilontar, dan masa yang diambil untuk bola itu sampai ke tanah."); }
      return bi("The product of two consecutive positive " + (P.odd ? "odd" : "even") + " numbers is " + n(P.N) + ". Find the two numbers.",
        "Hasil darab dua nombor " + (P.odd ? "ganjil" : "genap") + " positif yang berturutan ialah " + n(P.N) + ". Cari dua nombor itu.");
    },
    fields: [
      fld("u1", function (P) { return P.v === 0 ? ["width", "lebar"] : P.v === 1 ? ["height at the start", "ketinggian mula"] : ["smaller number", "nombor yang lebih kecil"]; }, function (P) { return P.v === 0 ? P.w : P.v === 1 ? P.h0 : P.x; }, { unit: function (P) { return P.v === 2 ? "" : "m"; } }),
      fld("u2", function (P) { return P.v === 0 ? ["length", "panjang"] : P.v === 1 ? ["time to reach the ground", "masa sampai ke tanah"] : ["larger number", "nombor yang lebih besar"]; }, function (P) { return P.v === 0 ? P.w + P.d : P.v === 1 ? P.T : P.x + 2; }, { unit: function (P) { return P.v === 0 ? "m" : P.v === 1 ? "s" : ""; } })
    ],
    hints: [
      function (P) { return P.v === 0 ? bi("Let the width be <i>x</i> m. Then the length is " + mth("(<i>x</i> + " + n(P.d) + ")") + " m, and width × length = area.", "Katakan lebar ialah <i>x</i> m. Maka panjang ialah " + mth("(<i>x</i> + " + n(P.d) + ")") + " m, dan lebar × panjang = luas.")
        : P.v === 1 ? bi("At the start, <i>t</i> = 0. On the ground, <i>h</i> = 0.", "Pada permulaan, <i>t</i> = 0. Di atas tanah, <i>h</i> = 0.")
        : bi("Let the smaller number be <i>x</i>. The next " + (P.odd ? "odd" : "even") + " number is " + mth("<i>x</i> + 2") + ".", "Katakan nombor yang lebih kecil ialah <i>x</i>. Nombor " + (P.odd ? "ganjil" : "genap") + " yang berikutnya ialah " + mth("<i>x</i> + 2") + "."); },
      function (P) { return P.v === 0 ? bi("The equation is " + mth("<i>x</i>(<i>x</i> + " + n(P.d) + ") = " + n(P.A)) + ". Expand it and write it in the general form.", "Persamaannya ialah " + mth("<i>x</i>(<i>x</i> + " + n(P.d) + ") = " + n(P.A)) + ". Kembangkan dan tulis dalam bentuk am.")
        : P.v === 1 ? bi("Solve " + mth(terms([[-5, 2], [P.u, 1], [P.h0, 0]], "t") + " = 0") + ". Dividing every term by −5 makes the factorisation easier.", "Selesaikan " + mth(terms([[-5, 2], [P.u, 1], [P.h0, 0]], "t") + " = 0") + ". Membahagi setiap sebutan dengan −5 memudahkan pemfaktoran.")
        : bi("The equation is " + mth("<i>x</i>(<i>x</i> + 2) = " + n(P.N)) + ". Expand it and write it in the general form.", "Persamaannya ialah " + mth("<i>x</i>(<i>x</i> + 2) = " + n(P.N)) + ". Kembangkan dan tulis dalam bentuk am."); },
      function (P) { return P.v === 1 ? bi("The equation has two roots, but a time cannot be negative. Keep the root that fits the situation.", "Persamaan itu mempunyai dua punca, tetapi masa tidak boleh negatif. Ambil punca yang sesuai dengan situasi.")
        : P.v === 0 ? bi("The equation has two roots, but a width cannot be negative. Keep the root that fits the situation.", "Persamaan itu mempunyai dua punca, tetapi lebar tidak boleh negatif. Ambil punca yang sesuai dengan situasi.")
        : bi("The equation has two roots, but the numbers are positive. Keep the root that fits the situation.", "Persamaan itu mempunyai dua punca, tetapi nombor itu positif. Ambil punca yang sesuai dengan situasi."); }
    ],
    solution: function (P) {
      var or = " &nbsp; " + bi("or", "atau") + " &nbsp; ";
      if (P.v === 0) return SOLH + p_(bi("Let the width be <i>x</i> m; the length is ", "Katakan lebar ialah <i>x</i> m; panjang ialah ") + mth("(<i>x</i> + " + n(P.d) + ")") + " m." + eqn("<i>x</i>(<i>x</i> + " + n(P.d) + ") = " + n(P.A)) + eqn(poly(1, P.d, -P.A) + " = 0") + eqn(factor(1, -P.w) + factor(1, P.w + P.d) + " = 0") + eqn("<i>x</i> = " + n(P.w) + or + "<i>x</i> = " + n(-(P.w + P.d)))) +
        p_(bi("A width cannot be negative, so <i>x</i> = ", "Lebar tidak boleh negatif, maka <i>x</i> = ") + n(P.w) + bi(". Width = ", ". Lebar = ") + n(P.w) + bi(" m, length = ", " m, panjang = ") + n(P.w + P.d) + " m.") +
        p_(bi("Check: ", "Semak: ") + mth(n(P.w) + " × " + n(P.w + P.d) + " = " + n(P.A)) + " ✓");
      if (P.v === 1) return SOLH + p_(bi("At the start, <i>t</i> = 0: ", "Pada permulaan, <i>t</i> = 0: ") + mth("<i>h</i> = " + n(P.h0)) + bi(". The ball is thrown from a height of ", ". Bola dilontar dari ketinggian ") + n(P.h0) + " m.") +
        p_(bi("On the ground, <i>h</i> = 0:", "Di atas tanah, <i>h</i> = 0:") + eqn(terms([[-5, 2], [P.u, 1], [P.h0, 0]], "t") + " = 0") + eqn(terms([[1, 2], [-(P.T - P.s), 1], [-P.T * P.s, 0]], "t") + " = 0 &nbsp; (÷ −5)") + eqn(factor(1, -P.T, "t") + factor(1, P.s, "t") + " = 0") + eqn("<i>t</i> = " + n(P.T) + or + "<i>t</i> = " + n(-P.s))) +
        p_(bi("A time cannot be negative, so the ball reaches the ground after ", "Masa tidak boleh negatif, maka bola sampai ke tanah selepas ") + n(P.T) + bi(" seconds.", " saat.")) +
        p_(bi("Check: ", "Semak: ") + mth("−5" + pb(P.T) + "<sup>2</sup> + " + n(P.u) + pb(P.T) + " + " + n(P.h0) + " = 0") + " ✓");
      return SOLH + p_(bi("Let the smaller number be <i>x</i>; the larger is ", "Katakan nombor yang lebih kecil ialah <i>x</i>; yang lebih besar ialah ") + mth("<i>x</i> + 2") + "." + eqn("<i>x</i>(<i>x</i> + 2) = " + n(P.N)) + eqn(poly(1, 2, -P.N) + " = 0") + eqn(factor(1, -P.x) + factor(1, P.x + 2) + " = 0") + eqn("<i>x</i> = " + n(P.x) + or + "<i>x</i> = " + n(-(P.x + 2)))) +
        p_(bi("The numbers are positive, so <i>x</i> = ", "Nombor itu positif, maka <i>x</i> = ") + n(P.x) + bi(". The numbers are ", ". Dua nombor itu ialah ") + n(P.x) + bi(" and ", " dan ") + n(P.x + 2) + ".") +
        p_(bi("Check: ", "Semak: ") + mth(n(P.x) + " × " + n(P.x + 2) + " = " + n(P.N)) + " ✓");
    }
  };

  var ORDER = ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"];
  function register(EX) { ORDER.forEach(function (id) { EX.define(id, S[id]); }); if (EX.ready) EX.ready(); }
  return { version: 1, chapter: "t4b01", order: ORDER, specs: S, register: register };
});
