/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   JEJAK Matematik — what every exercise generator shares: the seeded random numbers, the seed of a class set code,
   and the writing of numbers and polynomials as HTML (a true minus sign, no "1x", no "+ −").
   Runs in the browser (window.JMCORE) and in Node (module.exports), so the generators are tested without a page.
   rng and hashStr are the same functions as in shared/course.js: src/tests/check_pages.cjs compares the two. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(); else root.JMCORE = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var MINUS = "−";

  /* ---- random numbers: a 32-bit seed gives one fixed sequence in [0, 1) ---- */
  function rng(seed) { var t = seed >>> 0; return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
  function hashStr(t) { var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function normCode(t) { return String(t || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10); }
  /* the seed of exercise `id` of `chapter` under the class set code `code` */
  function seedFor(code, chapter, id) { return hashStr(normCode(code) + "|" + chapter + "|" + id); }
  function ri(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }             /* integer in [lo, hi] */
  function nz(r, lo, hi) { var v = 0; while (v === 0) v = ri(r, lo, hi); return v; }   /* the same, never 0 */
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function shuffle(r, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }

  /* ---- writing ---- */
  function bi(en, ms) { return '<span class="en">' + en + '</span><span class="ms">' + ms + '</span>'; }
  /* a number: true minus sign, at most 3 decimal places, never "−0" */
  function n(v) { var r = Math.round(v * 1000) / 1000; if (Math.abs(r) < 1e-12) r = 0; return (r < 0 ? MINUS : "") + String(Math.abs(r)); }
  /* a number as it is substituted: a negative one in brackets, (−3) */
  function par(v) { return v < 0 ? "(" + n(v) + ")" : n(v); }
  function vr(x) { return "<i>" + x + "</i>"; }
  /* terms in the order given: [[coefficient, power], ...]; zero coefficients are left out */
  function terms(list, x) {
    x = x || "x"; var out = "", first = true;
    list.forEach(function (t) {
      var c = t[0], p = t[1]; if (!c) return;
      var a = Math.abs(c), body = p === 0 ? n(a) : (a === 1 ? "" : n(a)) + vr(x) + (p === 1 ? "" : "<sup>" + p + "</sup>");
      out += first ? (c < 0 ? MINUS : "") + body : (c < 0 ? " " + MINUS + " " : " + ") + body; first = false;
    });
    return out || "0";
  }
  function poly(a, b, c, x) { return terms([[a, 2], [b, 1], [c, 0]], x); }      /* ax² + bx + c */
  function factor(m, k, x) { return "(" + terms([[m, 1], [k, 0]], x) + ")"; }   /* (mx + k) */
  /* a fraction in lowest terms; an integer when the denominator divides */
  function frac(num, den) {
    var g = gcd(num, den) || 1; num /= g; den /= g; if (den < 0) { num = -num; den = -den; }
    if (den === 1) return n(num);
    return (num < 0 ? MINUS : "") + '<span class="frac"><span>' + Math.abs(num) + '</span><span>' + den + '</span></span>';
  }
  function mth(h) { return '<span class="mth">' + h + '</span>'; }   /* mathematics inside a sentence */
  function eqn(h) { return '<span class="eqn">' + h + '</span>'; }   /* a line of working on its own */

  /* ---- a sketch of y = ax² + bx + c for a model answer: shape, intercepts, axis of symmetry, turning point ----
     Not to scale on purpose (a sketch): each axis is stretched to fit. o.roots: the x-intercepts to mark. */
  function sketch(a, b, c, o) {
    o = o || {}; var roots = (o.roots || []).slice().sort(function (p, q) { return p - q; });
    var h = -b / (2 * a), k = c - b * b / (4 * a), W = 320, H = 230, L = 34, R = 18, T = 20, B = 30;
    var xs = roots.concat([0, h]), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), sp = Math.max(x1 - x0, 2);
    var xa = x0 - 0.32 * sp - 0.5, xb = x1 + 0.32 * sp + 0.5;
    var ys = [0, c, k], y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), sy = Math.max(y1 - y0, 1);
    var ya = y0 - (a > 0 ? 0.14 : 0.42) * sy, yb = y1 + (a > 0 ? 0.42 : 0.14) * sy;
    function X(x) { return L + (x - xa) / (xb - xa) * (W - L - R); }
    function Y(y) { return T + (yb - y) / (yb - ya) * (H - T - B); }
    function f(x) { return a * x * x + b * x + c; }
    var d = "", i, N = 64, pen = false;
    for (i = 0; i <= N; i++) { var x = xa + (xb - xa) * i / N, y = f(x); if (y < ya - 0.05 * sy || y > yb + 0.05 * sy) { pen = false; continue; } d += (pen ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); pen = true; }
    var ink = "currentColor", acc = "var(--accent, #830f3e)", s = '<svg class="sketch" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="sketch" style="max-width:100%;height:auto;display:block;margin:6px 0">';
    function tx(x, y, t, anchor, extra) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="12" font-family="inherit" fill="' + ink + '" text-anchor="' + (anchor || "middle") + '"' + (extra || "") + '>' + t + '</text>'; }
    function dot(x, y) { return '<circle cx="' + X(x).toFixed(1) + '" cy="' + Y(y).toFixed(1) + '" r="3.4" fill="' + acc + '"/>'; }
    /* axes with arrow heads */
    s += '<g stroke="' + ink + '" stroke-width="1.2" fill="none"><path d="M' + (L - 14) + ' ' + Y(0).toFixed(1) + 'H' + (W - 6) + 'm-6 -4l6 4l-6 4"/><path d="M' + X(0).toFixed(1) + ' ' + (H - 8) + 'V6m-4 6l4 -6l4 6"/></g>';
    s += tx(W - 6, Y(0) + 15, "<tspan font-style=\"italic\">x</tspan>", "end") + tx(X(0) + 9, 14, "<tspan font-style=\"italic\">" + (o.ylabel || "f(x)") + "</tspan>", "start");
    /* axis of symmetry */
    s += '<path d="M' + X(h).toFixed(1) + ' ' + T + 'V' + (H - B + 8) + '" stroke="' + ink + '" stroke-width="1" stroke-dasharray="5 4" opacity=".7"/>';
    s += '<path d="' + d + '" stroke="' + acc + '" stroke-width="2.2" fill="none" stroke-linejoin="round"/>';
    roots.forEach(function (r0) { s += dot(r0, 0) + tx(X(r0) + (r0 < h ? -9 : 9), Y(0) + (a > 0 ? -7 : 16), n(r0)); });
    if (roots.indexOf(0) < 0) s += dot(0, c) + tx(X(0) + (h > 0 ? -8 : 8), Y(c) + (a > 0 ? -6 : 14), n(c), h > 0 ? "end" : "start");
    s += dot(h, k) + tx(X(h), Y(k) + (a > 0 ? 17 : -9), "(" + n(h) + ", " + n(k) + ")");
    if (Math.abs(h) > 1e-9) s += tx(X(h), H - 6, "<tspan font-style=\"italic\">x</tspan> = " + n(h));
    return s + "</svg>";
  }

  return { MINUS: MINUS, rng: rng, hashStr: hashStr, normCode: normCode, seedFor: seedFor, ri: ri, nz: nz, pick: pick, shuffle: shuffle, gcd: gcd,
    bi: bi, n: n, par: par, vr: vr, terms: terms, poly: poly, factor: factor, frac: frac, mth: mth, eqn: eqn, sketch: sketch };
});
