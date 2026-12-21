/* SPDX-License-Identifier: CC-BY-NC-SA-4.0
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 * Licence: this file holds the item wording (stems, steps, hints), so it is content under CC BY-NC-SA 4.0
 * (owner decision, 21 Dec 2026). The engine in lib/ stays MIT.
 *
 * Prerequisite checks from Form 1 and Form 2 for T4 Bab 1 (Semak Asas, and Baiki when a check fails).
 * Eight item families. Chapter numbers for Form 1 are from memory and must be checked against the DSKP.
 * Misconception ids reuse the T4 Bab 1 catalogue until a shared catalogue exists.
 */
(function (root) {
  'use strict';
  var ML = root.ML || require('../lib/mathlib.js');
  var F = root.F || require('../lib/familylib.js');
  var T = ML.T, S = ML.same, n = ML.n, par = ML.par, poly = ML.poly, quad = ML.quad, lin = ML.lin;
  function m(s) { return '$' + s + '$'; }
  function mis() { return Array.prototype.slice.call(arguments).map(function (k) { return 't4b01.' + k; }); }
  function val(v) { return S(m(n(v))); }
  function vOpts(list) { return list.map(function (d) { return { text: val(d.v), values: { v: d.v }, mis: d.mis }; }); }
  function one(label) { return [{ k: 'v', type: 'int', label: label }]; }   // the label names what is worked out, so a key line reads in full
  var BASIC = ['R0', 'R2', 'R3a'];

  /* p01: operations on integers (T1 Bab 1) */
  F.define('pre.f1b01.integers', {
    skill: 'pre.f1b01.integers', sp: ['T1 1.2'], rungs: BASIC, title: T('Operasi integer', 'Operations on integers'),
    gen: function (R) { return { kind: R.pick(['add', 'sub', 'mul']), a: R.int(2, 9), b: R.int(2, 9) }; },
    ok: function (P) { return P.a !== P.b; },
    expr: function (P) { return { add: '-' + P.a + ' + ' + P.b, sub: P.a + ' - (-' + P.b + ')', mul: '(-' + P.a + ') \\times (-' + P.b + ')' }[P.kind]; },
    value: function (P) { return { add: P.b - P.a, sub: P.a + P.b, mul: P.a * P.b }[P.kind]; },
    ask: function (P) { var e = m(this.expr(P)); return T('Hitung ' + e + '.', 'Work out ' + e + '.'); },
    slots: function (P) { return one(S(m(this.expr(P) + ' ='))); },
    answer: function (P) { return { v: this.value(P) }; },
    key: function (P) { return val(this.value(P)); },
    distractors: function (P) {
      var a = P.a, b = P.b;
      if (P.kind === 'add') return vOpts([{ v: a + b, mis: mis('m10') }, { v: -a - b, mis: mis('m10') }, { v: a - b, mis: mis('m04') }]);
      if (P.kind === 'sub') return vOpts([{ v: a - b, mis: mis('m18') }, { v: -a - b, mis: mis('m10') }, { v: b - a, mis: mis('m04') }]);
      return vOpts([{ v: -a * b, mis: mis('m10') }, { v: -a - b, mis: mis('m17') }, { v: a + b, mis: mis('m17') }]);
    },
    hints: function (P) {
      return [{ add: T('Mula di ' + m('-' + P.a) + ' pada garis nombor dan bergerak ' + P.b + ' unit ke kanan.', 'Start at ' + m('-' + P.a) + ' on the number line and move ' + P.b + ' units to the right.'),
        sub: T('Menolak nombor negatif sama dengan menambah nombor positif.', 'Subtracting a negative number is the same as adding a positive number.'),
        mul: T('Negatif darab negatif memberi positif.', 'A negative times a negative gives a positive.') }[P.kind]];
    },
    steps: function (P) {
      var v = this.value(P);
      return [{ id: 'calc', say: this.hints(P)[0], math: this.expr(P) + ' = ' + n(v), blank: { slots: this.slots(P), answer: { v: v } } }];
    }
  });

  /* p02: squares of negative numbers (T1 Bab 3) */
  F.define('pre.f1b03.squares', {
    skill: 'pre.f1b03.squares', sp: ['T1 3.1'], rungs: BASIC, title: T('Kuasa dua nombor negatif', 'Squares of negative numbers'),
    gen: function (R) { return { kind: R.pick(['sq', 'sq', 'neg']), k: R.int(3, 15) }; },
    expr: function (P) { return P.kind === 'sq' ? '(-' + P.k + ')^{2}' : '-' + P.k + '^{2}'; },
    ask: function (P) { var e = m(this.expr(P)); return T('Hitung ' + e + '.', 'Work out ' + e + '.'); },
    slots: function (P) { return one(S(m(this.expr(P) + ' ='))); },
    answer: function (P) { return { v: P.kind === 'sq' ? P.k * P.k : -P.k * P.k }; },
    key: function (P) { return val(P.kind === 'sq' ? P.k * P.k : -P.k * P.k); },
    distractors: function (P) {
      var k = P.k, right = P.kind === 'sq' ? k * k : -k * k;
      return vOpts([{ v: -right, mis: mis('m19') }, { v: -2 * k, mis: mis('m34') }, { v: 2 * k, mis: mis('m34') }]);
    },
    hints: function (P) {
      return [P.kind === 'sq' ? T('Kuasa dua bermaksud darab dengan dirinya sendiri: ' + m('(-' + P.k + ') \\times (-' + P.k + ')') + '.', 'Squaring means multiplying by itself: ' + m('(-' + P.k + ') \\times (-' + P.k + ')') + '.')
        : T('Tanpa kurungan, kuasa dua dikira dahulu, kemudian tanda negatif.', 'Without brackets, the square is worked out first, then the negative sign.')];
    },
    steps: function (P) {
      var v = P.kind === 'sq' ? P.k * P.k : -P.k * P.k;
      var e = P.kind === 'sq' ? '(-' + P.k + ')^{2} = (-' + P.k + ') \\times (-' + P.k + ') = ' + v : '-' + P.k + '^{2} = -(' + P.k + ' \\times ' + P.k + ') = ' + n(v);
      return [{ id: 'calc', say: this.hints(P)[0], math: e, blank: { slots: this.slots(P), answer: { v: v } } }];
    }
  });

  /* p03: coefficients of algebraic terms (T1 Bab 5) */
  F.define('pre.f1b05.terms', {
    skill: 'pre.f1b05.terms', sp: ['T1 5.1'], rungs: BASIC, title: T('Pekali sebutan algebra', 'Coefficients of algebraic terms'),
    gen: function (R) {
      var c = R.chance(0.4) ? R.pick([1, -1]) : R.nz(-9, 9), p = R.pick([1, 2]), other = R.nz(-9, 9);
      return { c: c, p: p, other: other, expr: R.chance(0.5) ? poly([[c, p], [other, 0]]) : poly([[other, 0], [c, p]]) };
    },
    ask: function (P) { var t = m(P.p === 2 ? 'x^{2}' : 'x'); return T('Nyatakan pekali bagi ' + t + ' dalam ' + m(P.expr) + '.', 'State the coefficient of ' + t + ' in ' + m(P.expr) + '.'); },
    slots: function (P) { var t = m(P.p === 2 ? 'x^{2}' : 'x'); return one(T('pekali ' + t + ' =', 'coefficient of ' + t + ' =')); },
    answer: function (P) { return { v: P.c }; },
    key: function (P) { return val(P.c); },
    distractors: function (P) {
      var out = [];
      if (Math.abs(P.c) === 1) out.push({ v: 0, mis: mis('m05') });
      if (P.c < 0) out.push({ v: -P.c, mis: mis('m04') });
      out.push({ v: P.p, mis: mis('m13') });
      out.push({ v: P.other, mis: mis('m13') });
      out.push({ v: P.c + P.other, mis: mis('m28') });
      return vOpts(out);
    },
    hints: function (P) { return [T('Pekali ialah nombor yang didarab dengan pemboleh ubah, bersama tandanya. ' + m('x') + ' bermaksud ' + m('1x') + '.', 'The coefficient is the number multiplying the variable, with its sign. ' + m('x') + ' means ' + m('1x') + '.')]; },
    steps: function (P) {
      var t = P.p === 2 ? 'x^{2}' : 'x';
      return [{ id: 'read', goal: T('Cari nombor yang didarab dengan ' + m(t) + ', bersama tandanya.', 'Find the number multiplying ' + m(t) + ', with its sign.'), say: this.hints(P)[0], math: poly([[P.c, P.p]]) + ' = ' + par(P.c) + ' \\times ' + t, blank: { slots: this.slots(P), answer: { v: P.c } } }];
    }
  });

  /* p04: expand two brackets (T2 Bab 2) */
  function bc(P) { return [P.p + P.q, P.p * P.q]; }
  var BC = [{ k: 'b', type: 'int', label: S(m('b =')) }, { k: 'c', type: 'int', label: S(m('c =')) }];
  F.define('pre.f2b02.expand', {
    skill: 'pre.f2b02.expand', sp: ['T2 2.1'], rungs: BASIC, title: T('Kembangkan dua kurungan', 'Expand two brackets'),
    gen: function (R) { return { p: R.nz(-7, 7), q: R.nz(-7, 7) }; },
    ok: function (P) { return P.p + P.q !== 0 && P.p * P.q !== P.p + P.q; },
    ask: function (P, rung) {
      var e = m(lin(1, P.p) + lin(1, P.q));
      if (rung === 'R3a') return T('Kembangkan ' + e + '.', 'Expand ' + e + '.');
      return T('Kembangkan ' + e + ' dan tulis dalam bentuk ' + m('x^{2} + bx + c') + '. Nyatakan ' + m('b') + ' dan ' + m('c') + '.', 'Expand ' + e + ' and write it in the form ' + m('x^{2} + bx + c') + '. State ' + m('b') + ' and ' + m('c') + '.');
    },
    slots: function () { return BC; },
    answer: function (P) { var v = bc(P); return { b: v[0], c: v[1] }; },
    key: function (P) { var v = bc(P); return S(m(quad(1, v[0], v[1]))); },
    distractors: function (P) {
      var v = bc(P);
      return [{ text: S(m(quad(1, 0, v[1]))), values: { b: 0, c: v[1] }, mis: mis('m28') }, { text: S(m(quad(1, v[1], v[0]))), values: { b: v[1], c: v[0] }, mis: mis('m13') },
        { text: S(m(quad(1, v[0], -v[1]))), values: { b: v[0], c: -v[1] }, mis: mis('m10') }];
    },
    hints: function () { return [T('Darab setiap sebutan dalam kurungan pertama dengan setiap sebutan dalam kurungan kedua: empat hasil darab.', 'Multiply every term in the first bracket by every term in the second: four products.')]; },
    steps: function (P) {
      var v = bc(P);
      return [{ id: 'four', say: this.hints(P)[0], math: poly([[1, 2], [P.q, 1], [P.p, 1], [P.p * P.q, 0]]) },
        { id: 'collect', say: T('Kumpulkan sebutan serupa.', 'Collect like terms.'), math: quad(1, v[0], v[1]), blank: { slots: BC, answer: { b: v[0], c: v[1] } } }];
    }
  });

  /* p05: factorise x^2 + bx + c and x^2 - k^2 (T2 Bab 2) */
  var UV = [{ k: 'u', type: 'int', unordered: 'f', label: S(m('(x + \\square)')) }, { k: 'v', type: 'int', unordered: 'f', label: S(m('(x + \\square)')) }];
  function factText(u, v) { return S(m(lin(1, u) + lin(1, v))); }
  F.define('pre.f2b02.factorise', {
    skill: 'pre.f2b02.factorise', sp: ['T2 2.2'], rungs: BASIC, title: T('Faktorkan ungkapan kuadratik', 'Factorise a quadratic expression'),
    gen: function (R) {
      if (R.chance(0.3)) { var k = R.int(2, 9); return { kind: 'dos', u: -k, v: k }; }
      return { kind: 'tri', u: R.nz(-8, 8), v: R.nz(-8, 8) };
    },
    ok: function (P) { return P.kind === 'dos' || (P.u + P.v !== 0 && P.u !== P.v && Math.abs(P.u * P.v) <= 48 && this.alt(P) !== null); },
    alt: function (P) {                               // a pair with the right product and the wrong sum (m23)
      var c = P.u * P.v, b = P.u + P.v;
      for (var d = 1; d <= Math.abs(c); d++) {
        if (c % d) continue;
        var pairs = [[d, c / d], [-d, -c / d]];
        for (var i = 0; i < 2; i++) {
          var x = pairs[i][0], y = pairs[i][1];
          if (x + y !== b && !((x === P.u && y === P.v) || (x === P.v && y === P.u)) && !((x === -P.u && y === -P.v) || (x === -P.v && y === -P.u))) return [x, y];
        }
      }
      return null;
    },
    ask: function (P) { var e = m(quad(1, P.u + P.v, P.u * P.v)); return T('Faktorkan ' + e + '.', 'Factorise ' + e + '.'); },
    slots: function () { return UV; },
    answer: function (P) { return { u: P.u, v: P.v }; },
    key: function (P) { return factText(P.u, P.v); },
    distractors: function (P) {
      if (P.kind === 'dos') {
        var k = P.v;
        return [{ text: S(m('(x - ' + k + ')^{2}')), values: { u: -k, v: -k }, mis: mis('m28') }, { text: S(m('(x + ' + k + ')^{2}')), values: { u: k, v: k }, mis: mis('m28') },
          { text: S(m('(x - ' + k * k + ')(x + 1)')), values: { u: -k * k, v: 1 }, mis: mis('m23') }];
      }
      var a = this.alt(P);
      return [{ text: factText(-P.u, -P.v), values: { u: -P.u, v: -P.v }, mis: mis('m10') }, { text: factText(a[0], a[1]), values: { u: a[0], v: a[1] }, mis: mis('m23') },
        { text: S(m('x' + lin(1, P.u + P.v) + ' + ' + par(P.u * P.v))), mis: mis('m28') }];
    },
    hints: function (P) {
      return [P.kind === 'dos' ? T('Ini beza dua kuasa dua: ' + m('x^{2} - k^{2} = (x - k)(x + k)') + '.', 'This is a difference of two squares: ' + m('x^{2} - k^{2} = (x - k)(x + k)') + '.')
        : T('Cari dua nombor yang hasil darabnya ' + m(n(P.u * P.v)) + ' dan hasil tambahnya ' + m(n(P.u + P.v)) + '.', 'Find two numbers whose product is ' + m(n(P.u * P.v)) + ' and whose sum is ' + m(n(P.u + P.v)) + '.')];
    },
    steps: function (P) { return [{ id: 'fact', say: this.hints(P)[0], math: quad(1, P.u + P.v, P.u * P.v) + ' = ' + lin(1, P.u) + lin(1, P.v), blank: { slots: UV, answer: { u: P.u, v: P.v } } }]; }
  });

  /* p06: linear equations (T1 Bab 6) */
  F.define('pre.f1b06.linear', {
    skill: 'pre.f1b06.linear', sp: ['T1 6.2'], rungs: BASIC, title: T('Persamaan linear', 'Linear equations'),
    gen: function (R) { var p = R.pick([2, 3, 4, 5]), x = R.nz(-6, 6), q = R.nz(-9, 9); return { p: p, q: q, x: x, r: p * x + q }; },
    ok: function (P) { return P.r !== 0 && P.r !== P.q; },
    ask: function (P) { var e = m(poly([[P.p, 1], [P.q, 0]]) + ' = ' + n(P.r)); return T('Selesaikan ' + e + '.', 'Solve ' + e + '.'); },
    slots: function () { return [{ k: 'x', type: 'num', label: S(m('x =')) }]; },
    answer: function (P) { return { x: P.x }; },
    key: function (P) { return S(m('x = ' + n(P.x))); },
    distractors: function (P) {
      var w1 = (P.r + P.q) / P.p, w2 = P.r - P.q, w3 = P.p / (P.r - P.q);
      return [{ text: S(m('x = ' + ML.fr(P.r + P.q, P.p))), values: { x: w1 }, mis: mis('m18') }, { text: S(m('x = ' + n(w2))), values: { x: w2 }, mis: mis('m27') },
        { text: S(m('x = ' + ML.fr(P.p, P.r - P.q))), values: { x: w3 }, mis: mis('m27') }];
    },
    hints: function (P) { return [T('Pindahkan ' + m(n(P.q)) + ' ke sebelah kanan (tanda bertukar), kemudian bahagi dengan ' + m(n(P.p)) + '.', 'Move ' + m(n(P.q)) + ' to the right side (its sign changes), then divide by ' + m(n(P.p)) + '.')]; },
    steps: function (P) {
      return [{ id: 'move', say: T('Pindahkan pemalar.', 'Move the constant.'), math: P.p + 'x = ' + n(P.r) + ' - ' + par(P.q) + ' = ' + n(P.r - P.q) },
        { id: 'div', say: T('Bahagi dengan pekali ' + m('x') + '.', 'Divide by the coefficient of ' + m('x') + '.'), math: 'x = ' + n(P.x), blank: { slots: [{ k: 'x', type: 'num', label: S(m('x =')) }], answer: { x: P.x } } }];
    }
  });

  /* p07: evaluate a function and read coordinates (T2 Bab 7 and 8) */
  F.define('pre.f2b07.coords', {
    skill: 'pre.f2b07.coords', sp: ['T2 7.1', 'T2 8.1'], rungs: BASIC, title: T('Nilai fungsi dan koordinat', 'Function values and coordinates'),
    gen: function (R) { var a = R.pick([1, 2, -1]), b = R.int(-5, 5), c = R.nz(-6, 6), k = R.int(-4, -1); return { a: a, b: b, c: c, k: k, y: a * k * k + b * k + c }; },
    ok: function (P) { return P.y !== P.k && P.y !== 0 && P.b !== 0; },
    ask: function (P, rung) {
      var f = m('y = ' + quad(P.a, P.b, P.c));
      if (rung === 'R3a') return T('Antara titik berikut, yang manakah terletak pada graf ' + f + '?', 'Which of the following points lies on the graph of ' + f + '?');
      return T('Bagi ' + f + ', cari nilai ' + m('y') + ' apabila ' + m('x = ' + n(P.k)) + '.', 'For ' + f + ', find the value of ' + m('y') + ' when ' + m('x = ' + n(P.k)) + '.');
    },
    slots: function () { return [{ k: 'y', type: 'int', label: S(m('y =')) }]; },
    answer: function (P) { return { y: P.y }; },
    key: function (P) { return P.rung === 'R3a' ? S(m('(' + n(P.k) + ', ' + n(P.y) + ')')) : S(m('y = ' + n(P.y))); },
    distractors: function (P) {
      var w = -P.a * P.k * P.k + P.b * P.k + P.c;
      if (P.rung === 'R3a') return [{ text: S(m('(' + n(P.y) + ', ' + n(P.k) + ')')), mis: mis('m35') }, { text: S(m('(' + n(P.k) + ', ' + n(w) + ')')), mis: mis('m19') },
        { text: S(m('(' + n(-P.k) + ', ' + n(P.y) + ')')), mis: mis('m10') }];
      return [{ text: S(m('y = ' + n(w))), values: { y: w }, mis: mis('m19') }];
    },
    hints: function (P) { return [T('Gantikan ' + m('x = ' + n(P.k)) + ' dengan kurungan: ' + m('(' + n(P.k) + ')^{2}') + ' adalah positif.', 'Substitute ' + m('x = ' + n(P.k)) + ' with brackets: ' + m('(' + n(P.k) + ')^{2}') + ' is positive.')]; },
    steps: function (P) {
      return [{ id: 'sub', say: this.hints(P)[0], math: 'y = ' + poly([[P.a, 2]]).replace('x^{2}', '(' + n(P.k) + ')^{2}') + ' ' + ML.signed(P.b) + '(' + n(P.k) + ') ' + ML.signed(P.c) + ' = ' + n(P.y),
        blank: { slots: [{ k: 'y', type: 'int', label: S(m('y =')) }], answer: { y: P.y } } }];
    }
  });

  /* p08: area and perimeter of a rectangle or square in terms of x (T1 Bab 10) */
  function areaShape(P) {
    var u = P.unit, k = P.k;
    if (P.kind === 'square') return T('Sebuah segi empat sama mempunyai sisi ' + m('(x + ' + k + ')') + ' ' + u + '.', 'A square has sides of ' + m('(x + ' + k + ')') + ' ' + u + '.');
    if (P.kind === 'minus') return T('Sebuah segi empat tepat mempunyai lebar ' + m('(x - ' + k + ')') + ' ' + u + ' dan panjang ' + m('x') + ' ' + u + '.', 'A rectangle has a width of ' + m('(x - ' + k + ')') + ' ' + u + ' and a length of ' + m('x') + ' ' + u + '.');
    return T('Sebuah segi empat tepat mempunyai lebar ' + m('x') + ' ' + u + ' dan panjang ' + m('(x + ' + k + ')') + ' ' + u + '.', 'A rectangle has a width of ' + m('x') + ' ' + u + ' and a length of ' + m('(x + ' + k + ')') + ' ' + u + '.');
  }
  function areaBC(P) { return P.kind === 'square' ? { b: 2 * P.k, c: P.k * P.k } : { b: P.kind === 'minus' ? -P.k : P.k, c: 0 }; }
  F.define('pre.f1b10.area', {
    skill: 'pre.f1b10.area', sp: ['T1 10.2'], rungs: BASIC, title: T('Luas dan perimeter dalam sebutan x', 'Area and perimeter in terms of x'),
    gen: function (R) { return { kind: R.pick(['plus', 'plus', 'minus', 'square']), k: R.int(2, 9), unit: R.pick(['cm', 'm']) }; },
    ask: function (P, rung) {
      var sh = areaShape(P), u2 = P.unit + '²';
      if (rung === 'R3a') return T(sh.ms + ' Luasnya, dalam ' + u2 + ', ialah', sh.en + ' Its area, in ' + u2 + ', is');
      return T(sh.ms + ' Tulis luasnya dalam bentuk ' + m('x^{2} + bx + c') + '. Nyatakan ' + m('b') + ' dan ' + m('c') + '.',
        sh.en + ' Write its area in the form ' + m('x^{2} + bx + c') + '. State ' + m('b') + ' and ' + m('c') + '.');
    },
    slots: function () { return BC; },
    answer: function (P) { return areaBC(P); },
    key: function (P) { var a = areaBC(P); return S(m(quad(1, a.b, a.c))); },
    distractors: function (P) {
      var k = P.k;
      if (P.kind === 'square') return [{ text: S(m(poly([[4, 1], [4 * k, 0]]))), mis: mis('m17') }, { text: S(m(quad(1, 0, k * k))), values: { b: 0, c: k * k }, mis: mis('m28') },
        { text: S(m(quad(1, k, k * k))), values: { b: k, c: k * k }, mis: mis('m28') }];
      if (P.kind === 'minus') return [{ text: S(m(poly([[4, 1], [-2 * k, 0]]))), mis: mis('m17') }, { text: S(m(quad(1, 0, -k))), values: { b: 0, c: -k }, mis: mis('m28') },
        { text: S(m(quad(1, k, 0))), values: { b: k, c: 0 }, mis: mis('m10') }];
      return [{ text: S(m(poly([[4, 1], [2 * k, 0]]))), mis: mis('m17') }, { text: S(m(quad(1, 0, k))), values: { b: 0, c: k }, mis: mis('m28') },
        { text: S(m(poly([[k, 2]]))), mis: mis('m16') }];
    },
    hints: function (P) {
      if (P.kind === 'square') return [T('Luas = sisi × sisi = ' + m('(x + ' + P.k + ')(x + ' + P.k + ')') + '. Darab setiap sebutan dalam kurungan pertama dengan setiap sebutan dalam kurungan kedua.', 'Area = side × side = ' + m('(x + ' + P.k + ')(x + ' + P.k + ')') + '. Multiply every term in the first bracket by every term in the second.')];
      return [T('Luas = lebar × panjang. Darab ' + m('x') + ' dengan setiap sebutan dalam kurungan.', 'Area = width × length. Multiply ' + m('x') + ' by every term in the bracket.')];
    },
    steps: function (P) {
      var a = areaBC(P), k = P.k, e;
      if (P.kind === 'square') e = '(x + ' + k + ')^{2} = (x + ' + k + ')(x + ' + k + ') = ' + quad(1, a.b, a.c);
      else if (P.kind === 'minus') e = 'x(x - ' + k + ') = ' + quad(1, a.b, 0);
      else e = 'x(x + ' + k + ') = ' + quad(1, a.b, 0);
      return [{ id: 'area', say: this.hints(P)[0], math: e, blank: { slots: BC, answer: a } }];
    }
  });

  if (typeof module !== 'undefined' && module.exports) module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
