/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * mathlib: seeded random numbers, TeX formatting, answer parsing and a TeX-to-text fallback.
 * Content schema v0.3 (pilot). Runs in the browser (window.ML) and in Node (module.exports).
 *
 * Bilingual text is a T object {ms, en}. Mathematics inside text is written in TeX between $...$,
 * and must be identical in both languages (checked by tests/validate.cjs).
 * The seeded generator (FNV-1a hash + mulberry32) is the one in the v0.2.0 build (shared/exlib.js).
 */
(function (root) {
  'use strict';

  /* ---------- seeded random numbers ---------- */
  function hash(str) {                       // FNV-1a, 32 bit
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return h >>> 0;
  }
  function rng(seed) {                       // mulberry32
    var t = seed >>> 0;
    function next() {
      t = (t + 0x6D2B79F5) >>> 0;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    }
    var R = {
      next: next,
      int: function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      nz: function (lo, hi) { var v = 0; while (v === 0) v = R.int(lo, hi); return v; },
      pick: function (arr) { return arr[Math.floor(next() * arr.length)]; },
      chance: function (p) { return next() < p; },
      shuffle: function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(next() * (i + 1)); var t2 = a[i]; a[i] = a[j]; a[j] = t2; }
        return a;
      }
    };
    return R;
  }

  /* ---------- numbers ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function n(x) {                            // a number as TeX: '-3', '2.5'
    var s = String(Math.round(x * 1000) / 1000);
    return s === '-0' ? '0' : s;
  }
  function fr(p, q) {                        // p/q in lowest terms as TeX
    if (q === 0) throw new Error('fr: zero denominator');
    if (q < 0) { p = -p; q = -q; }
    var g = gcd(p, q); p /= g; q /= g;
    if (q === 1) return n(p);
    return (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}';
  }
  function frText(p, q) {                    // p/q in lowest terms as typed by a pupil: '-3/2'
    if (q < 0) { p = -p; q = -q; }
    var g = gcd(p, q); p /= g; q /= g;
    return q === 1 ? String(p) : p + '/' + q;
  }
  function par(x) { return x < 0 ? '(' + n(x) + ')' : n(x); }   // a negative number in brackets

  /* ---------- polynomials ---------- */
  /* poly([[a,2],[b,1],[c,0]], 'x') -> '-3x^{2} + 5x - 1'; terms are written in the order given */
  function poly(terms, v) {
    v = v || 'x';
    var out = '';
    terms.forEach(function (t) {
      var c = t[0], p = t[1];
      if (c === 0) return;
      var mag = Math.abs(c);
      var body = p === 0 ? n(mag) : ((mag === 1 ? '' : n(mag)) + v + (p === 1 ? '' : '^{' + p + '}'));
      if (out === '') out = (c < 0 ? '-' : '') + body;
      else out += (c < 0 ? ' - ' : ' + ') + body;
    });
    return out === '' ? '0' : out;
  }
  function quad(a, b, c, v) { return poly([[a, 2], [b, 1], [c, 0]], v); }
  function lin(p, q, v) { return '(' + poly([[p, 1], [q, 0]], v) + ')'; }   // (px + q)
  function factorOf(r, v) { v = v || 'x'; return r === 0 ? v : lin(1, -r, v); }  // (x - r), or x when r = 0
  function signed(x) { return x < 0 ? '- ' + n(-x) : '+ ' + n(x); }        // '+ 3' or '- 3'

  /* ---------- parsing typed answers ---------- */
  function parseNum(txt) {                   // '−3/2', '1,5', ' 4 ' -> number, or NaN
    if (txt == null) return NaN;
    if (typeof txt === 'number') return txt;
    var s = String(txt).trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(',', '.');
    if (s === '') return NaN;
    var m = /^([+-]?\d*\.?\d+)\/([+-]?\d*\.?\d+)$/.exec(s);
    if (m) { var d = parseFloat(m[2]); return d === 0 ? NaN : parseFloat(m[1]) / d; }
    return /^[+-]?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
  }
  function numEq(a, b) { return isFinite(a) && isFinite(b) && Math.abs(a - b) <= 0.005 + 1e-9; }

  /* ---------- text ---------- */
  function T(ms, en) { return { ms: ms, en: en }; }
  function same(s) { return { ms: s, en: s }; }
  function join(parts, sep) {                // join T objects (or plain strings) into one T
    sep = sep == null ? ' ' : sep;
    var ms = [], en = [];
    parts.forEach(function (p) { if (p == null) return; if (typeof p === 'string') { ms.push(p); en.push(p); } else { ms.push(p.ms); en.push(p.en); } });
    return { ms: ms.join(sep), en: en.join(sep) };
  }
  function mathOf(s) {                       // the $...$ segments of a string, in order
    var out = [], re = /\$([^$]*)\$/g, m;
    while ((m = re.exec(s || '')) !== null) out.push(m[1]);
    return out;
  }

  /* TeX (the small subset used here) to readable text: for review sheets and as a fallback */
  function texToText(tex) {
    var s = String(tex);
    for (var i = 0; i < 4; i++) {
      s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, function (_, a, b) {
        var wrap = function (x) { return /^[-\w.]+$/.test(x) ? x : '(' + x + ')'; };
        return wrap(a) + '/' + wrap(b);
      });
      s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
    }
    var sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
    s = s.replace(/\^\{([-0-9]+)\}/g, function (_, d) { return d.split('').map(function (c) { return sup[c]; }).join(''); });
    s = s.replace(/\^([0-9])/g, function (_, d) { return sup[d]; });
    s = s.replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\\square/g, '□').replace(/\\Rightarrow/g, '⇒').replace(/\\to/g, '→');
    s = s.replace(/\\times/g, '×').replace(/\\neq/g, '≠').replace(/\\pm/g, '±').replace(/\\le/g, '≤').replace(/\\ge/g, '≥')
      .replace(/\\cdot/g, '·').replace(/\\quad/g, '   ').replace(/\\[,;: ]/g, ' ').replace(/\\left|\\right/g, '');
    s = s.replace(/(^|[^\w])-/g, '$1−').replace(/ - /g, ' − ');
    return s;
  }
  function textOf(str) { return String(str).replace(/\$([^$]*)\$/g, function (_, m) { return texToText(m); }); }

  var ML = {
    hash: hash, rng: rng, gcd: gcd, n: n, fr: fr, frText: frText, par: par,
    poly: poly, quad: quad, lin: lin, factorOf: factorOf, signed: signed,
    parseNum: parseNum, numEq: numEq, T: T, same: same, join: join, mathOf: mathOf,
    texToText: texToText, textOf: textOf
  };
  root.ML = ML;
  if (typeof module !== 'undefined' && module.exports) module.exports = ML;
})(typeof window !== 'undefined' ? window : globalThis);
