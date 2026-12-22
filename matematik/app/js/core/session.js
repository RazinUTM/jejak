/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * session: the Murid home session of about 10 minutes (design doc, "Lesson and session templates", v0.4), as pure
 * functions over the ladder state, with no DOM:
 *   1. Ulang kaji, about 4 minutes: one Mula item for a skill that fell back (it opens the session, pack schedule.relearn),
 *      remedy items for misconceptions met before (at most 2), then the due skills, at most 4, mixed (all their Biasa
 *      items, then all their Gaya SPM items),
 *      with confusable skills side by side; a wrong item is relearned before the session moves on (murid.js).
 *   2. Sambung, about 5 minutes: the next rung of the current skill, or the card the class is on (LD.nextAct),
 *      until the time budget is spent.
 *   3. Satu variasi, about 1 minute: Cari Silap, Skrip Belum Lengkap or Apa Diminta on a secured skill.
 *   4. Rehat: a break screen; nothing is lost.
 * The time budget is checked only between activities, so no item is cut short.
 */
(function (root) {
  'use strict';
  var LD = root.LD, CT = root.CT, P = CT.P;
  var MIN = 60000;
  var BUDGET = { ulang: 4 * MIN, varAt: 9 * MIN, more: 5 * MIN };
  var VKINDS = ['cari-silap', 'skrip-belum-lengkap', 'apa-diminta'];

  /* a misconception's remedy item joins the next review (feedback rule 6); kept at most 6, oldest first */
  function addRemedy(state, misIds) {
    state.remedy = state.remedy || [];
    (misIds || []).forEach(function (id) {
      var m = CT.mis[id]; if (!m || !m.remedy || !m.remedy.family) return;
      if (!CT.fam2skill[m.remedy.family]) return;
      if (state.remedy.some(function (r) { return r.mis === id; })) return;
      state.remedy.push({ mis: id, family: m.remedy.family, rung: m.remedy.rung || 'R0' });
    });
    if (state.remedy.length > 6) state.remedy = state.remedy.slice(-6);
  }
  function remedyActs(state, max) {
    return (state.remedy || []).slice(0, max == null ? 2 : max).map(function (r) {
      var sid = CT.fam2skill[r.family];
      return { kind: LD.KIND[r.rung] || 'contoh', sid: sid, fid: r.family, rung: r.rung, fade: 1,
        seed: LD.seedOf(state, sid, r.rung), remedy: r.mis, mode: 'remedy' };
    });
  }
  function doneRemedy(state, misId) { state.remedy = (state.remedy || []).filter(function (r) { return r.mis !== misId; }); }

  /* the Ulang kaji list; 'rev-end' markers close each skill's review after all items */
  function reviewPlan(state, today) {
    var out = LD.warmActs(state).slice(0, 2).concat(remedyActs(state, 2));
    var set = LD.reviewSet(state, today, 4), rounds = [[], [], []];
    set.forEach(function (x) {
      LD.reviewItems(state, x.sid, x.due).forEach(function (a) {
        if (a.mode === 'warm') rounds[0].push(a);
        else if (a.rung === 'R3a') rounds[2].push(a);
        else rounds[1].push(a);
      });
    });
    out = out.concat(rounds[0], rounds[1], rounds[2]);
    set.forEach(function (x) { if (x.due) out.push({ kind: 'rev-end', sid: x.sid }); });
    return out;
  }

  /* credit of one review item: 1 for right on the first try and unhinted, else 0 (pack mastery.not_counted) */
  function credit(out) { return out && out.first && !out.hint && !out.bottom ? 1 : 0; }

  /* the one variant: a secured skill (chapter skills first), its kinds taken in turn */
  function variantAct(state) {
    var all = LD.securedSkills(state), ch = all.filter(function (sid) { return !CT.skills[sid].pre; });
    var list = ch.length ? ch : [];
    if (!list.length) return null;
    var n = state.n || 0;
    for (var t = 0; t < VKINDS.length * list.length; t++) {
      var kind = VKINDS[(n + t) % VKINDS.length], sid = list[(Math.floor((n + t) / VKINDS.length)) % list.length];
      var fams = CT.skills[sid].families.filter(function (f) { return CT.canVariant(kind, f); });
      if (fams.length) {
        var fid = fams[n % fams.length];
        return { kind: { 'cari-silap': 'silap', 'skrip-belum-lengkap': 'skrip', 'apa-diminta': 'apa' }[kind], vkind: kind, sid: sid, fid: fid,
          seed: LD.seedOf(state, sid, kind), mode: 'variant' };
      }
    }
    return null;
  }

  function sambungOpen(elapsed, startedAt, extra) {
    return extra ? elapsed - startedAt < BUDGET.more : elapsed < BUDGET.varAt;
  }

  var SS = { BUDGET: BUDGET, VKINDS: VKINDS, addRemedy: addRemedy, remedyActs: remedyActs, doneRemedy: doneRemedy, reviewPlan: reviewPlan,
    credit: credit, variantAct: variantAct, sambungOpen: sambungOpen };
  root.SS = SS;
  if (typeof module !== 'undefined' && module.exports) module.exports = SS;
})(typeof window !== 'undefined' ? window : globalThis);
