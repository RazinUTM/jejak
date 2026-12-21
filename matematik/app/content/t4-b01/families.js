/* SPDX-License-Identifier: CC-BY-NC-SA-4.0
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 * Licence: this file holds the item wording (stems, steps, hints), so it is content under CC BY-NC-SA 4.0
 * (owner decision, 21 Dec 2026). The engine in lib/ stays MIT.
 *
 * T4 Bab 1: Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah (KSSM Matematik, DSKP SP 1.1.1 to 1.1.8).
 * 19 item families for 13 skills, and 4 Explorer tasks. Every item is generated from the mathematics;
 * none is taken from a textbook or an examination paper. Misconception ids refer to pack.json.
 * Status: draft, for review by an SPM Mathematics teacher.
 *
 * Pupil-facing Malay uses KSSM terms (punca, pemfaktoran, paksi simetri, pintasan-x, bentuk am).
 * Mathematics sits between $...$ and is identical in both languages; words such as "atau"/"or" stay outside it.
 */
(function (root) {
  'use strict';
  var ML = root.ML || require('../lib/mathlib.js');
  var F = root.F || require('../lib/familylib.js');
  var T = ML.T, S = ML.same, n = ML.n, par = ML.par, poly = ML.poly, quad = ML.quad, lin = ML.lin,
    fo = ML.factorOf, fr = ML.fr, signed = ML.signed;
  var NS = 't4b01.';

  /* ---------- helpers ---------- */
  function m(s) { return '$' + s + '$'; }
  function mis() { return Array.prototype.slice.call(arguments).map(function (k) { return NS + k; }); }
  function isInt(v) { return Math.abs(v - Math.round(v)) < 1e-9; }
  function tex(v) {                                   // a rational number as TeX: 3, -2, \frac{3}{2}
    if (isInt(v)) return n(Math.round(v));
    for (var d = 2; d <= 60; d++) { var p = v * d; if (isInt(p)) return fr(Math.round(p), d); }
    return n(v);
  }
  function asc(list) { return list.slice().sort(function (a, b) { return a - b; }); }
  function rootsOpt(list, v) { v = v || 'x'; return S(asc(list).map(function (r) { return m(v + ' = ' + tex(r)); }).join(', ')); }
  function oneRoot(r, v) { v = v || 'x'; var s = m(v + ' = ' + tex(r)); return T(s + ' sahaja', s + ' only'); }
  function eqOpt(a, b, c, v) { return S(m(quad(a, b, c, v) + ' = 0')); }
  function orT(a, b) { return T(a + ' atau ' + b, a + ' or ' + b); }
  function andT(a, b) { return T(a + ' dan ' + b, a + ' and ' + b); }
  function soT(t, endMs, endEn) { return T('Maka ' + t.ms + (endMs || '.'), 'So ' + t.en + (endEn || '.')); }
  function tkey(t) { return t.ms + '||' + t.en; }
  function divisors(N) { N = Math.abs(N); var out = []; for (var d = 1; d <= N; d++) if (N % d === 0) out.push(d); return out; }
  function chipsFor(pair, N, extra) {                 // the pair, their negatives, and the smallest other divisors of N
    var set = {};
    pair.forEach(function (x) { set[x] = 1; set[-x] = 1; });
    divisors(N).filter(function (d) { return !set[d]; }).slice(0, extra).forEach(function (d) { set[d] = 1; set[-d] = 1; });
    return asc(Object.keys(set).map(Number));
  }
  function pairLive(prod, sum) {                      // the live check under the number chips
    return function (values) {
      var v = (values.pair || []).map(ML.parseNum), two = v.length === 2;
      return [
        { label: T('darab ' + m('= ' + n(prod)), 'product ' + m('= ' + n(prod))), ok: two && ML.numEq(v[0] * v[1], prod) },
        { label: T('tambah ' + m('= ' + n(sum)), 'sum ' + m('= ' + n(sum))), ok: two && ML.numEq(v[0] + v[1], sum) }
      ];
    };
  }
  function rootSlots(v, type) {
    v = v || 'x';
    return [{ k: 'x1', type: type || 'num', unordered: 'r', label: S(m(v + ' =')) },
      { k: 'x2', type: type || 'num', unordered: 'r', label: T('atau ' + m(v + ' ='), 'or ' + m(v + ' =')) }];
  }
  function abcSlots() {
    return ['a', 'b', 'c'].map(function (k) { return { k: k, type: 'int', label: S(m(k + ' =')) }; });
  }
  function propEq(want, got) {                        // (a, b, c) equal up to a non-zero factor
    var g = [ML.parseNum(got.a), ML.parseNum(got.b), ML.parseNum(got.c)];
    if (!g.every(isFinite) || g[0] === 0) return false;
    var k = g[0] / want[0];
    return ML.numEq(g[1], k * want[1]) && ML.numEq(g[2], k * want[2]);
  }
  function ratRoots(a, b, c) {                        // rational roots of ax^2 + bx + c = 0, or null
    var D = b * b - 4 * a * c; if (D < 0) return null;
    var s = Math.round(Math.sqrt(D)); if (s * s !== D) return null;
    return [(-b - s) / (2 * a), (-b + s) / (2 * a)];
  }
  function intFactors(A, B, C) {                     // Ax^2 + Bx + C = (ux + v)(wx + z) with integers, u, w > 0; or null
    if (C === 0) return null;
    for (var u = 1; u <= Math.abs(A); u++) {
      if (A % u) continue;
      var w = A / u;
      for (var v = -Math.abs(C); v <= Math.abs(C); v++) { if (v === 0 || C % v) continue; if (u * (C / v) + v * w === B) return [u, v, w, C / v]; }
    }
    return null;
  }
  function sameSet(p, q) { p = asc(p); q = asc(q); return p.length === q.length && p.every(function (x, i) { return ML.numEq(x, q[i]); }); }
  function coefTex(a) { return a === 1 ? '' : a === -1 ? '-' : n(a); }
  function parab(a, b, c) { return { type: 'parabola', a: a, b: b, c: c }; }
  /* goal: the subgoal shown in place of `say` while a step is open (R1); it must not give the answer away */
  var GOAL_ROOTS = T('Samakan setiap faktor dengan 0, kemudian selesaikan.', 'Set each factor equal to 0, then solve.');
  var GOAL_TAFSIR = T('Pilih nilai yang sesuai dengan situasi, kemudian jawab soalan.', 'Choose the value that fits the situation, then answer the question.');
  var YN = [{ k: 'y', t: T('Ya', 'Yes') }, { k: 'n', t: T('Bukan', 'No') }];
  var WHY = [{ k: 'ok', t: T('memenuhi ketiga-tiga syarat', 'it meets all three conditions') },
    { k: 'vars', t: T('ada lebih daripada satu pemboleh ubah', 'it has more than one variable') },
    { k: 'pow', t: T('kuasa tertingginya bukan 2', 'its highest power is not 2') },
    { k: 'whole', t: T('ada kuasa yang bukan nombor bulat', 'one of its powers is not a whole number') },
    { k: 'terms', t: T('tiada tiga sebutan', 'it does not have three terms') }];   // 'terms' is never right (m02)
  var SHAPE = [{ k: 'u', t: T('bentuk ∪', '∪ shape') }, { k: 'n', t: T('bentuk ∩', '∩ shape') }];
  var TP = [{ k: 'min', t: T('titik minimum', 'minimum point') }, { k: 'max', t: T('titik maksimum', 'maximum point') }];

  function fam(id, spec) { F.define(NS + id, spec); }

  /* =====================================================================================
   * S01. f01: quadratic expression or not (SP 1.1.1)
   * ===================================================================================== */
  function nonQuad(R, kind, v) {
    var a = R.nz(-5, 5), b = R.nz(-9, 9), c = R.int(-9, 9), k = R.int(2, 9);
    if (kind === 'cubic') return { kind: kind, hp: 3, expr: poly([[R.nz(-4, 4), 3], [a, 2], [c, 0]], v) };
    if (kind === 'recip') return { kind: kind, hp: 2, k: k, expr: poly([[a, 2], [c, 0]], v) + ' + \\frac{' + k + '}{' + v + '}' };
    if (kind === 'root') return { kind: kind, hp: 2, k: k, expr: poly([[a, 2]], v) + ' + ' + k + '\\sqrt{' + v + '}' };
    if (kind === 'twovar') {
      return { kind: kind, hp: 2, expr: poly([[a, 2]], v) + (b < 0 ? ' - ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'y' + (c === 0 ? '' : ' ' + signed(c)) };
    }
    var bb = R.chance(0.5) ? 2 : b;                    // lin: '2x + 5' tempts the reading x^2 = 2x
    return { kind: 'lin', hp: 1, expr: poly([[bb, 1], [R.nz(-9, 9), 0]], v) };
  }
  function f01why(P) { return P.quad ? 'ok' : P.kind === 'twovar' ? 'vars' : (P.kind === 'recip' || P.kind === 'root') ? 'whole' : 'pow'; }
  function f01slots() { return [{ k: 'yn', type: 'choice', opts: YN, label: T('jawapan:', 'answer:') }, { k: 'why', type: 'choice', opts: WHY, label: T('sebab:', 'reason:') }]; }
  fam('f01', {
    skill: NS + 's01', sp: ['1.1.1'], rungs: ['R0', 'R1', 'R2', 'R3a'],
    title: T('Ungkapan kuadratik atau bukan?', 'Quadratic expression or not?'),
    gen: function (R, rung) {
      var v = R.pick(['x', 'p', 'm', 't']);
      if (rung === 'R3a') {
        var a = R.nz(-5, 5), c = R.nz(-9, 9), b = R.nz(-9, 9);
        var keyE = R.pick([poly([[c, 0], [a, 2]], v), poly([[a, 2], [b, 1]], v), poly([[b, 1], [a, 2]], v), quad(a, b, c, v)]);
        var kinds = R.shuffle(['cubic', 'recip', 'twovar', 'root']).slice(0, 3);
        return { v: v, keyE: keyE, quad: true, others: kinds.map(function (kd) { return nonQuad(R, kd, v); }) };
      }
      var kind = R.pick(['quad', 'gap', 'gap', 'order', 'lin', 'cubic', 'recip', 'twovar', 'root']);
      if (kind === 'quad' || kind === 'gap' || kind === 'order') {
        var a2 = R.nz(-5, 5), b2 = R.nz(-9, 9), c2 = R.nz(-9, 9), expr, tags;
        if (kind === 'quad') { expr = quad(a2, b2, c2, v); tags = null; }
        else if (kind === 'order') { expr = R.pick([poly([[b2, 1], [c2, 0], [a2, 2]], v), poly([[c2, 0], [b2, 1], [a2, 2]], v)]); tags = mis('m03'); }
        else {
          var form = R.pick(['ab', 'ac', 'a', 'ca']);
          expr = { ab: poly([[a2, 2], [b2, 1]], v), ac: poly([[a2, 2], [c2, 0]], v), a: poly([[a2, 2]], v), ca: poly([[c2, 0], [a2, 2]], v) }[form];
          tags = form === 'ca' ? mis('m02', 'm03') : mis('m02');
        }
        return { v: v, kind: kind, quad: true, hp: 2, expr: expr, tags: tags };
      }
      var o = nonQuad(R, kind, v);
      o.v = v; o.quad = false; o.tags = o.kind === 'lin' ? mis('m34') : mis('m01');
      return o;
    },
    ask: function (P, rung) {
      if (rung === 'R3a') return T('Antara berikut, yang manakah ungkapan kuadratik dalam satu pemboleh ubah?', 'Which of the following is a quadratic expression in one variable?');
      return T('Adakah ' + m(P.expr) + ' suatu ungkapan kuadratik dalam satu pemboleh ubah? Pilih juga sebabnya.', 'Is ' + m(P.expr) + ' a quadratic expression in one variable? Choose the reason too.');
    },
    slots: f01slots,
    answer: function (P) { return { yn: P.quad ? 'y' : 'n', why: f01why(P) }; },
    guess: function () { return 1 / WHY.length; },          // five consistent verdict-and-reason pairs
    key: function (P) { return P.rung === 'R3a' ? S(m(P.keyE)) : (P.quad ? YN[0].t : YN[1].t); },
    distractors: function (P) {
      if (P.rung === 'R3a') return P.others.map(function (o) { return { text: S(m(o.expr)), mis: mis('m01') }; });
      if (!P.tags) return [];
      if (!P.quad) return [{ text: YN[0].t, values: { yn: 'y' }, mis: P.tags }];
      if (P.kind === 'order') return [{ text: YN[1].t, values: { yn: 'n' }, mis: P.tags }];
      return [{ text: T('Bukan, ' + WHY[4].t.ms, 'No, ' + WHY[4].t.en), values: { yn: 'n', why: 'terms' }, mis: P.tags }];
    },
    hints: function (P) {
      return [
        T('Semak tiga perkara: hanya satu pemboleh ubah, kuasa tertinggi ialah 2, dan setiap kuasa ialah nombor bulat.',
          'Check three things: there is only one variable, the highest power is 2, and every power is a whole number.'),
        T('Kira berapa huruf yang berlainan, kemudian cari kuasa tertinggi bagi ' + m(P.v) + '. Sebutan yang tiada tidak menjejaskan jawapan.',
          'Count the different letters, then find the highest power of ' + m(P.v) + '. A missing term does not change the answer.')
      ];
    },
    steps: function (P) {
      var v = P.v;
      if (P.rung === 'R3a') {
        return [{ id: 'why', say: T(m(P.keyE) + ' mempunyai satu pemboleh ubah, kuasa tertingginya 2 dan setiap kuasanya nombor bulat.',
          m(P.keyE) + ' has one variable, its highest power is 2 and every power is a whole number.') }];
      }
      var varsText = P.kind === 'twovar'
        ? T('Dua pemboleh ubah: ' + m(v) + ' dan ' + m('y') + '.', 'Two variables: ' + m(v) + ' and ' + m('y') + '.')
        : T('Satu pemboleh ubah sahaja: ' + m(v) + '.', 'One variable only: ' + m(v) + '.');
      var powText = P.kind === 'recip'
        ? T(m('\\frac{' + P.k + '}{' + v + '} = ' + P.k + v + '^{-1}') + ': kuasa ' + m('-1') + ' bukan nombor bulat.',
          m('\\frac{' + P.k + '}{' + v + '} = ' + P.k + v + '^{-1}') + ': the power ' + m('-1') + ' is not a whole number.')
        : P.kind === 'root'
          ? T(m('\\sqrt{' + v + '} = ' + v + '^{\\frac{1}{2}}') + ': kuasa ' + m('\\frac{1}{2}') + ' bukan nombor bulat.',
            m('\\sqrt{' + v + '} = ' + v + '^{\\frac{1}{2}}') + ': the power ' + m('\\frac{1}{2}') + ' is not a whole number.')
          : T('Setiap kuasa ialah nombor bulat.', 'Every power is a whole number.');
      var end;
      if (P.quad) end = T('Satu pemboleh ubah, kuasa tertinggi 2, kuasa nombor bulat: ' + m(P.expr) + ' ialah ungkapan kuadratik.',
        'One variable, highest power 2, whole-number powers: ' + m(P.expr) + ' is a quadratic expression.');
      else if (P.kind === 'twovar') end = T('Ada dua pemboleh ubah, maka ' + m(P.expr) + ' bukan ungkapan kuadratik dalam satu pemboleh ubah.',
        'There are two variables, so ' + m(P.expr) + ' is not a quadratic expression in one variable.');
      else if (P.kind === 'recip' || P.kind === 'root') end = T('Ada kuasa yang bukan nombor bulat, maka ' + m(P.expr) + ' bukan ungkapan kuadratik.',
        'One power is not a whole number, so ' + m(P.expr) + ' is not a quadratic expression.');
      else end = T('Kuasa tertinggi bukan 2, maka ' + m(P.expr) + ' bukan ungkapan kuadratik.',
        'The highest power is not 2, so ' + m(P.expr) + ' is not a quadratic expression.');
      return [
        { id: 'vars', say: T('Kira pemboleh ubah dalam ungkapan.', 'Count the variables in the expression.'), text: varsText },
        { id: 'pow', say: T('Cari kuasa tertinggi bagi ' + m(v) + ' dan semak setiap kuasa.', 'Find the highest power of ' + m(v) + ' and check every power.'), text: powText,
          blank: { slots: [{ k: 'hp', type: 'int', label: T('kuasa tertinggi =', 'highest power =') }], answer: { hp: P.hp } } },
        { id: 'end', goal: T('Tentukan sama ada ungkapan ini ialah ungkapan kuadratik dalam satu pemboleh ubah, dan pilih sebabnya.', 'Decide whether this expression is a quadratic expression in one variable, and choose the reason.'), say: end, blank: { slots: f01slots(), answer: { yn: P.quad ? 'y' : 'n', why: f01why(P) } } }
      ];
    },
    errorStep: function (P) {
      if (P.rung === 'R3a' || P.kind === 'quad' || P.kind === 'lin') return null;
      if (!P.quad) return { stepId: 'end', mis: mis('m01'), say: T('Ada sebutan ' + m(P.v + '^{2}') + ', maka ' + m(P.expr) + ' ialah ungkapan kuadratik.',
        'There is an ' + m(P.v + '^{2}') + ' term, so ' + m(P.expr) + ' is a quadratic expression.') };
      return { stepId: 'end', mis: P.tags, say: T(m(P.expr) + ' tidak ditulis sebagai tiga sebutan ' + m('a' + P.v + '^{2} + b' + P.v + ' + c') + ', maka ia bukan ungkapan kuadratik.',
        m(P.expr) + ' is not written as the three terms ' + m('a' + P.v + '^{2} + b' + P.v + ' + c') + ', so it is not a quadratic expression.') };
    }
  });

  /* =====================================================================================
   * S02. f02: the values of a, b and c (SP 1.1.1)
   * ===================================================================================== */
  function fullQuad(a, b, c, v) {                     // every term shown, zero coefficients included: 4x^{2} + 0x - 7
    function t(coef, body, first) {
      var mag = Math.abs(coef), s = (body && mag === 1) ? body : n(mag) + body;
      return first ? (coef < 0 ? '-' : '') + s : (coef < 0 ? ' - ' : ' + ') + s;
    }
    return t(a, v + '^{2}', true) + t(b, v) + t(c, '');
  }
  function abcText(v) { return S(m('a = ' + n(v[0]) + ',\\; b = ' + n(v[1]) + ',\\; c = ' + n(v[2]))); }
  function f02cands(P) {
    var key = [P.a, P.b, P.c], out = [], seen = {};
    seen[key.join()] = 1;
    function add(v, ids) { if (!seen[v.join()]) { seen[v.join()] = 1; out.push({ v: v, mis: ids }); } }
    add([P.w[0] || 0, P.w[1] || 0, P.w[2] || 0], mis('m03'));
    add(key.map(Math.abs), mis('m04'));
    if (Math.abs(P.a) === 1 || Math.abs(P.b) === 1) add(key.map(function (x, i) { return (i < 2 && Math.abs(x) === 1) ? 0 : x; }), mis('m05'));
    add([P.c, P.b, P.a], mis('m13'));
    return out;
  }
  fam('f02', {
    skill: NS + 's02', sp: ['1.1.1'], rungs: ['R0', 'R1', 'R2', 'R3a'],
    title: T('Nilai a, b dan c', 'The values of a, b and c'),
    gen: function (R) {
      function pm(lo, hi) { return R.chance(0.3) ? R.pick([1, -1]) : R.nz(lo, hi); }
      var a = pm(-6, 6), b = R.chance(0.25) ? 0 : pm(-9, 9), c = R.chance(0.25) ? 0 : R.nz(-9, 9);
      var v = R.pick(['x', 'k', 'n', 'y']), order = R.pick(['abc', 'cba', 'bac', 'acb', 'cab', 'bca']);
      var term = { a: [a, 2], b: [b, 1], c: [c, 0] };
      var written = order.split('').filter(function (ch) { return term[ch][0] !== 0; });
      return { a: a, b: b, c: c, v: v, expr: poly(written.map(function (ch) { return term[ch]; }), v), w: written.map(function (ch) { return term[ch][0]; }) };
    },
    ok: function (P) { return f02cands(P).length >= 3; },
    ask: function (P) {
      var form = m('a' + P.v + '^{2} + b' + P.v + ' + c');
      return T('Bagi ungkapan kuadratik ' + m(P.expr) + ', nyatakan nilai ' + m('a') + ', ' + m('b') + ' dan ' + m('c') + ' dalam bentuk ' + form + '.',
        'For the quadratic expression ' + m(P.expr) + ', state the values of ' + m('a') + ', ' + m('b') + ' and ' + m('c') + ' in the form ' + form + '.');
    },
    slots: abcSlots,
    answer: function (P) { return { a: P.a, b: P.b, c: P.c }; },
    key: function (P) { return abcText([P.a, P.b, P.c]); },
    distractors: function (P) {
      return f02cands(P).map(function (d) { return { text: abcText(d.v), values: { a: d.v[0], b: d.v[1], c: d.v[2] }, mis: d.mis }; });
    },
    hints: function (P) {
      var h = [
        T('Tulis semula ungkapan mengikut kuasa menurun: sebutan ' + m(P.v + '^{2}') + ', kemudian sebutan ' + m(P.v) + ', kemudian pemalar.',
          'Rewrite the expression in descending powers: the ' + m(P.v + '^{2}') + ' term, then the ' + m(P.v) + ' term, then the constant.'),
        T('Sebutan yang tiada bernilai 0. Kekalkan tanda bersama setiap nombor.', 'A missing term has the value 0. Keep the sign with each number.')
      ];
      if (Math.abs(P.a) === 1 || Math.abs(P.b) === 1) h.push(T(m(P.v) + ' bermaksud ' + m('1' + P.v) + ', dan ' + m('-' + P.v) + ' bermaksud ' + m('-1' + P.v) + '.',
        m(P.v) + ' means ' + m('1' + P.v) + ', and ' + m('-' + P.v) + ' means ' + m('-1' + P.v) + '.'));
      return h;
    },
    steps: function (P) {
      return [
        { id: 'order', say: T('Susun sebutan mengikut kuasa menurun. Tulis 0 bagi sebutan yang tiada.', 'Arrange the terms in descending powers. Write 0 for a missing term.'),
          math: fullQuad(P.a, P.b, P.c, P.v) },
        { id: 'read', say: T('Baca pekali setiap sebutan bersama tandanya.', 'Read the coefficient of each term together with its sign.'),
          math: 'a = ' + n(P.a) + ',\\; b = ' + n(P.b) + ',\\; c = ' + n(P.c),
          blank: { slots: abcSlots(), answer: { a: P.a, b: P.b, c: P.c } } }
      ];
    },
    errorStep: function (P) {
      var d = f02cands(P)[0];
      return { stepId: 'read', mis: d.mis, say: T('Baca nilai ' + m('a') + ', ' + m('b') + ' dan ' + m('c') + '.', 'Read the values of ' + m('a') + ', ' + m('b') + ' and ' + m('c') + '.'), math: 'a = ' + n(d.v[0]) + ',\\; b = ' + n(d.v[1]) + ',\\; c = ' + n(d.v[2]) };
    }
  });

  /* =====================================================================================
   * S03. f03: shape, maximum or minimum point, y-intercept (SP 1.1.2, 1.1.3)
   * ===================================================================================== */
  function f03text(up, min, c) {
    return T((up ? '∪' : '∩') + ', titik ' + (min ? 'minimum' : 'maksimum') + ', pintasan-y ' + m(n(c)),
      (up ? '∪' : '∩') + ', ' + (min ? 'minimum' : 'maximum') + ' point, y-intercept ' + m(n(c)));
  }
  fam('f03', {
    skill: NS + 's03', sp: ['1.1.2', '1.1.3'], rungs: ['R0', 'R1', 'R2', 'R3a'],
    title: T('Bentuk graf, titik maksimum atau minimum, dan pintasan-y', 'Shape, maximum or minimum point, and y-intercept'),
    gen: function (R) {
      var a = R.nz(-4, 4), b = R.int(-8, 8), c = R.nz(-9, 9), order = R.pick(['abc', 'abc', 'cba', 'bac', 'cab']);
      var term = { a: [a, 2], b: [b, 1], c: [c, 0] };
      return { a: a, b: b, c: c, f: poly(order.split('').map(function (ch) { return term[ch]; })) };
    },
    ok: function (P) { return P.a < 0 || P.b < 0 || P.c < 0; },
    ask: function (P) {
      var f = m('f(x) = ' + P.f);
      return T('Bagi ' + f + ', nyatakan bentuk graf, sama ada graf mempunyai titik maksimum atau titik minimum, dan pintasan-y.',
        'For ' + f + ', state the shape of the graph, whether it has a maximum point or a minimum point, and the y-intercept.');
    },
    slots: function () {
      return [{ k: 'shape', type: 'choice', opts: SHAPE }, { k: 'tp', type: 'choice', opts: TP },
        { k: 'c', type: 'int', label: T('pintasan-y =', 'y-intercept =') }];
    },
    answer: function (P) { var up = P.a > 0; return { shape: up ? 'u' : 'n', tp: up ? 'min' : 'max', c: P.c }; },
    key: function (P) { var up = P.a > 0; return f03text(up, up, P.c); },
    distractors: function (P) {
      var up = P.a > 0, sh = up ? 'u' : 'n';
      return [
        { text: f03text(up, !up, P.c), values: { shape: sh, tp: up ? 'max' : 'min', c: P.c }, mis: mis('m07') },
        { text: f03text(up, up, -P.c), values: { shape: sh, tp: up ? 'min' : 'max', c: -P.c }, mis: mis('m08') },
        { text: f03text(!up, !up, P.c), values: { shape: up ? 'n' : 'u', tp: up ? 'max' : 'min', c: P.c }, mis: up ? mis('m06') : mis('m10') }
      ];
    },
    hints: function () {
      return [
        T('Tanda ' + m('a') + ' menentukan bentuk graf. ' + m('a') + ' ialah pekali ' + m('x^{2}') + ', walaupun sebutan itu tidak ditulis dahulu.',
          'The sign of ' + m('a') + ' decides the shape. ' + m('a') + ' is the coefficient of ' + m('x^{2}') + ', even when that term is not written first.'),
        T('Graf bertemu paksi-y apabila ' + m('x = 0') + ', jadi cari ' + m('f(0)') + '.', 'The graph meets the y-axis where ' + m('x = 0') + ', so find ' + m('f(0)') + '.')
      ];
    },
    steps: function (P) {
      var up = P.a > 0;
      return [
        { id: 'a', say: T('Kenal pasti pekali ' + m('x^{2}') + '.', 'Identify the coefficient of ' + m('x^{2}') + '.'), math: 'a = ' + n(P.a) },
        { id: 'shape', goal: T('Lihat tanda ' + m('a') + ' untuk menentukan bentuk graf dan jenis titiknya.', 'Look at the sign of ' + m('a') + ' to decide the shape of the graph and the kind of point.'), say: up ? T(m('a > 0') + ', maka graf berbentuk ∪ dan mempunyai titik minimum.', m('a > 0') + ', so the graph is ∪-shaped and has a minimum point.')
          : T(m('a < 0') + ', maka graf berbentuk ∩ dan mempunyai titik maksimum.', m('a < 0') + ', so the graph is ∩-shaped and has a maximum point.'),
          blank: { slots: [{ k: 'shape', type: 'choice', opts: SHAPE }, { k: 'tp', type: 'choice', opts: TP }], answer: { shape: up ? 'u' : 'n', tp: up ? 'min' : 'max' } } },
        { id: 'yint', say: T('Graf memotong paksi-y apabila ' + m('x = 0') + '.', 'The graph cuts the y-axis when ' + m('x = 0') + '.'),
          math: 'f(0) = ' + n(P.c), blank: { slots: [{ k: 'c', type: 'int', label: T('pintasan-y =', 'y-intercept =') }], answer: { c: P.c } } }
      ];
    },
    errorStep: function (P) {
      var keep = ['yint'];                            // the y-intercept line does not depend on the shape
      if (P.a < 0) return { stepId: 'shape', unaffected: keep, mis: mis('m10'), say: T(m('a = ' + n(-P.a)) + ', maka graf berbentuk ∪ dan mempunyai titik minimum.', m('a = ' + n(-P.a)) + ', so the graph is ∪-shaped and has a minimum point.') };
      var oc = P.c < 0 ? ['c', P.c] : ['b', P.b];
      return { stepId: 'shape', unaffected: keep, mis: mis('m06'), say: T('Graf berbentuk ∩ dan mempunyai titik maksimum kerana ' + m(oc[0] + ' = ' + n(oc[1])) + ' negatif.',
        'The graph is ∩-shaped with a maximum point because ' + m(oc[0] + ' = ' + n(oc[1])) + ' is negative.') };
    }
  });

  /* =====================================================================================
   * S04. f04a: axis of symmetry from two x-intercepts or two points with the same y (SP 1.1.2)
   * ===================================================================================== */
  function f04aCands(P) {
    var h = (P.p + P.q) / 2, out = [], seen = {};
    seen[tex(h)] = 1;
    function add(x, ids, text) { var key = text ? tkey(text) : tex(x); if (!seen[key]) { seen[key] = 1; out.push({ x: x, mis: ids, text: text }); } }
    if (P.kind === 'pts') add(null, mis('m35'), S(m('y = ' + n(P.k))));
    add((P.q - P.p) / 2, mis('m09'));
    add(P.p + P.q, mis('m09'));
    if (P.p < 0) add((Math.abs(P.p) + Math.abs(P.q)) / 2, mis('m10'));
    add(P.q - P.p, mis('m09'));
    return out;
  }
  function f04aBuild(kind, p, q, k) { return { kind: kind, p: p, q: q, k: k }; }
  fam('f04a', {
    skill: NS + 's04', sp: ['1.1.2'], rungs: ['R0', 'R1', 'R2', 'R3a'],
    title: T('Paksi simetri', 'Axis of symmetry'),
    gen: function (R) {
      var p = R.int(-8, 6);
      return f04aBuild(R.pick(['int', 'int', 'pts']), p, R.int(p + 1, 9), R.nz(-9, 9));
    },
    ok: function (P) { return f04aCands(P).length >= 3; },
    ask: function (P) {
      if (P.kind === 'pts') {
        var A = m('(' + n(P.p) + ', ' + n(P.k) + ')'), B = m('(' + n(P.q) + ', ' + n(P.k) + ')');
        return T('Titik ' + A + ' dan ' + B + ' terletak pada graf suatu fungsi kuadratik. Nyatakan persamaan paksi simetri graf itu.',
          'The points ' + A + ' and ' + B + ' lie on the graph of a quadratic function. State the equation of the axis of symmetry of the graph.');
      }
      return T('Graf suatu fungsi kuadratik memotong paksi-x pada ' + m('x = ' + n(P.p)) + ' dan ' + m('x = ' + n(P.q)) + '. Nyatakan persamaan paksi simetri graf itu.',
        'The graph of a quadratic function cuts the x-axis at ' + m('x = ' + n(P.p)) + ' and ' + m('x = ' + n(P.q)) + '. State the equation of the axis of symmetry of the graph.');
    },
    slots: function () { return [{ k: 'x', type: 'num', label: S(m('x =')) }]; },
    answer: function (P) { return { x: (P.p + P.q) / 2 }; },
    key: function (P) { return S(m('x = ' + tex((P.p + P.q) / 2))); },
    distractors: function (P) {
      return f04aCands(P).map(function (d) { return d.text ? { text: d.text, mis: d.mis } : { text: S(m('x = ' + tex(d.x))), values: { x: d.x }, mis: d.mis }; });
    },
    hints: function () {
      return [
        T('Paksi simetri ialah garis mencancang di tengah-tengah antara dua titik itu.', 'The axis of symmetry is the vertical line midway between the two points.'),
        T('Tengah-tengah bermaksud purata: tambah dua nilai ' + m('x') + ', kemudian bahagi dengan 2.', 'Midway means the average: add the two ' + m('x') + '-values, then divide by 2.')
      ];
    },
    steps: function (P) {
      var h = (P.p + P.q) / 2;
      return [
        { id: 'mid', say: P.kind === 'pts'
          ? T('Dua titik dengan nilai ' + m('y') + ' yang sama terletak simetri terhadap paksi. Paksi berada di tengah-tengah antara keduanya.', 'Two points with the same ' + m('y') + '-value are symmetric about the axis. The axis is midway between them.')
          : T('Paksi simetri terletak di tengah-tengah antara dua pintasan-x.', 'The axis of symmetry lies midway between the two x-intercepts.'),
          math: 'x = \\frac{' + n(P.p) + ' + ' + par(P.q) + '}{2}' },
        { id: 'calc', say: T('Kira purata.', 'Work out the average.'), math: 'x = \\frac{' + n(P.p + P.q) + '}{2} = ' + tex(h),
          blank: { slots: [{ k: 'x', type: 'num', label: S(m('x =')) }], answer: { x: h } } }
      ];
    },
    errorStep: function (P) {
      return { stepId: 'calc', mis: mis('m09'), say: T('Kira paksi simetri.', 'Work out the axis of symmetry.'), math: 'x = \\frac{' + n(P.q) + ' - ' + par(P.p) + '}{2} = ' + tex((P.q - P.p) / 2) };
    },
    variation: {
      title: T('Ubah satu perkara sahaja', 'Change one thing only'),
      items: [f04aBuild('int', 1, 5), f04aBuild('int', -1, 5), f04aBuild('int', -3, 5), f04aBuild('int', -3, -1)],
      changes: [
        T('Pintasan kiri bergerak dari 1 ke ' + m('-1') + ': paksi bergerak separuh jarak itu, dari 3 ke 2.', 'The left intercept moves from 1 to ' + m('-1') + ': the axis moves half that distance, from 3 to 2.'),
        T('Pintasan kiri bergerak lagi ke ' + m('-3') + ': paksi kini ' + m('x = 1') + '.', 'The left intercept moves again to ' + m('-3') + ': the axis is now ' + m('x = 1') + '.'),
        T('Kedua-dua pintasan negatif: paksi tetap purata, iaitu ' + m('x = -2') + '.', 'Both intercepts are negative: the axis is still the average, ' + m('x = -2') + '.')
      ],
      close: T('Paksi simetri sentiasa purata dua pintasan-x, walaupun kedua-duanya negatif.', 'The axis of symmetry is always the average of the two x-intercepts, even when both are negative.')
    },
    example: {
      prompt: T('Beri dua pintasan-x yang berlainan supaya paksi simetri ialah ' + m('x = 2') + '.', 'Give two different x-intercepts so that the axis of symmetry is ' + m('x = 2') + '.'),
      slots: [{ k: 'p', type: 'int', label: S(m('p =')) }, { k: 'q', type: 'int', label: S(m('q =')) }],
      accepts: function (v) {
        var p = ML.parseNum(v.p), q = ML.parseNum(v.q);
        return { ok: isFinite(p) && isFinite(q) && p !== q && p + q === 4, why: T('Purata dua nilai mesti 2, jadi hasil tambahnya mesti 4.', 'The average must be 2, so the sum must be 4.') };
      },
      again: T('Beri satu pasangan lain.', 'Give another pair.'),
      unusual: {
        prompt: T('Sekarang beri pasangan yang satu daripadanya negatif.', 'Now give a pair in which one of them is negative.'),
        accepts: function (v) {
          var p = ML.parseNum(v.p), q = ML.parseNum(v.q);
          return { ok: isFinite(p) && isFinite(q) && p !== q && p + q === 4 && Math.min(p, q) < 0 };
        }
      }
    }
  });

  /* =====================================================================================
   * S04. f04b: the other x-intercept, given the axis and one intercept (SP 1.1.2)
   * ===================================================================================== */
  function f04bCands(P) {
    var out = [], seen = {}; seen[P.q] = 1;
    function add(x, ids) { if (!seen[x]) { seen[x] = 1; out.push({ x: x, mis: ids }); } }
    add(-P.p, mis('m11')); add(P.h + P.p, mis('m11')); add(2 * P.h + P.p, mis('m10')); add(P.h - P.p, mis('m11'));
    return out;
  }
  fam('f04b', {
    skill: NS + 's04', sp: ['1.1.2'], rungs: ['R0', 'R1', 'R2', 'R3a'],
    title: T('Pintasan-x yang satu lagi', 'The other x-intercept'),
    gen: function (R) {
      var h = R.nz(-5, 5), p = R.int(-9, 9);
      return { h: h, p: p, q: 2 * h - p };
    },
    ok: function (P) { return P.p !== P.h && Math.abs(P.q) <= 15 && f04bCands(P).length >= 3; },
    ask: function (P) {
      return T('Paksi simetri graf suatu fungsi kuadratik ialah ' + m('x = ' + n(P.h)) + '. Graf itu memotong paksi-x pada ' + m('x = ' + n(P.p)) + '. Cari pintasan-x yang satu lagi.',
        'The axis of symmetry of the graph of a quadratic function is ' + m('x = ' + n(P.h)) + '. The graph cuts the x-axis at ' + m('x = ' + n(P.p)) + '. Find the other x-intercept.');
    },
    slots: function () { return [{ k: 'x', type: 'int', label: S(m('x =')) }]; },
    answer: function (P) { return { x: P.q }; },
    key: function (P) { return S(m('x = ' + n(P.q))); },
    distractors: function (P) { return f04bCands(P).map(function (d) { return { text: S(m('x = ' + n(d.x))), values: { x: d.x }, mis: d.mis }; }); },
    hints: function (P) {
      return [
        T('Paksi simetri berada di tengah-tengah antara dua pintasan-x.', 'The axis of symmetry is midway between the two x-intercepts.'),
        T('Kira berapa unit dari ' + m('x = ' + n(P.p)) + ' ke paksi, kemudian pergi sejauh itu lagi.', 'Count how many units it is from ' + m('x = ' + n(P.p)) + ' to the axis, then go that far again.')
      ];
    },
    steps: function (P) {
      return [
        { id: 'dist', say: T('Cari jarak dari pintasan yang diberi ke paksi.', 'Find the distance from the given intercept to the axis.'), math: n(P.h) + ' - ' + par(P.p) + ' = ' + n(P.h - P.p) },
        { id: 'other', say: T('Pintasan yang satu lagi berada pada jarak yang sama di sebelah paksi yang lain.', 'The other intercept is the same distance away on the other side of the axis.'),
          math: 'x = ' + n(P.h) + ' + ' + par(P.h - P.p) + ' = ' + n(P.q), blank: { slots: [{ k: 'x', type: 'int', label: S(m('x =')) }], answer: { x: P.q } } }
      ];
    },
    errorStep: function (P) { return { stepId: 'other', mis: mis('m11'), say: T('Pintasan-x yang satu lagi:', 'The other x-intercept:'), math: P.p < 0 ? 'x = -' + par(P.p) + ' = ' + n(-P.p) : 'x = ' + n(-P.p) }; }
  });

  /* =====================================================================================
   * S05. f05: the effect of a, b and c on the graph (SP 1.1.3)
   * ===================================================================================== */
  var W5 = {
    narrow: T('Graf menjadi lebih sempit', 'The graph becomes narrower'),
    wide: T('Graf menjadi lebih lebar', 'The graph becomes wider'),
    shift: T('Graf beralih ke atas', 'The graph moves up'),
    flip: T('Graf bertukar bentuk, dari ∪ kepada ∩ atau sebaliknya', 'The graph changes shape, from ∪ to ∩ or the other way round')
  };
  function moveT(dir, amt) {
    return T('Graf beralih ' + m(n(amt)) + ' unit ke ' + (dir === 'up' ? 'atas' : 'bawah'), 'The graph moves ' + m(n(amt)) + ' units ' + (dir === 'up' ? 'up' : 'down'));
  }
  function axisT(dir, amt) {
    if (dir === 'none') return T('Paksi simetri tidak berubah', 'The axis of symmetry does not change');
    return T('Paksi simetri beralih ' + m(tex(amt)) + ' unit ke ' + (dir === 'left' ? 'kiri' : 'kanan'), 'The axis of symmetry moves ' + m(tex(amt)) + ' units to the ' + dir);
  }
  function f05key(P) {
    if (P.kind === 'a') return { w: Math.abs(P.a2) > Math.abs(P.a1) ? 'narrow' : 'wide' };
    if (P.kind === 'c') { var d = P.c2 - P.c1; return { dir: d > 0 ? 'up' : 'down', amt: Math.abs(d) }; }
    var dh = -(P.b2 - P.b1) / 2; return { dir: dh < 0 ? 'left' : 'right', amt: Math.abs(dh) };
  }
  function f05slots(P) {
    if (P.kind === 'a') return [{ k: 'w', type: 'choice', opts: ['narrow', 'wide', 'shift', 'flip'].map(function (k) { return { k: k, t: W5[k] }; }) }];
    if (P.kind === 'c') return [{ k: 'dir', type: 'choice', opts: [{ k: 'up', t: T('ke atas', 'up') }, { k: 'down', t: T('ke bawah', 'down') }, { k: 'narrow', t: T('lebih sempit', 'narrower') }] },
      { k: 'amt', type: 'int', label: T('sejauh (unit)', 'by (units)') }];
    return [{ k: 'dir', type: 'choice', opts: [{ k: 'left', t: T('ke kiri', 'to the left') }, { k: 'right', t: T('ke kanan', 'to the right') }, { k: 'none', t: T('tidak berubah', 'no change') }] },
      { k: 'amt', type: 'num', label: T('sejauh (unit)', 'by (units)') }];
  }
  function f05text(P, v) {
    if (P.kind === 'a') return W5[v.w];
    if (P.kind === 'c') return v.dir === 'narrow' ? W5.narrow : moveT(v.dir, v.amt);
    return axisT(v.dir, v.amt);
  }
  fam('f05', {
    skill: NS + 's05', sp: ['1.1.3'], rungs: ['R0', 'R1', 'R2', 'R3a'],
    title: T('Kesan perubahan a, b dan c', 'The effect of changing a, b and c'),
    gen: function (R) {
      var kind = R.pick(['a', 'a', 'c', 'c', 'b']);
      if (kind === 'a') { var s = R.pick([1, -1]), a1 = R.int(1, 4), a2; do { a2 = R.int(1, 5); } while (a2 === a1); return { kind: kind, a1: s * a1, a2: s * a2 }; }
      if (kind === 'c') { var c1 = R.nz(-6, 6), c2; do { c2 = R.nz(-9, 9); } while (c2 === c1); return { kind: kind, a: R.pick([1, -1, 2]), c1: c1, c2: c2 }; }
      var b1 = R.nz(-6, 6), b2; do { b2 = R.nz(-8, 8); } while (b2 === b1); return { kind: kind, b1: b1, b2: b2 };
    },
    ask: function (P) {
      var f, g;
      if (P.kind === 'a') { f = poly([[P.a1, 2]]); g = poly([[P.a2, 2]]); }
      else if (P.kind === 'c') { f = quad(P.a, 0, P.c1); g = quad(P.a, 0, P.c2); }
      else { f = quad(1, P.b1, 0); g = quad(1, P.b2, 0); }
      var F1 = m('f(x) = ' + f), G1 = m('g(x) = ' + g);
      if (P.kind === 'b') return T('Graf ' + F1 + ' diubah kepada graf ' + G1 + '. Apakah perubahan pada paksi simetri?', 'The graph of ' + F1 + ' is changed to the graph of ' + G1 + '. What happens to the axis of symmetry?');
      return T('Graf ' + F1 + ' diubah kepada graf ' + G1 + '. Apakah perubahan pada graf?', 'The graph of ' + F1 + ' is changed to the graph of ' + G1 + '. What happens to the graph?');
    },
    slots: f05slots,
    answer: f05key,
    key: function (P) { return f05text(P, f05key(P)); },
    distractors: function (P) {
      var k = f05key(P);
      if (P.kind === 'a') {
        var other = k.w === 'narrow' ? 'wide' : 'narrow';
        return [{ text: W5[other], values: { w: other }, mis: mis('m12') }, { text: W5.shift, values: { w: 'shift' }, mis: mis('m13') }, { text: W5.flip, values: { w: 'flip' }, mis: mis('m13') }];
      }
      if (P.kind === 'c') {
        var opp = k.dir === 'up' ? 'down' : 'up', c2dir = P.c2 > 0 ? 'up' : 'down';
        return [{ text: moveT(opp, k.amt), values: { dir: opp, amt: k.amt }, mis: mis('m14') },
          { text: moveT(c2dir, Math.abs(P.c2)), values: { dir: c2dir, amt: Math.abs(P.c2) }, mis: mis('m33') },
          { text: W5.narrow, values: { dir: 'narrow' }, mis: mis('m13') }];
      }
      var o = k.dir === 'left' ? 'right' : 'left';
      return [{ text: axisT(o, k.amt), values: { dir: o, amt: k.amt }, mis: mis('m14') },
        { text: axisT(k.dir, Math.abs(P.b2 - P.b1)), values: { dir: k.dir, amt: Math.abs(P.b2 - P.b1) }, mis: mis('m33') },
        { text: axisT('none'), values: { dir: 'none' }, mis: mis('m13') }];
    },
    hints: function (P) {
      if (P.kind === 'a') return [T('Hanya ' + m('a') + ' berubah. ' + m('a') + ' mengawal bentuk dan kelebaran graf.', 'Only ' + m('a') + ' changes. ' + m('a') + ' controls the shape and the width of the graph.'),
        T('Bandingkan ' + m('f(2)') + ' dengan ' + m('g(2)') + '. Graf yang naik lebih cepat ialah graf yang lebih sempit.', 'Compare ' + m('f(2)') + ' with ' + m('g(2)') + '. The graph that rises faster is the narrower one.')];
      if (P.kind === 'c') return [T('Hanya ' + m('c') + ' berubah. ' + m('c') + ' ialah pintasan-y.', 'Only ' + m('c') + ' changes. ' + m('c') + ' is the y-intercept.'),
        T('Perubahan ialah beza dua pintasan-y, bukan nilai ' + m('c') + ' yang baharu.', 'The change is the difference between the two y-intercepts, not the new value of ' + m('c') + '.')];
      return [T('Faktorkan setiap fungsi untuk mencari pintasan-x.', 'Factorise each function to find its x-intercepts.'),
        T('Paksi simetri berada di tengah-tengah dua pintasan-x. Bandingkan kedudukan dua paksi itu.', 'The axis of symmetry is midway between the two x-intercepts. Compare the two axes.')];
    },
    steps: function (P) {
      var k = f05key(P), sl = f05slots(P);
      if (P.kind === 'a') {
        return [
          { id: 'cmp', say: T('Bandingkan nilai kedua-dua fungsi pada ' + m('x = 2') + '.', 'Compare both functions at ' + m('x = 2') + '.'), math: 'f(2) = ' + n(4 * P.a1) + ',\\; g(2) = ' + n(4 * P.a2) },
          { id: 'concl', goal: T('Tentukan sama ada ' + m('a') + ' bergerak menjauhi atau menghampiri 0, kemudian pilih kesimpulan.', 'Decide whether ' + m('a') + ' moves away from or towards 0, then choose the conclusion.'), say: T('Apabila ' + m('a') + ' lebih jauh dari 0, graf naik lebih cepat dan lebih sempit.', 'When ' + m('a') + ' is further from 0, the graph rises faster and is narrower.'),
            text: W5[k.w], blank: { slots: sl, answer: k } }
        ];
      }
      if (P.kind === 'c') {
        return [
          { id: 'yint', say: T('Bandingkan pintasan-y.', 'Compare the y-intercepts.'), math: 'f(0) = ' + n(P.c1) + ',\\; g(0) = ' + n(P.c2) },
          { id: 'concl', say: T('Setiap titik pada graf beralih sejauh beza dua pintasan-y.', 'Every point on the graph moves by the difference between the two y-intercepts.'),
            math: n(P.c2) + ' - ' + par(P.c1) + ' = ' + n(P.c2 - P.c1), text: moveT(k.dir, k.amt), blank: { slots: sl, answer: k } }
        ];
      }
      return [
        { id: 'roots', say: T('Faktorkan untuk mencari pintasan-x.', 'Factorise to find the x-intercepts.'),
          math: 'x(x ' + signed(P.b1) + ') = 0,\\; x(x ' + signed(P.b2) + ') = 0' },
        { id: 'axis', say: T('Paksi simetri berada di tengah-tengah dua pintasan-x.', 'The axis is midway between the two x-intercepts.'),
          math: 'x = \\frac{0 + ' + par(-P.b1) + '}{2} = ' + tex(-P.b1 / 2) + ',\\; x = \\frac{0 + ' + par(-P.b2) + '}{2} = ' + tex(-P.b2 / 2) },
        { id: 'concl', say: T('Bandingkan dua paksi itu.', 'Compare the two axes.'), text: axisT(k.dir, k.amt), blank: { slots: sl, answer: k } }
      ];
    },
    errorStep: function (P) {
      var k = f05key(P), say = T('Kesimpulan:', 'Conclusion:');
      if (P.kind === 'a') return { stepId: 'concl', mis: mis('m12'), say: say, text: W5[k.w === 'narrow' ? 'wide' : 'narrow'] };
      if (P.kind === 'c') return { stepId: 'concl', mis: mis('m14'), say: say, text: moveT(k.dir === 'up' ? 'down' : 'up', k.amt) };
      return { stepId: 'concl', mis: mis('m14'), say: say, text: axisT(k.dir === 'left' ? 'right' : 'left', k.amt) };
    }
  });

  /* =====================================================================================
   * S06. f06a: form a quadratic equation from a situation, in general form (SP 1.1.4)
   * ===================================================================================== */
  var RECT = [
    { ms: 'Sebuah taman berbentuk segi empat tepat', en: 'A rectangular garden', ms2: 'taman itu', en2: 'the garden', u: 'm' },
    { ms: 'Sehelai poster berbentuk segi empat tepat', en: 'A rectangular poster', ms2: 'poster itu', en2: 'the poster', u: 'cm' },
    { ms: 'Lantai sebuah dewan berbentuk segi empat tepat', en: 'The floor of a rectangular hall', ms2: 'lantai itu', en2: 'the floor', u: 'm' },
    { ms: 'Sekeping papan berbentuk segi empat tepat', en: 'A rectangular board', ms2: 'papan itu', en2: 'the board', u: 'cm' }
  ];
  function f06aLen(P) { return poly([[P.p, 1], [P.k, 0]]); }          // x + k, or 2x - k
  function f06aCands(P) {
    var out = [], area = P.ctx === 'rect' || P.ctx === 'rect2';
    out.push({ v: [P.p, P.k, P.N], mis: mis('m15') });
    if (area) out.push({ v: [0, 2 + 2 * P.p, 2 * P.k - P.N], mis: mis('m17') });
    else out.push({ v: [0, 1 + P.p, P.k - P.N], mis: mis('m17') });
    if (P.ctx === 'number' || P.ctx === 'rect') out.push({ v: [P.k, 0, -P.N], mis: mis('m16') });
    out.push({ v: [P.p, 0, P.k - P.N], mis: mis('m28') });
    return out;
  }
  fam('f06a', {
    skill: NS + 's06', sp: ['1.1.4'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'],
    title: T('Bentuk persamaan kuadratik daripada situasi', 'Form a quadratic equation from a situation'),
    gen: function (R) {
      var ctx = R.pick(['number', 'rect', 'rect', 'consec', 'rect2']), r = R.int(0, RECT.length - 1);
      if (ctx === 'consec') { var x0 = R.int(4, 15); return { ctx: ctx, p: 1, k: 1, N: x0 * (x0 + 1), r: r }; }
      if (ctx === 'rect2') { var k2 = R.int(1, 5), w2 = R.int(k2 + 1, 10); return { ctx: ctx, p: 2, k: -k2, N: w2 * (2 * w2 - k2), r: r }; }
      var k = R.int(2, 9), w = R.int(2, 12);
      return { ctx: ctx, p: 1, k: k, N: w * (w + k), r: r };
    },
    ask: function (P, rung) {
      var c = RECT[P.r], u = c.u, tail = rung === 'R3a'
        ? T(' Persamaan kuadratik dalam bentuk am ialah', ' The quadratic equation in general form is')
        : T(' Bentuk satu persamaan kuadratik dalam sebutan ' + m('x') + ' dan tulis dalam bentuk am.', ' Form a quadratic equation in terms of ' + m('x') + ' and write it in general form.');
      var head;
      if (P.ctx === 'number') head = T('Hasil darab suatu nombor positif, ' + m('x') + ', dengan nombor yang ' + P.k + ' lebih besar daripadanya ialah ' + P.N + '.',
        'The product of a positive number, ' + m('x') + ', and the number that is ' + P.k + ' greater than it is ' + P.N + '.');
      else if (P.ctx === 'consec') head = T('Hasil darab dua integer positif berturutan ialah ' + P.N + '. Integer yang lebih kecil ialah ' + m('x') + '.',
        'The product of two consecutive positive integers is ' + P.N + '. The smaller integer is ' + m('x') + '.');
      else if (P.ctx === 'rect') head = T(c.ms + ' mempunyai panjang ' + P.k + ' ' + u + ' lebih daripada lebarnya, ' + m('x') + ' ' + u + '. Luasnya ialah ' + P.N + ' ' + u + '².',
        c.en + ' has a length that is ' + P.k + ' ' + u + ' more than its width, ' + m('x') + ' ' + u + '. Its area is ' + P.N + ' ' + u + '².');
      else head = T(c.ms + ' mempunyai lebar ' + m('x') + ' ' + u + '. Panjangnya ' + (-P.k) + ' ' + u + ' kurang daripada dua kali lebarnya. Luasnya ialah ' + P.N + ' ' + u + '².',
        c.en + ' has a width of ' + m('x') + ' ' + u + '. Its length is ' + (-P.k) + ' ' + u + ' less than twice its width. Its area is ' + P.N + ' ' + u + '².');
      return T(head.ms + tail.ms, head.en + tail.en);
    },
    slots: abcSlots,
    answer: function (P) { return { a: P.p, b: P.k, c: -P.N }; },
    equal: function (P, v) { return propEq([P.p, P.k, -P.N], v); },
    key: function (P) { return eqOpt(P.p, P.k, -P.N); },
    distractors: function (P) {
      return f06aCands(P).map(function (d) { return { text: eqOpt(d.v[0], d.v[1], d.v[2]), values: { a: d.v[0], b: d.v[1], c: d.v[2] }, mis: d.mis }; });
    },
    hints: function (P) {
      var area = P.ctx === 'rect' || P.ctx === 'rect2';
      return [
        T('Tulis setiap kuantiti dalam sebutan ' + m('x') + ' dahulu.', 'Write each quantity in terms of ' + m('x') + ' first.'),
        area ? T('Luas segi empat tepat = lebar × panjang. Perimeter ialah hasil tambah sisi, bukan luas.', 'Area of a rectangle = width × length. Perimeter is the sum of the sides, not the area.')
          : T('"Hasil darab" bermaksud darab, bukan tambah.', '"Product" means multiply, not add.'),
        T('Bentuk am ialah ' + m('ax^{2} + bx + c = 0') + ': sebelah kanan mesti 0.', 'The general form is ' + m('ax^{2} + bx + c = 0') + ': the right side must be 0.')
      ];
    },
    steps: function (P) {
      var c = RECT[P.r], u = c.u, L = f06aLen(P), area = P.ctx === 'rect' || P.ctx === 'rect2', faham;
      if (P.ctx === 'number') faham = T('Katakan nombor itu ' + m('x') + '. Nombor yang ' + P.k + ' lebih besar ialah ' + m(L) + '.', 'Let the number be ' + m('x') + '. The number that is ' + P.k + ' greater is ' + m(L) + '.');
      else if (P.ctx === 'consec') faham = T('Integer yang lebih kecil ialah ' + m('x') + ', maka integer seterusnya ialah ' + m(L) + '.', 'The smaller integer is ' + m('x') + ', so the next integer is ' + m(L) + '.');
      else faham = T('Lebar ialah ' + m('x') + ' ' + u + ', maka panjang ialah ' + m('(' + L + ')') + ' ' + u + '.', 'The width is ' + m('x') + ' ' + u + ', so the length is ' + m('(' + L + ')') + ' ' + u + '.');
      return [
        { id: 'faham', stage: 'faham', say: faham },
        { id: 'bentuk', stage: 'bentuk', mark: 'K1', say: area ? T('Luas = lebar × panjang', 'Area = width × length') : T('Hasil darab kedua-dua nombor ialah ' + P.N + '.', 'The product of the two numbers is ' + P.N + '.'),
          math: 'x(' + L + ') = ' + P.N },
        { id: 'am', stage: 'selesai', mark: 'N1', say: T('Kembangkan, kemudian pindahkan ' + P.N + ' ke sebelah kiri.', 'Expand, then move ' + P.N + ' to the left side.'),
          math: quad(P.p, P.k, -P.N) + ' = 0', blank: { slots: abcSlots(), answer: { a: P.p, b: P.k, c: -P.N } } }
      ];
    },
    errorStep: function (P) {
      var L = f06aLen(P), area = P.ctx === 'rect' || P.ctx === 'rect2';
      var cx = area ? 2 + 2 * P.p : 1 + P.p, c0 = (area ? 2 * P.k : P.k) - P.N;   // 2x + 2(px + k) = N, or x + (px + k) = N
      return { stepId: 'bentuk', mis: mis('m17'), say: T('Bentuk persamaan.', 'Form the equation.'), math: area ? '2x + 2(' + L + ') = ' + P.N : 'x + (' + L + ') = ' + P.N,
        carry: [{ stepId: 'am', math: poly([[cx, 1], [c0, 0]]) + ' = 0' }] };
    }
  });

  /* =====================================================================================
   * S06. f06b: rearrange an equation into general form (SP 1.1.4)
   * ===================================================================================== */
  var LET = { a: 0, b: 1, c: 2 };
  function f06bEq(P) {
    if (P.kind === 'move') {
      var A = P.a, B = P.b, C = P.c;
      if (P.layout === 'bc') return poly([[A, 2]]) + ' = ' + poly([[-B, 1], [-C, 0]]);
      if (P.layout === 'ab') return n(C) + ' = ' + poly([[-A, 2], [-B, 1]]);
      return poly([[B, 1]]) + ' = ' + poly([[-A, 2], [-C, 0]]);
    }
    if (P.kind === 'expand') return lin(1, P.s) + lin(1, P.t) + ' = ' + n(P.r);
    return 'x' + lin(P.p, P.q) + ' = ' + poly([[P.e, 1], [P.s, 0]]);
  }
  function f06bCands(P) {
    var key = [P.a, P.b, P.c], out = [];
    if (P.kind === 'move') {
      var moved = { bc: ['b', 'c'], ab: ['a', 'b'], ac: ['a', 'c'] }[P.layout];
      function neg(list) { var v = key.slice(); list.forEach(function (l) { v[LET[l]] = -v[LET[l]]; }); return v; }
      out.push({ v: neg(moved), mis: mis('m18') });
      out.push({ v: neg([moved[0]]), mis: mis('m18') });
      out.push({ v: neg([moved[1]]), mis: mis('m18') });
    } else if (P.kind === 'expand') {
      out.push({ v: [1, 0, P.s * P.t - P.r], mis: mis('m28') });
      out.push({ v: [1, P.s + P.t, P.s * P.t + P.r], mis: mis('m15') });
      out.push({ v: [1, P.s + P.t, P.r - P.s * P.t], mis: mis('m18') });
    } else {
      out.push({ v: [P.p, P.q + P.e, -P.s], mis: mis('m18') });
      out.push({ v: [P.p, P.q - P.e, P.s], mis: mis('m15') });
      out.push({ v: [P.p, -P.e, P.q - P.s], mis: mis('m28') });
    }
    return out;
  }
  fam('f06b', {
    skill: NS + 's06', sp: ['1.1.4'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'],
    title: T('Tulis dalam bentuk am', 'Write in general form'),
    gen: function (R) {
      var kind = R.pick(['move', 'expand', 'prod']);
      if (kind === 'move') return { kind: kind, a: R.pick([1, 2, 3, -1]), b: R.nz(-9, 9), c: R.nz(-9, 9), layout: R.pick(['bc', 'ab', 'ac']) };
      if (kind === 'expand') { var s = R.nz(-6, 6), t = R.nz(-6, 6), r = R.nz(-9, 9); return { kind: kind, s: s, t: t, r: r, a: 1, b: s + t, c: s * t - r }; }
      var p = R.pick([1, 2, 3]), q = R.nz(-7, 7), e = R.nz(-5, 5), sv = R.nz(-12, 12);
      return { kind: kind, p: p, q: q, e: e, s: sv, a: p, b: q - e, c: -sv };
    },
    ok: function (P) { return P.b !== 0 && P.c !== 0; },
    ask: function (P, rung) {
      var eq = m(f06bEq(P));
      if (rung === 'R3a') return T('Persamaan ' + eq + ' dalam bentuk am ialah', 'The equation ' + eq + ' in general form is');
      return T('Tulis persamaan ' + eq + ' dalam bentuk am, ' + m('ax^{2} + bx + c = 0') + '.', 'Write the equation ' + eq + ' in general form, ' + m('ax^{2} + bx + c = 0') + '.');
    },
    slots: abcSlots,
    answer: function (P) { return { a: P.a, b: P.b, c: P.c }; },
    equal: function (P, v) { return propEq([P.a, P.b, P.c], v); },
    key: function (P) { return eqOpt(P.a, P.b, P.c); },
    distractors: function (P) { return f06bCands(P).map(function (d) { return { text: eqOpt(d.v[0], d.v[1], d.v[2]), values: { a: d.v[0], b: d.v[1], c: d.v[2] }, mis: d.mis }; }); },
    hints: function (P) {
      var h = [T('Bentuk am mempunyai 0 di sebelah kanan.', 'The general form has 0 on the right side.')];
      if (P.kind !== 'move') h.push(T('Kembangkan kurungan dahulu. Setiap sebutan dalam kurungan didarab.', 'Expand the brackets first. Every term inside a bracket is multiplied.'));
      h.push(T('Sebutan yang dipindahkan ke sebelah lain bertukar tanda.', 'A term that moves to the other side changes its sign.'));
      return h;
    },
    steps: function (P) {
      var fin = quad(P.a, P.b, P.c) + ' = 0', blank = { slots: abcSlots(), answer: { a: P.a, b: P.b, c: P.c } };
      if (P.kind === 'move') {
        var lhs = { bc: [[P.a, 2], [P.b, 1], [P.c, 0]], ab: [[P.c, 0], [P.a, 2], [P.b, 1]], ac: [[P.b, 1], [P.a, 2], [P.c, 0]] }[P.layout];
        return [
          { id: 'move', mark: 'K1', say: T('Pindahkan semua sebutan ke sebelah kiri. Sebutan bertukar tanda apabila dipindahkan.', 'Move every term to the left side. A term changes sign when it moves.'), math: poly(lhs) + ' = 0' },
          { id: 'am', mark: 'N1', say: T('Susun mengikut kuasa menurun.', 'Arrange in descending powers.'), math: fin, blank: blank }
        ];
      }
      if (P.kind === 'expand') {
        return [
          { id: 'expand', mark: 'K1', say: T('Kembangkan kurungan.', 'Expand the brackets.'), math: poly([[1, 2], [P.t, 1], [P.s, 1], [P.s * P.t, 0]]) + ' = ' + n(P.r) },
          { id: 'am', mark: 'N1', say: T('Kumpulkan sebutan serupa dan pindahkan ' + m(n(P.r)) + ' ke sebelah kiri.', 'Collect like terms and move ' + m(n(P.r)) + ' to the left side.'), math: fin, blank: blank }
        ];
      }
      return [
        { id: 'expand', mark: 'K1', say: T('Kembangkan kurungan.', 'Expand the bracket.'), math: poly([[P.p, 2], [P.q, 1]]) + ' = ' + poly([[P.e, 1], [P.s, 0]]) },
        { id: 'am', mark: 'N1', say: T('Pindahkan semua sebutan ke kiri dan kumpulkan sebutan serupa.', 'Move every term to the left and collect like terms.'), math: fin, blank: blank }
      ];
    },
    errorStep: function (P) { var d = f06bCands(P)[0]; return { stepId: 'am', mis: d.mis, math: quad(d.v[0], d.v[1], d.v[2]) + ' = 0' }; }
  });

  /* =====================================================================================
   * S07. f07: the meaning of a root: substitution, and reading roots from a graph (SP 1.1.5)
   * ===================================================================================== */
  function subWork(a, b, c, k, sq) {                  // sq(k) lets a misconception square differently
    var parts = [], vals = [];
    [[a, 2], [b, 1], [c, 0]].forEach(function (t) {
      var co = t[0], p = t[1]; if (co === 0) return;
      var mag = Math.abs(co), body = p === 0 ? n(mag) : (mag === 1 ? '' : n(mag)) + '(' + n(k) + ')' + (p === 2 ? '^{2}' : '');
      parts.push((parts.length === 0 ? (co < 0 ? '-' : '') : (co < 0 ? ' - ' : ' + ')) + body);
      vals.push(p === 2 ? co * (sq ? sq(k) : k * k) : co * Math.pow(k, p));
    });
    return { sub: parts.join(''), vals: vals, val: vals.reduce(function (s, x) { return s + x; }, 0) };
  }
  function sumTex(vals) { var out = ''; vals.forEach(function (v, i) { out += i === 0 ? n(v) : (v < 0 ? ' - ' : ' + ') + n(Math.abs(v)); }); return out; }
  var ROOTYN = [{ k: 'y', t: T('punca', 'a root') }, { k: 'n', t: T('bukan punca', 'not a root') }];
  function wrongSq(k) { return k < 0 ? -k * k : k * k; }
  fam('f07', {
    skill: NS + 's07', sp: ['1.1.5'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'],
    title: T('Maksud punca', 'The meaning of a root'),
    gen: function (R, rung) {
      var kind = rung === 'R2' ? R.pick(['sub', 'sub', 'graph']) : rung === 'R3a' ? R.pick(['graph', 'which']) : 'sub';
      if (kind === 'sub') {
        var a = R.pick([1, 1, 2]), r1 = R.int(-6, -1), r2 = R.int(-6, 6), k;
        if (R.chance(0.5)) k = r1; else { do { k = R.int(-6, 6); } while (k === r1 || k === r2 || k === 0); }
        var b = -a * (r1 + r2), c = a * r1 * r2;
        return { kind: kind, a: a, b: b, c: c, k: k, r1: r1, r2: r2, val: a * k * k + b * k + c };
      }
      var A = kind === 'which' ? 1 : R.pick([1, 1, -1, 2]), p = R.int(-6, 4), q = R.int(p + 1, 7);
      return { kind: kind, a: A, p: p, q: q, b: -A * (p + q), c: A * p * q };
    },
    ok: function (P) {
      if (P.kind === 'sub') return P.b !== 0;
      return P.p !== 0 && P.q !== 0 && P.p + P.q !== 0 && P.c !== P.p && P.c !== P.q && P.c !== -P.p && P.c !== -P.q;
    },
    ask: function (P, rung) {
      if (P.kind === 'sub') {
        var eq = m(quad(P.a, P.b, P.c) + ' = 0'), xk = m('x = ' + n(P.k));
        if (rung === 'R3b') return T('Tentukan sama ada ' + xk + ' ialah punca bagi persamaan ' + eq + '. Tunjukkan jalan kerja anda.', 'Determine whether ' + xk + ' is a root of the equation ' + eq + '. Show your working.');
        return T('Gantikan ' + xk + ' ke dalam sebelah kiri persamaan ' + eq + '. Nyatakan nilai yang diperoleh, kemudian tentukan sama ada ' + xk + ' ialah punca persamaan itu.',
          'Substitute ' + xk + ' into the left side of ' + eq + '. State the value you get, then decide whether ' + xk + ' is a root of the equation.');
      }
      if (P.kind === 'which') return T('Antara berikut, yang manakah punca bagi persamaan ' + m(quad(1, P.b, P.c) + ' = 0') + '?', 'Which of the following is a root of the equation ' + m(quad(1, P.b, P.c) + ' = 0') + '?');
      var A = m('(' + n(P.p) + ', 0)'), B = m('(' + n(P.q) + ', 0)'), C = m('(0, ' + n(P.c) + ')');
      var tail = rung === 'R3a' ? T(' Punca-punca persamaan ' + m('f(x) = 0') + ' ialah', ' The roots of the equation ' + m('f(x) = 0') + ' are')
        : T(' Nyatakan punca-punca persamaan ' + m('f(x) = 0') + '.', ' State the roots of the equation ' + m('f(x) = 0') + '.');
      return T('Graf ' + m('y = f(x)') + ' memotong paksi-x pada ' + A + ' dan ' + B + ', dan memotong paksi-y pada ' + C + '.' + tail.ms,
        'The graph of ' + m('y = f(x)') + ' cuts the x-axis at ' + A + ' and ' + B + ', and cuts the y-axis at ' + C + '.' + tail.en);
    },
    figure: function (P) { return P.kind === 'graph' ? parab(P.a, P.b, P.c) : null; },
    slots: function (P) {
      if (P.kind === 'sub') return [{ k: 'val', type: 'int', label: T('sebelah kiri =', 'left side =') }, { k: 'yn', type: 'choice', opts: ROOTYN }];
      return rootSlots('x', 'int');
    },
    answer: function (P) { return P.kind === 'sub' ? { val: P.val, yn: P.val === 0 ? 'y' : 'n' } : { x1: P.p, x2: P.q }; },
    key: function (P) {
      if (P.kind === 'sub') return P.val === 0 ? T(m(n(P.val)) + '; punca', m(n(P.val)) + '; a root') : T(m(n(P.val)) + '; bukan punca', m(n(P.val)) + '; not a root');
      if (P.kind === 'which') return S(m('x = ' + n(P.p)));
      return rootsOpt([P.p, P.q]);
    },
    distractors: function (P) {
      if (P.kind === 'sub') {
        var out = [];
        if (P.k < 0) { var w = subWork(P.a, P.b, P.c, P.k, wrongSq).val; if (w !== P.val) out.push({ text: T(m(n(w)) + (w === 0 ? '; punca' : '; bukan punca'), m(n(w)) + (w === 0 ? '; a root' : '; not a root')), values: { val: w, yn: w === 0 ? 'y' : 'n' }, mis: mis('m19') }); }
        var w2 = P.a * P.k * P.k - P.b * P.k + P.c;
        if (w2 !== P.val) out.push({ text: T(m(n(w2)) + (w2 === 0 ? '; punca' : '; bukan punca'), m(n(w2)) + (w2 === 0 ? '; a root' : '; not a root')), values: { val: w2, yn: w2 === 0 ? 'y' : 'n' }, mis: mis('m10') });
        return out;
      }
      if (P.kind === 'which') {
        return [{ text: S(m('x = ' + n(-P.p))), mis: mis('m22') }, { text: S(m('x = ' + n(-P.q))), mis: mis('m22') }, { text: S(m('x = ' + n(P.c))), mis: mis('m20') }];
      }
      return [{ text: S(m('x = ' + n(P.c))), values: { x1: P.c }, mis: mis('m20') },
        { text: rootsOpt([P.p, P.c]), values: { x1: P.p, x2: P.c }, mis: mis('m20') },
        { text: oneRoot(P.q), values: { x1: P.q }, mis: mis('m21') }];
    },
    hints: function (P) {
      if (P.kind === 'sub') return [T('Punca menjadikan sebelah kiri sama dengan 0.', 'A root makes the left side equal to 0.'),
        T('Gantikan setiap ' + m('x') + ' dengan ' + m(par(P.k)) + '. Kekalkan nombor negatif di dalam kurungan semasa mengkuasaduakannya.', 'Replace every ' + m('x') + ' with ' + m(par(P.k)) + '. Keep a negative number in brackets when you square it.')];
      return [T('Punca ialah nilai ' + m('x') + ' apabila ' + m('y = 0') + '.', 'A root is a value of ' + m('x') + ' where ' + m('y = 0') + '.'),
        T('Lihat titik di mana graf memotong paksi-x, bukan paksi-y.', 'Look at where the graph cuts the x-axis, not the y-axis.')];
    },
    steps: function (P) {
      if (P.kind === 'sub') {
        var W = subWork(P.a, P.b, P.c, P.k), xk = m('x = ' + n(P.k));
        return [
          { id: 'sub', mark: 'K1', say: T('Gantikan ' + xk + ' ke dalam sebelah kiri persamaan.', 'Substitute ' + xk + ' into the left side of the equation.'), math: W.sub },
          { id: 'val', say: T('Kira nilainya. Nombor negatif dikuasaduakan bersama kurungannya.', 'Work out the value. A negative number is squared together with its brackets.'),
            math: '= ' + sumTex(W.vals) + ' = ' + n(P.val), blank: { slots: [{ k: 'val', type: 'int', label: T('sebelah kiri =', 'left side =') }], answer: { val: P.val } } },
          { id: 'end', mark: 'N1', goal: T('Tentukan sama ada nilai ini ialah punca persamaan itu.', 'Decide whether this value is a root of the equation.'), say: P.val === 0 ? T('Sebelah kiri bersamaan 0, maka ' + xk + ' ialah punca.', 'The left side equals 0, so ' + xk + ' is a root.')
            : T('Sebelah kiri tidak sama dengan 0, maka ' + xk + ' bukan punca.', 'The left side is not 0, so ' + xk + ' is not a root.'),
            blank: { slots: [{ k: 'yn', type: 'choice', opts: ROOTYN }], answer: { yn: P.val === 0 ? 'y' : 'n' } } }
        ];
      }
      var both = andT(m('x = ' + n(P.p)), m('x = ' + n(P.q)));
      if (P.kind === 'which') {
        return [{ id: 'fact', say: T('Faktorkan.', 'Factorise.'), math: fo(P.p) + fo(P.q) + ' = 0' },
          { id: 'roots', say: T('Punca-puncanya ialah ' + both.ms + '.', 'The roots are ' + both.en + '.') }];
      }
      return [
        { id: 'read', say: T('Punca persamaan ' + m('f(x) = 0') + ' ialah nilai ' + m('x') + ' apabila ' + m('y = 0') + ', iaitu di mana graf memotong paksi-x.',
          'The roots of ' + m('f(x) = 0') + ' are the values of ' + m('x') + ' where ' + m('y = 0') + ', that is, where the graph cuts the x-axis.') },
        { id: 'roots', goal: T('Tulis nilai-nilai ' + m('x') + ' di mana graf memotong paksi-x.', 'Write the values of ' + m('x') + ' where the graph cuts the x-axis.'),
          say: T('Maka punca-puncanya ialah ' + both.ms + '. Pintasan-y, ' + m(n(P.c)) + ', bukan punca.', 'So the roots are ' + both.en + '. The y-intercept, ' + m(n(P.c)) + ', is not a root.'),
          blank: { slots: rootSlots('x', 'int'), answer: { x1: P.p, x2: P.q } } }
      ];
    },
    errorStep: function (P) {
      if (P.kind !== 'sub' || P.k >= 0) return null;
      var W = subWork(P.a, P.b, P.c, P.k, wrongSq), xk = m('x = ' + n(P.k));
      var e = { stepId: 'val', mis: mis('m19'), say: T('Kira nilainya.', 'Work out the value.'), math: '= ' + sumTex(W.vals) + ' = ' + n(W.val) };
      if ((W.val === 0) === (P.val === 0)) e.unaffected = ['end'];   // the same conclusion, still true of the wrong value
      else e.carry = [{ stepId: 'end', say: W.val === 0 ? T('Sebelah kiri bersamaan 0, maka ' + xk + ' ialah punca.', 'The left side equals 0, so ' + xk + ' is a root.')
        : T('Sebelah kiri tidak sama dengan 0, maka ' + xk + ' bukan punca.', 'The left side is not 0, so ' + xk + ' is not a root.') }];
      return e;
    }
  });

  /* =====================================================================================
   * S08. f08a: solve by factorisation, a = 1 (SP 1.1.6)
   * ===================================================================================== */
  function f08aBuild(r1, r2, pick) {
    var s1 = -r1, s2 = -r2, b = s1 + s2, c = s1 * s2, pairs = [];
    divisors(c).forEach(function (d) {
      [[d, c / d], [-d, -c / d]].forEach(function (pr) {
        var u = pr[0], v = pr[1];
        if (u > v || u + v === b) return;
        if (sameSet([u, v], [s1, s2]) || sameSet([u, v], [-s1, -s2])) return;
        pairs.push([u, v]);
      });
    });
    var u23 = pairs.length ? (pick ? pick(pairs) : pairs[0]) : null;
    var d = b * b + 4 * c, q = Math.round(Math.sqrt(Math.max(d, 0))), u37 = null;   // sum b, product -c (the right sum only)
    if (d >= 0 && q * q === d && (b - q) % 2 === 0) u37 = [(b - q) / 2, (b + q) / 2];
    return { r1: r1, r2: r2, s1: s1, s2: s2, b: b, c: c, u23: u23, u37: u37, chips: chipsFor([s1, s2], c, 2) };
  }
  fam('f08a', {
    skill: NS + 's08', sp: ['1.1.6'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'], method: 'factorisation',
    title: T('Selesaikan dengan pemfaktoran (a = 1)', 'Solve by factorisation (a = 1)'),
    gen: function (R) {
      var r1 = R.nz(-9, 9), r2 = R.nz(-9, 9);
      return f08aBuild(r1, r2, function (arr) { return R.pick(arr); });
    },
    ok: function (P) { return P.r1 !== P.r2 && P.b !== 0 && Math.abs(P.c) <= 54 && P.u23 !== null; },
    ask: function (P, rung) {
      var eq = m(quad(1, P.b, P.c) + ' = 0');
      if (rung === 'R3a') return T('Punca-punca bagi persamaan ' + eq + ' ialah', 'The roots of the equation ' + eq + ' are');
      return T('Selesaikan persamaan ' + eq + ' dengan kaedah pemfaktoran.', 'Solve the equation ' + eq + ' by factorisation.');
    },
    slots: function () { return rootSlots('x', 'int'); },
    answer: function (P) { return { x1: P.r1, x2: P.r2 }; },
    key: function (P) { return rootsOpt([P.r1, P.r2]); },
    distractors: function (P) {
      var big = Math.max(P.r1, P.r2), out = [{ text: rootsOpt([P.s1, P.s2]), values: { x1: P.s1, x2: P.s2 }, mis: mis('m22') }];
      if (P.u37) out.push({ text: rootsOpt([-P.u37[0], -P.u37[1]]), values: { x1: -P.u37[0], x2: -P.u37[1] }, mis: mis('m37') });
      out.push({ text: oneRoot(big), values: { x1: big }, mis: mis('m21') });
      out.push({ text: rootsOpt([-P.u23[0], -P.u23[1]]), values: { x1: -P.u23[0], x2: -P.u23[1] }, mis: mis('m23') });
      return out;                                   // R3a takes the first three: documented errors before content-logic ones
    },
    hints: function (P) {
      return [
        T('Cari dua nombor yang hasil darabnya ' + m(n(P.c)) + ' dan hasil tambahnya ' + m(n(P.b)) + '.', 'Find two numbers whose product is ' + m(n(P.c)) + ' and whose sum is ' + m(n(P.b)) + '.'),
        T('Senaraikan pasangan faktor bagi ' + m(n(P.c)) + ', kemudian semak hasil tambah setiap pasangan.', 'List the factor pairs of ' + m(n(P.c)) + ', then check the sum of each pair.'),
        T('Tulis dua kurungan dan samakan setiap kurungan dengan 0. Tanda punca berlawanan dengan nombor di dalam kurungan.', 'Write the two brackets and set each bracket to 0. The sign of a root is opposite to the number in its bracket.')
      ];
    },
    steps: function (P) {
      var e1 = m(poly([[1, 1], [P.s1, 0]]) + ' = 0'), e2 = m(poly([[1, 1], [P.s2, 0]]) + ' = 0'), zero = orT(e1, e2);
      return [
        { id: 'pair', say: T('Cari dua nombor yang hasil darabnya ' + m(n(P.c)) + ' dan hasil tambahnya ' + m(n(P.b)) + '.', 'Find two numbers whose product is ' + m(n(P.c)) + ' and whose sum is ' + m(n(P.b)) + '.'),
          math: n(P.s1) + ' \\times ' + par(P.s2) + ' = ' + n(P.c) + ',\\quad ' + n(P.s1) + ' + ' + par(P.s2) + ' = ' + n(P.b),
          blank: { slots: [{ k: 'pair', type: 'chips', pick: 2, chips: P.chips }], answer: { pair: [P.s1, P.s2] }, live: pairLive(P.c, P.b) } },
        { id: 'fact', mark: 'K1', say: T('Tulis dua faktor.', 'Write the two factors.'), math: fo(P.r1) + fo(P.r2) + ' = 0' },
        { id: 'zero', say: T('Hasil darab bernilai 0 hanya jika salah satu faktor bernilai 0: ' + zero.ms + '.', 'A product is 0 only when one of its factors is 0: ' + zero.en + '.') },
        { id: 'roots', goal: GOAL_ROOTS, mark: 'N1 N1', say: soT(orT(m('x = ' + n(P.r1)), m('x = ' + n(P.r2)))), blank: { slots: rootSlots('x', 'int'), answer: { x1: P.r1, x2: P.r2 } } }
      ];
    },
    errorStep: function (P) {
      if (!P.u37) return { stepId: 'roots', mis: mis('m22'), say: soT(orT(m('x = ' + n(P.s1)), m('x = ' + n(P.s2)))) };
      var u = P.u37[0], v = P.u37[1], e1 = m(poly([[1, 1], [u, 0]]) + ' = 0'), e2 = m(poly([[1, 1], [v, 0]]) + ' = 0'), z = orT(e1, e2);
      return { stepId: 'pair', mis: mis('m37'), say: T('Cari dua nombor yang hasil tambahnya ' + m(n(P.b)) + '.', 'Find two numbers whose sum is ' + m(n(P.b)) + '.'), math: n(u) + ' + ' + par(v) + ' = ' + n(P.b), carry: [
        { stepId: 'fact', math: fo(-u) + fo(-v) + ' = 0' },
        { stepId: 'zero', say: T('Hasil darab bernilai 0 hanya jika salah satu faktor bernilai 0: ' + z.ms + '.', 'A product is 0 only when one of its factors is 0: ' + z.en + '.') },
        { stepId: 'roots', say: soT(orT(m('x = ' + n(-u)), m('x = ' + n(-v)))) }] };
    },
    variation: {
      title: T('Satu tanda berubah pada satu masa', 'One sign changes at a time'),
      items: [f08aBuild(-2, -3), f08aBuild(2, 3), f08aBuild(-3, 2), f08aBuild(3, -2)],
      changes: [
        T('Tanda ' + m('b') + ' berubah: kedua-dua punca bertukar tanda.', 'The sign of ' + m('b') + ' changes: both roots change sign.'),
        T(m('c') + ' menjadi negatif: kini satu punca positif dan satu negatif.', m('c') + ' becomes negative: now one root is positive and one is negative.'),
        T('Tanda ' + m('b') + ' berubah lagi: punca bertukar tanda sekali lagi.', 'The sign of ' + m('b') + ' changes again: the roots swap signs again.')
      ],
      close: T('Tanda ' + m('c') + ' menentukan sama ada dua punca mempunyai tanda yang sama atau berlainan.', 'The sign of ' + m('c') + ' decides whether the two roots have the same sign or opposite signs.')
    },
    example: {
      prompt: T('Tulis satu persamaan kuadratik ' + m('ax^{2} + bx + c = 0') + ' yang mempunyai punca ' + m('x = 3') + '.', 'Write a quadratic equation ' + m('ax^{2} + bx + c = 0') + ' that has the root ' + m('x = 3') + '.'),
      slots: abcSlots(),
      accepts: function (v) {
        var a = ML.parseNum(v.a), b = ML.parseNum(v.b), c = ML.parseNum(v.c);
        return { ok: [a, b, c].every(isFinite) && a !== 0 && 9 * a + 3 * b + c === 0,
          why: T('Gantikan ' + m('x = 3') + ': ' + m('9a + 3b + c') + ' mesti bersamaan 0, dan ' + m('a \\neq 0') + '.', 'Substitute ' + m('x = 3') + ': ' + m('9a + 3b + c') + ' must equal 0, and ' + m('a \\neq 0') + '.') };
      },
      again: T('Beri satu lagi yang bukan gandaan persamaan pertama.', 'Give another one that is not a multiple of your first equation.'),
      unusual: {
        prompt: T('Sekarang beri satu yang punca satu lagi negatif.', 'Now give one whose other root is negative.'),
        accepts: function (v) {
          var a = ML.parseNum(v.a), b = ML.parseNum(v.b), c = ML.parseNum(v.c);
          return { ok: [a, b, c].every(isFinite) && a !== 0 && 9 * a + 3 * b + c === 0 && c / (3 * a) < 0 };
        }
      }
    }
  });

  /* =====================================================================================
   * S08. f08b: solve when c = 0 (common factor x) or b = 0 (difference of two squares) (SP 1.1.6)
   * ===================================================================================== */
  function f08bCf(P) { return (P.a === 1 ? '' : n(P.a)) + 'x'; }      // the highest common factor ax of ax^2 + bx (b = -ar)
  fam('f08b', {
    skill: NS + 's08', sp: ['1.1.6'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'], method: 'factorisation',
    title: T('Selesaikan apabila b = 0 atau c = 0', 'Solve when b = 0 or c = 0'),
    gen: function (R) {
      var kind = R.pick(['c0', 'c0', 'b0']), form = R.chance(0.35) ? 'rhs' : 'eq';
      if (kind === 'c0') { var a = R.pick([1, 1, 2, 3]), r = R.nz(-9, 9); return { kind: kind, form: form, a: a, r: r, b: -a * r }; }
      return { kind: kind, form: form, a: R.pick([1, 1, 2, 3, 4, 5]), k: R.int(2, 9) };
    },
    ok: function (P) { return P.kind === 'b0' || Math.abs(P.b) <= 27; },
    ask: function (P, rung) {
      var eq;
      if (P.kind === 'c0') eq = P.form === 'rhs' ? poly([[P.a, 2]]) + ' = ' + poly([[-P.b, 1]]) : quad(P.a, P.b, 0) + ' = 0';
      else eq = P.form === 'rhs' ? poly([[P.a, 2]]) + ' = ' + n(P.a * P.k * P.k) : quad(P.a, 0, -P.a * P.k * P.k) + ' = 0';
      if (rung === 'R3a') return T('Punca-punca bagi persamaan ' + m(eq) + ' ialah', 'The roots of the equation ' + m(eq) + ' are');
      return T('Selesaikan persamaan ' + m(eq) + '.', 'Solve the equation ' + m(eq) + '.');
    },
    slots: function () { return rootSlots('x', 'int'); },
    answer: function (P) { return P.kind === 'c0' ? { x1: 0, x2: P.r } : { x1: P.k, x2: -P.k }; },
    key: function (P) { return P.kind === 'c0' ? rootsOpt([0, P.r]) : rootsOpt([-P.k, P.k]); },
    distractors: function (P) {
      if (P.kind === 'c0') {
        var out = [{ text: oneRoot(P.r), values: { x1: P.r }, mis: mis('m25') }, { text: rootsOpt([0, -P.r]), values: { x1: 0, x2: -P.r }, mis: mis('m22') }];
        if (P.a !== 1) out.push({ text: rootsOpt([0, P.a * P.r]), values: { x1: 0, x2: P.a * P.r }, mis: mis('m39', 'm27') });
        out.push({ text: oneRoot(0), values: { x1: 0 }, mis: mis('m21') });
        return out;
      }
      var k = P.k;
      return [{ text: oneRoot(k), values: { x1: k }, mis: mis('m26') },
        { text: rootsOpt([-k * k, k * k]), values: { x1: k * k, x2: -k * k }, mis: mis('m33') },
        { text: T('Tiada punca nyata', 'No real roots'), mis: mis('m18') },
        { text: oneRoot(-k), values: { x1: -k }, mis: mis('m21') }];
    },
    hints: function (P) {
      if (P.kind === 'c0') return [T('Kedua-dua sebutan mengandungi ' + m('x') + '. Keluarkan faktor sepunya terbesar, termasuk ' + m('x') + '.', 'Both terms contain ' + m('x') + '. Take out the highest common factor, including ' + m('x') + '.'),
        T('Jangan bahagi dengan ' + m('x') + ': satu punca akan hilang.', 'Do not divide by ' + m('x') + ': one root would be lost.')];
      return [T('Asingkan ' + m('x^{2}') + ' dahulu, atau faktorkan sebagai beza dua kuasa dua.', 'Isolate ' + m('x^{2}') + ' first, or factorise as a difference of two squares.'),
        T('Nombor positif mempunyai dua punca kuasa dua: satu positif dan satu negatif.', 'A positive number has two square roots: one positive and one negative.')];
    },
    steps: function (P) {
      var st = [];
      if (P.kind === 'c0') {
        if (P.form === 'rhs') st.push({ id: 'move', say: T('Pindahkan semua sebutan ke sebelah kiri. Jangan bahagi dengan ' + m('x') + '.', 'Move every term to the left side. Do not divide by ' + m('x') + '.'), math: quad(P.a, P.b, 0) + ' = 0' });
        var cf = f08bCf(P), z = orT(m(cf + ' = 0'), m(poly([[1, 1], [-P.r, 0]]) + ' = 0'));
        st.push({ id: 'cf', mark: 'K1', say: T('Kedua-dua sebutan mengandungi ' + m(cf) + '. Keluarkan ' + m(cf) + ' sebagai faktor sepunya terbesar.', 'Both terms contain ' + m(cf) + '. Take ' + m(cf) + ' out as the highest common factor.'), math: cf + lin(1, -P.r) + ' = 0' });
        st.push({ id: 'zero', say: T('Samakan setiap faktor dengan 0: ' + z.ms + '.', 'Set each factor to 0: ' + z.en + '.') });
        st.push({ id: 'roots', goal: GOAL_ROOTS, mark: 'N1 N1', say: soT(orT(m('x = 0'), m('x = ' + n(P.r)))), blank: { slots: rootSlots('x', 'int'), answer: { x1: 0, x2: P.r } } });
        return st;
      }
      var k = P.k, k2 = k * k;
      if (P.form === 'rhs') st.push({ id: 'move', say: T('Pindahkan semua sebutan ke sebelah kiri.', 'Move every term to the left side.'), math: quad(P.a, 0, -P.a * k2) + ' = 0' });
      if (P.a !== 1) st.push({ id: 'cf', say: T('Keluarkan faktor sepunya ' + m(n(P.a)) + '.', 'Take out the common factor ' + m(n(P.a)) + '.'), math: n(P.a) + '(x^{2} - ' + k2 + ') = 0' });
      st.push({ id: 'fact', mark: 'K1', say: T('Faktorkan beza dua kuasa dua.', 'Factorise the difference of two squares.'), math: coefTex(P.a) + '(x - ' + k + ')(x + ' + k + ') = 0' });
      st.push({ id: 'roots', goal: GOAL_ROOTS, mark: 'N1 N1', say: soT(orT(m('x = ' + k), m('x = ' + n(-k)))), blank: { slots: rootSlots('x', 'int'), answer: { x1: k, x2: -k } } });
      return st;
    },
    errorStep: function (P) {                         // documented wrong workings (Didis and Erbas 2015): divide by x, wrong common factor, positive root only
      var first = P.form === 'rhs' ? 'move' : 'cf';
      if (P.kind === 'c0' && P.form === 'eq' && P.a !== 1) {
        var cf = f08bCf(P), z = orT(m(cf + ' = 0'), m(poly([[1, 1], [P.b, 0]]) + ' = 0'));
        return { stepId: 'cf', mis: mis('m39'), math: cf + lin(1, P.b) + ' = 0', carry: [
          { stepId: 'zero', say: T('Samakan setiap faktor dengan 0: ' + z.ms + '.', 'Set each factor to 0: ' + z.en + '.') },
          { stepId: 'roots', say: soT(orT(m('x = 0'), m('x = ' + n(-P.b)))) }] };
      }
      if (P.kind === 'c0') {
        return { stepId: first, mis: mis('m25'), say: T('Bahagi kedua-dua belah dengan ' + m('x') + '.', 'Divide both sides by ' + m('x') + '.'), math: poly([[P.a, 1], [P.b, 0]]) + ' = 0', carry: [
          { stepId: 'cf', drop: true }, { stepId: 'zero', drop: true },
          { stepId: 'roots', say: soT(S(m('x = ' + n(P.r)))) }].filter(function (r) { return r.stepId !== first; }) };
      }
      var k = P.k, b0 = P.form === 'rhs' ? 'move' : (P.a !== 1 ? 'cf' : 'fact');
      return { stepId: b0, mis: mis('m26'), say: T('Asingkan ' + m('x^{2}') + ', kemudian ambil punca kuasa dua.', 'Isolate ' + m('x^{2}') + ', then take the square root.'), math: 'x^{2} = ' + (k * k) + ',\\; x = ' + k,
        carry: ['cf', 'fact'].filter(function (id) { return id !== b0; }).map(function (id) { return { stepId: id, drop: true }; })
          .concat([{ stepId: 'roots', say: soT(S(m('x = ' + k))) }]) };
    }
  });

  /* =====================================================================================
   * S09. f09a: solve by factorisation, a ≠ 1 (split the middle term) (SP 1.1.6)
   * ===================================================================================== */
  function f09aBuild(p, q, r) {
    var u = -q, v = -p * r, b = -(p * r + q), c = q * r;
    return { p: p, q: q, r: r, a: p, b: b, c: c, u: u, v: v, chips: chipsFor([u, v], p * c, 3) };
  }
  fam('f09a', {
    skill: NS + 's09', sp: ['1.1.6'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'], method: 'factorisation',
    title: T('Selesaikan dengan pemfaktoran (a ≠ 1)', 'Solve by factorisation (a ≠ 1)'),
    gen: function (R) { return f09aBuild(R.pick([2, 3, 4, 5]), R.nz(-7, 7), R.nz(-6, 6)); },
    ok: function (P) { return ML.gcd(P.p, P.q) === 1 && P.b !== 0; },
    ask: function (P, rung) {
      var eq = m(quad(P.a, P.b, P.c) + ' = 0');
      if (rung === 'R3a') return T('Punca-punca bagi persamaan ' + eq + ' ialah', 'The roots of the equation ' + eq + ' are');
      return T('Selesaikan persamaan ' + eq + ' dengan kaedah pemfaktoran. Tulis pecahan seperti 3/2 jika perlu.', 'Solve the equation ' + eq + ' by factorisation. Write a fraction such as 3/2 where needed.');
    },
    slots: function () { return rootSlots('x', 'num'); },
    answer: function (P) { return { x1: P.q / P.p, x2: P.r }; },
    key: function (P) { return rootsOpt([P.q / P.p, P.r]); },
    distractors: function (P) {
      return [
        { text: rootsOpt([P.q, P.r]), values: { x1: P.q, x2: P.r }, mis: mis('m27') },
        { text: rootsOpt([-P.q / P.p, -P.r]), values: { x1: -P.q / P.p, x2: -P.r }, mis: mis('m22') },
        { text: rootsOpt([P.p / P.q, P.r]), values: { x1: P.p / P.q, x2: P.r }, mis: mis('m27') },
        { text: oneRoot(P.r), values: { x1: P.r }, mis: mis('m21') }
      ];
    },
    hints: function (P) {
      return [
        T('Darabkan ' + m('a') + ' dengan ' + m('c') + ', kemudian cari dua nombor yang hasil darabnya ' + m('ac') + ' dan hasil tambahnya ' + m('b') + '.', 'Multiply ' + m('a') + ' by ' + m('c') + ', then find two numbers whose product is ' + m('ac') + ' and whose sum is ' + m('b') + '.'),
        T('Gunakan dua nombor itu untuk memecahkan sebutan tengah, kemudian faktorkan secara berpasangan.', 'Use the two numbers to split the middle term, then factorise in pairs.'),
        T('Apabila faktor ialah ' + m(lin(P.p, -P.q)) + ', samakan dengan 0 dan bahagi dengan ' + m(n(P.p)) + '.', 'When a factor is ' + m(lin(P.p, -P.q)) + ', set it to 0 and divide by ' + m(n(P.p)) + '.')
      ];
    },
    steps: function (P) {
      var ac = P.p * P.c, fct = lin(P.p, P.u), mr = -P.r;
      var grp = 'x' + fct + (mr < 0 ? ' - ' : ' + ') + (Math.abs(mr) === 1 ? '' : n(Math.abs(mr))) + fct + ' = 0';
      var e1 = m(poly([[P.p, 1], [P.u, 0]]) + ' = 0'), e2 = m(poly([[1, 1], [-P.r, 0]]) + ' = 0');
      return [
        { id: 'ac', say: T('Darabkan ' + m('a') + ' dengan ' + m('c') + '.', 'Multiply ' + m('a') + ' by ' + m('c') + '.'), math: 'ac = ' + n(P.p) + ' \\times ' + par(P.c) + ' = ' + n(ac) },
        { id: 'pair', say: T('Cari dua nombor yang hasil darabnya ' + m(n(ac)) + ' dan hasil tambahnya ' + m(n(P.b)) + '.', 'Find two numbers whose product is ' + m(n(ac)) + ' and whose sum is ' + m(n(P.b)) + '.'),
          math: n(P.u) + ' \\times ' + par(P.v) + ' = ' + n(ac) + ',\\quad ' + n(P.u) + ' + ' + par(P.v) + ' = ' + n(P.b),
          blank: { slots: [{ k: 'pair', type: 'chips', pick: 2, chips: P.chips }], answer: { pair: [P.u, P.v] }, live: pairLive(ac, P.b) } },
        { id: 'split', say: T('Pecahkan sebutan tengah menggunakan dua nombor itu.', 'Split the middle term using the two numbers.'), math: poly([[P.p, 2], [P.u, 1], [P.v, 1], [P.c, 0]]) + ' = 0' },
        { id: 'group', say: T('Faktorkan setiap pasangan sebutan.', 'Factorise each pair of terms.'), math: grp },
        { id: 'fact', mark: 'K1', say: T('Keluarkan faktor sepunya ' + m(fct) + '.', 'Take out the common factor ' + m(fct) + '.'), math: fct + lin(1, -P.r) + ' = 0' },
        { id: 'roots', goal: GOAL_ROOTS, mark: 'N1 N1', say: T('Maka ' + orT(e1, e2).ms + ', iaitu ' + orT(m('x = ' + fr(P.q, P.p)), m('x = ' + n(P.r))).ms + '.', 'So ' + orT(e1, e2).en + ', that is, ' + orT(m('x = ' + fr(P.q, P.p)), m('x = ' + n(P.r))).en + '.'),
          blank: { slots: rootSlots('x', 'num'), answer: { x1: P.q / P.p, x2: P.r } } }
      ];
    },
    errorStep: function (P) { return { stepId: 'roots', mis: mis('m27'), say: soT(orT(m('x = ' + n(P.q)), m('x = ' + n(P.r)))) }; }
  });

  /* =====================================================================================
   * S09. f09b: rearrange, expand or take out a common factor, then solve (Kertas 2 style, 4 marks) (SP 1.1.6)
   * ===================================================================================== */
  function f09bEq(P) {
    if (P.kind === 'rearr') {
      if (P.layout === 'bc') return poly([[P.A, 2]]) + ' = ' + poly([[-P.B, 1], [-P.C, 0]]);
      if (P.layout === 'b') return poly([[P.A, 2], [P.C, 0]]) + ' = ' + poly([[-P.B, 1]]);
      return poly([[P.A, 2], [P.B, 1]]) + ' = ' + n(-P.C);
    }
    if (P.kind === 'expand') return lin(1, P.s) + lin(1, P.t) + ' = ' + n(P.M);
    return quad(P.k, P.k * P.B, P.k * P.C) + ' = 0';
  }
  function f09bCands(P) {
    var out = [], R0 = P.roots, wrong;
    if (P.kind === 'rearr') {
      var sB = P.layout === 'c' ? P.B : -P.B, sC = P.layout === 'b' ? P.C : -P.C;
      wrong = ratRoots(P.A, sB, sC);
      if (wrong && wrong[0] !== wrong[1] && !sameSet(wrong, R0)) out.push({ r: wrong, mis: mis('m18') });
      if (P.p !== 1) out.push({ r: [P.q, P.r], mis: mis('m27') });
    } else if (P.kind === 'expand') {
      out.push({ r: [-P.s, -P.t], mis: mis('m15') });     // the brackets solved before rearranging (Thomas and Mahmud 2021)
      wrong = ratRoots(1, P.s + P.t, P.s * P.t + P.M);
      if (wrong && wrong[0] !== wrong[1] && !sameSet(wrong, R0)) out.push({ r: wrong, mis: mis('m15') });
    } else {
      out.push({ r: [P.k, R0[0], R0[1]], mis: mis('m24') });
    }
    out.push({ r: [-R0[0], -R0[1]], mis: mis('m22') });
    out.push({ r: [Math.max(R0[0], R0[1])], one: true, mis: mis('m21') });
    return out;
  }
  fam('f09b', {
    skill: NS + 's09', sp: ['1.1.6'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'], method: 'factorisation',
    title: T('Susun semula, kemudian selesaikan', 'Rearrange, then solve'),
    gen: function (R) {
      var kind = R.pick(['rearr', 'expand', 'cf']);
      if (kind === 'rearr') {
        var p = R.pick([1, 2, 2, 3]), q = R.nz(-7, 7), r = R.nz(-6, 6);
        return { kind: kind, p: p, q: q, r: r, A: p, B: -(p * r + q), C: q * r, layout: R.pick(['bc', 'b', 'c']), roots: [q / p, r] };
      }
      if (kind === 'expand') {
        var r1 = R.nz(-6, 6), r2 = R.nz(-6, 6), s = R.nz(-5, 5), t = -(r1 + r2) - s;
        return { kind: kind, r1: r1, r2: r2, s: s, t: t, M: s * t - r1 * r2, A: 1, B: -(r1 + r2), C: r1 * r2, roots: [r1, r2] };
      }
      var k = R.pick([2, 3, 4, 5]), c1 = R.nz(-6, 6), c2 = R.nz(-6, 6);
      return { kind: kind, k: k, r1: c1, r2: c2, A: 1, B: -(c1 + c2), C: c1 * c2, roots: [c1, c2] };
    },
    ok: function (P) {
      if (P.roots[0] === P.roots[1] || P.B === 0) return false;
      if (P.kind === 'rearr') return (P.p === 1 || ML.gcd(P.p, P.q) === 1) && P.C !== 0;
      if (P.kind === 'expand') return P.t !== 0 && P.M !== 0;
      return P.k !== P.r1 && P.k !== P.r2;
    },
    ask: function (P, rung) {
      var eq = m(f09bEq(P));
      if (rung === 'R3a') return T('Punca-punca bagi persamaan ' + eq + ' ialah', 'The roots of the equation ' + eq + ' are');
      return T('Selesaikan persamaan kuadratik ' + eq + '.', 'Solve the quadratic equation ' + eq + '.');
    },
    slots: function () { return rootSlots('x', 'num'); },
    answer: function (P) { return { x1: P.roots[0], x2: P.roots[1] }; },
    key: function (P) { return rootsOpt(P.roots); },
    distractors: function (P) {
      return f09bCands(P).map(function (d) {
        if (d.one) return { text: oneRoot(d.r[0]), values: { x1: d.r[0] }, mis: d.mis };
        if (d.r.length === 3) return { text: rootsOpt(d.r), mis: d.mis };
        return { text: rootsOpt(d.r), values: { x1: d.r[0], x2: d.r[1] }, mis: d.mis };
      });
    },
    hints: function (P) {
      var h = [];
      if (P.kind === 'expand') h.push(T('Kembangkan kurungan dahulu.', 'Expand the brackets first.'));
      if (P.kind === 'cf') h.push(T('Semua pekali boleh dibahagi dengan ' + m(n(P.k)) + '. Bahagi dahulu supaya nombor lebih kecil.', 'All the coefficients divide by ' + m(n(P.k)) + '. Divide first so the numbers are smaller.'));
      h.push(T('Tulis persamaan dalam bentuk am: semua sebutan di sebelah kiri, 0 di sebelah kanan.', 'Write the equation in general form: every term on the left, 0 on the right.'));
      h.push(T('Faktorkan, kemudian samakan setiap faktor dengan 0.', 'Factorise, then set each factor to 0.'));
      return h;
    },
    steps: function (P) {
      var R0 = P.roots, st = [], rootsStep = { id: 'roots', goal: GOAL_ROOTS, mark: 'N1 N1', say: soT(orT(m('x = ' + tex(R0[0])), m('x = ' + tex(R0[1])))), blank: { slots: rootSlots('x', 'num'), answer: { x1: R0[0], x2: R0[1] } } };
      if (P.kind === 'rearr') {
        st.push({ id: 'am', mark: 'K1', say: T('Tulis persamaan dalam bentuk am.', 'Write the equation in general form.'), math: quad(P.A, P.B, P.C) + ' = 0' });
        st.push({ id: 'fact', mark: 'K1', say: T('Faktorkan.', 'Factorise.'), math: lin(P.p, -P.q) + lin(1, -P.r) + ' = 0' });
      } else if (P.kind === 'expand') {
        st.push({ id: 'expand', say: T('Kembangkan kurungan.', 'Expand the brackets.'), math: poly([[1, 2], [P.t, 1], [P.s, 1], [P.s * P.t, 0]]) + ' = ' + n(P.M) });
        st.push({ id: 'am', mark: 'K1', say: T('Tulis dalam bentuk am.', 'Write in general form.'), math: quad(1, P.B, P.C) + ' = 0' });
        st.push({ id: 'fact', mark: 'K1', say: T('Faktorkan.', 'Factorise.'), math: fo(P.r1) + fo(P.r2) + ' = 0' });
      } else {
        st.push({ id: 'div', mark: 'K1', say: T('Bahagi kedua-dua belah dengan ' + m(n(P.k)) + '.', 'Divide both sides by ' + m(n(P.k)) + '.'), math: quad(1, P.B, P.C) + ' = 0' });
        st.push({ id: 'fact', mark: 'K1', say: T('Faktorkan.', 'Factorise.'), math: fo(P.r1) + fo(P.r2) + ' = 0' });
      }
      st.push(rootsStep);
      return st;
    },
    errorStep: function (P) {
      function rootsLine(rs) { return soT(orT(m('x = ' + tex(rs[0])), m('x = ' + tex(rs[1])))); }
      function amError(A, B, C, id) {                 // the wrong general form, carried through its own factorisation
        var g = intFactors(A, B, C);
        if (!g) return null;
        var wr = [-g[1] / g[0], -g[3] / g[2]];
        if (wr[0] === wr[1] || sameSet(wr, P.roots)) return null;
        return { stepId: 'am', mis: mis(id), math: quad(A, B, C) + ' = 0',
          carry: [{ stepId: 'fact', math: lin(g[0], g[1]) + lin(g[2], g[3]) + ' = 0' }, { stepId: 'roots', say: rootsLine(wr) }] };
      }
      if (P.kind === 'rearr' || P.kind === 'expand') {
        var e = P.kind === 'rearr' ? amError(P.A, P.layout === 'c' ? P.B : -P.B, P.layout === 'b' ? P.C : -P.C, 'm18')
          : amError(1, P.s + P.t, P.s * P.t + P.M, 'm15');
        if (e) return e;
        if (P.kind === 'expand') {                    // the documented form of m15: the brackets are solved before the equation is rearranged
          var z1 = m(poly([[1, 1], [P.s, 0]]) + ' = 0'), z2 = m(poly([[1, 1], [P.t, 0]]) + ' = 0');
          return { stepId: 'expand', mis: mis('m15', 'm24'), say: T('Samakan setiap faktor dengan 0: ' + z1 + ' atau ' + z2 + '.', 'Set each factor to 0: ' + z1 + ' or ' + z2 + '.'), math: null,
            carry: [{ stepId: 'am', drop: true }, { stepId: 'fact', drop: true }, { stepId: 'roots', say: rootsLine([-P.s, -P.t]) }] };
        }
        if (P.p !== 1) return { stepId: 'roots', mis: mis('m27'), say: rootsLine([P.q, P.r]) };
        return { stepId: 'roots', mis: mis('m22'), say: rootsLine([-P.roots[0], -P.roots[1]]) };
      }
      return { stepId: 'roots', mis: mis('m24'), say: T('Maka ' + m('x = ' + P.k) + ', ' + m('x = ' + n(P.r1)) + ' atau ' + m('x = ' + n(P.r2)) + '.', 'So ' + m('x = ' + P.k) + ', ' + m('x = ' + n(P.r1)) + ' or ' + m('x = ' + n(P.r2)) + '.') };
    }
  });

  /* =====================================================================================
   * S10. f10: features for a sketch, and graphs with no real roots (SP 1.1.7)
   * ===================================================================================== */
  var CUTS = [{ k: 'none', t: T('tidak menyentuh paksi-x', 'does not touch the x-axis') }, { k: 'one', t: T('menyentuh paksi-x pada satu titik', 'touches the x-axis at one point') },
    { k: 'two', t: T('memotong paksi-x pada dua titik', 'cuts the x-axis at two points') }];
  var TP_SLOT = { k: 'tp', type: 'choice', opts: TP, label: T('jenis titik:', 'kind of point:') };
  var CUTS_SLOT = { k: 'cuts', type: 'choice', opts: CUTS, label: T('graf dan paksi-x:', 'graph and x-axis:') };
  function f10cuts(P) { return P.c === 0 ? 'one' : (P.a * P.c > 0 ? 'none' : 'two'); }
  function cutT(k) { return CUTS.filter(function (o) { return o.k === k; })[0].t; }
  function f10tp(P) { var h = (P.p + P.q) / 2; return { h: h, k: P.a * (h - P.p) * (h - P.q) }; }
  function f10desc(up, xs, c, tpMin, h, k) {
    var s = up ? '∪' : '∩', pt = m('(' + tex(h) + ', ' + tex(k) + ')');
    return T(s + '; pintasan-x ' + m(n(xs[0])) + ' dan ' + m(n(xs[1])) + '; pintasan-y ' + m(n(c)) + '; titik ' + (tpMin ? 'minimum ' : 'maksimum ') + pt,
      s + '; x-intercepts ' + m(n(xs[0])) + ' and ' + m(n(xs[1])) + '; y-intercept ' + m(n(c)) + '; ' + (tpMin ? 'minimum' : 'maximum') + ' point ' + pt);
  }
  function f10none(up, tpMin, pt, cut) {
    return T((up ? '∪' : '∩') + ', titik ' + (tpMin ? 'minimum ' : 'maksimum ') + m(pt) + ', ' + cut.ms, (up ? '∪' : '∩') + ', ' + (tpMin ? 'minimum' : 'maximum') + ' point ' + m(pt) + ', ' + cut.en);
  }
  /* kind 'b0' (b = 0): the point is on the y-axis; c against the sign of a decides none / one / two meeting points.
   * 'zero' (c = 0) has only two distinct distractors, so it is kept out of R3a. */
  fam('f10', {
    skill: NS + 's10', sp: ['1.1.7'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'],
    title: T('Lakar graf fungsi kuadratik', 'Sketch the graph of a quadratic function'),
    gen: function (R, rung) {
      var kind = rung === 'R3b' ? 'roots' : R.pick(['roots', 'roots', 'b0']);
      if (kind === 'b0') {
        var s = R.pick([1, -1]), cs = rung === 'R3a' ? R.pick(['same', 'opp']) : R.pick(['same', 'same', 'opp', 'opp', 'zero']);
        return { kind: kind, a: s * R.pick([1, 2, 3]), b: 0, c: cs === 'zero' ? 0 : (cs === 'same' ? s : -s) * R.int(1, 9) };
      }
      var a = R.pick([1, 1, -1]), p = R.int(-6, 5), q = R.int(p + 1, 6);
      return { kind: kind, a: a, p: p, q: q, b: -a * (p + q), c: a * p * q };
    },
    ok: function (P) { return P.kind === 'b0' || (P.p !== 0 && P.q !== 0 && (P.q - P.p) % 2 === 0 && P.p + P.q !== 0); },
    figure: function (P, rung) { return (rung === 'R0' || rung === 'R1') ? parab(P.a, P.b, P.c) : null; },
    ask: function (P, rung) {
      var f = m('f(x) = ' + quad(P.a, P.b, P.c)), up = P.a > 0;
      if (rung === 'R3a') return T('Antara berikut, yang manakah menerangkan graf ' + f + ' dengan betul?', 'Which of the following describes the graph of ' + f + ' correctly?');
      if (P.kind === 'b0') return T('Bagi graf ' + f + ', nyatakan sama ada graf mempunyai titik maksimum atau minimum, koordinat-y titik itu, dan sama ada graf menyentuh atau memotong paksi-x.', 'For the graph of ' + f + ', state whether the graph has a maximum or a minimum point, the y-coordinate of that point, and whether the graph touches or cuts the x-axis.');
      if (rung === 'R3b') return T('Lakar graf ' + f + '. Tunjukkan pintasan-x, pintasan-y dan titik ' + (up ? 'minimum' : 'maksimum') + ' pada lakaran anda.', 'Sketch the graph of ' + f + '. Show the x-intercepts, the y-intercept and the ' + (up ? 'minimum' : 'maximum') + ' point on your sketch.');
      return T('Untuk melakar graf ' + f + ', nyatakan pintasan-x, pintasan-y, sama ada graf mempunyai titik maksimum atau minimum, dan koordinat titik itu.', 'To sketch the graph of ' + f + ', state the x-intercepts, the y-intercept, whether the graph has a maximum or a minimum point, and the coordinates of that point.');
    },
    slots: function (P) {
      if (P.kind === 'b0') return [TP_SLOT, { k: 'tpy', type: 'int', label: T('koordinat-y titik itu =', 'y-coordinate of the point =') }, CUTS_SLOT];
      return rootSlots('x', 'int').concat([{ k: 'yint', type: 'int', label: T('pintasan-y =', 'y-intercept =') }, TP_SLOT,
        { k: 'tpx', type: 'num', label: S(m('x =')) }, { k: 'tpy', type: 'num', label: S(m('y =')) }]);
    },
    answer: function (P) {
      var up = P.a > 0;
      if (P.kind === 'b0') return { tp: up ? 'min' : 'max', tpy: P.c, cuts: f10cuts(P) };
      var t = f10tp(P); return { x1: P.p, x2: P.q, yint: P.c, tp: up ? 'min' : 'max', tpx: t.h, tpy: t.k };
    },
    key: function (P) {
      var up = P.a > 0;
      if (P.kind === 'b0') return f10none(up, up, '(0, ' + n(P.c) + ')', cutT(f10cuts(P)));
      var t = f10tp(P); return f10desc(up, [P.p, P.q], P.c, up, t.h, t.k);
    },
    distractors: function (P) {
      var up = P.a > 0, sw = up ? 'max' : 'min';
      if (P.kind === 'b0') {
        var pt0 = '(0, ' + n(P.c) + ')', ck = f10cuts(P), out0 = [];
        if (ck !== 'two') out0.push({ text: f10none(up, up, pt0, cutT('two')), values: { cuts: 'two' }, mis: mis('m30') });
        else out0.push({ text: f10none(up, up, pt0, cutT('none')), values: { cuts: 'none' }, mis: mis('m36') });
        if (P.c !== 0) out0.push({ text: f10none(up, up, '(' + n(P.c) + ', 0)', cutT(ck)), mis: mis('m35') });
        out0.push({ text: f10none(up, !up, pt0, cutT(ck)), values: { tp: sw }, mis: mis('m07') });
        return out0;
      }
      var t = f10tp(P), out = [
        { text: f10desc(up, [-P.q, -P.p], P.c, up, -t.h, t.k), values: { x1: -P.p, x2: -P.q }, mis: mis('m22') },
        { text: f10desc(up, [P.p, P.q], -P.c, up, t.h, t.k), values: { yint: -P.c }, mis: mis('m08') },
        { text: f10desc(up, [P.p, P.q], P.c, !up, t.h, t.k), values: { tp: sw }, mis: mis('m07') }];
      if (t.k !== P.c) out.push({ text: f10desc(up, [P.p, P.q], P.c, up, t.h, P.c), values: { tpy: P.c }, mis: mis('m31') });
      out.push({ text: f10desc(up, [P.p, P.q], P.c, up, -t.h, t.k), values: { tpx: -t.h }, mis: mis('m29') });
      return out;
    },
    hints: function (P) {
      if (P.kind === 'b0') return [T('Tiada sebutan ' + m('x') + ', jadi paksi simetri ialah paksi-y.', 'There is no ' + m('x') + ' term, so the axis of symmetry is the y-axis.'),
        T('Lihat dua perkara: di mana titik maksimum atau minimum berada, dan ke mana graf membuka.', 'Check two things: where the maximum or minimum point is, and which way the graph opens.')];
      return [T('Pintasan-y ialah ' + m('f(0)') + '. Pintasan-x datang daripada ' + m('f(x) = 0') + '.', 'The y-intercept is ' + m('f(0)') + '. The x-intercepts come from ' + m('f(x) = 0') + '.'),
        T('Titik maksimum atau minimum terletak pada paksi simetri, di tengah-tengah dua pintasan-x. Gantikan nilai ' + m('x') + ' itu untuk mendapat koordinat-y.', 'The maximum or minimum point lies on the axis of symmetry, midway between the x-intercepts. Substitute that ' + m('x') + '-value to get the y-coordinate.')];
    },
    steps: function (P) {
      var up = P.a > 0, word = up ? T('minimum', 'minimum') : T('maksimum', 'maximum');
      var shape = { id: 'shape', say: up ? T(m('a > 0') + ': graf berbentuk ∪.', m('a > 0') + ': the graph is ∪-shaped.') : T(m('a < 0') + ': graf berbentuk ∩.', m('a < 0') + ': the graph is ∩-shaped.') };
      if (P.kind === 'b0') {
        var pt = m('(0, ' + n(P.c) + ')'), ck = f10cuts(P), cutSay;
        if (ck === 'one') cutSay = T('Titik ' + word.ms + ' berada pada paksi-x, maka graf menyentuh paksi-x pada satu titik sahaja.', 'The ' + word.en + ' point is on the x-axis, so the graph touches the x-axis at one point only.');
        else if (ck === 'none') cutSay = up ? T('Titik minimum berada di atas paksi-x dan graf membuka ke atas, maka graf tidak menyentuh paksi-x.', 'The minimum point is above the x-axis and the graph opens upwards, so it does not touch the x-axis.')
          : T('Titik maksimum berada di bawah paksi-x dan graf membuka ke bawah, maka graf tidak menyentuh paksi-x.', 'The maximum point is below the x-axis and the graph opens downwards, so it does not touch the x-axis.');
        else cutSay = up ? T('Titik minimum berada di bawah paksi-x tetapi graf membuka ke atas, maka graf memotong paksi-x pada dua titik.', 'The minimum point is below the x-axis but the graph opens upwards, so it cuts the x-axis at two points.')
          : T('Titik maksimum berada di atas paksi-x tetapi graf membuka ke bawah, maka graf memotong paksi-x pada dua titik.', 'The maximum point is above the x-axis but the graph opens downwards, so it cuts the x-axis at two points.');
        return [shape,
          { id: 'tp', goal: T('Tentukan jenis titik daripada bentuk graf, kemudian cari koordinat-y titik itu.', 'Decide the kind of point from the shape of the graph, then find the y-coordinate of the point.'), say: T('Tiada sebutan ' + m('x') + ', maka paksi simetri ialah paksi-y dan titik ' + word.ms + ' ialah ' + pt + '.', 'There is no ' + m('x') + ' term, so the axis of symmetry is the y-axis and the ' + word.en + ' point is ' + pt + '.'),
            blank: { slots: [TP_SLOT, { k: 'tpy', type: 'int', label: T('koordinat-y titik itu =', 'y-coordinate of the point =') }], answer: { tp: up ? 'min' : 'max', tpy: P.c } } },
          { id: 'cuts', goal: T('Gunakan kedudukan titik itu dan arah graf membuka untuk menentukan sama ada graf menyentuh atau memotong paksi-x.', 'Use the position of the point and the direction in which the graph opens to decide whether the graph touches or cuts the x-axis.'), say: cutSay,
            blank: { slots: [CUTS_SLOT], answer: { cuts: ck } } }];
      }
      var t = f10tp(P), f0 = (P.a < 0 ? '-' : '') + fo(P.p) + fo(P.q) + ' = 0';
      return [shape,
        { id: 'yint', mark: 'P1', say: T('Pintasan-y: gantikan ' + m('x = 0') + '.', 'y-intercept: substitute ' + m('x = 0') + '.'), math: 'f(0) = ' + n(P.c),
          blank: { slots: [{ k: 'yint', type: 'int', label: T('pintasan-y =', 'y-intercept =') }], answer: { yint: P.c } } },
        { id: 'xint', mark: 'P1', say: T('Pintasan-x: selesaikan ' + m('f(x) = 0') + ' dengan pemfaktoran.', 'x-intercepts: solve ' + m('f(x) = 0') + ' by factorisation.'), math: f0,
          blank: { slots: rootSlots('x', 'int'), answer: { x1: P.p, x2: P.q } } },
        { id: 'axis', say: T('Paksi simetri di tengah-tengah dua pintasan-x.', 'The axis of symmetry is midway between the two x-intercepts.'), math: 'x = \\frac{' + n(P.p) + ' + ' + par(P.q) + '}{2} = ' + tex(t.h),
          blank: { slots: [{ k: 'tpx', type: 'num', label: S(m('x =')) }], answer: { tpx: t.h } } },
        { id: 'tp', mark: 'P1', goal: T('Tentukan jenis titik daripada bentuk graf, kemudian gantikan ' + m('x = ' + tex(t.h)) + '.', 'Decide the kind of point from the shape of the graph, then substitute ' + m('x = ' + tex(t.h)) + '.'), say: T('Gantikan ' + m('x = ' + tex(t.h)) + ' untuk mendapat nilai ' + word.ms + '.', 'Substitute ' + m('x = ' + tex(t.h)) + ' to get the ' + word.en + ' value.'),
          math: 'f(' + tex(t.h) + ') = ' + tex(t.k), blank: { slots: [TP_SLOT, { k: 'tpy', type: 'num', label: S(m('y =')) }], answer: { tp: up ? 'min' : 'max', tpy: t.k } } },
        { id: 'sketch', mark: 'P1', say: T('Lakar lengkung ' + (up ? '∪' : '∩') + ' yang licin melalui semua titik ini dan labelkan setiap titik.', 'Sketch a smooth ' + (up ? '∪' : '∩') + ' curve through all these points and label each point.') }];
    },
    errorStep: function (P) {
      if (P.kind === 'b0') {
        if (f10cuts(P) === 'two') return { stepId: 'cuts', mis: mis('m36'), say: P.a > 0 ? T('Titik minimum berada di bawah paksi-x, maka graf tidak menyentuh paksi-x.', 'The minimum point is below the x-axis, so the graph does not touch the x-axis.')
          : T('Titik maksimum berada di atas paksi-x, maka graf tidak menyentuh paksi-x.', 'The maximum point is above the x-axis, so the graph does not touch the x-axis.') };
        return { stepId: 'cuts', mis: mis('m30'), say: T('Setiap graf kuadratik memotong paksi-x pada dua titik.', 'Every quadratic graph cuts the x-axis at two points.') };
      }
      var h = (P.p + P.q) / 2, hw = -h, kw = P.a * hw * hw + P.b * hw + P.c, up = P.a > 0;   // a pupil who flips the intercepts
      return { stepId: 'xint', mis: mis('m22'), math: (P.a < 0 ? '-' : '') + fo(P.p) + fo(P.q) + ' = 0 \\;\\Rightarrow\\; x = ' + n(-P.p) + ',\\; x = ' + n(-P.q),
        unaffected: ['sketch'], carry: [
          { stepId: 'axis', math: 'x = \\frac{' + n(-P.p) + ' + ' + par(-P.q) + '}{2} = ' + tex(hw) },
          { stepId: 'tp', say: T('Gantikan ' + m('x = ' + tex(hw)) + ' untuk mendapat nilai ' + (up ? 'minimum' : 'maksimum') + '.', 'Substitute ' + m('x = ' + tex(hw)) + ' to get the ' + (up ? 'minimum' : 'maximum') + ' value.'),
            math: 'f(' + tex(hw) + ') = ' + tex(kw) }] };
    },
    example: {
      prompt: T('Beri satu fungsi ' + m('f(x) = ax^{2} + bx + c') + ' yang grafnya tidak menyentuh paksi-x dan titik minimumnya pada paksi-y.', 'Give a function ' + m('f(x) = ax^{2} + bx + c') + ' whose graph does not touch the x-axis and whose minimum point is on the y-axis.'),
      slots: abcSlots(),
      accepts: function (v) {
        var a = ML.parseNum(v.a), b = ML.parseNum(v.b), c = ML.parseNum(v.c);
        return { ok: [a, b, c].every(isFinite) && a > 0 && b === 0 && c > 0,
          why: T('Titik minimum pada paksi-y memerlukan ' + m('b = 0') + '. Graf di atas paksi-x memerlukan ' + m('a > 0') + ' dan ' + m('c > 0') + '.', 'A minimum point on the y-axis needs ' + m('b = 0') + '. A graph above the x-axis needs ' + m('a > 0') + ' and ' + m('c > 0') + '.') };
      },
      again: T('Beri satu lagi dengan graf yang lebih sempit.', 'Give another one with a narrower graph.'),
      unusual: {
        prompt: T('Sekarang beri satu yang mempunyai titik maksimum dan tidak menyentuh paksi-x.', 'Now give one with a maximum point that does not touch the x-axis.'),
        accepts: function (v) { var a = ML.parseNum(v.a), b = ML.parseNum(v.b), c = ML.parseNum(v.c); return { ok: [a, b, c].every(isFinite) && a < 0 && b === 0 && c < 0 }; }
      }
    }
  });

  /* =====================================================================================
   * S11. f11: match a graph and its function (SP 1.1.8 notes: graph from function and function from graph)
   * ===================================================================================== */
  function f11fun(a, p, q) { return 'f(x) = ' + coefTex(a) + fo(p) + fo(q); }
  function f11desc(up, xs, c) {
    var s = up ? '∪' : '∩';
    return T(s + ', memotong paksi-x pada ' + m(n(xs[0])) + ' dan ' + m(n(xs[1])) + ', pintasan-y ' + m(n(c)), s + ', cuts the x-axis at ' + m(n(xs[0])) + ' and ' + m(n(xs[1])) + ', y-intercept ' + m(n(c)));
  }
  fam('f11', {
    skill: NS + 's11', sp: ['1.1.8'], rungs: ['R0', 'R1', 'R2', 'R3a'],
    title: T('Padankan graf dengan fungsinya', 'Match a graph with its function'),
    gen: function (R, rung) {
      var kind = rung === 'R3a' ? R.pick(['g2f', 'f2g']) : 'finda';
      var a = kind === 'finda' ? R.pick([2, -2, 3, -1, -3]) : R.pick([1, -1, 2, -2]), p = R.nz(-5, 4), q = R.int(p + 1, 5);
      return { kind: kind, a: a, p: p, q: q, b: -a * (p + q), c: a * p * q };
    },
    ok: function (P) { return P.q !== 0 && P.p + P.q !== 0; },
    figure: function (P) { return P.kind === 'g2f' ? parab(P.a, P.b, P.c) : null; },
    ask: function (P) {
      if (P.kind === 'g2f') {
        return T('Graf suatu fungsi kuadratik memotong paksi-x pada ' + m('x = ' + n(P.p)) + ' dan ' + m('x = ' + n(P.q)) + ', dan memotong paksi-y pada ' + m('(0, ' + n(P.c) + ')') + '. Fungsi itu ialah',
          'The graph of a quadratic function cuts the x-axis at ' + m('x = ' + n(P.p)) + ' and ' + m('x = ' + n(P.q)) + ', and cuts the y-axis at ' + m('(0, ' + n(P.c) + ')') + '. The function is');
      }
      if (P.kind === 'f2g') return T('Antara berikut, yang manakah menerangkan graf ' + m(f11fun(P.a, P.p, P.q)) + '?', 'Which of the following describes the graph of ' + m(f11fun(P.a, P.p, P.q)) + '?');
      return T('Graf ' + m('y = a' + fo(P.p) + fo(P.q)) + ' memotong paksi-y pada ' + m('(0, ' + n(P.c) + ')') + '. Cari nilai ' + m('a') + '.', 'The graph of ' + m('y = a' + fo(P.p) + fo(P.q)) + ' cuts the y-axis at ' + m('(0, ' + n(P.c) + ')') + '. Find the value of ' + m('a') + '.');
    },
    slots: function () { return [{ k: 'a', type: 'int', label: S(m('a =')) }]; },
    answer: function (P) { return { a: P.a }; },
    key: function (P) {
      if (P.kind === 'g2f') return S(m(f11fun(P.a, P.p, P.q)));
      if (P.kind === 'f2g') return f11desc(P.a > 0, [P.p, P.q], P.c);
      return S(m('a = ' + n(P.a)));
    },
    distractors: function (P) {
      var up = P.a > 0;
      if (P.kind === 'g2f') {
        var a2 = Math.abs(P.a) === 1 ? 2 * P.a : P.a / 2;
        return [{ text: S(m(f11fun(P.a, -P.p, -P.q))), mis: mis('m22') }, { text: S(m(f11fun(-P.a, P.p, P.q))), mis: up ? mis('m06') : mis('m10') },
          { text: S(m(f11fun(a2, P.p, P.q))), mis: mis('m08') }];
      }
      if (P.kind === 'f2g') {
        var cWrong = P.a === 1 ? -P.c : P.p * P.q;
        return [{ text: f11desc(up, [-P.q, -P.p], P.c), mis: mis('m22') }, { text: f11desc(up, [P.p, P.q], cWrong), mis: mis('m08') },
          { text: f11desc(!up, [P.p, P.q], P.c), mis: up ? mis('m06') : mis('m10') }];
      }
      var out = [];
      if (P.c !== P.a) out.push({ text: S(m('a = ' + n(P.c))), values: { a: P.c }, mis: mis('m13') });
      out.push({ text: S(m('a = ' + n(-P.a))), values: { a: -P.a }, mis: mis('m10') });
      return out;
    },
    hints: function (P) {
      return [T('Pada pintasan-y, ' + m('x = 0') + '.', 'At the y-intercept, ' + m('x = 0') + '.'),
        T('Gantikan ' + m('x = 0') + ' dan ' + m('y = ' + n(P.c)) + ', kemudian selesaikan untuk ' + m('a') + '. Jaga tanda setiap kurungan.', 'Substitute ' + m('x = 0') + ' and ' + m('y = ' + n(P.c)) + ', then solve for ' + m('a') + '. Watch the sign of each bracket.')];
    },
    steps: function (P) {
      if (P.kind !== 'finda') {
        return [{ id: 'why', say: T('Pintasan-x memberi faktor ' + m(fo(P.p)) + ' dan ' + m(fo(P.q)) + '. Pintasan-y menentukan ' + m('a') + ': ' + m(n(P.c) + ' = a(' + n(P.p * P.q) + ')') + ', maka ' + m('a = ' + n(P.a)) + '.',
          'The x-intercepts give the factors ' + m(fo(P.p)) + ' and ' + m(fo(P.q)) + '. The y-intercept fixes ' + m('a') + ': ' + m(n(P.c) + ' = a(' + n(P.p * P.q) + ')') + ', so ' + m('a = ' + n(P.a)) + '.') }];
      }
      return [
        { id: 'sub', mark: 'K1', say: T('Gantikan ' + m('x = 0') + ' dan ' + m('y = ' + n(P.c)) + '.', 'Substitute ' + m('x = 0') + ' and ' + m('y = ' + n(P.c)) + '.'), math: n(P.c) + ' = a(0 ' + signed(-P.p) + ')(0 ' + signed(-P.q) + ')' },
        { id: 'simp', say: T('Ringkaskan.', 'Simplify.'), math: n(P.c) + ' = ' + poly([[P.p * P.q, 1]], 'a') },
        { id: 'solve', mark: 'N1', say: T('Bahagi kedua-dua belah.', 'Divide both sides.'), math: 'a = \\frac{' + n(P.c) + '}{' + n(P.p * P.q) + '} = ' + n(P.a),
          blank: { slots: [{ k: 'a', type: 'int', label: S(m('a =')) }], answer: { a: P.a } } }
      ];
    },
    errorStep: function (P) {
      if (P.kind !== 'finda') return null;
      return { stepId: 'simp', mis: mis('m10'), math: n(P.c) + ' = ' + poly([[-P.p * P.q, 1]], 'a'),
        carry: [{ stepId: 'solve', math: 'a = \\frac{' + n(P.c) + '}{' + n(-P.p * P.q) + '} = ' + n(-P.a) }] };
    }
  });

  /* =====================================================================================
   * S12. f12a: rectangle problems, in the four stages faham, bentuk, selesai, tafsir (SP 1.1.8)
   * ===================================================================================== */
  function f12aCands(P) {
    var w = P.w, l = P.w + P.k, A = P.A, k = P.k, out = [];
    if (P.want === 'length') {
      out.push({ v: { l: w }, mis: mis('m33') }); out.push({ v: { l: l + k }, mis: mis('m22') });
      out.push({ v: { l: (A + 2 * k) / 4 }, mis: mis('m17') }); out.push({ v: { l: -w }, mis: mis('m32') });
    } else if (P.want === 'perimeter') {
      out.push({ v: { per: A }, mis: mis('m33') }); out.push({ v: { per: w + l }, mis: mis('m33') }); out.push({ v: { per: 2 * (2 * l + k) }, mis: mis('m22') });
    } else {
      out.push({ v: { w: l, l: l + k }, mis: mis('m22') }); out.push({ v: { w: l, l: w }, mis: mis('m33') });
      out.push({ v: { w: (A - 2 * k) / 4, l: (A + 2 * k) / 4 }, mis: mis('m17') }); out.push({ v: { w: -l, l: -w }, mis: mis('m32') });
    }
    return out;
  }
  function f12aSlots(P) {
    var u = RECT[P.r].u, W = { k: 'w', type: 'int', label: T('lebar =', 'width ='), unit: u }, L = { k: 'l', type: 'int', label: T('panjang =', 'length ='), unit: u };
    if (P.want === 'both') return [W, L];
    if (P.want === 'length') return [L];
    return [{ k: 'per', type: 'int', label: T('perimeter =', 'perimeter ='), unit: u }];
  }
  function f12aAnswer(P) {
    var l = P.w + P.k;
    if (P.want === 'both') return { w: P.w, l: l };
    if (P.want === 'length') return { l: l };
    return { per: 2 * (P.w + l) };
  }
  function f12aText(P, v) {
    var u = RECT[P.r].u;
    if (P.want === 'both') return T('lebar ' + m(tex(v.w)) + ' ' + u + ', panjang ' + m(tex(v.l)) + ' ' + u, 'width ' + m(tex(v.w)) + ' ' + u + ', length ' + m(tex(v.l)) + ' ' + u);
    return S(m(tex(P.want === 'length' ? v.l : v.per)) + ' ' + u);
  }
  fam('f12a', {
    skill: NS + 's12', sp: ['1.1.4', '1.1.8'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'],
    title: T('Masalah segi empat tepat', 'Rectangle problems'),
    gen: function (R, rung) {
      var want = rung === 'R3a' ? R.pick(['length', 'perimeter']) : (rung === 'R2' ? R.pick(['both', 'length', 'perimeter']) : 'both');
      var w = R.int(3, 12), k = R.int(1, 8);
      return { want: want, w: w, k: k, A: w * (w + k), r: R.int(0, RECT.length - 1) };
    },
    ask: function (P, rung) {
      var c = RECT[P.r], u = c.u;
      var head = T(c.ms + ' mempunyai panjang ' + P.k + ' ' + u + ' lebih daripada lebarnya. Luasnya ialah ' + P.A + ' ' + u + '².', c.en + ' has a length that is ' + P.k + ' ' + u + ' more than its width. Its area is ' + P.A + ' ' + u + '².');
      var tail;
      if (rung === 'R3a') tail = P.want === 'length' ? T(' Panjang ' + c.ms2 + ' ialah', ' The length of ' + c.en2 + ' is') : T(' Perimeter ' + c.ms2 + ' ialah', ' The perimeter of ' + c.en2 + ' is');
      else tail = { both: T(' Cari lebar dan panjang ' + c.ms2 + '.', ' Find the width and the length of ' + c.en2 + '.'), length: T(' Cari panjang ' + c.ms2 + '.', ' Find the length of ' + c.en2 + '.'),
        perimeter: T(' Cari perimeter ' + c.ms2 + '.', ' Find the perimeter of ' + c.en2 + '.') }[P.want];
      return T(head.ms + tail.ms, head.en + tail.en);
    },
    slots: f12aSlots,
    answer: f12aAnswer,
    key: function (P) { return f12aText(P, f12aAnswer(P)); },
    distractors: function (P) { return f12aCands(P).map(function (d) { return { text: f12aText(P, d.v), values: d.v, mis: d.mis }; }); },
    hints: function (P) {
      return [T('Tulis panjang dalam sebutan ' + m('x') + '.', 'Write the length in terms of ' + m('x') + '.'),
        T('Luas = lebar × panjang. Bentuk persamaan, kemudian tulis dalam bentuk am.', 'Area = width × length. Form the equation, then write it in general form.'),
        T('Panjang sisi tidak boleh negatif. Baca semula soalan: apakah yang diminta?', 'A length cannot be negative. Read the question again: what does it ask for?')];
    },
    steps: function (P) {
      var c = RECT[P.r], u = c.u, w = P.w, l = P.w + P.k, k = P.k, A = P.A, fin;
      if (P.want === 'length') fin = { say: T('Lebar tidak boleh negatif, maka ' + m('x = ' + w) + '. Panjang ' + c.ms2 + ' ialah ' + m(w + ' + ' + k + ' = ' + l) + ' ' + u + '.', 'A width cannot be negative, so ' + m('x = ' + w) + '. The length of ' + c.en2 + ' is ' + m(w + ' + ' + k + ' = ' + l) + ' ' + u + '.'), ans: { l: l } };
      else if (P.want === 'perimeter') fin = { say: T('Lebar tidak boleh negatif, maka lebar ' + m(w) + ' ' + u + ' dan panjang ' + m(l) + ' ' + u + '. Perimeter ' + m('= 2(' + w + ' + ' + l + ') = ' + (2 * (w + l))) + ' ' + u + '.', 'A width cannot be negative, so the width is ' + m(w) + ' ' + u + ' and the length is ' + m(l) + ' ' + u + '. Perimeter ' + m('= 2(' + w + ' + ' + l + ') = ' + (2 * (w + l))) + ' ' + u + '.'), ans: { per: 2 * (w + l) } };
      else fin = { say: T('Lebar tidak boleh negatif, maka ' + m('x = ' + w) + '. Lebar ' + m(w) + ' ' + u + ' dan panjang ' + m(l) + ' ' + u + '.', 'A width cannot be negative, so ' + m('x = ' + w) + '. The width is ' + m(w) + ' ' + u + ' and the length is ' + m(l) + ' ' + u + '.'), ans: { w: w, l: l } };
      return [
        { id: 'faham', stage: 'faham', say: T('Katakan lebar ' + c.ms2 + ' ialah ' + m('x') + ' ' + u + '. Maka panjangnya ialah ' + m('(x + ' + k + ')') + ' ' + u + '.', 'Let the width of ' + c.en2 + ' be ' + m('x') + ' ' + u + '. Then its length is ' + m('(x + ' + k + ')') + ' ' + u + '.') },
        { id: 'bentuk', stage: 'bentuk', mark: 'K1', say: T('Luas = lebar × panjang', 'Area = width × length'), math: 'x(x + ' + k + ') = ' + A },
        { id: 'am', stage: 'selesai', mark: 'K1', say: T('Kembangkan dan tulis dalam bentuk am.', 'Expand and write in general form.'), math: quad(1, k, -A) + ' = 0',
          blank: { slots: abcSlots(), answer: { a: 1, b: k, c: -A } } },
        { id: 'fact', stage: 'selesai', mark: 'K1', say: T('Faktorkan.', 'Factorise.'), math: fo(w) + fo(-l) + ' = 0' },
        { id: 'roots', goal: GOAL_ROOTS, stage: 'selesai', mark: 'N1', say: T(orT(m('x = ' + w), m('x = ' + n(-l))).ms + '.', orT(m('x = ' + w), m('x = ' + n(-l))).en + '.'), blank: { slots: rootSlots('x', 'int'), answer: { x1: w, x2: -l } } },
        { id: 'tafsir', goal: GOAL_TAFSIR, stage: 'tafsir', mark: 'N1', say: fin.say, blank: { slots: f12aSlots(P), answer: fin.ans } }
      ];
    },
    errorStep: function (P) {
      var c = RECT[P.r], u = c.u, x = (P.A - 2 * P.k) / 4, l = x + P.k;
      return { stepId: 'bentuk', mis: mis('m17'), say: T('Bentuk persamaan.', 'Form the equation.'), math: '2x + 2(x + ' + P.k + ') = ' + P.A, carry: [
        { stepId: 'am', say: T('Kembangkan dan ringkaskan.', 'Expand and simplify.'), math: '4x + ' + (2 * P.k) + ' = ' + P.A + ' \\;\\Rightarrow\\; 4x = ' + (P.A - 2 * P.k) },
        { stepId: 'fact', drop: true },
        { stepId: 'roots', say: soT(S(m('x = ' + tex(x)))) },
        { stepId: 'tafsir', say: T('Lebar ' + c.ms2 + ' ialah ' + m(tex(x)) + ' ' + u + ' dan panjangnya ' + m(tex(l)) + ' ' + u + '.', 'The width of ' + c.en2 + ' is ' + m(tex(x)) + ' ' + u + ' and its length is ' + m(tex(l)) + ' ' + u + '.') }] };
    },
    asks: function (P) {
      var c = RECT[P.r], Q = { w: T('lebar ' + c.ms2, 'the width of ' + c.en2), l: T('panjang ' + c.ms2, 'the length of ' + c.en2),
        A: T('luas ' + c.ms2, 'the area of ' + c.en2), per: T('perimeter ' + c.ms2, 'the perimeter of ' + c.en2),
        wl: T('lebar dan panjang ' + c.ms2, 'the width and the length of ' + c.en2) };
      if (P.want === 'both') return { key: Q.wl, others: [Q.A, Q.per, Q.l], mis: mis('m33') };
      if (P.want === 'length') return { key: Q.l, others: [Q.w, Q.A, Q.per], mis: mis('m33') };
      return { key: Q.per, others: [Q.A, Q.l, Q.w], mis: mis('m33') };
    }
  });

  /* =====================================================================================
   * S12. f12b: consecutive integers (SP 1.1.8)
   * ===================================================================================== */
  function f12bText(a, b) { return andT(m(tex(a)), m(tex(b))); }
  fam('f12b', {
    skill: NS + 's12', sp: ['1.1.8'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'],
    title: T('Integer berturutan', 'Consecutive integers'),
    gen: function (R) {
      var kind = R.pick(['int', 'int', 'even', 'odd']), d = kind === 'int' ? 1 : 2, x;
      if (kind === 'int') x = R.int(3, 20); else if (kind === 'even') x = 2 * R.int(1, 10); else x = 2 * R.int(1, 10) + 1;
      return { kind: kind, d: d, x: x, N: x * (x + d) };
    },
    ask: function (P, rung) {
      var what = { int: T('dua integer positif berturutan', 'two consecutive positive integers'), even: T('dua nombor genap positif berturutan', 'two consecutive positive even numbers'),
        odd: T('dua nombor ganjil positif berturutan', 'two consecutive positive odd numbers') }[P.kind];
      if (rung === 'R3a') return T('Hasil darab ' + what.ms + ' ialah ' + P.N + '. Nombor-nombor itu ialah', 'The product of ' + what.en + ' is ' + P.N + '. The numbers are');
      return T('Hasil darab ' + what.ms + ' ialah ' + P.N + '. Cari kedua-dua nombor itu.', 'The product of ' + what.en + ' is ' + P.N + '. Find the two numbers.');
    },
    slots: function () { return [{ k: 'n1', type: 'int', unordered: 'n', label: T('nombor pertama =', 'first number =') }, { k: 'n2', type: 'int', unordered: 'n', label: T('nombor kedua =', 'second number =') }]; },
    answer: function (P) { return { n1: P.x, n2: P.x + P.d }; },
    key: function (P) { return f12bText(P.x, P.x + P.d); },
    distractors: function (P) {
      var x = P.x, d = P.d, s = (P.N - d) / 2;
      return [{ text: f12bText(-x - d, -x), values: { n1: -x - d, n2: -x }, mis: mis('m32') },
        { text: f12bText(s, s + d), values: { n1: s, n2: s + d }, mis: mis('m17') },
        { text: f12bText(x + d, x + 2 * d), values: { n1: x + d, n2: x + 2 * d }, mis: mis('m22') }];
    },
    hints: function (P) {
      return [T('Katakan nombor yang lebih kecil ialah ' + m('x') + '. Nombor seterusnya ialah ' + m('x + ' + P.d) + '.', 'Let the smaller number be ' + m('x') + '. The next one is ' + m('x + ' + P.d) + '.'),
        T('Hasil darab bermaksud darab. Tulis persamaan, kemudian bentuk am.', '"Product" means multiply. Write the equation, then the general form.'),
        T('Nombor itu mesti positif. Tolak punca yang negatif.', 'The numbers must be positive. Reject the negative root.')];
    },
    steps: function (P) {
      var x = P.x, d = P.d, N = P.N;
      return [
        { id: 'faham', stage: 'faham', say: T('Katakan nombor yang lebih kecil ialah ' + m('x') + '. Nombor seterusnya ialah ' + m('x + ' + d) + '.', 'Let the smaller number be ' + m('x') + '. The next one is ' + m('x + ' + d) + '.') },
        { id: 'bentuk', stage: 'bentuk', mark: 'K1', say: T('Tulis persamaan hasil darab.', 'Write the product equation.'), math: 'x(x + ' + d + ') = ' + N },
        { id: 'am', stage: 'selesai', say: T('Tulis dalam bentuk am.', 'Write in general form.'), math: quad(1, d, -N) + ' = 0' },
        { id: 'fact', stage: 'selesai', mark: 'K1', say: T('Faktorkan.', 'Factorise.'), math: fo(x) + fo(-x - d) + ' = 0' },
        { id: 'roots', goal: GOAL_ROOTS, stage: 'selesai', mark: 'N1', say: T(orT(m('x = ' + x), m('x = ' + n(-x - d))).ms + '.', orT(m('x = ' + x), m('x = ' + n(-x - d))).en + '.'), blank: { slots: rootSlots('x', 'int'), answer: { x1: x, x2: -x - d } } },
        { id: 'tafsir', goal: GOAL_TAFSIR, stage: 'tafsir', mark: 'N1', say: T('Nombor itu positif, maka ' + m('x = ' + x) + '. Kedua-dua nombor ialah ' + m(x) + ' dan ' + m(x + d) + '.', 'The numbers are positive, so ' + m('x = ' + x) + '. The two numbers are ' + m(x) + ' and ' + m(x + d) + '.'),
          blank: { slots: [{ k: 'n1', type: 'int', unordered: 'n', label: T('nombor pertama =', 'first number =') }, { k: 'n2', type: 'int', unordered: 'n', label: T('nombor kedua =', 'second number =') }], answer: { n1: x, n2: x + d } } }
      ];
    },
    errorStep: function (P) { return { stepId: 'tafsir', mis: mis('m32'), say: T('Ambil ' + m('x = ' + n(-P.x - P.d)) + '. Kedua-dua nombor ialah ' + m(n(-P.x - P.d)) + ' dan ' + m(n(-P.x)) + '.', 'Take ' + m('x = ' + n(-P.x - P.d)) + '. The two numbers are ' + m(n(-P.x - P.d)) + ' and ' + m(n(-P.x)) + '.') }; },
    asks: function () {
      return { key: T('kedua-dua nombor itu', 'the two numbers'), mis: mis('m33'),
        others: [T('nombor yang lebih kecil sahaja', 'the smaller number only'), T('hasil darab kedua-dua nombor', 'the product of the two numbers'), T('hasil tambah kedua-dua nombor', 'the sum of the two numbers')] };
    }
  });

  /* =====================================================================================
   * S12. f12c: an object thrown or launched upwards, h = vt - 5t^2 (SP 1.1.8)
   * Objects: a ball or a stone (hand throw, v <= 30 m/s) or a model rocket (v <= 60 m/s).
   * ===================================================================================== */
  var F12C_OBJ = {
    bola: { ms: 'sebiji bola', ms2: 'bola itu', en: 'a ball', en2: 'the ball', vms: 'dilambung', ven: 'thrown', max: 6 },
    batu: { ms: 'seketul batu', ms2: 'batu itu', en: 'a stone', en2: 'the stone', vms: 'dilontar', ven: 'thrown', max: 6 },
    roket: { ms: 'sebuah roket model', ms2: 'roket itu', en: 'a model rocket', en2: 'the rocket', vms: 'dilancarkan', ven: 'launched', max: 12 }
  };
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function ob(P) { return F12C_OBJ[P.obj]; }
  fam('f12c', {
    skill: NS + 's12', sp: ['1.1.8'], rungs: ['R0', 'R1', 'R2', 'R3a', 'R3b'],
    title: T('Objek dilambung atau dilancarkan ke atas', 'An object thrown or launched upwards'),
    gen: function (R) {
      var obj = R.pick(['bola', 'batu', 'roket']), mx = F12C_OBJ[obj].max;
      if (R.chance(0.5)) { var Tg = R.int(2, mx); return { obj: obj, kind: 'ground', Tg: Tg, v: 5 * Tg }; }
      var t1 = R.int(1, Math.floor((mx - 1) / 2)), t2 = R.int(t1 + 1, mx - t1);
      return { obj: obj, kind: 'height', t1: t1, t2: t2, v: 5 * (t1 + t2), H: 5 * t1 * t2 };
    },
    ok: function (P) { return P.kind === 'ground' || (P.t2 - P.t1 !== P.t1 && P.t2 - P.t1 !== P.t2); },
    ask: function (P, rung) {
      var o = ob(P), h = m('h = ' + P.v + 't - 5t^{2}');
      var head = T('Tinggi, ' + m('h') + ' meter, ' + o.ms + ' ' + m('t') + ' saat selepas ' + o.vms + ' ke atas diberi oleh ' + h + '.', 'The height, ' + m('h') + ' metres, of ' + o.en + ' ' + m('t') + ' seconds after it is ' + o.ven + ' upwards is given by ' + h + '.');
      var tail;
      if (P.kind === 'ground') tail = rung === 'R3a' ? T(' ' + cap(o.ms2) + ' mencecah tanah selepas', ' ' + cap(o.en2) + ' hits the ground after') : T(' Selepas berapa saat ' + o.ms2 + ' mencecah tanah?', ' After how many seconds does ' + o.en2 + ' hit the ground?');
      else tail = rung === 'R3a' ? T(' ' + cap(o.ms2) + ' berada pada ketinggian ' + P.H + ' m apabila', ' ' + cap(o.en2) + ' is at a height of ' + P.H + ' m when') : T(' Bilakah ' + o.ms2 + ' berada pada ketinggian ' + P.H + ' m?', ' When is ' + o.en2 + ' at a height of ' + P.H + ' m?');
      return T(head.ms + tail.ms, head.en + tail.en);
    },
    slots: function (P) { return P.kind === 'ground' ? [{ k: 't', type: 'num', label: S(m('t =')), unit: 's' }] : rootSlots('t', 'num'); },
    answer: function (P) { return P.kind === 'ground' ? { t: P.Tg } : { x1: P.t1, x2: P.t2 }; },
    key: function (P) { return P.kind === 'ground' ? S(m(n(P.Tg)) + ' s') : andT(m('t = ' + P.t1), m('t = ' + P.t2)); },
    distractors: function (P) {
      if (P.kind === 'ground') {
        return [{ text: S(m('0') + ' s'), values: { t: 0 }, mis: mis('m32') }, { text: S(m(n(P.v)) + ' s'), values: { t: P.v }, mis: mis('m27') },
          { text: S(m(tex(P.Tg / 2)) + ' s'), values: { t: P.Tg / 2 }, mis: mis('m33') }];
      }
      return [{ text: oneRoot(P.t1, 't'), values: { x1: P.t1 }, mis: mis('m21') }, { text: andT(m('t = ' + (-P.t2)), m('t = ' + (-P.t1))), values: { x1: -P.t1, x2: -P.t2 }, mis: mis('m22') },
        { text: S(m('t = ' + (P.t2 - P.t1))), values: { x1: P.t2 - P.t1 }, mis: mis('m33') }];
    },
    hints: function (P) {
      var o = ob(P);
      if (P.kind === 'ground') return [T('Di tanah, ' + m('h = 0') + '.', 'On the ground, ' + m('h = 0') + '.'), T('Faktorkan ' + m('t') + ' keluar. Satu punca ialah saat ' + o.ms2 + ' ' + o.vms + '.', 'Factor out ' + m('t') + '. One root is the moment ' + o.en2 + ' is ' + o.ven + '.')];
      return [T('Gantikan nilai ' + m('h') + ', kemudian tulis dalam bentuk am.', 'Substitute the value of ' + m('h') + ', then write in general form.'), T('Bahagi dengan 5 supaya pemfaktoran lebih mudah.', 'Divide by 5 to make the factorisation easier.'),
        T(cap(o.ms2) + ' naik, kemudian turun: ia boleh melalui ketinggian yang sama dua kali.', cap(o.en2) + ' goes up, then down: it can pass the same height twice.')];
    },
    steps: function (P) {
      var o = ob(P);
      if (P.kind === 'ground') {
        var Tg = P.Tg;
        return [
          { id: 'faham', stage: 'faham', say: T(cap(o.ms2) + ' mencecah tanah apabila ' + m('h = 0') + '.', cap(o.en2) + ' hits the ground when ' + m('h = 0') + '.') },
          { id: 'bentuk', stage: 'bentuk', mark: 'K1', say: T('Tulis persamaan.', 'Write the equation.'), math: P.v + 't - 5t^{2} = 0' },
          { id: 'fact', stage: 'selesai', mark: 'K1', say: T('Faktorkan.', 'Factorise.'), math: '5t(' + Tg + ' - t) = 0' },
          { id: 'roots', goal: GOAL_ROOTS, stage: 'selesai', mark: 'N1', say: T(orT(m('t = 0'), m('t = ' + Tg)).ms + '.', orT(m('t = 0'), m('t = ' + Tg)).en + '.'), blank: { slots: rootSlots('t', 'num'), answer: { x1: 0, x2: Tg } } },
          { id: 'tafsir', goal: GOAL_TAFSIR, stage: 'tafsir', mark: 'N1', say: T(m('t = 0') + ' ialah saat ' + o.ms2 + ' ' + o.vms + '. Maka ' + o.ms2 + ' mencecah tanah selepas ' + m(Tg) + ' saat.', m('t = 0') + ' is the moment ' + o.en2 + ' is ' + o.ven + '. So ' + o.en2 + ' hits the ground after ' + m(Tg) + ' seconds.'),
            blank: { slots: [{ k: 't', type: 'num', label: S(m('t =')), unit: 's' }], answer: { t: Tg } } }
        ];
      }
      var t1 = P.t1, t2 = P.t2;
      return [
        { id: 'faham', stage: 'faham', say: T('Gantikan ' + m('h = ' + P.H) + '.', 'Substitute ' + m('h = ' + P.H) + '.') },
        { id: 'bentuk', stage: 'bentuk', mark: 'K1', say: T('Tulis persamaan.', 'Write the equation.'), math: P.v + 't - 5t^{2} = ' + P.H },
        { id: 'am', stage: 'selesai', mark: 'K1', say: T('Tulis dalam bentuk am, kemudian bahagi dengan 5.', 'Write in general form, then divide by 5.'), math: '5t^{2} - ' + P.v + 't + ' + P.H + ' = 0 \\;\\Rightarrow\\; ' + quad(1, -(t1 + t2), t1 * t2, 't') + ' = 0' },
        { id: 'fact', stage: 'selesai', mark: 'K1', say: T('Faktorkan.', 'Factorise.'), math: fo(t1, 't') + fo(t2, 't') + ' = 0' },
        { id: 'roots', goal: GOAL_ROOTS, stage: 'selesai', mark: 'N1', say: T(orT(m('t = ' + t1), m('t = ' + t2)).ms + '.', orT(m('t = ' + t1), m('t = ' + t2)).en + '.'), blank: { slots: rootSlots('t', 'num'), answer: { x1: t1, x2: t2 } } },
        { id: 'tafsir', stage: 'tafsir', mark: 'N1', say: T(cap(o.ms2) + ' berada pada ketinggian ' + P.H + ' m sebanyak dua kali: semasa naik pada ' + m('t = ' + t1) + ' dan semasa turun pada ' + m('t = ' + t2) + '.', cap(o.en2) + ' is at a height of ' + P.H + ' m twice: on the way up at ' + m('t = ' + t1) + ' and on the way down at ' + m('t = ' + t2) + '.') }
      ];
    },
    errorStep: function (P) {
      var o = ob(P);
      if (P.kind === 'ground') return { stepId: 'tafsir', mis: mis('m32'), say: T('Maka ' + o.ms2 + ' mencecah tanah pada ' + m('t = 0') + ' saat.', 'So ' + o.en2 + ' hits the ground at ' + m('t = 0') + ' seconds.') };
      return { stepId: 'roots', mis: mis('m22'), say: T(orT(m('t = ' + (-P.t1)), m('t = ' + (-P.t2))).ms + '.', orT(m('t = ' + (-P.t1)), m('t = ' + (-P.t2))).en + '.'),
        carry: [{ stepId: 'tafsir', say: T('Masa tidak boleh negatif, maka ' + o.ms2 + ' tidak pernah berada pada ketinggian ' + P.H + ' m.', 'A time cannot be negative, so ' + o.en2 + ' is never at a height of ' + P.H + ' m.') }] };
    },
    asks: function (P) {
      var o = ob(P);
      var top = T('tinggi maksimum ' + o.ms2, 'the greatest height of ' + o.en2), land = T('masa apabila ' + o.ms2 + ' mencecah tanah', 'the time when ' + o.en2 + ' hits the ground');
      if (P.kind === 'ground') return { key: land, mis: mis('m33'),
        others: [top, T('masa apabila ' + o.ms2 + ' ' + o.vms, 'the time when ' + o.en2 + ' is ' + o.ven), T('tinggi ' + o.ms2 + ' apabila mencecah tanah', 'the height of ' + o.en2 + ' when it hits the ground')] };
      return { key: T('masa apabila ' + o.ms2 + ' berada pada ketinggian ' + P.H + ' m', 'the times when ' + o.en2 + ' is at a height of ' + P.H + ' m'), mis: mis('m33'),
        others: [top, land, T('tinggi ' + o.ms2 + ' selepas ' + P.H + ' saat', 'the height of ' + o.en2 + ' after ' + P.H + ' seconds')] };
    }
  });

  /* =====================================================================================
   * S13. f13: which situation does an equation describe? (SP 1.1.8 notes: create situations from equations)
   * ===================================================================================== */
  function f13opts(P) {
    var k = P.k, N = P.N, x = m('x');
    var rect = T('Sebuah segi empat tepat mempunyai lebar ' + x + ' cm dan panjang ' + k + ' cm lebih daripada lebarnya. Luasnya ialah ' + N + ' cm².', 'A rectangle has a width of ' + x + ' cm and a length ' + k + ' cm more than its width. Its area is ' + N + ' cm².');
    var num = T('Hasil darab nombor ' + x + ' dengan nombor yang ' + k + ' lebih besar daripadanya ialah ' + N + '.', 'The product of a number ' + x + ' and the number that is ' + k + ' greater than it is ' + N + '.');
    var per = T('Sebuah segi empat tepat mempunyai lebar ' + x + ' cm dan panjang ' + k + ' cm lebih daripada lebarnya. Perimeternya ialah ' + N + ' cm.', 'A rectangle has a width of ' + x + ' cm and a length ' + k + ' cm more than its width. Its perimeter is ' + N + ' cm.');
    var times = T('Panjang sebuah segi empat tepat ialah ' + k + ' kali lebarnya, ' + x + ' cm. Luasnya ialah ' + N + ' cm².', 'The length of a rectangle is ' + k + ' times its width, ' + x + ' cm. Its area is ' + N + ' cm².');
    var sum = T('Hasil tambah nombor ' + x + ' dengan nombor yang ' + k + ' lebih besar daripadanya ialah ' + N + '.', 'The sum of a number ' + x + ' and the number that is ' + k + ' greater than it is ' + N + '.');
    var list = P.keyKind === 'rect' ? [{ k: 'key', t: rect }, { k: 'd1', t: per, mis: mis('m17') }, { k: 'd2', t: times, mis: mis('m16') }, { k: 'd3', t: sum, mis: mis('m17') }]
      : [{ k: 'key', t: num }, { k: 'd1', t: sum, mis: mis('m17') }, { k: 'd2', t: times, mis: mis('m16') }, { k: 'd3', t: per, mis: mis('m17') }];
    return P.order.map(function (i) { return list[i]; });
  }
  fam('f13', {
    skill: NS + 's13', sp: ['1.1.8'], rungs: ['R0', 'R2', 'R3a'],
    title: T('Situasi bagi suatu persamaan', 'A situation for an equation'),
    gen: function (R) {
      var k = R.int(2, 9), w = R.int(3, 10);
      return { k: k, N: w * (w + k), keyKind: R.pick(['rect', 'num']), order: R.shuffle([0, 1, 2, 3]) };
    },
    ask: function (P) { var eq = m('x(x + ' + P.k + ') = ' + P.N); return T('Persamaan ' + eq + ' mewakili situasi yang mana?', 'Which situation does the equation ' + eq + ' describe?'); },
    slots: function (P) { return [{ k: 's', type: 'choice', opts: f13opts(P).map(function (o) { return { k: o.k, t: o.t }; }) }]; },
    answer: function () { return { s: 'key' }; },
    key: function (P) { return f13opts(P).filter(function (o) { return o.k === 'key'; })[0].t; },
    distractors: function (P) { return f13opts(P).filter(function (o) { return o.k !== 'key'; }).map(function (o) { return { text: o.t, values: { s: o.k }, mis: o.mis }; }); },
    hints: function (P) {
      return [T('Persamaan itu mendarab dua kuantiti: ' + m('x') + ' dan ' + m('(x + ' + P.k + ')') + '.', 'The equation multiplies two quantities: ' + m('x') + ' and ' + m('(x + ' + P.k + ')') + '.'),
        T('"' + P.k + ' lebih" bermaksud tambah ' + P.k + '; "' + P.k + ' kali" bermaksud darab dengan ' + P.k + '.', '"' + P.k + ' more" means add ' + P.k + '; "' + P.k + ' times" means multiply by ' + P.k + '.')];
    },
    steps: function (P) {
      var k = P.k;
      return [
        { id: 'read', say: T('Baca persamaan: ' + m('x') + ' didarab dengan ' + m('(x + ' + k + ')') + ' memberi ' + P.N + '.', 'Read the equation: ' + m('x') + ' multiplied by ' + m('(x + ' + k + ')') + ' gives ' + P.N + '.') },
        { id: 'meaning', say: T('Dua kuantiti didarab: satu ialah ' + m('x') + ', satu lagi ' + k + ' lebih besar. Luas segi empat tepat dan hasil darab dua nombor sama-sama mendarab.', 'Two quantities are multiplied: one is ' + m('x') + ', the other is ' + k + ' greater. The area of a rectangle and the product of two numbers both multiply.') },
        { id: 'check', say: T('Perimeter dan hasil tambah menggunakan tambah, bukan darab; "' + k + ' kali" tidak sama dengan "' + k + ' lebih".', 'Perimeter and sum use addition, not multiplication; "' + k + ' times" is not the same as "' + k + ' more".'),
          blank: { slots: [{ k: 's', type: 'choice', opts: f13opts(P).map(function (o) { return { k: o.k, t: o.t }; }) }], answer: { s: 'key' } } }
      ];
    }
  });

  /* =====================================================================================
   * Explorer tasks (Teroka). Sliders a, b, c; the pupil states a prediction before moving a slider.
   * Ported from the v0.2.0 Explorer tasks m1 to m4.
   * ===================================================================================== */
  var SLIDERS = { a: [-3, 3, 0.5], b: [-6, 6, 1], c: [-9, 9, 1] };
  F.addTask(NS + 'x1', { card: NS + 'k2', sliders: SLIDERS,
    ask: T('Jadikan graf berbentuk ∩ dengan titik maksimum.', 'Make the graph ∩-shaped with a maximum point.'),
    hint: T('Bentuk ditentukan oleh tanda ' + m('a') + '.', 'The shape is decided by the sign of ' + m('a') + '.'),
    test: function (a) { return a < 0; } });
  F.addTask(NS + 'x2', { card: NS + 'k2', sliders: SLIDERS,
    ask: T('Letakkan paksi simetri pada paksi-y dan pintasan-y pada ' + m('-4') + '.', 'Put the axis of symmetry on the y-axis and the y-intercept at ' + m('-4') + '.'),
    hint: T('Pintasan-y ialah ' + m('c') + '. Paksi berada pada paksi-y apabila ' + m('b = 0') + '.', 'The y-intercept is ' + m('c') + '. The axis is on the y-axis when ' + m('b = 0') + '.'),
    test: function (a, b, c) { return a !== 0 && b === 0 && c === -4; } });
  F.addTask(NS + 'x3', { card: NS + 'k3', sliders: SLIDERS,
    ask: T('Buat graf yang menyentuh paksi-x pada satu titik sahaja, tetapi bukan di asalan.', 'Make a graph that touches the x-axis at exactly one point, but not at the origin.'),
    hint: T('Cuba ' + m('a = 1') + ', kemudian ubah ' + m('b') + ' dan ' + m('c') + ' bersama-sama. Contohnya, ' + m('(x - 2)^{2}') + ' menyentuh paksi-x pada ' + m('x = 2') + '.', 'Try ' + m('a = 1') + ', then change ' + m('b') + ' and ' + m('c') + ' together. For example, ' + m('(x - 2)^{2}') + ' touches the x-axis at ' + m('x = 2') + '.'),
    test: function (a, b, c) { return a !== 0 && Math.abs(b * b - 4 * a * c) < 1e-9 && c !== 0; } });
  F.addTask(NS + 'x4', { card: NS + 'k3', sliders: SLIDERS,
    ask: T('Dengan ' + m('a = 1') + ', buat graf yang memotong paksi-x pada ' + m('x = 1') + ' dan ' + m('x = 3') + '. Kira ' + m('b') + ' dan ' + m('c') + ' di atas kertas dahulu.', 'With ' + m('a = 1') + ', make the graph cut the x-axis at ' + m('x = 1') + ' and ' + m('x = 3') + '. Work out ' + m('b') + ' and ' + m('c') + ' on paper first.'),
    hint: T('Kembangkan ' + m('(x - 1)(x - 3)') + '.', 'Expand ' + m('(x - 1)(x - 3)') + '.'),
    test: function (a, b, c) { return a === 1 && b === -4 && c === 3; } });

  /* =====================================================================================
   * Explanation prompts (report 2: one or two per lesson, at a comprehension or transformation step, structured as a
   * choice of rule, never on every line). Each family names at most one step per kind. The rules are pack.principles
   * (ids t4b01.p01 ...); the foils are true rules that do not justify the step, and a foil may name a misconception.
   * ===================================================================================== */
  var PR = { coef: 'p01', shape: 'p02', yint: 'p03', axis: 'p04', equi: 'p05', area: 'p06', perim: 'p07', product: 'p08', general: 'p09',
    root: 'p10', negsq: 'p11', zero: 'p12', pair: 'p13', cf: 'p14', dos: 'p15', xint: 'p16', sense: 'p17', divide: 'p18', split: 'p19',
    point: 'p20', subst: 'p21' };
  F.PRINCIPLE_KEYS = PR;
  function why(rule, foils) {
    return { rule: NS + PR[rule], foils: foils.map(function (x) { return typeof x === 'string' ? { rule: NS + PR[x] } : { rule: NS + PR[x[0]], mis: mis(x[1]) }; }) };
  }
  function addWhy(id, pick) {
    var f = F.get(NS + id), base = f.steps;
    f.steps = function (P) {
      var st = base.call(f, P), w = pick(P) || {};
      return st.map(function (s) { return w[s.id] ? Object.assign({}, s, { why: w[s.id] }) : s; });
    };
  }
  addWhy('f02', function () { return { read: why('coef', ['general', 'yint']) }; });
  addWhy('f03', function () { return { yint: why('yint', ['axis', ['root', 'm20']]) }; });
  addWhy('f04a', function () { return { calc: why('axis', ['yint', 'xint']) }; });
  addWhy('f04b', function () { return { other: why('equi', ['yint', 'shape']) }; });
  addWhy('f06a', function (P) {
    return (P.ctx === 'rect' || P.ctx === 'rect2') ? { bentuk: why('area', [['perim', 'm17'], 'general']) } : { bentuk: why('product', ['area', 'general']) };
  });
  addWhy('f06b', function (P) { return P.kind === 'move' ? { move: why('general', ['cf', 'zero']) } : { am: why('general', ['cf', 'zero']) }; });
  addWhy('f07', function (P) { return P.kind === 'sub' ? { sub: why('root', [['yint', 'm20'], 'negsq']) } : null; });
  addWhy('f08a', function () { return { pair: why('pair', ['split', 'dos']) }; });
  addWhy('f08b', function (P) { return P.kind === 'b0' ? { fact: why('dos', ['pair', 'cf']) } : { cf: why('cf', ['dos', ['divide', 'm25']]) }; });
  addWhy('f09a', function () { return { split: why('split', ['pair', 'cf']) }; });
  addWhy('f09b', function (P) {
    if (P.kind === 'cf') return { div: why('divide', ['cf', 'general']) };
    if (P.kind === 'rearr') return { am: why('general', ['divide', 'cf']) };
    return { am: why('general', [['zero', 'm24'], 'divide']) };
  });
  addWhy('f10', function (P) { return P.kind === 'roots' ? { axis: why('axis', ['yint', 'shape']) } : null; });
  addWhy('f11', function () { return { sub: why('point', ['root', 'axis']) }; });
  addWhy('f12a', function () { return { bentuk: why('area', [['perim', 'm17'], 'product']) }; });
  addWhy('f12b', function () { return { bentuk: why('product', ['area', 'zero']) }; });
  addWhy('f12c', function () { return { bentuk: why('subst', ['general', 'sense']) }; });

  /* the first worked example of a skill uses the plainest kind of the family (F.item option simple) */
  F.get(NS + 'f02').simpleOk = function (P) { return P.a !== 0 && P.b !== 0 && P.c !== 0 && Math.abs(P.a) !== 1 && Math.abs(P.b) !== 1; };   // every coefficient written out
  F.get(NS + 'f04a').simpleOk = function (P) { return P.kind === 'int'; };
  F.get(NS + 'f06a').simpleOk = function (P) { return P.ctx === 'rect'; };
  F.get(NS + 'f10').simpleOk = function (P) { return P.kind === 'roots'; };

  /* =====================================================================================
   * Multi-part Paper 2 items (report 2: "wrong value carried into later parts", KMJ 2021 and 2023). Part (b) opens only
   * after part (a) is answered and its right result (confirm) is shown.
   * ===================================================================================== */
  F.get(NS + 'f10').parts = function (P) {
    var up = P.a > 0, t = f10tp(P), fx = m('f(x) = ' + quad(P.a, P.b, P.c)), pt = m('(' + tex(t.h) + ', ' + tex(t.k) + ')');
    var wms = up ? 'minimum' : 'maksimum', wen = up ? 'minimum' : 'maximum';
    return { stem: T('Diberi fungsi kuadratik ' + fx + '.', 'Given the quadratic function ' + fx + '.'), parts: [
      { id: 'a', ask: T('Cari pintasan-y dan pintasan-x bagi graf fungsi itu.', 'Find the y-intercept and the x-intercepts of the graph of the function.'),
        steps: ['yint', 'xint'], check: ['yint', 'xint'],
        confirm: T('Pintasan-y ialah ' + m(n(P.c)) + '. Pintasan-x ialah ' + m(n(P.p)) + ' dan ' + m(n(P.q)) + '.', 'The y-intercept is ' + m(n(P.c)) + '. The x-intercepts are ' + m(n(P.p)) + ' and ' + m(n(P.q)) + '.') },
      { id: 'b', ask: T('Seterusnya, cari koordinat titik ' + wms + ' graf itu.', 'Hence, find the coordinates of the ' + wen + ' point of the graph.'),
        steps: ['shape', 'axis', 'tp'], check: ['axis', 'tp'],
        confirm: T('Titik ' + wms + ' ialah ' + pt + '.', 'The ' + wen + ' point is ' + pt + '.') },
      { id: 'c', ask: T('Lakar graf itu. Tunjukkan pintasan-x, pintasan-y dan titik ' + wms + ' pada lakaran anda.', 'Sketch the graph. Show the x-intercepts, the y-intercept and the ' + wen + ' point on your sketch.'),
        steps: ['sketch'] }] };
  };
  F.get(NS + 'f12a').parts = function (P) {
    var c = RECT[P.r], u = c.u;
    var head = T(c.ms + ' mempunyai panjang ' + P.k + ' ' + u + ' lebih daripada lebarnya. Luasnya ialah ' + P.A + ' ' + u + '². Katakan lebar ' + c.ms2 + ' ialah ' + m('x') + ' ' + u + '.',
      c.en + ' has a length that is ' + P.k + ' ' + u + ' more than its width. Its area is ' + P.A + ' ' + u + '². Let the width of ' + c.en2 + ' be ' + m('x') + ' ' + u + '.');
    return { stem: head, parts: [
      { id: 'a', ask: T('Bentuk persamaan kuadratik dalam sebutan ' + m('x') + '. Tulis dalam bentuk am.', 'Form a quadratic equation in terms of ' + m('x') + '. Write it in general form.'),
        steps: ['faham', 'bentuk', 'am'], check: 'am', confirm: T('Persamaannya ialah ' + m(quad(1, P.k, -P.A) + ' = 0') + '.', 'The equation is ' + m(quad(1, P.k, -P.A) + ' = 0') + '.') },
      { id: 'b', ask: T('Seterusnya, cari lebar dan panjang ' + c.ms2 + '.', 'Hence, find the width and the length of ' + c.en2 + '.'), steps: ['fact', 'roots', 'tafsir'], check: 'tafsir' }] };
  };
  F.get(NS + 'f12c').parts = function (P) {
    var o = ob(P), h = m('h = ' + P.v + 't - 5t^{2}');
    var stem = T('Tinggi, ' + m('h') + ' meter, ' + o.ms + ' ' + m('t') + ' saat selepas ' + o.vms + ' ke atas diberi oleh ' + h + '.', 'The height, ' + m('h') + ' metres, of ' + o.en + ' ' + m('t') + ' seconds after it is ' + o.ven + ' upwards is given by ' + h + '.');
    if (P.kind === 'ground') return { stem: stem, parts: [
      { id: 'a', ask: T('Cari nilai-nilai ' + m('t') + ' apabila ' + m('h = 0') + '.', 'Find the values of ' + m('t') + ' when ' + m('h = 0') + '.'), steps: ['faham', 'bentuk', 'fact', 'roots'], check: 'roots',
        confirm: T(m('t = 0') + ' atau ' + m('t = ' + P.Tg) + '.', m('t = 0') + ' or ' + m('t = ' + P.Tg) + '.') },
      { id: 'b', ask: T('Seterusnya, selepas berapa saat ' + o.ms2 + ' mencecah tanah?', 'Hence, after how many seconds does ' + o.en2 + ' hit the ground?'), steps: ['tafsir'], check: 'tafsir' }] };
    var eq = m(quad(1, -(P.t1 + P.t2), P.t1 * P.t2, 't') + ' = 0');
    return { stem: stem, parts: [
      { id: 'a', ask: T('Tunjukkan bahawa apabila ' + m('h = ' + P.H) + ', ' + eq + '.', 'Show that when ' + m('h = ' + P.H) + ', ' + eq + '.'), steps: ['faham', 'bentuk', 'am'], show: true },
      { id: 'b', ask: T('Seterusnya, cari masa apabila ' + o.ms2 + ' berada pada ketinggian ' + P.H + ' m.', 'Hence, find the times when ' + o.en2 + ' is at a height of ' + P.H + ' m.'), steps: ['fact', 'roots'], check: 'roots',
        confirm: T(m('t = ' + P.t1) + ' atau ' + m('t = ' + P.t2) + '.', m('t = ' + P.t1) + ' or ' + m('t = ' + P.t2) + '.') },
      { id: 'c', ask: T('Terangkan mengapa terdapat dua nilai ' + m('t') + '.', 'Explain why there are two values of ' + m('t') + '.'), steps: ['tafsir'] }] };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
