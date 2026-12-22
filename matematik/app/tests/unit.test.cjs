/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * unit tests for the players' shared core (content schema 0.4), in Node with no browser:
 *   1. every generated text renders (items, bottom-out steps, Cari Silap, Skrip Belum Lengkap, Apa Diminta); the
 *      bottom-out step does not show a sentence that states the whole answer
 *   2. the variants are well formed (one planted line and its reason, a missing last line, one right option)
 *   3. the ladder: R0 -> R1 -> R2, secured today after 3 (5 for choice-only skills), hints/retries/bottom-out never
 *      count, two misses bring a worked example and a Mula item, one R3a after securing
 *   4. reviews: offsets 2/7/21/45/90 then 75, pass/hold/fail, mastered after two clean reviews on different days,
 *      relearning cap, XP and review credit
 *   5. the Murid route: an always-right pupil secures all 13 skills and checks all 8 prerequisites; the review plan,
 *      the variant and the remedy queue
 *   6. a pupil who keeps missing still gets there
 *   7. Kelas plans: four segments 8/12/15/5 minutes, set-code determinism, the lesson's own skills, decision points,
 *      exit tickets of two, skills carried from the last exit ticket
 *   8. content v0.4.1: "Kenapa?" prompts (three reasons from pack.principles, one right; the plans' explain and simple
 *      flags reach the items; at most 2 a lesson), Paper 2 in parts (marks add up, partMarks), the exam layout
 *   9. figures: every point label of every family's graph, at the phone, projector and print sizes, sits inside the
 *      figure and clear of the other labels and the points (boxes from Inter's widths; tests/e2e.cjs measures the real
 *      text in Chrome)
 *  10. badges (P18): the 13 rules, earned once with the record's date and kept when a skill falls back, the order an
 *      always-right pupil meets them (Asas sedia only during card 3), and the "next" badges
 *  11. Cikgu and Tanya offline (D3-D9): the pictures shipped (webp, 360 px tall, the widths the markup states), the
 *      neutral list for Kelas, the stand-in for the missing male prayer pose; what Tanya may show for every skill and
 *      family (the card's notes, the family's rules and slips, terms), and typed questions in both languages
 * Usage: node tests/unit.test.cjs   (N=200 by default: seeds per family and rung for the rendering sweep)
 */
'use strict';
const path = require('path');
global.window = global;
const C = (p) => require(path.join(__dirname, '..', p));
C('content/lib/mathlib.js'); C('content/lib/familylib.js'); C('content/prereq/families.js'); C('content/t4-b01/families.js'); C('content/packs.js');
global.JE = C('js/lib/engine.js');
C('js/core/tex.js'); C('js/core/fig.js'); C('js/core/ui.js'); C('js/core/items.js'); C('js/core/ladder.js'); C('js/core/session.js'); C('js/core/lesson.js');
C('js/core/badges.js'); C('js/core/cikgu.js'); C('js/core/tanya.js');
const { F, TX, FG, CT, LD, SS, LS, JE, UI, BG, CK, TQ } = global;
const N = +process.env.N || 200;
let checks = 0, fails = 0;
const failKinds = {};
function ok(cond, msg) { checks++; if (!cond) { fails++; const k = msg.replace(/[\w.]+\/[uv]\d+(#\d+)?/g, '*').slice(0, 90); failKinds[k] = (failKinds[k] || 0) + 1; if (failKinds[k] <= 3) console.log('FAIL ' + msg); } return cond; }
function eq(a, b, msg) { return ok(JSON.stringify(a) === JSON.stringify(b), msg + ': got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b)); }
const CHAPTER = CT.chapter.skills.map((s) => s.id);

/* ---------- 1. every text renders: no TeX command left, no undefined, no NaN ---------- */
function stepTexts(list, out) { (list || []).forEach((s) => { out.push(s.say, s.goal, s.text); if (s.math) out.push('$' + s.math + '$'); if (s.blank) (s.blank.slots || []).forEach((x) => out.push(x.label)); }); }
function texts(it) {
  const out = [it.ask, it.title];
  stepTexts(it.steps, out);
  (it.options || []).forEach((o) => out.push(o.text));
  (it.hints || []).forEach((h) => out.push(h));
  (it.slots || []).forEach((s) => { out.push(s.label); (s.opts || []).forEach((o) => out.push(o.t)); });
  if (it.paper) it.paper.scheme.forEach((s) => { out.push(s.say); if (s.math) out.push('$' + s.math + '$'); });
  if (it.bottom) stepTexts(it.bottom.steps, out);
  if (it.rung === 'R2' || it.rung === 'R3a') out.push(CT.answerT(it));
  return out.filter(Boolean);
}
function vtexts(v) {
  const out = [v.ask, v.title, v.announce, v.prompt];
  stepTexts(v.steps, out); stepTexts(v.correct, out);
  if (v.solution) stepTexts([v.solution], out);
  if (v.missing) out.push(v.missing.goal);
  (v.options || []).forEach((o) => out.push(o.text));
  (v.reasons || []).forEach((id) => { const m = CT.mis[id]; if (m) out.push(m.name, m.feedback); });
  return out.filter(Boolean);
}
function renderOK(T, where) {
  ['ms', 'en'].forEach((lang) => {
    const s = typeof T === 'string' ? T : T[lang];
    const h = TX.rich(s);
    const visible = h.replace(/aria-label="[^"]*"/g, '').replace(/<[^>]+>/g, '');
    ok(!/\\[a-zA-Z]/.test(visible), where + ' [' + lang + '] leaves a TeX command: ' + visible.slice(0, 120));
    ok(!/undefined|NaN|Infinity/.test(h), where + ' [' + lang + '] has undefined/NaN');
  });
}
F.order.forEach((fid) => {
  const f = F.get(fid);
  f.rungs.forEach((rung) => {
    for (let k = 0; k < N; k++) {
      const it = CT.item(fid, rung, 'u' + k, rung === 'R1' ? 1 + (k % 3) : 1);
      texts(it).forEach((T, i) => renderOK(T, fid + '/' + rung + '/u' + k + '#' + i));
      if (it.figure) ok(/<svg/.test(FG.parabola(it.figure.a, it.figure.b, it.figure.c, {})), fid + ' figure draws');
    }
  });
});
['\\frac{3}{4}', 'x^{2} - 5x + 6 = 0', '(x - 2)(x + 3)', '\\sqrt{2}', 'x \\neq 0', 'a \\times b', 'x = \\square', '-3 + 4'].forEach((s) => {
  const h = TX.tex(s); ok(/role="math"/.test(h) && !/\\/.test(h.replace(/aria-label="[^"]*"/, '')), 'tex ' + s);
});
ok(/class="un"/.test(TX.tex('-3 + 4')) && /class="bin"/.test(TX.tex('-3 + 4')), 'unary and binary minus told apart');

/* the bottom-out step: the open last line shows its goal, else its rule sentence, else (when that sentence states the
   whole answer) the player's plain prompt (murid.js bottomLine) */
const guarded = {};
F.order.forEach((fid) => {
  if (F.get(fid).rungs.indexOf('R2') < 0) return;
  for (let k = 0; k < N; k++) {
    const it = CT.item(fid, 'R2', 'u' + k);
    ((it.bottom && it.bottom.steps) || []).filter((s) => s.open).forEach((s) => {
      if (!s.goal && CT.statesAll([s.say], s.blank.slots, s.blank.answer || {})) guarded[fid + ':' + s.id] = (guarded[fid + ':' + s.id] || 0) + 1;
    });
  }
});
eq(guarded, {}, 'no bottom-out last line states the whole answer (the player keeps its guard for later content)');
const SL2 = [{ k: 'x1', type: 'int' }, { k: 'x2', type: 'int' }], SL1 = [{ k: 'v', type: 'int' }];
ok(CT.leaks(['So the roots are $x = -5$ and $x = 2$.'], SL2, { x1: -5, x2: 2 }, false), 'leaks: roots stated in the step');
ok(!CT.leaks(['Substitute $x = -4$.'], SL1, { v: 4 }, false), 'leaks: a positive value is not found inside a negative one');
ok(CT.leaks(['The maximum value is $4$.'], SL1, { v: 4 }, false), 'leaks: a positive value on its own is found');
ok(!CT.leaks(['Set each factor equal to $0$.'], SL1, { v: 0 }, false) && CT.leaks(['Set each factor equal to $0$.'], SL1, { v: 0 }, true), 'leaks: 0 and 1 count only when strict');
ok(CT.statesAll(['So the roots are $x = -5$ and $x = 2$.'], SL2, { x1: -5, x2: 2 }) && !CT.statesAll(['The product is $-4$.'], [{ k: 'u', type: 'int' }, { k: 'v', type: 'int' }], { u: 1, v: -4 }), 'statesAll: every value, not one shared number');
ok(!CT.leaks(['Substitute $x = -1$: $(-1)^{2}$ is positive.'], SL1, { v: 2 }, false), 'leaks: a power is not an answer');
ok(CT.leaks(['It opens downwards: a maximum point.'], [{ k: 'tp', type: 'choice', opts: [{ k: 'max', t: { ms: 'maksimum', en: 'maximum' } }] }], { tp: 'max' }, false), 'leaks: a chosen option named in the text');

/* ---------- 2. variants ---------- */
const VN = Math.max(10, Math.round(N / 5)), vcount = { 'cari-silap': 0, 'skrip-belum-lengkap': 0, 'apa-diminta': 0 }, fixGuard = {};
F.order.forEach((fid) => SS.VKINDS.forEach((kind) => {
  if (!CT.canVariant(kind, fid)) return;
  for (let k = 0; k < VN; k++) {
    const v = CT.variant(kind, fid, 'v' + k), where = kind + ' ' + fid + '/v' + k;
    if (!ok(!!v, where + ' builds')) continue;
    vcount[kind]++;
    vtexts(v).forEach((T, i) => renderOK(T, where + '#' + i));
    if (kind === 'cari-silap') {
      const line = v.steps.findIndex((s) => s.id === v.answer.line), fix = v.correct.filter((s) => s.id === v.answer.line)[0];
      ok(line >= 0 && !!fix, where + ': the planted line is one of the shown lines');
      ok(v.reasons.indexOf(v.answer.reason) >= 0 && new Set(v.reasons).size === v.reasons.length && v.reasons.length >= 3, where + ': reasons hold the right one, no repeats');
      ok(v.reasons.every((id) => !!CT.mis[id]), where + ': every reason is a misconception of the pack');
      ok(fix && JSON.stringify([fix.say, fix.math, fix.text]) !== JSON.stringify([v.steps[line].say, v.steps[line].math, v.steps[line].text]), where + ': the planted line differs from the correct line');
      ok(v.carried.every((id) => v.steps.findIndex((s) => s.id === id) > line), where + ': carried lines come after the planted line');
      const fx = CT.fixOf(v);
      ok(fx.n >= line + 1 && (fx.id === v.answer.line || v.carried.indexOf(fx.id) >= 0), where + ': the line to rewrite is the planted line or a later carried line');
      ok(!!fx.step && fx.step.id === fx.id && fx.step.blank.slots.length > 0 && !!fx.correct && !!fx.prompt, where + ': the line to rewrite has slots, a correct version and a prompt');
      if (fx.prompt) renderOK(fx.prompt, where + ' fixPrompt');
      if (fx.step && !fx.step.goal && CT.statesAll([fx.step.say], fx.step.blank.slots, fx.step.blank.answer || {})) fixGuard[fid] = (fixGuard[fid] || 0) + 1;
    } else if (kind === 'skrip-belum-lengkap') {
      ok(v.steps.length >= 1 && !!v.solution && v.missing && v.missing.slots && v.missing.slots.length > 0, where + ': shown lines, a missing last line with slots');
      ok(!v.steps.some((s) => s.id === v.solution.id), where + ': the missing line is not among the shown lines');
    } else {
      eq(v.options.filter((o) => o.correct).length, 1, where + ': one right option');
      ok(new Set(v.options.map((o) => JSON.stringify(o.text))).size === v.options.length, where + ': options differ');
    }
  }
}));
ok(vcount['cari-silap'] > 0 && vcount['skrip-belum-lengkap'] > 0 && vcount['apa-diminta'] > 0, 'every variant kind has families (' + JSON.stringify(vcount) + ')');
eq(fixGuard, {}, 'no Cari Silap line to rewrite shows a sentence that states its answer before the attempt');
ok(CT.canVariant('cari-silap', 't4b01.f04b') && !CT.canVariant('skrip-belum-lengkap', 't4b01.f10'), 'f04b builds a Cari Silap; f10 has no Skrip Belum Lengkap (pack not_for)');
ok(F.order.filter((fid) => F.get(fid).rungs.indexOf('R3b') >= 0 && fid !== 't4b01.f10').every((fid) => CT.canVariant('skrip-belum-lengkap', fid)), 'every other Paper 2 family builds a Skrip Belum Lengkap');

/* ---------- 3. the ladder ---------- */
const T0 = '2026-12-14', day = (n) => JE.isoOf(JE.dayOf(T0) + n);
const pick = (fn) => CHAPTER.filter(fn)[0];
const FULL = pick((sid) => LD.hasRung(sid, 'R1') && LD.hasRung(sid, 'R3a') && CT.secure(sid).streak === 3);
const NOR1 = pick((sid) => !LD.hasRung(sid, 'R1'));
(function ladder() {
  ok(!!FULL && !!NOR1, 'skills with and without Mula found (' + FULL + ', ' + NOR1 + ')');
  eq([CT.secure('t4b01.s01').streak, CT.secure('t4b01.s13').streak], [5, 5], 'choice-only skills need 5 in a row');
  eq(CHAPTER.filter((sid) => CT.secure(sid).streak === 3).length, 11, 'the other 11 skills need 3 in a row');
  const S = LD.fresh(), sid = FULL, s = () => S.skills[sid];
  LD.record(S, sid, 'R0', {}, T0); eq(s().rung, 'R1', 'Contoh moves to Mula');
  LD.record(S, sid, 'R1', { first: true, solved: true }, T0); eq([s().rung, s().fade], ['R1', 2], 'one first-try Mula is not enough; the next blanks one more line');
  LD.record(S, sid, 'R1', { first: true, hint: true, solved: true }, T0); eq(s().streak, 0, 'a hinted Mula breaks the run');
  LD.record(S, sid, 'R1', { first: true, solved: true }, T0);
  let ev = LD.record(S, sid, 'R1', { first: true, solved: true }, T0); eq([s().rung, ev.promoted], ['R2', 'R2'], 'two first-try unhinted Mula move to Biasa');
  LD.record(S, sid, 'R2', { first: true, solved: true }, T0); LD.record(S, sid, 'R2', { first: true, solved: true }, T0);
  LD.record(S, sid, 'R2', { first: true, hint: true, solved: true }, T0); eq(s().streak, 0, 'a hinted Biasa breaks the run');
  LD.record(S, sid, 'R2', { first: true, solved: true }, T0); LD.record(S, sid, 'R2', { first: false, solved: true }, T0); eq(s().streak, 0, 'a retry breaks the run');
  LD.record(S, sid, 'R2', { first: true, solved: true, bottom: true, fid: s().iso || CT.skills[sid].families[0] }, T0); eq(s().streak, 0, 'a bottom-out item breaks the run');
  ok(!!s().iso, 'a bottom-out queues an isomorph of the same family');
  const isoFam = s().iso; const nxt = LD.skillStep(S, sid, T0); eq(nxt.fid, isoFam, 'the next item is that isomorph');
  LD.record(S, sid, 'R2', { first: true, solved: true }, T0); LD.record(S, sid, 'R2', { first: true, solved: true }, T0);
  ok(!s().sec, 'two in a row do not secure');
  ev = LD.record(S, sid, 'R2', { first: true, solved: true }, T0);
  eq([!!ev.secured, s().sec, s().secured, s().sched.due], [true, true, T0, day(2)], 'three in a row secure the skill today; first review in 2 days');
  const a = LD.skillStep(S, sid, T0); eq([a.rung, a.mode], ['R3a', 'after'], 'one Gaya SPM K1 item follows in the same session');
  LD.record(S, sid, 'R3a', { first: false, solved: false }, T0, 'after');
  eq(LD.skillStep(S, sid, T0), null, 'then the skill is done for today, right or wrong');
  const before = JSON.stringify(s().sched);
  LD.record(S, sid, 'R2', { first: false, solved: false }, T0); eq(JSON.stringify(s().sched), before, 'practice after securing does not touch the schedule');
  /* two misses in a row: a worked example and a Mula item, then Biasa again */
  const S2 = LD.fresh(); LD.sk(S2, sid).rung = 'R2';
  LD.record(S2, sid, 'R2', { first: false, solved: false }, T0);
  ev = LD.record(S2, sid, 'R2', { first: false, solved: false }, T0);
  eq([!!ev.detour, S2.skills[sid].detour], [true, ['R0', 'R1']], 'two missed items bring a worked example and one Mula item');
  let st = LD.skillStep(S2, sid, T0); eq([st.rung, st.mode], ['R0', 'detour'], 'detour starts with Contoh');
  LD.record(S2, sid, 'R0', {}, T0, 'detour'); st = LD.skillStep(S2, sid, T0); eq([st.rung, st.mode], ['R1', 'detour'], 'then one Mula');
  LD.record(S2, sid, 'R1', { first: true, solved: true }, T0, 'detour'); st = LD.skillStep(S2, sid, T0); eq([st.rung, st.mode || null], ['R2', null], 'then Biasa again');
  /* a skill with no Mula family goes R0 -> R2 */
  const S3 = LD.fresh(); LD.record(S3, NOR1, 'R0', {}, T0); eq(S3.skills[NOR1].rung, 'R2', 'no Mula: Contoh moves to Biasa');
  /* a choice-only skill needs 5 */
  const S4 = LD.fresh(); LD.sk(S4, 't4b01.s01').rung = 'R2';
  for (let i = 0; i < 4; i++) LD.record(S4, 't4b01.s01', 'R2', { first: true, solved: true }, T0);
  ok(!S4.skills['t4b01.s01'].sec, 'four in a row do not secure a choice-only skill');
  LD.record(S4, 't4b01.s01', 'R2', { first: true, solved: true }, T0); ok(S4.skills['t4b01.s01'].sec, 'five do');

  /* ---------- 4. reviews ---------- */
  eq([0, 1, 2, 3, 4, 5, 6].map(LD.gap), [2, 5, 14, 24, 45, 75, 75], 'gaps between reviews: offsets 2, 7, 21, 45, 90 days, then every 75');
  ok(!LD.isDue(S, sid, day(1)) && LD.isDue(S, sid, day(2)), 'due on day 2, not day 1');
  let items = LD.reviewItems(S, sid, true); eq(items.map((x) => x.rung + '/' + x.mode), ['R2/review', 'R3a/review'], 'a review asks one Biasa and one Gaya SPM item');
  let r = LD.recordReview(S, sid, { c: 2, n: 2, clean: true }, day(2)); eq([r.result, r.to, r.due, r.mastered], ['pass', 1, day(7), false], 'a clean pass moves to the next offset (day 7)');
  r = LD.recordReview(S, sid, { c: 1, n: 2, clean: false }, day(7)); eq([r.result, r.to, r.due], ['hold', 1, day(12)], '1 of 2 holds: the same gap again');
  r = LD.recordReview(S, sid, { c: 2, n: 2, clean: false }, day(12)); eq([r.result, r.to, r.mastered], ['pass', 2, false], 'a pass without R3a moves on but does not count to mastered');
  r = LD.recordReview(S, sid, { c: 2, n: 2, clean: true }, day(26)); eq([r.to, r.due, r.mastered], [3, day(50), true], 'two clean reviews on different days: mastered');
  eq(LD.status(S, sid, day(27)), 'mastered', 'status shows mastered');
  r = LD.recordReview(S, sid, { c: 0, n: 2, clean: false }, day(50)); eq([r.result, r.to, r.mastered, s().warm], ['fail', 2, false, true], 'a failed review goes back one offset and takes mastered away');
  items = LD.reviewItems(S, sid, true); eq(items.map((x) => x.rung + '/' + x.mode), ['R1/warm', 'R2/review', 'R3a/review'], 'the next review opens with one Mula item');
  const S5 = LD.fresh(); LD.secureSkill(S5, sid, T0);
  LD.recordReview(S5, sid, { c: 2, n: 2, clean: true }, day(2)); LD.recordReview(S5, sid, { c: 2, n: 2, clean: true }, day(2));
  ok(!S5.skills[sid].mastered, 'two clean reviews on the same day do not make mastered');
  /* relearning cap: no longer secured, rests today, one Mula item opens the next session */
  LD.unsecure(S, sid, day(51));
  eq([s().sec, s().rest, LD.skillStep(S, sid, day(51))], [false, day(51), null], 'after the relearning cap the skill is not secured and rests for the day');
  ok(LD.warmActs(S).some((x) => x.sid === sid && x.rung === 'R1'), 'one Mula item waits for the next session');
  eq(SS.reviewPlan(S, day(52))[0].sid, sid, 'the next session opens with it');
  ok(!!LD.skillStep(S, sid, day(52)), 'and the ladder carries on the next day');
  /* credit and XP */
  eq([SS.credit({ first: true }), SS.credit({ first: true, hint: true }), SS.credit({ first: true, bottom: true }), SS.credit({ first: false })], [1, 0, 0, 0], 'review credit: first try, unhinted, no bottom-out');
  eq([LD.xpFor('R2', { first: true }), LD.xpFor('R2', { first: true, hint: true }), LD.xpFor('R2', { first: false })], [10, 10, 0], 'XP on the first attempt only; hints cost nothing');
  eq(CT.P.hints.min_seconds_per_level, 5, 'hints open at most one level per 5 s');
})();

/* ---------- 5. the Murid route: a pupil who is always right ---------- */
(function route() {
  const S = LD.fresh(); S.code = 'UNIT'; let n = 0; const kinds = {};
  for (; n < 3000; n++) {
    const a = LD.nextAct(S, T0); if (!a) break;
    kinds[a.kind] = (kinds[a.kind] || 0) + 1;
    if (a.kind === 'teka') LD.cs(S, a.cid).teka = 0;
    else if (a.kind === 'semak') S.pre[a.pre] = { ok: true, d: T0, how: 'ok' };
    else if (a.kind === 'kenal') LD.cs(S, a.cid).kenal[a.idx] = true;
    else if (a.kind === 'teroka') LD.cs(S, a.cid).teroka[a.task] = 'ok';
    else if (a.kind === 'apa') { ok(!!CT.variant('apa-diminta', a.fid, a.seed), 'route Apa Diminta builds ' + a.fid); LD.doneExtra(S, a.sid, 'apa'); }
    else { ok(!!CT.item(a.fid, a.rung, a.seed, a.fade), 'route item builds ' + a.fid); LD.record(S, a.sid, a.rung, { first: true, solved: true }, T0, a.mode); }
  }
  const sec = LD.securedSkills(S).filter((sid) => !CT.skills[sid].pre);
  eq(sec.length, 13, 'all 13 chapter skills secured by the end of the route');
  eq(Object.keys(S.pre).length, CT.prereq.checks.length, 'every prerequisite checked on the way (' + CT.prereq.checks.length + ')');
  const kenal = CT.chapter.cards.reduce((t, c) => t + c.plans.reduce((u, p) => u + p.segments.reduce((v, g) => v + g.steps.reduce((w, st) => w + (st.module === 'kenal' ? st.screens.length : 0), 0), 0), 0), 0);
  const tasks = CT.chapter.cards.reduce((t, c) => t + c.plans.reduce((u, p) => u + p.segments.reduce((v, g) => v + g.steps.reduce((w, st) => w + (st.module === 'teroka' ? st.tasks.length : 0), 0), 0), 0), 0);
  eq([kinds.teka, kinds.kenal, kinds.teroka, kinds.spm1], [4, kenal, tasks, CHAPTER.filter((sid) => LD.hasRung(sid, 'R3a')).length], 'route: 4 hooks, every Kenal screen, every Explorer task, one Gaya SPM item per skill');
  ok(kinds.apa > 0, 'word-problem skills ask Apa Diminta before Biasa (' + kinds.apa + ')');
  ok(n < 500, 'route length ' + n);
  /* two days later: at most 4 skills, two first-try items each, a marker after each */
  const plan = SS.reviewPlan(S, day(2)), ends = plan.filter((a) => a.kind === 'rev-end').length;
  ok(ends >= 1 && ends <= 4, 'at most 4 skills reviewed: ' + ends);
  eq(plan.filter((a) => a.mode === 'review').length, ends * 2, 'two review items per due skill');
  ok(plan.findIndex((a) => a.rung === 'R3a') > plan.findIndex((a) => a.rung === 'R2'), 'mixed: all Biasa items, then all Gaya SPM items');
  const v = SS.variantAct(S); ok(!!v && !!CT.variant(v.vkind, v.fid, v.seed), 'a variant on a secured skill (' + (v && v.vkind) + ')');
  /* remedy queue */
  const rem = Object.keys(CT.mis).filter((id) => CT.mis[id].remedy && CT.mis[id].remedy.family && CT.fam2skill[CT.mis[id].remedy.family]).slice(0, 2);
  ok(rem.length === 2, 'misconceptions with a remedy item exist (' + rem.join(',') + ')');
  SS.addRemedy(S, [rem[0], rem[0], rem[1]]); eq(S.remedy.map((x) => x.mis), rem, 'remedies queued once each');
  eq(SS.reviewPlan(S, day(2))[0].remedy, rem[0], 'remedy items come first in the next review');
  SS.doneRemedy(S, rem[0]); eq(S.remedy.length, 1, 'a remedy leaves the queue once done');
})();

/* ---------- 6. a pupil who keeps missing drops back and sees worked solutions, never stuck ---------- */
(function struggling() {
  /* right with a probability that grows from 0.3 to 0.9 as the pupil practises (a seeded sequence) */
  let x = 12345; const rnd = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; };
  let withDetour = 0, maxItems = 0;
  for (let run = 0; run < 20; run++) {
    const S = LD.fresh(), sid = FULL; let detours = 0, k = 0, worked = 0;
    for (; k < 200 && !(S.skills[sid] && S.skills[sid].sec); k++) {
      const a = LD.skillStep(S, sid, T0);
      if (a.kind === 'apa') { LD.doneExtra(S, sid, 'apa'); continue; }
      if (a.rung === 'R0') worked++;
      const good = rnd() < Math.min(0.9, 0.3 + 0.03 * k);
      const ev = LD.record(S, sid, a.rung, a.rung === 'R0' ? {} : { first: good, solved: good }, T0, a.mode);
      if (ev.detour) detours++;
    }
    ok(S.skills[sid].sec, 'run ' + run + ': a pupil who starts weak still secures the skill (' + k + ' items, ' + detours + ' detours)');
    if (detours && worked >= 2) withDetour++;
    maxItems = Math.max(maxItems, k);
  }
  ok(withDetour >= 10, 'most weak starts drop back to a worked example on the way (' + withDetour + ' of 20 runs; longest ' + maxItems + ' items)');
  /* the stopping rule is strict on purpose: right exactly two times in three never makes three in a row */
  const S = LD.fresh(); LD.sk(S, FULL).rung = 'R2';
  for (let k = 0; k < 30; k++) LD.record(S, FULL, 'R2', { first: k % 3 !== 0, solved: k % 3 !== 0 }, T0);
  ok(!S.skills[FULL].sec, 'right two in three, never three in a row: not secured today');
})();

/* ---------- 7. Kelas plans ---------- */
const MODULES = ['semak-asas', 'campur', 'cari-silap', 'skrip-belum-lengkap', 'apa-diminta', 'teka', 'kenal', 'teroka', 'contoh', 'mula', 'engsel', 'biasa', 'pasukan', 'gaya-spm-k2', 'tiket-keluar'];
let lessons = 0;
CT.chapter.cards.forEach((card) => CT.lessons(card.id).forEach((n) => {
  lessons++;
  const pl = CT.plan(card.id, n), what = card.id + '/' + n;
  eq(pl.segments.map((g) => g.seg + ':' + g.from + '-' + g.to), ['ulang:0-8', 'ajar:8-20', 'latih:20-35', 'semak:35-40'], what + ' four segments, 8/12/15/5 minutes');
  ok(pl.skills.length >= 1 && pl.skills.every((sid) => card.skills.indexOf(sid) >= 0), what + ' teaches skills of its card');
  pl.segments.forEach((g, si) => g.steps.forEach((st, ki) => {
    ok(MODULES.indexOf(st.module) >= 0, what + ' module from the catalogue: ' + st.module);
    const a = CT.stepItems('TEST', card.id, n, si, ki, st), b = CT.stepItems('TEST', card.id, n, si, ki, st), c = CT.stepItems('OTHER', card.id, n, si, ki, st);
    eq(JSON.stringify(a) === JSON.stringify(b), true, what + ' ' + st.module + ': same code, same items');
    if (a.length && a.some((x) => x.rung !== 'R0')) ok(JSON.stringify(c.map((x) => x.P)) !== JSON.stringify(a.map((x) => x.P)), what + ' ' + st.module + ': another code, other items');
    if (st.module === 'tiket-keluar') eq(a.length, 2, what + ' exit ticket has two items');
    if (st.module === 'engsel') eq(a.map((x) => x.rung + x.options.length), ['R3a4'], what + ' one hinge question with four options');
    if (st.module === 'pasukan') ok(a.length >= 3 && a.every((x) => x.rung === 'R3a' && x.options.length === 4), what + ' team round: A-D items');
    if (st.module === 'semak-asas') ok(a.every((x) => !!CT.checks[x.family]), what + ' Semak Asas asks prerequisite checks');
    if (g.seg !== 'ulang') a.forEach((x) => { const sid = CT.fam2skill[x.family]; ok(pl.skills.indexOf(sid) >= 0, what + ' ' + st.module + ' keeps to the lesson\'s own skills: ' + x.family); });
  }));
  const segs = LS.build(card.id, n, 'TEST', []), all = [].concat(...segs.map((g) => g.sc));
  eq(JSON.stringify(LS.build(card.id, n, 'TEST', [])) === JSON.stringify(segs), true, what + ' the same screens for the same code');
  const mods = [].concat(...pl.segments.map((g) => g.steps.map((st) => st.module)));
  [['semak-asas', 'd1'], ['engsel', 'd2'], ['biasa', 'd3'], ['tiket-keluar', 'd4']].forEach(([m, d]) => eq(all.some((s) => s.type === 'dec' && s.d === d), mods.indexOf(m) >= 0, what + ' decision ' + d + ' after ' + m));
  eq(all.filter((s) => s.second).length, all.filter((s) => s.mod === 'semak-asas' && !s.second).length, what + ' every Semak Asas item has a second attempt');
}));
eq(lessons, 6, 'six Kelas lessons (k3 and k4 split in two)');
(function carry() {
  const store = { carry: { 't4b01.s01': { from: 't4b01.k1/1', d: T0 } } };
  eq(LS.carried(store, 't4b01.k2', 1), ['t4b01.s01'], 'a skill carried from the k1 exit ticket goes into the next lesson\'s Ulang');
  eq(LS.carried(store, 't4b01.k1', 1), [], 'not into the lesson it came from');
  const sc = LS.build('t4b01.k2', 1, 'TEST', LS.carried(store, 't4b01.k2', 1))[0].sc;
  ok(sc.some((s) => s.mod === 'carry' && s.carry === 't4b01.s01' && s.it.rung === 'R2'), 'Ulang shows one Biasa item of the carried skill');
})();

/* ---------- 8. content v0.4.1: explanation prompts, simple first examples, Paper 2 in parts, exam layout ---------- */
(function v041() {
  const a = CT.item('t4b01.f02', 'R0', 'x', { simple: true, explain: true }), b = CT.item('t4b01.f02', 'R2', 'x', { simple: true, explain: true });
  ok(a.simple === true && !!a.explain && a.explain.options.length === 3, 'CT.item passes simple and explain to a worked example');
  ok(!b.simple && !b.explain, 'simple and explain apply to worked examples only');
  eq(CT.item('t4b01.f06a', 'R1', 'x', 2).steps.map((s) => s.open), CT.item('t4b01.f06a', 'R1', 'x', { fade: 2 }).steps.map((s) => s.open), 'a number passed to CT.item is still the fade');
  F.order.forEach((fid) => {
    const f = F.get(fid);
    if (f.rungs.indexOf('R0') >= 0) for (let k = 0; k < N / 4; k++) {
      const it = CT.item(fid, 'R0', 'w' + k, { explain: true });
      if (!it.explain) continue;
      const ex = it.explain, st = it.steps.filter((x) => x.id === ex.step)[0];
      ok(ex.options.length === 3 && ex.options.filter((o) => o.correct).length === 1 && ex.options.every((o) => !!CT.principle(o.rule)), fid + '/w' + k + ' "Kenapa?": three reasons from pack.principles, one right');
      ok(new Set(ex.options.map((o) => o.rule)).size === 3, fid + '/w' + k + ' "Kenapa?": three different reasons');
      ok(!!st && !!st.math, fid + '/w' + k + ' the step asked about shows maths');
      ok(CT.whyRight(ex) === ex.options.filter((o) => o.correct)[0], fid + ' whyRight gives the right reason');
      ex.options.forEach((o, i) => { renderOK(CT.principle(o.rule).rule, fid + ' reason ' + i); (o.mis || []).forEach((m) => ok(!!CT.mis[m], fid + ' a foil names a known misconception: ' + m)); });
    }
    if (f.rungs.indexOf('R2') >= 0) for (let k = 0; k < N / 4; k++) {
      const it = CT.item(fid, 'R2', 'w' + k), bx = it.bottom.explain;
      if (!bx) continue;
      const bo = it.bottom.steps.filter((x) => x.open)[0];
      ok(!!bo && bo.id === bx.step && !!bo.math, fid + '/w' + k + ' the bottom-out prompt asks about the open last line, which has maths');
    }
    if (f.rungs.indexOf('R3a') >= 0) eq(CT.item(fid, 'R3a', 'e').exam, { paper: 1 }, fid + ' Gaya SPM K1 item carries the exam layout');
  });
  /* the plans: the flags reach the items; at most 2 prompts a lesson; the first worked example of each skill is simple */
  let prompts = 0;
  CT.chapter.cards.forEach((card) => CT.lessons(card.id).forEach((n) => {
    const pl = CT.plan(card.id, n), what = card.id + '/' + n, first = {};
    let ex = 0;
    pl.segments.forEach((g, si) => g.steps.forEach((st, ki) => {
      if (st.module !== 'contoh') return;
      const its = CT.stepItems('TEST', card.id, n, si, ki, st);
      let off = 0;
      st.items.forEach((r) => {
        for (let k = 0; k < (r.n || 1); k++, off++) {
          const it = its[off];
          eq(!!it.simple, !!r.simple && k === 0, what + ' ' + r.family + ': the plan\'s simple flag reaches the item');
          if (r.explain && k === 0) ok(!!it.explain, what + ' ' + r.family + ': the plan\'s explain flag gives a prompt');
          if (it.explain) ex++;
          const sid = CT.fam2skill[r.family]; if (!(sid in first)) first[sid] = !!it.simple;
          ok(CT.r0Flags(r.family).simple === true || !r.simple, what + ' r0Flags sees the plan flag');
        }
      });
    }));
    ok(ex >= 1 && ex <= 2, what + ': one or two "Kenapa?" prompts in the lesson (' + ex + ')');
    ok(Object.keys(first).every((sid) => first[sid]), what + ': the first worked example of each skill is simple');
    prompts += ex;
  }));
  ok(prompts >= 10, 'prompts across the six lessons (' + prompts + ')');
  /* simple: the plainest of 40 draws, so never more complex than the usual item with the same seed */
  ['t4b01.f02', 't4b01.f06a', 't4b01.f12a', 't4b01.f10'].forEach((fid) => {
    let worse = 0;
    const f = F.get(fid);
    for (let k = 0; k < N / 4; k++) {
      const s1 = CT.item(fid, 'R0', 's' + k, { simple: true }), s0 = CT.item(fid, 'R0', 's' + k);
      if (f.simpleOk) ok(f.simpleOk(s1.P), fid + '/s' + k + ' a simple example is of the family\'s plainest kind');
      if ((!f.simpleOk || f.simpleOk(s0.P)) && F.complexity(f, s1.P, 'R0') > F.complexity(f, s0.P, 'R0')) worse++;   /* compared with a usual item of the same kind */
    }
    ok(worse <= N / 40, fid + ' a simple example is seldom more complex than a usual one of the same kind (' + worse + ')');
  });
  /* Paper 2 in parts: marks add up, a part answered right gets all its marks, a wrong one only its right check lines
     and the other marked lines are for the pupil to claim */
  const multi = CT.P.ladder.paper2.multi_part;
  F.order.filter((fid) => F.get(fid).rungs.indexOf('R3b') >= 0).forEach((fid) => {
    for (let k = 0; k < N / 4; k++) {
      const it = CT.item(fid, 'R3b', 'p' + k), what = fid + '/p' + k;
      eq(it.exam.paper === 2 && it.exam.marks.ms === '[' + it.paper.marks + ' markah]' && /^\[\d+ marks?\]$/.test(it.exam.marks.en), true, what + ' Gaya SPM K2 marks in both languages');
      eq(!!(it.parts && it.parts.length), multi.indexOf(fid) >= 0, what + ' in parts exactly when the pack lists the family');
      if (!it.parts) continue;
      eq(it.parts.reduce((x, q) => x + q.marks, 0), it.paper.marks, what + ' part marks add up to the item\'s');
      eq([].concat(...it.parts.map((q) => q.steps)).sort(), it.steps.map((x) => x.id).sort(), what + ' parts cover the steps exactly once');
      it.parts.forEach((q, i) => {
        const byId = {}; it.steps.forEach((x) => { byId[x.id] = x; });
        if (i < it.parts.length - 1 && !q.show) ok(!!q.confirm, what + ' (' + q.id + ') shows its result before the next part');
        if (q.paperOnly) { eq(q.slots, null, what + ' (' + q.id + ') on paper has no slots'); return; }
        const all = {}; q.check.forEach((id) => { all[id] = true; });
        eq(CT.partMarks(it, q, all), { auto: q.marks, claim: [] }, what + ' (' + q.id + ') right: all its marks');
        const none = CT.partMarks(it, q, {}), claim = q.steps.filter((id) => byId[id].mark && q.check.indexOf(id) < 0);
        eq(none, { auto: 0, claim: claim }, what + ' (' + q.id + ') wrong: no marks, the other marked lines to claim');
        ok(none.auto + claim.reduce((x, id) => x + CT.stepMarks(byId[id]), 0) <= q.marks, what + ' (' + q.id + ') claims never exceed the part\'s marks');
        if (q.confirm) renderOK(q.confirm, what + ' confirm');
        renderOK(q.ask, what + ' ask'); renderOK(q.marksText, what + ' marks');
      });
      renderOK(it.stem, what + ' stem');
    }
  });
  /* the exam layout helper: Malay, then the English beneath; a formula that reads the same is shown once */
  const bi = UI.RB({ ms: 'Cari $x$.', en: 'Find $x$.' }), one = UI.RB({ ms: '$x = 2$', en: '$x = 2$' }), mk = UI.marksB({ ms: '[2 markah]', en: '[2 marks]' });
  ok(bi.indexOf('bi-ms') >= 0 && bi.indexOf('bi-en') > bi.indexOf('bi-ms') && /lang="en"/.test(bi), 'exam layout: Malay first, the English beneath');
  ok(one.indexOf('bi-en') < 0, 'exam layout: text that reads the same in both languages is shown once');
  ok(mk.indexOf('[2 markah]') >= 0 && mk.indexOf('[2 marks]') > mk.indexOf('[2 markah]'), 'exam layout: marks in both languages');
})();

/* ---------- 9. figures: point labels inside the figure, clear of each other and of the points ---------- */
(function figures() {
  const sizes = [['phone', 320, 240, 12.5], ['projector', 420, 300, 15], ['print', 260, 182, 12.5]];
  const hit = (p, q) => p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1;
  let n = 0;
  F.order.forEach((fid) => {
    const f = F.get(fid); if (!f.figure) return;
    ['R0', 'R1', 'R2', 'R3a', 'R3b'].forEach((rung) => {
      if (!CT.hasRung(fid, rung)) return;
      for (let k = 0; k < N; k++) {
        const it = CT.item(fid, rung, 'g' + k), g = it.figure;
        if (!g || g.type !== 'parabola') continue;
        sizes.forEach(([nm, w, h, fs]) => {
          const svg = FG.parabola(g.a, g.b, g.c, { w, h, labels: true, fs }), what = fid + '/' + rung + '#' + k + ' ' + nm, labs = [], dots = [];
          let m; const rt = /<text class="fg-lab" x="([-\d.]+)" y="([-\d.]+)"(?: text-anchor="(\w+)")?>([^<]*)<\/text>/g;
          while ((m = rt.exec(svg))) {
            const x = +m[1], y = +m[2], tw = FG.textW(m[4], fs), x0 = m[3] === 'end' ? x - tw : m[3] === 'middle' ? x - tw / 2 : x;
            labs.push({ s: m[4], x0: x0, x1: x0 + tw, y0: y - 0.8 * fs, y1: y + 0.22 * fs });
          }
          const rd = /<circle class="fg-dot [^"]*" cx="([-\d.]+)" cy="([-\d.]+)"/g;
          while ((m = rd.exec(svg))) dots.push({ x0: +m[1] - 4.5, x1: +m[1] + 4.5, y0: +m[2] - 4.5, y1: +m[2] + 4.5 });
          eq(labs.length, dots.length, what + ' one label per point');
          labs.forEach((L, i) => {
            ok(L.x0 >= 0 && L.x1 <= w && L.y0 >= 0 && L.y1 <= h, what + ' label ' + L.s + ' inside the figure');
            ok(!labs.slice(i + 1).some((M) => hit(L, M)), what + ' label ' + L.s + ' clear of the other labels');
            ok(!dots.some((d) => hit(L, d)), what + ' label ' + L.s + ' clear of the points');
          });
          n++;
        });
      }
    });
  });
  ok(n > 1000, 'figures: ' + n + ' graphs checked');
})();

/* ---------- 10. badges (P18) ---------- */
(function badges() {
  const ids = BG.LIST.map((b) => b.id), kinds = BG.LIST.reduce((m, b) => { m[b.kind] = (m[b.kind] || 0) + 1; return m; }, {});
  eq([ids.length, new Set(ids).size], [13, 13], 'thirteen badges, each id once');
  eq(kinds, { asas: 1, sec: 5, mas: 5, ingat: 1, silap: 1 }, 'Asas sedia, 4 cards and the chapter Dikuasai and Mahir, Ingat semula, Belajar dari silap');
  eq(BG.CHECKS.length, CT.prereq.checks.length, 'Asas sedia asks for every prerequisite check (' + BG.CHECKS.length + ')');
  const planned = new Set(); CT.chapter.cards.forEach((c) => c.plans.forEach((p) => LD.planPrereqs(c, p).forEach((x) => planned.add(x.pre))));
  ok(BG.CHECKS.every((id) => planned.has(id)), 'every prerequisite check is in some lesson, so Asas sedia can be earned');
  const k = CT.chapter.cards.map((c) => c.id), sec = (i) => k[i] + '.sec', mas = (i) => k[i] + '.mas';

  /* an always-right pupil on one day: the order the badges come in */
  const S = LD.fresh(); S.code = 'UNIT'; const order = []; let atAsas = null;
  for (let n = 0; n < 3000; n++) {
    const a = LD.nextAct(S, T0); if (!a) break;
    if (a.kind === 'teka') LD.cs(S, a.cid).teka = 0;
    else if (a.kind === 'semak') S.pre[a.pre] = { ok: true, d: T0 };
    else if (a.kind === 'kenal') LD.cs(S, a.cid).kenal[a.idx] = true;
    else if (a.kind === 'teroka') LD.cs(S, a.cid).teroka[a.task] = 'ok';
    else if (a.kind === 'apa') LD.doneExtra(S, a.sid, 'apa');
    else LD.record(S, a.sid, a.rung, { first: true, solved: true }, T0, a.mode);
    BG.sweep(S, T0).forEach((id) => { order.push(id); if (id === 'asas') atAsas = { card: S.cur, held: Object.keys(S.badges) }; });
  }
  eq(order, [sec(0), sec(1), 'asas', sec(2), sec(3), 'bab.sec'], 'always right on one day: Kad 1, Kad 2, Asas sedia, Kad 3, Kad 4, then Bab 1 Dikuasai');
  eq(atAsas && atAsas.card, k[2], 'Asas sedia comes during card 3 (its second lesson checks the last two prerequisites), not as an early win');
  ok(Object.keys(S.badges).every((id) => S.badges[id] === T0), 'each badge carries the day it was earned');
  eq(BG.sweep(S, T0), [], 'a second sweep gives nothing new');

  /* Dikuasai: every skill of the card at least once; kept when a skill falls back */
  const S1 = LD.fresh(), c1 = CT.cards[k[0]].skills;
  LD.secureSkill(S1, c1[0], T0); eq(BG.sweep(S1, T0), [], 'one of two card-1 skills: no badge'); eq(BG.progress(S1, sec(0)), { have: 1, need: 2 }, 'progress 1 of 2');
  eq(BG.next(S1, 2, k[0]), [sec(0), 'silap'], '"next": the badge of the card being learnt, then the one a pupil usually meets first');
  eq(BG.next(S1, 2, k[2]), [sec(2), 'silap'], '"next" follows the card the pupil picked');
  LD.secureSkill(S1, c1[1], day(3)); eq([BG.sweep(S1, day(3)), S1.badges[sec(0)]], [[sec(0)], day(3)], 'both secured: Kad 1 Dikuasai, dated the day the last one was secured');
  LD.unsecure(S1, c1[0], day(9)); eq([BG.sweep(S1, day(9)), S1.badges[sec(0)]], [[], day(3)], 'a skill that falls back keeps the badge and its date');
  LD.unsecure(S1, c1[1], day(9)); LD.secureSkill(S1, c1[1], day(10)); eq(S1.badges[sec(0)], day(3), 'securing again changes nothing');

  /* Mahir: every skill of the card mastered at the same time */
  const S2 = LD.fresh(); c1.forEach((sid) => LD.secureSkill(S2, sid, T0)); eq(BG.sweep(S2, T0), [sec(0)], 'card 1 secured: Kad 1 Dikuasai only');
  const clean = (sid, d) => LD.recordReview(S2, sid, { c: 2, n: 2, clean: true }, d);
  clean(c1[0], day(2)); clean(c1[0], day(7)); ok(S2.skills[c1[0]].mastered, 'skill A mastered');
  LD.recordReview(S2, c1[0], { c: 0, n: 2, clean: false }, day(21)); ok(!S2.skills[c1[0]].mastered, 'then a failed review takes it away');
  clean(c1[1], day(2)); clean(c1[1], day(8)); eq(BG.sweep(S2, day(8)), [], 'B mastered after A lost it: not at the same time, no Kad 1 Mahir');
  eq(BG.progress(S2, mas(0)), { have: 1, need: 2 }, 'Mahir progress counts skills mastered now');
  clean(c1[0], day(25)); clean(c1[0], day(30)); eq([BG.sweep(S2, day(30)), S2.badges[mas(0)]], [[mas(0)], day(30)], 'both mastered: Kad 1 Mahir, dated the last clean review');
  LD.recordReview(S2, c1[1], { c: 0, n: 2, clean: false }, day(40)); eq([BG.has(S2, mas(0)), BG.sweep(S2, day(40))], [true, []], 'losing Mahir later keeps the badge');
  ok(!BG.has(S2, 'bab.mas') && !BG.has(S2, 'bab.sec'), 'the chapter badges wait for all 13 skills');

  /* Asas sedia: ready at once or after Baiki; a skipped Baiki is not done */
  const S3 = LD.fresh(); BG.CHECKS.forEach((id, i) => { S3.pre[id] = i === 7 ? { ok: false, d: day(1), how: 'skip' } : { ok: true, d: day(i % 3) }; });
  eq([BG.sweep(S3, day(4)), BG.progress(S3, 'asas')], [[], { have: 7, need: 8 }], 'seven ready and one Baiki skipped: not yet');
  S3.pre[BG.CHECKS[7]] = { ok: false, d: day(4), how: 'baiki' }; eq([BG.sweep(S3, day(4)), S3.badges.asas], [['asas'], day(4)], 'the last one repaired with Baiki: Asas sedia');

  /* Ingat semula: a passed review, every item right first try, on a later day than secured */
  const S4 = LD.fresh(), sid = FULL; LD.secureSkill(S4, sid, T0);
  eq(BG.afterReview(S4, sid, { c: 2, n: 2, result: 'pass' }, T0), [], 'not on the day the skill was secured');
  eq(BG.afterReview(S4, sid, { c: 1, n: 2, result: 'hold' }, day(2)), [], 'not for 1 of 2');
  eq(BG.afterReview(S4, sid, { c: 0, n: 2, result: 'fail' }, day(2)), [], 'not for a failed review');
  eq(BG.afterReview(S4, sid, { c: 0, n: 0, result: 'pass' }, day(2)), [], 'not for a review with no item');
  eq([BG.afterReview(S4, sid, { c: 2, n: 2, result: 'pass' }, day(2)), S4.badges.ingat], [['ingat'], day(2)], '2 of 2 on day 2: Ingat semula');
  eq([BG.afterReview(S4, sid, { c: 2, n: 2, result: 'pass' }, day(7)), S4.badges.ingat], [[], day(2)], 'earned once; the date stays');
  eq(BG.sweep(S4, day(7)), [], 'the sweep never gives an event badge');

  /* Belajar dari silap: only the similar item queued after a known misconception, right first try and unhinted */
  const S5 = LD.fresh(), iso = { kind: 'biasa', sid: FULL, rung: 'R2', iso: true, isoMis: true };
  eq(BG.afterItem(S5, Object.assign({}, iso, { isoMis: false }), { first: true }, T0), [], 'not an ordinary item');
  eq(BG.afterItem(S5, iso, { first: true, hint: true }, T0), [], 'not after a hint');
  eq(BG.afterItem(S5, iso, { first: false }, T0), [], 'not on the retry');
  eq(BG.afterItem(S5, iso, { first: true, bottom: true }, T0), [], 'not after the bottom-out step');
  eq([BG.afterItem(S5, iso, { first: true }, day(1)), S5.badges.silap], [['silap'], day(1)], 'right first try, unhinted: Belajar dari silap');
  eq(BG.afterItem(S5, iso, { first: true }, day(2)), [], 'earned once');

  /* dates and "next" */
  const S6 = LD.fresh(); c1.forEach((x) => LD.secureSkill(S6, x, day(5)));
  eq(BG.sweep(S6, day(4)) && S6.badges[sec(0)], day(4), 'a record date after today (a clock moved back) is stored as today');
  eq(BG.next(LD.fresh(), 2, k[0]), [sec(0), 'silap'], 'a new pupil sees Kad 1 Dikuasai and Belajar dari silap as the next badges');
  eq(BG.next(S, 2, null), ['silap', 'ingat'], 'every card secured, none left to learn: the two event badges come next');
  S.badges.silap = T0; S.badges.ingat = T0; eq(BG.next(S, 2, null), [mas(0), mas(1)], 'then the Mahir badges, card by card'); delete S.badges.silap; delete S.badges.ingat;
  ok(BG.next(S, 13).every((id) => !BG.has(S, id)) && BG.next(S, 13).length === 13 - Object.keys(S.badges).length, '"next" lists only badges not held');
})();

/* ---------- 11. Cikgu and Tanya Cikgu offline (D3-D9) ---------- */
(function () {
  const fs = require('fs');
  /* the size a webp file states: VP8X canvas, VP8 (lossy) frame or VP8L (lossless) header */
  function webpSize(b) {
    if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null;
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === 'VP8L') { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)]; }
    return null;
  }
  const files = CK.files();
  eq(files.length, 15, 'Cikgu: 8 female and 7 male poses shipped');
  files.forEach((f) => {
    const abs = path.join(__dirname, '..', f), b = fs.existsSync(abs) ? fs.readFileSync(abs) : null, sz = b && webpSize(b);
    const m = /cikgu-(l-)?(\w+)\.webp$/.exec(f), set = m[1] ? 'l' : 'p', html = CK.img(m[2], set);
    ok(!!sz && sz[1] === 360 && html.indexOf('width="' + sz[0] + '" height="360"') >= 0, f + ': a webp 360 px tall whose width the markup states (' + JSON.stringify(sz) + ')');
    ok(b && b.length < 40000, f + ': under 40 KB (' + (b && b.length) + ')');
  });
  ok(!CK.has('doa', 'l') && CK.pose('doa', 'l', 'tepuk') === 'tepuk' && CK.pose('doa', 'p', 'tepuk') === 'doa', 'the male set has no prayer pose; the caller\'s stand-in is used');
  ok(['baca', 'kad'].every((x) => !CK.has(x, 'p') && !CK.has(x, 'l')), 'the book and card poses (History book, crescent card, Sejarah whiteboard) are not shipped');
  eq(CK.set('x'), 'p', 'an unknown choice falls back to Cikgu perempuan (D3)');
  ok(CK.NEUTRAL.every((x) => CK.has(x, 'p') && CK.has(x, 'l')) && CK.NEUTRAL.indexOf('doa') < 0 && CK.NEUTRAL.indexOf('phone') < 0, 'Kelas poses (D9): in both sets, never the prayer pose');
  ok(/ alt="" /.test(CK.img('satu', 'p')) && /aria-hidden="true"/.test(CK.face('satu', 'p')), 'the pictures are decorative: empty alt, faces hidden from screen readers');
  ok(CK.img('doa', 'l').indexOf('cikgu-l-satu.webp') >= 0, 'a pose the set lacks never asks for a missing file');
  /* Tanya: what it may show */
  const ix = TQ.index(), by = (k) => ix.filter((e) => e.kind === k).length;
  const nNotes = CT.chapter.cards.reduce((a, c) => a + CT.cards[c.id].kenal.length, 0);
  ok(by('note') === nNotes && by('rule') === CT.chapter.principles.length && by('slip') === Object.keys(CT.mis).length && by('word') === CT.chapter.glossary.length,
    'Tanya index: every note, rule, slip and term (' + [by('note'), by('rule'), by('slip'), by('word')].join('/') + ')');
  Object.keys(CT.skills).forEach((sid) => {
    const sk = CT.skills[sid];
    sk.families.forEach((fid) => {
      const c = TQ.context(sid, fid), ch = TQ.chips(c), fm = F.familyMis(fid).filter((id) => CT.mis[id]);
      ok(c.notes.every((e) => e.cid === sk.card) && c.notes.length === (sk.card ? CT.cards[sk.card].kenal.length : 0), fid + ': the notes of its own card only');
      ok(c.rules.every((e) => e.fids.indexOf(fid) >= 0) && c.rules.length === CT.chapter.principles.filter((x) => x.used_by.indexOf(fid) >= 0).length, fid + ': the rules the family uses');
      eq(c.slips.map((e) => e.id).sort(), fm.slice().sort(), fid + ': the family\'s known slips');
      ok(ch.length >= 1 && ch.length <= 3 && ch.every((x) => x.list.length >= 1 && x.list.length <= 4 || x.key === 'notes'), fid + ': one to three ready questions (' + ch.map((x) => x.key).join(',') + ')');
      ok(c.slips.every((e) => !/[3-9]|\d\d/.test(ML.textOf(e.fb.ms) + ML.textOf(e.fb.en))), fid + ': slip feedback carries no item numbers');
    });
  });
  const c8 = TQ.context('t4b01.s07', 't4b01.f07');
  const top = (q) => (TQ.search(q, c8)[0] || {}).id;
  eq(top('apa itu punca'), 't4b01.k3#1', 'typed "apa itu punca": the note on roots first');
  eq(top('what is a root'), 't4b01.k3#1', 'the same question in English finds the same note');
  ok(TQ.search('pemfaktoran', c8).length >= 1 && TQ.search('faktor', c8).length >= 1, 'a word inside a longer one counts (faktor, pemfaktoran)');
  eq(TQ.search('kenapa jawapan saya salah', c8).length + TQ.search('apa itu', c8).length + TQ.search('qwzx plorf', c8).length, 0, 'common words alone or unknown words find nothing (Cikgu then says so)');
  ok(TQ.search('paksi simetri', c8, 3).length === 3 && TQ.search('paksi simetri', c8, 3)[0].kind !== 'slip', 'at most three answers, a note or a term before a slip');
  eq(TQ.words('Pintasan-x $x^{2} + bx$ \\frac yang dan Pemfaktoran'), ['pintasanx', 'pemfaktoran'], 'words: maths and common words out, hyphenated terms kept whole');
})();

console.log((fails ? 'FAILED ' : 'ok ') + checks + ' checks, ' + fails + ' failures (N=' + N + ')');
process.exit(fails ? 1 : 0);
