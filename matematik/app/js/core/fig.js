/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * fig: draws the graph of y = ax^2 + bx + c as SVG (family figures, Kenal screens, the Explorer).
 * The window is chosen to show the turning point, the y-intercept and any x-intercepts, with grid lines
 * at a step of 1, 2, 5 or 10. Colours come from CSS variables, so the theme switch needs no redraw.
 * Point labels are placed together (place()): each label tries up to 16 spots around its point, and the set
 * with no label on another label, on a point, on an axis letter or outside the figure, crossing the curve
 * least and closest to each label's usual spot wins. Widths come from Inter's advance widths (measured in
 * Chrome), so the result is the same in Node and in the browser; opts.fs is the label size the CSS sets.
 */
(function (root) {
  'use strict';
  function niceStep(span) { var s = [1, 2, 5, 10, 20, 50]; for (var i = 0; i < s.length; i++) if (span / s[i] <= 12) return s[i]; return 100; }
  function roots(a, b, c) {
    if (!a) return b ? [-c / b] : [];
    var D = b * b - 4 * a * c; if (D < -1e-9) return [];
    if (Math.abs(D) < 1e-9) return [-b / (2 * a)];
    var s = Math.sqrt(D); return [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort(function (p, q) { return p - q; });
  }
  function fmt(v) { var r = Math.round(v * 100) / 100; return (r < 0 ? '−' : '') + Math.abs(r); }

  /* advance widths of Inter 400 in em for the characters labels use; others count as a digit */
  var CW = { '0': .631, '1': .407, '2': .61, '3': .618, '4': .646, '5': .593, '6': .62, '7': .566, '8': .619, '9': .62,
    '(': .365, ')': .365, ',': .288, ' ': .281, '−': .662, '.': .288, '-': .46 };
  function textW(s, fs) { var w = 0; for (var i = 0; i < s.length; i++) w += CW[s[i]] || .63; return w * fs; }
  /* the box of a label whose anchor point is (x, y) on the baseline, with 1.5 px for the halo */
  function boxOf(x, y, w, fs, anchor) {
    var x0 = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x, m = 1.5;
    return { x0: x0 - m, x1: x0 + w + m, y0: y - 0.8 * fs - m, y1: y + 0.22 * fs + m };
  }
  function hit(a, b) {
    if (b.r) { var dx = Math.max(a.x0 - b.cx, 0, b.cx - a.x1), dy = Math.max(a.y0 - b.cy, 0, b.cy - a.y1); return dx * dx + dy * dy < b.r * b.r; }
    return a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  }
  /* spots around a point: [name, dx, dy, anchor]; a near ring (gap g) and a far ring (2g) */
  function spots(fs) {
    var out = [];
    [7, 14].forEach(function (g) {
      var d = 0.75 * g, up = -0.22 * fs - 1.5, dn = 0.8 * fs + 1.5;
      out.push(['R', g, 0.3 * fs, 'start'], ['L', -g, 0.3 * fs, 'end'], ['U', 0, up - g, 'middle'], ['D', 0, dn + g, 'middle'],
        ['UR', d, up - d, 'start'], ['UL', -d, up - d, 'end'], ['DR', d, dn + d, 'start'], ['DL', -d, dn + d, 'end']);
    });
    return out;
  }
  /* choose one spot per label: hard conflicts (overlap with a label, a point, an axis letter; outside) cost 1000,
     each curve sample under a label 3, and each step down a label's order of preference 0.5 */
  function place(labs, fixed, curve, W, H, fs) {
    var all = spots(fs), opts = labs.map(function (L) {
      var ord = L.pref.concat(['R', 'L', 'U', 'D', 'UR', 'UL', 'DR', 'DL'].filter(function (n) { return L.pref.indexOf(n) < 0; }));
      var list = [];
      [0, 1].forEach(function (ring) {
        ord.forEach(function (n, r) {
          var sp = all.filter(function (q, i) { return q[0] === n && (i >= 8) === !!ring; })[0];
          var x = L.px + sp[1], y = L.py + sp[2], b = boxOf(x, y, L.w, fs, sp[3]), c = (ring * 8 + r) * 0.5;
          if (b.x0 < 1 || b.x1 > W - 1 || b.y0 < 1 || b.y1 > H - 1) c += 1000;
          fixed.forEach(function (f) { if (hit(b, f)) c += 1000; });
          for (var i = 0; i < curve.length; i++) if (curve[i][0] > b.x0 && curve[i][0] < b.x1 && curve[i][1] > b.y0 && curve[i][1] < b.y1) c += 3;
          list.push({ x: x, y: y, anchor: sp[3], box: b, cost: c });
        });
      });
      return list.sort(function (p, q) { return p.cost - q.cost; });
    });
    var best = null, bestCost = Infinity, pick = [], nodes = 0;
    (function dfs(i, acc) {
      if (acc >= bestCost || ++nodes > 40000) return;
      if (i === labs.length) { bestCost = acc; best = pick.slice(); return; }
      for (var k = 0; k < opts[i].length; k++) {
        var o = opts[i][k], c = acc + o.cost;
        if (c >= bestCost) break;
        for (var j = 0; j < i; j++) if (hit(o.box, pick[j].box)) c += 1000;
        pick[i] = o; dfs(i + 1, c);
      }
    })(0, 0);
    return best || opts.map(function (l) { return l[0]; });
  }

  /* opts: {w, h, win: {x: [lo, hi], y: [lo, hi]}, labels: bool, fs: label size in px (12.5), target: {x, y}, ariaLabel} */
  function parabola(a, b, c, opts) {
    opts = opts || {};
    var W = opts.w || 320, H = opts.h || 240, pad = 6, fs = opts.fs || 12.5;
    var rs = roots(a, b, c), h = a ? -b / (2 * a) : 0, k = a * h * h + b * h + c;
    var xs = [0, h].concat(rs), ys = [0, c, k];
    var x0, x1, y0, y1;
    if (opts.win) { x0 = opts.win.x[0]; x1 = opts.win.x[1]; y0 = opts.win.y[0]; y1 = opts.win.y[1]; }
    else {
      x0 = Math.min.apply(null, xs); x1 = Math.max.apply(null, xs);
      var sx = Math.max(4, x1 - x0); x0 -= Math.max(1.5, sx * 0.35); x1 += Math.max(1.5, sx * 0.35);
      y0 = Math.min.apply(null, ys); y1 = Math.max.apply(null, ys);
      var sy = Math.max(4, y1 - y0); y0 -= sy * 0.25; y1 += sy * 0.25;
      if (a > 0) y1 += sy * 0.35; else if (a < 0) y0 -= sy * 0.35;
    }
    var X = function (x) { return pad + (x - x0) / (x1 - x0) * (W - 2 * pad); };
    var Y = function (y) { return H - pad - (y - y0) / (y1 - y0) * (H - 2 * pad); };
    var g = '', st = niceStep(x1 - x0), sty = niceStep(y1 - y0), v;
    for (v = Math.ceil(x0 / st) * st; v <= x1; v += st) g += 'M' + X(v).toFixed(1) + ' ' + pad + 'V' + (H - pad);
    for (v = Math.ceil(y0 / sty) * sty; v <= y1; v += sty) g += 'M' + pad + ' ' + Y(v).toFixed(1) + 'H' + (W - pad);
    var axes = '';
    if (x0 < 0 && x1 > 0) axes += 'M' + X(0).toFixed(1) + ' ' + pad + 'V' + (H - pad);
    if (y0 < 0 && y1 > 0) axes += 'M' + pad + ' ' + Y(0).toFixed(1) + 'H' + (W - pad);
    var d = '', N = 160, curve = [], clipY = function (y) { return Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), y)); };
    for (var i = 0; i <= N; i++) {
      var x = x0 + (x1 - x0) * i / N, y = clipY(a * x * x + b * x + c);
      d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); curve.push([X(x), Y(y)]);
    }
    var dots = '', lab = '', labs = [], fixed = [];
    /* pref: the label's usual spots, outside the bowl and clear of the curve */
    function dot(px, py, cls, text, pref) {
      if (px < x0 || px > x1 || py < y0 || py > y1) return;
      dots += '<circle class="fg-dot ' + cls + '" cx="' + X(px).toFixed(1) + '" cy="' + Y(py).toFixed(1) + '" r="4.5"/>';
      fixed.push({ cx: X(px), cy: Y(py), r: 5.5 });
      if (opts.labels && text) labs.push({ px: X(px), py: Y(py), text: text, w: textW(text, fs), pref: pref });
    }
    var up = a < 0, two = rs.length === 2;
    rs.forEach(function (r, i) {
      var side = two ? (i ? 'R' : 'L') : '', v = up ? 'U' : 'D';
      dot(r, 0, 'fg-root', '(' + fmt(r) + ', 0)', two ? [v + side, v, side, (up ? 'D' : 'U') + side] : [v, v + 'L', v + 'R', 'L', 'R']);
    });
    if (!rs.some(function (r) { return Math.abs(r) < 1e-9; })) dot(0, c, 'fg-yint', '(0, ' + fmt(c) + ')', up ? ['DR', 'DL', 'R', 'L'] : ['UR', 'UL', 'R', 'L']);
    if (a && Math.abs(h) > 1e-9 && rs.length !== 1) dot(h, k, 'fg-turn', '(' + fmt(h) + ', ' + fmt(k) + ')', up ? ['UR', 'U', 'UL'] : ['DR', 'D', 'DL']);
    var target = '';
    if (opts.target) {
      target = '<circle class="fg-target" cx="' + X(opts.target.x).toFixed(1) + '" cy="' + Y(opts.target.y).toFixed(1) + '" r="11"/>';
      fixed.push({ cx: X(opts.target.x), cy: Y(opts.target.y), r: 12.5 });
    }
    var axl = '';
    if (x0 < 0 && x1 > 0) {
      axl += '<text class="fg-ax" x="' + (X(0) + 6).toFixed(1) + '" y="' + (pad + 14) + '">y</text>';
      fixed.push({ x0: X(0) + 5, x1: X(0) + 14, y0: pad + 3, y1: pad + 18 });
    }
    if (y0 < 0 && y1 > 0) {
      axl += '<text class="fg-ax" x="' + (W - pad - 12) + '" y="' + (Y(0) - 6).toFixed(1) + '">x</text>';
      fixed.push({ x0: W - pad - 13, x1: W - pad - 4, y0: Y(0) - 17, y1: Y(0) - 3 });
    }
    if (labs.length) place(labs, fixed, curve, W, H, fs).forEach(function (o, i) {
      lab += '<text class="fg-lab" x="' + o.x.toFixed(1) + '" y="' + o.y.toFixed(1) + '"' + (o.anchor !== 'start' ? ' text-anchor="' + o.anchor + '"' : '') + '>' + labs[i].text + '</text>';
    });
    var aria = opts.ariaLabel || ('Graf y = ' + a + 'x² + ' + b + 'x + ' + c);
    return '<svg class="fig" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + aria.replace(/"/g, '') + '">' +
      '<rect class="fg-bg" x="0" y="0" width="' + W + '" height="' + H + '" rx="12"/>' +
      '<path class="fg-grid" d="' + g + '"/><path class="fg-axis" d="' + axes + '"/>' + axl + target +
      '<path class="fg-curve" d="' + d + '"/>' + dots + lab + '</svg>';
  }

  var FG = { parabola: parabola, roots: roots, textW: textW };
  root.FG = FG;
  if (typeof module !== 'undefined' && module.exports) module.exports = FG;
})(typeof window !== 'undefined' ? window : globalThis);
