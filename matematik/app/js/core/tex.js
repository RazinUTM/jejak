/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * tex: renders the small TeX subset used by the content packs into HTML, with no library.
 * Subset (checked over every family and rung, 14 Dec 2026): \frac, \sqrt, ^{...}, \times, \neq, \Rightarrow,
 * \square, \quad, \; \, \: and "\ ", digits, letters, + - = < > ( ) [ ] , and spaces. Anything else is shown as text.
 * Spacing follows TeX's classes: binary operators get a medium space unless unary, relations a thick space,
 * a comma a thin space after it. Each formula carries a plain-text aria-label (mathlib's texToText).
 */
(function (root) {
  'use strict';
  var ML = root.ML;
  var SYM = { '\\times': ['×', 'bin'], '\\neq': ['≠', 'rel'], '\\Rightarrow': ['⇒', 'rel'], '\\to': ['→', 'rel'],
    '\\pm': ['±', 'bin'], '\\le': ['≤', 'rel'], '\\ge': ['≥', 'rel'], '\\cdot': ['·', 'bin'] };
  var SPACE = { '\\quad': 'sp-q', '\\;': 'sp-m', '\\:': 'sp-m', '\\,': 'sp-t', '\\ ': 'sp-m' };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  /* ---- tokens ---- */
  function tokens(src) {
    var out = [], i = 0, s = String(src);
    while (i < s.length) {
      var c = s[i];
      if (c === '\\') {
        var m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i));
        out.push({ k: 'cmd', v: m[0] }); i += m[0].length; continue;
      }
      if (/\s/.test(c)) { i++; continue; }                       // TeX ignores spaces in maths
      if (/[0-9.]/.test(c)) {
        var n = /^[0-9]*\.?[0-9]+|^[0-9]+\.?/.exec(s.slice(i))[0];
        out.push({ k: 'num', v: n }); i += n.length; continue;
      }
      if (/[a-zA-Z]/.test(c)) { out.push({ k: 'var', v: c }); i++; continue; }
      out.push({ k: 'ch', v: c }); i++;
    }
    return out;
  }

  /* ---- parse into nodes: {t: 'ord'|'bin'|'rel'|'open'|'close'|'punct'|'frac'|'sqrt'|'sup'|'space'|'box', ...} ---- */
  function parse(tk, pos, stop) {
    var list = [];
    while (pos.i < tk.length) {
      var t = tk[pos.i];
      if (stop && t.k === 'ch' && t.v === '}') { pos.i++; return list; }
      pos.i++;
      if (t.k === 'num') { list.push({ t: 'ord', cls: 'num', v: t.v }); continue; }
      if (t.k === 'var') { list.push({ t: 'ord', cls: 'var', v: t.v }); continue; }
      if (t.k === 'cmd') {
        if (t.v === '\\frac') { var a = group(tk, pos), b = group(tk, pos); list.push({ t: 'frac', n: a, d: b }); continue; }
        if (t.v === '\\sqrt') { list.push({ t: 'sqrt', a: group(tk, pos) }); continue; }
        if (t.v === '\\square') { list.push({ t: 'box' }); continue; }
        if (t.v === '\\left' || t.v === '\\right') continue;
        if (SPACE[t.v]) { list.push({ t: 'space', cls: SPACE[t.v] }); continue; }
        if (SYM[t.v]) { list.push({ t: SYM[t.v][1], v: SYM[t.v][0] }); continue; }
        if (t.v === '\\text') { list.push({ t: 'text', a: group(tk, pos) }); continue; }
        list.push({ t: 'ord', cls: 'sym', v: t.v.slice(1) }); continue;
      }
      var v = t.v;
      if (v === '{') { list.push({ t: 'grp', a: parse(tk, pos, true) }); continue; }
      if (v === '^' || v === '_') { list.push({ t: v === '^' ? 'sup' : 'sub', a: group(tk, pos) }); continue; }
      if (v === '+' || v === '-') { list.push({ t: 'bin', v: v === '-' ? '−' : '+' }); continue; }
      if (v === '=' || v === '<' || v === '>') { list.push({ t: 'rel', v: v }); continue; }
      if (v === '(' || v === '[') { list.push({ t: 'open', v: v }); continue; }
      if (v === ')' || v === ']') { list.push({ t: 'close', v: v }); continue; }
      if (v === ',' || v === ';') { list.push({ t: 'punct', v: v }); continue; }
      list.push({ t: 'ord', cls: 'sym', v: v });
    }
    return list;
  }
  function group(tk, pos) {
    var t = tk[pos.i];
    if (!t) return [];
    if (t.k === 'ch' && t.v === '{') { pos.i++; return parse(tk, pos, true); }
    pos.i++;
    return parse([t], { i: 0 }, false);
  }

  /* ---- render ---- */
  function hasFrac(list) { return list.some(function (n) { return n.t === 'frac' || (n.a && hasFrac(n.a)); }); }
  function render(list) {
    var html = '', prev = null;
    for (var i = 0; i < list.length; i++) {
      var n = list[i], cls;
      switch (n.t) {
        case 'ord': html += n.cls === 'var' ? '<i>' + esc(n.v) + '</i>' : esc(n.v); break;
        case 'bin':
          /* unary when nothing comes before it, or an operator, relation, comma or opening bracket does */
          cls = (!prev || /^(bin|rel|open|punct|space)$/.test(prev.t)) ? 'un' : 'bin';
          html += '<span class="' + cls + '">' + n.v + '</span>'; break;
        case 'rel': html += '<span class="rel">' + esc(n.v) + '</span>'; break;
        case 'punct': html += esc(n.v) + '<span class="sp-t"></span>'; break;
        case 'open': case 'close': {
          /* a bracket pair that holds a fraction is drawn taller */
          var tall = false;
          if (n.t === 'open') {
            var depth = 0, j = i + 1, inner = [];
            for (; j < list.length; j++) {
              if (list[j].t === 'open') depth++;
              if (list[j].t === 'close') { if (depth === 0) break; depth--; }
              inner.push(list[j]);
            }
            tall = hasFrac(inner); if (tall) n.tall = true;
            if (tall && list[j]) list[j].tall = true;
          } else tall = !!n.tall;
          html += tall ? '<span class="pbig">' + esc(n.v) + '</span>' : esc(n.v); break;
        }
        case 'frac': html += '<span class="fr"><span class="fn">' + render(n.n) + '</span><span class="fd">' + render(n.d) + '</span></span>'; break;
        case 'sqrt': html += '<span class="sq"><span class="sqs">√</span><span class="sqa">' + render(n.a) + '</span></span>'; break;
        case 'sup': html += '<sup>' + render(n.a) + '</sup>'; break;
        case 'sub': html += '<sub>' + render(n.a) + '</sub>'; break;
        case 'grp': html += render(n.a); break;
        case 'text': html += '<span class="tx">' + n.a.map(function (x) { return esc(x.v || ''); }).join('') + '</span>'; break;
        case 'space': html += '<span class="' + n.cls + '"></span>'; break;
        case 'box': html += '<span class="tbox" aria-hidden="true"></span>'; break;
      }
      prev = n;
    }
    return html;
  }

  /* one formula as inline HTML */
  function tex(src, block) {
    var label = ML ? ML.texToText(src) : src;
    var body;
    try { body = render(parse(tokens(src), { i: 0 }, false)); } catch (e) { body = esc(src); }
    return '<span class="m' + (block ? ' mb' : '') + '" role="math" aria-label="' + esc(label) + '"><span aria-hidden="true">' + body + '</span></span>';
  }

  /* text with $...$ maths; the text parts are escaped */
  function rich(str) {
    if (str == null) return '';
    var s = String(str), out = '', re = /\$([^$]*)\$/g, last = 0, m;
    while ((m = re.exec(s)) !== null) {
      out += esc(s.slice(last, m.index)) + tex(m[1]);
      last = re.lastIndex;
    }
    return out + esc(s.slice(last));
  }

  /* a number as TeX: integers as they are, simple fractions as \frac, others as decimals */
  function numTex(v) {
    if (typeof v !== 'number' || !isFinite(v)) return String(v);
    if (Math.abs(v - Math.round(v)) < 1e-9) return ML.n(Math.round(v));
    for (var d = 2; d <= 12; d++) { var p = v * d; if (Math.abs(p - Math.round(p)) < 1e-9) return ML.fr(Math.round(p), d); }
    return ML.n(v);
  }

  var TX = { esc: esc, tex: tex, rich: rich, numTex: numTex, _parse: function (s) { return parse(tokens(s), { i: 0 }, false); } };
  root.TX = TX;
  if (typeof module !== 'undefined' && module.exports) module.exports = TX;
})(typeof window !== 'undefined' ? window : globalThis);
