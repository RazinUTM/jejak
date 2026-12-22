/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * cikgu: the Cikgu character of JEJAK Sejarah in both players (the author's decisions D3, D4 and D9 of
 * 21 Dec 2026). The pictures are the author's own, cut for JEJAK from his two character sheets and copied here
 * unchanged (img/cikgu-*.webp, 360 px tall). Female by default, male by choice; JEJAK's poses until the author
 * supplies Math poses (D4). Only poses that suit a Math app are shipped: both reading poses (a "HISTORY" book, and
 * an ornate book that can look like a mushaf), the male whiteboard (Sejarah monuments) and both card poses are left
 * out, so the male set has no prayer pose and the caller names a stand-in (CK.pose). Kelas, on the projector, uses CK.NEUTRAL only (D9).
 */
(function (root) {
  'use strict';
  var SETS = { p: 'cikgu-', l: 'cikgu-l-' };
  /* each picture's width at 360 px tall, so the page keeps its layout while a picture loads */
  var WIDTH = {
    p: { tunjuk: 267, tepuk: 228, bagus: 237, fikir: 214, doa: 213, phone: 232, satu: 221, tulis: 237 },
    l: { tunjuk: 284, tepuk: 190, bagus: 189, fikir: 225, phone: 256, satu: 200, tulis: 219 }
  };
  var NEUTRAL = ['tunjuk', 'fikir', 'tulis', 'satu', 'tepuk', 'bagus'];
  function set(s) { return SETS[s] ? s : 'p'; }
  function has(pose, s) { return !!WIDTH[set(s)][pose]; }
  /* the pose wanted if this set has it, else the stand-in (the male set has no prayer pose) */
  function pose(want, s, stand) { return has(want, s) ? want : stand; }
  function src(p, s) { return 'img/' + SETS[set(s)] + p + '.webp'; }
  /* decorative: alt is empty, the text beside it carries the meaning */
  function img(p, s, cls) {
    s = set(s); if (!has(p, s)) p = 'satu';
    return '<img class="cikgu' + (cls ? ' ' + cls : '') + '" src="' + src(p, s) + '" width="' + WIDTH[s][p] + '" height="360" alt="" decoding="async" draggable="false">';
  }
  /* the head and shoulders in a circle (crops in app.css, the male ones per pose as in JEJAK) */
  function face(p, s, cls) { return '<span class="cface' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + img(p, s) + '</span>'; }
  function files() {
    var out = [];
    Object.keys(WIDTH).forEach(function (s) { Object.keys(WIDTH[s]).forEach(function (p) { out.push(src(p, s)); }); });
    return out;
  }
  root.CK = { SETS: SETS, NEUTRAL: NEUTRAL, set: set, has: has, pose: pose, src: src, img: img, face: face, files: files };
})(typeof window !== 'undefined' ? window : globalThis);
