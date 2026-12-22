/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * ladder: the Murid (phone) learning rules, as pure functions over a plain state object, with no DOM.
 * The numbers come from the chapter pack (schema 0.4: ladder.fading, mastery, schedule); the rules from the design doc,
 * "Learning ladder and fading rules" and "Changes in v0.4", 14 Dec 2026:
 *   1. One worked example (R0), then faded examples (R1, backward fading), then Biasa (R2).
 *  1a. The first worked example of a skill takes the plainest numbers (pack ladder.first_example) and, where a lesson
 *      plan marks that example explain, its explanation prompt (pack explain; never scored).
 *   2. R1 -> R2 after 2 first-try correct, unhinted items in a row.
 *   3. R2 secures the skill for today after 3 first-try, unhinted answers in a row (5 for a choice-only skill).
 *      An item answered after a hint, on the retry or after the bottom-out step never counts, and breaks the run.
 *   4. Two missed items in a row bring a new worked example and one Mula item, then the same rung again.
 *   5. A secured skill goes on to one Gaya SPM K1 item (R3a) in the same session; its review schedule starts that day.
 *   6. Reviews at 2, 7, 21, 45 and 90 days from the day secured (gaps 2, 5, 14, 24, 45), then every 75 days.
 *      A review asks one R2 and one R3a item, first try only: 2 of 2 -> next offset; 1 of 2 -> the same gap again;
 *      0 of 2 -> back one offset, and the next review opens with one Mula item.
 *   7. A wrong review item is relearned in the session (its worked solution, then new items of the same family and
 *      rung until one is right, at most 3). After 3 the skill is no longer secured; one Mula item opens the next session.
 *   8. Mastered: 2 reviews on different days with every item right on the first try and unhinted, an R3a item among
 *      them. A failed review takes mastered away.
 * A "missed" item is one not solved by the end (wrong after the retry, so the full solution was shown).
 * Gaps are counted from the day of the review, so a late review shifts the rest of the timeline instead of
 * crowding the next reviews together (the same rule as JEJAK's engine.js).
 */
(function (root) {
  'use strict';
  var JE = root.JE, CT = root.CT;
  var pack = CT.chapter, P = CT.P, FAD = P.ladder.fading, SCH = P.schedule, M = P.mastery;
  var ORDER = ['R0', 'R1', 'R2', 'R3a'];

  function fresh() {
    return { v: 4, code: '', xpOn: false, xp: 0, pre: {}, cards: {}, skills: {}, sessions: [], cur: pack.cards[0].id, n: 0, remedy: [],
      log: { items: {}, rev: [], flags: 0 } };
  }
  function sk(state, id) {
    if (!state.skills[id]) state.skills[id] = { rung: 'R0', fade: 1, streak: 0, miss: 0, fam: 0, count: 0, seen: {}, did: {},
      sec: false, secured: null, mastered: false, spm: false, detour: [], sched: null, warm: false, asked: false, iso: null };
    return state.skills[id];
  }
  function cs(state, id) {
    if (!state.cards[id]) state.cards[id] = { teka: null, kenal: {}, teroka: {} };
    var c = state.cards[id]; if (typeof c.kenal !== 'object') c.kenal = {};
    return c;
  }
  function addDays(iso, n) { return JE.isoOf(JE.dayOf(iso) + n); }
  function gap(k) {
    var o = SCH.offsets_days;
    if (k < o.length) return o[k] - (k ? o[k - 1] : 0);
    return SCH.then_every_days;
  }

  /* the skill's families that have a rung, taken in turn; an isomorph after a bottom-out keeps the family */
  function famFor(state, sid, rung) {
    var s = sk(state, sid), list = CT.skills[sid].families.filter(function (f) { return CT.hasRung(f, rung); });
    if (!list.length) return null;
    if (s.iso && list.indexOf(s.iso) >= 0) return s.iso;
    return list[s.fam % list.length];
  }
  function hasRung(sid, rung) { return CT.skills[sid].families.some(function (f) { return CT.hasRung(f, rung); }); }
  function seedOf(state, sid, rung) {
    var s = sk(state, sid); s.count++;
    state.n = (state.n || 0) + 1;
    return state.code ? CT.seed(state.code, sid, rung, s.count) : CT.seed('m', Date.now().toString(36), state.n, sid, rung);
  }
  var KIND = { R0: 'contoh', R1: 'mula', R2: 'biasa', R3a: 'spm1', R3b: 'spm2' };
  function act(state, sid, rung, extra) {
    var fid = famFor(state, sid, rung); if (!fid) return null;
    var s = sk(state, sid);
    var a = { kind: KIND[rung], sid: sid, fid: fid, rung: rung, fade: rung === 'R1' ? Math.min(s.fade, Math.max(1, CT.blankCount(fid))) : 1, seed: seedOf(state, sid, rung) };
    /* rule 1a: the skill's first worked example has the plainest numbers, and its explanation prompt where a lesson
       plan marks the family's example explain; a new example after errors, in a review or in practice has neither */
    if (rung === 'R0' && !(extra && extra.mode) && !s.seen.R0) { a.simple = true; if (CT.r0Flags(fid).explain) a.explain = true; }
    return Object.assign(a, extra || {});
  }

  /* the next thing for one skill on its ladder, or null when it is secured and its Gaya SPM item is done */
  function skillStep(state, sid, today) {
    var s = sk(state, sid);
    if (s.sec) return s.spm ? act(state, sid, 'R3a', { mode: 'after' }) : null;
    if (today && s.rest === today) return null;            /* relearning ran out today: it starts again next session */
    if (s.detour.length) return act(state, sid, s.detour[0], { mode: 'detour' }) || (s.detour.shift(), skillStep(state, sid, today));
    if (s.rung === 'R0') return act(state, sid, 'R0');
    if (s.rung === 'R1') return act(state, sid, 'R1');
    if (s.rung === 'R2' && !s.asked && CT.wordProblem(sid)) {
      var fa = CT.skills[sid].families.filter(function (f) { return CT.canVariant('apa-diminta', f); })[0];
      if (fa) return { kind: 'apa', sid: sid, fid: fa, vkind: 'apa-diminta', seed: seedOf(state, sid, 'WA'), mode: 'before' };
    }
    return act(state, sid, s.rung);
  }
  function doneExtra(state, sid, what) { sk(state, sid).did[what] = true; if (what === 'apa') sk(state, sid).asked = true; }

  /* the outcome of one ladder item: out = {first, hint, solved, bottom, fid}; returns {promoted, secured, detour} */
  function record(state, sid, rung, out, today, mode) {
    var s = sk(state, sid), ev = {};
    s.seen[rung] = (s.seen[rung] || 0) + 1;
    if (out.bottom && out.fid) s.iso = out.fid; else { s.iso = null; s.fam++; }
    if (mode === 'after') { s.spm = false; return ev; }
    if (mode === 'detour') { if (s.detour[0] === rung) s.detour.shift(); return ev; }
    if (s.sec) return ev;                                   /* practice after securing moves nothing */
    if (rung === 'R0') { if (s.rung === 'R0') { s.rung = hasRung(sid, 'R1') ? 'R1' : 'R2'; s.fade = 1; s.streak = 0; s.miss = 0; } return ev; }
    if (rung !== s.rung) return ev;                         /* Latih practice of another rung moves nothing */
    if (rung === 'R1') s.fade++;
    var counted = !!(out.first && !out.hint && !out.bottom);
    if (out.solved) s.miss = 0; else s.miss++;
    if (counted) s.streak++; else s.streak = 0;
    var need = rung === 'R1' ? FAD.R1_to_R2.correct : rung === 'R2' ? CT.secure(sid).streak : Infinity;
    if (s.streak >= need) {
      s.streak = 0; s.miss = 0;
      if (rung === 'R1') { s.rung = 'R2'; ev.promoted = 'R2'; return ev; }
      secureSkill(state, sid, today); ev.secured = true; return ev;
    }
    if (s.miss >= FAD.after_errors.consecutive) {
      s.miss = 0; s.streak = 0;
      s.detour = rung === 'R2' && hasRung(sid, 'R1') ? ['R0', 'R1'] : ['R0'];
      ev.detour = true;
    }
    return ev;
  }
  function secureSkill(state, sid, today) {
    var s = sk(state, sid);
    s.sec = true; s.rung = 'R2'; s.detour = []; s.warm = false;
    if (!s.secured) s.secured = today;
    s.securedOn = today;
    s.spm = hasRung(sid, 'R3a');
    s.sched = { k: 0, due: addDays(today, gap(0)), passes: 0, lastPass: null, last: today };
  }

  /* ---- review ---- */
  function isDue(state, sid, today) {
    var s = state.skills[sid];
    return !!(s && s.sec && s.sched && JE.dayOf(s.sched.due) <= JE.dayOf(today) && CT.skills[sid]);
  }
  /* due skills, oldest first, at most max; a confusable skill that is secured joins its partner's set (practice only
   * when it is not due itself), placed next to it */
  function reviewSet(state, today, max) {
    max = max == null ? 4 : max;
    var due = Object.keys(state.skills).filter(function (sid) { return isDue(state, sid, today); })
      .sort(function (p, q) { return JE.dayOf(state.skills[p].sched.due) - JE.dayOf(state.skills[q].sched.due); });
    var out = [];
    due.forEach(function (sid) {
      if (out.length >= max || out.some(function (x) { return x.sid === sid; })) return;
      out.push({ sid: sid, due: true });
      (CT.skills[sid].confusable || []).forEach(function (c) {
        if (out.length >= max || out.some(function (x) { return x.sid === c; })) return;
        var cs2 = state.skills[c];
        if (cs2 && cs2.sec) out.push({ sid: c, due: isDue(state, c, today) });
      });
    });
    return out;
  }
  function dueSkills(state, today, max) { return reviewSet(state, today, max).filter(function (x) { return x.due; }).map(function (x) { return x.sid; }); }
  /* the review items of one skill: [one Mula warm-up after a failed review], one R2 and one R3a, first try only */
  function reviewItems(state, sid, due) {
    var s = sk(state, sid), out = [], mode = due ? 'review' : 'mixed';
    if (s.warm && hasRung(sid, 'R1') && due) out.push(act(state, sid, 'R1', { mode: 'warm' }));
    SCH.mix.forEach(function (rung) {
      var r = hasRung(sid, rung) ? rung : 'R2';
      var a = act(state, sid, r, { mode: mode }); s.fam++;
      if (a) out.push(a);
    });
    return out;
  }
  /* res = {c, n, clean}: c first-try unhinted right of n; clean when every item was so and an R3a was among them */
  function recordReview(state, sid, res, today) {
    var s = sk(state, sid), sc = s.sched;
    if (!sc) return null;
    var p = res.n ? res.c / res.n : 0, D = SCH.first_attempt_decides, out = { from: sc.k };
    if (p >= D.pass) {
      sc.k++; out.result = 'pass';
      if (res.clean && sc.lastPass !== today) { sc.passes++; sc.lastPass = today; }
      if (sc.passes >= M.mastered.reviews) s.mastered = true;
    } else if (p >= D.hold) out.result = 'hold';
    else { sc.k = Math.max(0, sc.k - 1); s.warm = true; s.mastered = false; sc.passes = 0; out.result = 'fail'; }
    if (out.result !== 'fail') s.warm = false;
    sc.due = addDays(today, gap(sc.k)); sc.last = today;
    out.to = sc.k; out.due = sc.due; out.mastered = s.mastered;
    state.log.rev.push({ s: sid, k: out.from, d: today, c: res.c, n: res.n, r: out.result });
    if (state.log.rev.length > 400) state.log.rev = state.log.rev.slice(-400);
    return out;
  }
  /* relearning ran out (3 new items, none right): the skill is no longer secured; one Mula item opens the next session */
  function unsecure(state, sid, today) {
    var s = sk(state, sid);
    s.sec = false; s.mastered = false; s.spm = false; s.rung = 'R2'; s.streak = 0; s.miss = 0; s.sched = null; s.warm = true; s.fell = (s.fell || 0) + 1;
    s.rest = today || null;
  }
  /* skills that fell back from a review: one Mula item at the start of the next session */
  function warmActs(state) {
    var out = [];
    Object.keys(state.skills).forEach(function (sid) {
      var s = state.skills[sid];
      if (s.warm && !s.sec && CT.skills[sid] && hasRung(sid, 'R1')) out.push(act(state, sid, 'R1', { mode: 'warm' }));
    });
    return out.filter(Boolean);
  }

  /* ---- a card's route, lesson by lesson, in the order of its Kelas plans:
   * Teka, then for each lesson: Semak Asas on its prerequisites, its Kenal screens and Explorer tasks, and the ladder of
   * each of its skills at the place where the plan teaches it. ---- */
  function planPrereqs(card, p) {
    var out = [];
    p.segments.forEach(function (sg) { sg.steps.forEach(function (st) {
      if (st.module !== 'semak-asas') return;
      (st.items || []).forEach(function (r) {
        var have = out.filter(function (x) { return x.pre === r.family; })[0];
        if (have) have.n += r.n || 1; else out.push({ pre: r.family, n: r.n || 1 });
      });
    }); });
    return out;
  }
  /* a prerequisite is pending until checked; one whose Baiki was skipped is asked again on a later day */
  function prePending(state, id, today) {
    var pr = state.pre[id];
    return !pr || (pr.how === 'skip' && !!today && pr.d !== today);
  }
  function cardStep(state, cid, today) {
    var card = CT.cards[cid], c = cs(state, cid);
    if (c.teka == null && card.hook) return { kind: 'teka', cid: cid };
    var plans = card.plans || [];
    for (var pi = 0; pi < plans.length; pi++) {
      var p = plans[pi];
      if (p.skills.every(function (sid) { return state.skills[sid] && state.skills[sid].sec && !state.skills[sid].spm; })) continue;
      var pend = planPrereqs(card, p).filter(function (x) { return prePending(state, x.pre, today); });
      if (pend.length) return { kind: 'semak', cid: cid, pre: pend[0].pre, n: Math.min(2, pend[0].n) };
      for (var si = 0; si < p.segments.length; si++) {
        var steps = p.segments[si].seg === 'ajar' ? p.segments[si].steps : [];
        for (var ki = 0; ki < steps.length; ki++) {
          var st = steps[ki], i;
          if (st.module === 'kenal') { for (i = 0; i < (st.screens || []).length; i++) if (!c.kenal[st.screens[i]]) return { kind: 'kenal', cid: cid, idx: st.screens[i] }; }
          else if (st.module === 'teroka') { for (i = 0; i < (st.tasks || []).length; i++) if (!c.teroka[st.tasks[i]]) return { kind: 'teroka', cid: cid, task: st.tasks[i] }; }
          else if (st.items) {
            for (i = 0; i < st.items.length; i++) {
              var sid = CT.fam2skill[st.items[i].family];
              if (sid && p.skills.indexOf(sid) >= 0) { var a = skillStep(state, sid, today); if (a) { a.cid = cid; return a; } }
            }
          }
        }
      }
      for (var j = 0; j < p.skills.length; j++) { var b = skillStep(state, p.skills[j], today); if (b) { b.cid = cid; return b; } }
    }
    return null;
  }
  function cardDone(state, cid) {
    return CT.cards[cid].skills.every(function (sid) { var s = state.skills[sid]; return s && s.sec && !s.spm; });
  }
  function currentCard(state) {
    for (var i = 0; i < pack.cards.length; i++) if (!cardDone(state, pack.cards[i].id)) return pack.cards[i].id;
    return null;
  }
  /* skills of earlier cards that fell back come first; then the chosen card, else the first card not done */
  function nextAct(state, today) {
    var back = Object.keys(state.skills).filter(function (sid) { var s = state.skills[sid]; return CT.skills[sid] && !CT.skills[sid].pre && s.fell && !s.sec; });
    for (var i = 0; i < back.length; i++) { var a = skillStep(state, back[i], today); if (a) { a.cid = CT.skills[back[i]].card; return a; } }
    /* the chosen card, else each card not done in turn (a card whose only open skill rests today is passed over) */
    var order = [];
    if (state.cur && CT.cards[state.cur] && !cardDone(state, state.cur)) order.push(state.cur);
    pack.cards.forEach(function (c) { if (order.indexOf(c.id) < 0 && !cardDone(state, c.id)) order.push(c.id); });
    for (var k = 0; k < order.length; k++) {
      var st = cardStep(state, order[k], today);
      if (st) { state.cur = order[k]; return st; }
    }
    return null;
  }
  function securedSkills(state) { return Object.keys(state.skills).filter(function (sid) { return state.skills[sid].sec && CT.skills[sid]; }); }
  function status(state, sid, today) {
    var s = state.skills[sid];
    if (!s || (!s.seen.R0 && !s.seen.R1 && !s.seen.R2 && !s.sec)) return 'new';
    if (s.mastered) return 'mastered';
    if (s.sec) return isDue(state, sid, today) ? 'due' : 'secured';
    return 'learning';
  }

  /* XP (optional, Murid only): first attempt only; hints cost nothing (pack hints.penalty) */
  function xpFor(rung, out) { return out && out.first ? ({ R1: 10, R2: 10, R3a: 15 }[rung] || 0) : 0; }

  var LD = { fresh: fresh, sk: sk, cs: cs, gap: gap, addDays: addDays, famFor: famFor, hasRung: hasRung, act: act, skillStep: skillStep,
    record: record, secureSkill: secureSkill, doneExtra: doneExtra, isDue: isDue, reviewSet: reviewSet, dueSkills: dueSkills,
    reviewItems: reviewItems, recordReview: recordReview, unsecure: unsecure, warmActs: warmActs, planPrereqs: planPrereqs,
    cardStep: cardStep, prePending: prePending, cardDone: cardDone, currentCard: currentCard, nextAct: nextAct, securedSkills: securedSkills, status: status,
    xpFor: xpFor, seedOf: seedOf, KIND: KIND, ORDER: ORDER };
  root.LD = LD;
  if (typeof module !== 'undefined' && module.exports) module.exports = LD;
})(typeof window !== 'undefined' ? window : globalThis);
