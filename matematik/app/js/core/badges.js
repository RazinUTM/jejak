/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * badges: the Murid badges, as pure functions over the ladder state, with no DOM (the author's decision P18 of
 * 21 Dec 2026, option A of the B3 proposal). Thirteen badges for evidence of learning, each earned once with its date
 * and kept when a skill later falls back; no XP, and no badge for speed, number of items, daily streaks or ranking.
 * The rules read only the pack's cards, chapter skills and prerequisite checks, so the pack needs no new field; the
 * names are player strings (murid.js).
 *   asas        Asas sedia: every prerequisite check done, ready at once or after Baiki
 *   <card>.sec  Kad n Dikuasai: every skill of the card secured at least once (one badge per card)
 *   bab.sec     Bab Dikuasai: every chapter skill secured at least once
 *   <card>.mas  Kad n Mahir: every skill of the card mastered, all at the same time (one badge per card)
 *   bab.mas     Bab Mahir: every chapter skill mastered, all at the same time
 *   ingat       Ingat semula: a review passed (every item right on the first try, unhinted) on a later day than the
 *               day its skill was secured
 *   silap       Belajar dari silap: after a known misconception, the similar item that follows right on the first
 *               try, unhinted
 * The first five kinds are read from the progress record after every activity (sweep), with the date that record
 * gives; the last two are events the player reports when they happen (afterReview, afterItem). Earned badges are kept
 * in the same state object as the progress: state.badges[id] = 'YYYY-MM-DD'.
 */
(function (root) {
  'use strict';
  var CT = root.CT, JE = root.JE, LD = root.LD;
  var CH = CT.chapter, CARDS = CH.cards, CHAP = CH.skills.map(function (s) { return s.id; });
  var CHECKS = CT.prereq.checks.map(function (c) { return c.id; });

  /* the catalogue, grouped as in P18; n = the card's number, counted from 1 */
  var LIST = [{ id: 'asas', kind: 'asas' }]
    .concat(CARDS.map(function (c, i) { return { id: c.id + '.sec', kind: 'sec', cid: c.id, n: i + 1 }; }), [{ id: 'bab.sec', kind: 'sec', bab: true }])
    .concat(CARDS.map(function (c, i) { return { id: c.id + '.mas', kind: 'mas', cid: c.id, n: i + 1 }; }), [{ id: 'bab.mas', kind: 'mas', bab: true }])
    .concat([{ id: 'ingat', kind: 'ingat' }, { id: 'silap', kind: 'silap' }]);
  var BY = {};
  LIST.forEach(function (b, i) { b.i = i; BY[b.id] = b; });

  /* the order in which a pupil usually meets them, for "next": card k's Dikuasai at 10k, Asas sedia during the card
   * whose lessons check the last prerequisite, Belajar dari silap in the first sessions, Ingat semula after the first
   * card, then the Mahir badges and the chapter's two */
  var asasCard = CARDS.length - 1;
  (function () {
    var seen = {};
    for (var i = 0; i < CARDS.length; i++) {
      (CARDS[i].plans || []).forEach(function (p) { LD.planPrereqs(CARDS[i], p).forEach(function (x) { seen[x.pre] = true; }); });
      if (CHECKS.every(function (id) { return seen[id]; })) { asasCard = i; return; }
    }
  })();
  var NC = CARDS.length;
  LIST.forEach(function (b) {
    b.meet = b.kind === 'silap' ? 5 : b.kind === 'ingat' ? 15 : b.kind === 'asas' ? 10 * (asasCard + 1) - 5
      : b.kind === 'sec' ? (b.bab ? 10 * (NC + 1) : 10 * b.n) : (b.bab ? 10 * (2 * NC + 2) : 10 * (NC + 1 + b.n));
  });

  function got(state) { return (state.badges = state.badges || {}); }
  function skillsOf(b) { return b.bab ? CHAP : CT.cards[b.cid].skills; }
  function preDone(state, id) { var p = state.pre && state.pre[id]; return !!p && (p.ok === true || p.how === 'baiki'); }
  function latest(list) { return list.filter(Boolean).sort().pop() || null; }
  function notAfter(d, today) { return !d || !/^\d{4}-\d{2}-\d{2}$/.test(d) || JE.dayOf(d) > JE.dayOf(today) ? today : d; }

  /* progress towards a badge read from the record: {have, need}; null for the two event badges */
  function progress(state, id) {
    var b = BY[id]; if (!b) return null;
    if (b.kind === 'asas') return { have: CHECKS.filter(function (c) { return preDone(state, c); }).length, need: CHECKS.length };
    if (b.kind === 'sec' || b.kind === 'mas') {
      var list = skillsOf(b), key = b.kind === 'sec' ? 'secured' : 'mastered';
      return { have: list.filter(function (sid) { var s = state.skills[sid]; return !!(s && s[key]); }).length, need: list.length };
    }
    return null;
  }
  /* the day a record badge's rule became true, or null while it is not: the latest of the dates the record keeps (the
   * day each prerequisite was checked or repaired, each skill first secured, each skill's last clean review) */
  function metOn(state, b) {
    var pr = progress(state, b.id);
    if (!pr || pr.have < pr.need) return null;
    if (b.kind === 'asas') return latest(CHECKS.map(function (c) { return state.pre[c].d; }));
    if (b.kind === 'sec') return latest(skillsOf(b).map(function (sid) { return state.skills[sid].secured; }));
    return latest(skillsOf(b).map(function (sid) { var sc = state.skills[sid].sched; return sc && sc.lastPass; }));
  }
  /* every record badge whose rule is now true and that is not held yet; returns the new ids, in catalogue order */
  function sweep(state, today) {
    var g = got(state), out = [];
    LIST.forEach(function (b) {
      if (g[b.id] || b.kind === 'ingat' || b.kind === 'silap') return;
      var d = metOn(state, b);
      if (d) { g[b.id] = notAfter(d, today); out.push(b.id); }
    });
    return out;
  }
  /* a review is over (res = {c, n, result} of LD.recordReview): Ingat semula for a pass with every item right on the
   * first try and unhinted, on a later day than the day its skill was secured */
  function afterReview(state, sid, res, today) {
    var g = got(state), s = state.skills[sid], d0 = s && (s.securedOn || s.secured);
    if (g.ingat || !res || res.result !== 'pass' || !res.n || res.c !== res.n || !d0 || JE.dayOf(today) <= JE.dayOf(d0)) return [];
    g.ingat = today;
    return ['ingat'];
  }
  /* an item is over: Belajar dari silap when it is the similar item queued after a known misconception (act.isoMis)
   * and it is right on the first try, unhinted (the same credit as a review item) */
  function afterItem(state, act, out, today) {
    var g = got(state);
    if (g.silap || !act || !act.isoMis || !root.SS.credit(out)) return [];
    g.silap = today;
    return ['silap'];
  }

  function has(state, id) { return !!(state.badges && state.badges[id]); }
  function earned(state) { return LIST.filter(function (b) { return has(state, b.id); }).map(function (b) { return { id: b.id, d: state.badges[b.id] }; }); }
  /* the k badges to aim for next: the Dikuasai badge of the card the pupil is on (cid), then the others not held, in
   * the order a pupil usually meets them */
  function next(state, k, cid) {
    var first = cid && BY[cid + '.sec'] && !has(state, cid + '.sec') ? [cid + '.sec'] : [];
    return first.concat(LIST.filter(function (b) { return !has(state, b.id) && first.indexOf(b.id) < 0; })
      .sort(function (p, q) { return p.meet - q.meet; }).map(function (b) { return b.id; })).slice(0, k == null ? 2 : k);
  }

  var BG = { LIST: LIST, BY: BY, CHECKS: CHECKS, progress: progress, metOn: metOn, sweep: sweep, afterReview: afterReview, afterItem: afterItem,
    has: has, earned: earned, next: next };
  root.BG = BG;
  if (typeof module !== 'undefined' && module.exports) module.exports = BG;
})(typeof window !== 'undefined' ? window : globalThis);
