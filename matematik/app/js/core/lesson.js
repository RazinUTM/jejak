/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * lesson: one Kelas lesson as a list of screens, built from the pack's plan (content schema 0.4) and the set code.
 * Shared by the projector (kelas.js) and the print page (cetak.js), so that the worksheet, the exit slips and the
 * answer key printed for a set code are the items the projector shows for that code.
 *   LS.build(cid, n, code, carried) -> [{seg, si, sc: [screen], from, to}] plus a last {seg: {seg: 'end'}} entry
 *   LS.carried(store, cid, n)        -> skills an earlier lesson's exit ticket carried into this lesson's Ulang
 *   LS.stepCount(step)               -> items a plan step asks for (or screens or tasks)
 * Screen types: seg, r2, r3a, r0, r1, r3b, silap, skrip, apa, hook, kenal, kcheck, teroka, sheet, team-intro, exit,
 * dec (d1-d4), end. Screens added at a decision point (Baiki, a second hinge, solve together) are made by kelas.js.
 */
(function () {
  'use strict';
  var CT = window.CT;

  function lessonKey(cid, n) { return cid + '/' + n; }
  function carried(store, cid, n) {
    var pl = CT.plan(cid, n), key = lessonKey(cid, n), carry = (store && store.carry) || {};
    return Object.keys(carry).filter(function (sid) { return CT.skills[sid] && carry[sid].from !== key && pl.skills.indexOf(sid) < 0; });
  }
  function stepCount(st) {
    if (st.items) return st.items.reduce(function (a, r) { return a + (r.n || 1); }, 0);
    return (st.screens || st.tasks || []).length;
  }
  function build(cid, n, code, carry) {
    var card = CT.cards[cid], pl = CT.plan(cid, n), segs = [];
    pl.segments.forEach(function (sg, si) {
      var sc = [{ type: 'seg' }];
      if (sg.seg === 'ulang') (carry || []).forEach(function (sid) {
        var fid = CT.skills[sid].families.filter(function (f) { return CT.hasRung(f, 'R2'); })[0];
        if (fid) sc.push({ type: 'r2', mod: 'carry', it: CT.extraItem(code, cid, n, 'carry', fid, 'R2', 0), n: 1, of: 1, carry: sid });
      });
      sg.steps.forEach(function (st, ki) {
        var items = CT.stepItems(code, cid, n, si, ki, st), mod = st.module;
        switch (mod) {
          case 'semak-asas':
            /* each item, then its second attempt (a new item of the same family); then decision d1 */
            items.forEach(function (it, i) {
              sc.push({ type: 'r2', mod: mod, it: it, n: i + 1, of: items.length });
              sc.push({ type: 'r2', mod: mod, it: CT.secondItem(code, cid, n, si, ki, i, it), n: i + 1, of: items.length, second: true });
            });
            sc.push({ type: 'dec', d: 'd1', pres: items.map(function (it) { return it.family; }).filter(function (f, i, a) { return a.indexOf(f) === i; }) });
            break;
          case 'campur':
            items.forEach(function (it, i) { sc.push({ type: it.rung === 'R3a' ? 'r3a' : 'r2', mod: mod, it: it, n: i + 1, of: items.length }); });
            break;
          case 'cari-silap': items.forEach(function (v) { sc.push({ type: 'silap', mod: mod, v: v }); }); break;
          case 'skrip-belum-lengkap': items.forEach(function (v) { sc.push({ type: 'skrip', mod: mod, v: v }); }); break;
          case 'apa-diminta': items.forEach(function (v) { sc.push({ type: 'apa', mod: mod, v: v }); }); break;
          case 'teka': if (card.hook) sc.push({ type: 'hook', mod: mod }); break;
          case 'kenal': (st.screens || []).forEach(function (i) { sc.push({ type: 'kenal', mod: mod, i: i }); sc.push({ type: 'kcheck', mod: mod, i: i }); }); break;
          case 'teroka': (st.tasks || []).forEach(function (task) { sc.push({ type: 'teroka', mod: mod, task: task }); }); break;
          case 'contoh': items.forEach(function (it) { sc.push({ type: 'r0', mod: mod, it: it }); }); break;
          case 'mula': items.forEach(function (it) { sc.push({ type: 'r1', mod: mod, it: it }); }); break;
          case 'engsel':
            items.forEach(function (it) { sc.push({ type: 'r3a', mod: mod, it: it, n: 1, of: 1, hinge: true }); });
            if (items.length) sc.push({ type: 'dec', d: 'd2', fam: items[0].family });
            break;
          case 'biasa':
            sc.push({ type: 'sheet', mod: mod, items: items });
            items.forEach(function (it, i) { sc.push({ type: 'r2', mod: mod, it: it, n: i + 1, of: items.length, sheet: true }); });
            sc.push({ type: 'dec', d: 'd3', items: items });
            break;
          case 'pasukan':
            sc.push({ type: 'team-intro', mod: mod, n: items.length });
            items.forEach(function (it, i) { sc.push({ type: 'r3a', mod: mod, it: it, n: i + 1, of: items.length, team: true }); });
            break;
          case 'gaya-spm-k2': items.forEach(function (it) { sc.push({ type: 'r3b', mod: mod, it: it }); }); break;
          case 'tiket-keluar':
            sc.push({ type: 'exit', mod: mod, items: items });
            sc.push({ type: 'dec', d: 'd4', items: items });
            break;
        }
      });
      sc.forEach(function (s, k) { s.key = si + '.' + k; s.si = si; });
      segs.push({ seg: sg, si: si, sc: sc, from: sg.from, to: sg.to });
    });
    var end = segs.length ? segs[segs.length - 1].to : 40;
    segs.push({ seg: { seg: 'end' }, si: -1, sc: [{ type: 'end', key: 'end', si: -1 }], from: end, to: end });
    return segs;
  }
  window.LS = { build: build, carried: carried, stepCount: stepCount, lessonKey: lessonKey };
})();
