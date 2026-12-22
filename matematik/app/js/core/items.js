/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * items: the link between the content packs (schema mspm.pack/0.4) and the players, with no DOM.
 *   CT.cards, CT.skills, CT.mis, CT.checks, CT.fam2skill     look-ups (prerequisite checks are registered as skills too)
 *   CT.P                                                     the chapter's policies: mastery, hints, feedback, schedule,
 *                                                            variants, modes, bilingual, frames, logging
 *   CT.item(fid, rung, seed, opt)                            one generated item (familylib F.item); opt is {fade, simple, explain}
 *                                                            (simple and explain apply to R0 only) or a number, the fade
 *   CT.variant(kind, fid, seed)                              Cari Silap, Skrip Belum Lengkap or Apa Diminta (F.cariSilap ...)
 *   CT.plan(cid, n)                                          one lesson plan: four segments with minutes and steps
 *   CT.stepItems(code, cid, n, si, ki, step)                 the items of one plan step; the same set code gives the same items;
 *                                                            a plan item's simple and explain flags reach F.item
 *   CT.r0Flags(fid)                                          whether any lesson plan marks this family's worked example
 *                                                            simple or explain (Murid uses it for a skill's first example)
 *   CT.principle(id), CT.whyRight(ex)                        a rule of pack.principles; the right option of an explanation prompt
 *   CT.partMarks(it, part, okSteps)                          marks of one Paper 2 part from the check steps answered right
 *   CT.answerT(item), CT.blankT(step), CT.valT, CT.labelled  answers as bilingual text, for reveals and answer keys
 *   CT.secure(sid)                                           how a skill is secured today: {streak, format}
 *   CT.decision(module), CT.frame(id)                        a Kelas decision point after a module; a sentence frame
 *   CT.leaks(texts, slots, answer, strict), CT.statesAll(..)  whether a text states an answer value (or all of them)
 */
(function (root) {
  'use strict';
  var F = root.F, TX = root.TX;
  var PACKS = root.MSPM_PACKS || [];
  var byId = {}, cards = {}, skills = {}, mis = {}, fam2skill = {}, checks = {};
  PACKS.forEach(function (p) {
    byId[p.id] = p;
    (p.cards || []).forEach(function (c) { cards[c.id] = c; });
    (p.skills || []).forEach(function (s) { skills[s.id] = s; s.families.forEach(function (f) { fam2skill[f] = s.id; }); });
    (p.misconceptions || []).forEach(function (m) { mis[m.id] = m; });
    /* a prerequisite check is its own family; it is registered as a skill too, so that a prerequisite that
       needed Baiki can join the review schedule like a skill (design doc, prerequisite section) */
    (p.checks || []).forEach(function (c) {
      checks[c.id] = c;
      skills[c.id] = { id: c.id, title: c.title, families: [c.id], prereqs: [], pre: true, card: null, secure: { format: 'constructed', streak: 3 }, confusable: [] };
      fam2skill[c.id] = c.id;
    });
  });
  var chapter = PACKS.filter(function (p) { return p.kind === 'chapter'; })[0];
  var prereq = PACKS.filter(function (p) { return p.kind === 'prereq'; })[0];
  var P = {
    ladder: chapter.ladder, mastery: chapter.mastery, hints: chapter.hints, feedback: chapter.feedback, schedule: chapter.schedule,
    variants: chapter.variants, modes: chapter.modes, bilingual: chapter.bilingual, frames: chapter.frames || [], logging: chapter.logging
  };

  var principles = {};
  (chapter.principles || []).forEach(function (x) { principles[x.id] = x; });

  function seed() { return Array.prototype.slice.call(arguments).join('|'); }
  function item(fid, rung, sd, opt) {
    var o = opt && typeof opt === 'object' ? opt : { fade: opt }, r0 = rung === 'R0';
    return F.item(fid, rung, sd, { fade: o.fade || 1, simple: r0 && !!o.simple, explain: r0 && !!o.explain });
  }
  /* the lesson plans' flags on a family's worked example: simple (the first example of a skill) and explain */
  var flags = null;
  function r0Flags(fid) {
    if (!flags) {
      flags = {};
      Object.keys(cards).forEach(function (cid) {
        (cards[cid].plans || []).forEach(function (p) {
          p.segments.forEach(function (sg) {
            sg.steps.forEach(function (st) {
              (st.items || []).forEach(function (r) {
                if (r.rung !== 'R0' || r.variant) return;
                var f = flags[r.family] = flags[r.family] || { simple: false, explain: false };
                if (r.simple) f.simple = true;
                if (r.explain) f.explain = true;
              });
            });
          });
        });
      });
    }
    return flags[fid] || { simple: false, explain: false };
  }
  function principle(id) { return principles[id] || null; }
  function whyRight(ex) { return ex ? ex.options.filter(function (o) { return o.correct; })[0] || null : null; }
  /* Paper 2 marks of one part: all of its marks when every check step is right (the steps without slots lead to it);
   * otherwise only the marks of the check steps answered right, and the other marked lines are for the pupil to
   * claim from the working on paper. okSteps: {stepId: true} for the check steps answered right. */
  function stepMarks(s) { return s && s.mark ? s.mark.trim().split(/\s+/).length : 0; }
  function partMarks(it, part, okSteps) {
    var byId = {}; it.steps.forEach(function (s) { byId[s.id] = s; });
    var all = part.check.length > 0 && part.check.every(function (id) { return okSteps[id]; });
    if (all) return { auto: part.marks, claim: [] };
    var auto = 0, claim = [];
    part.steps.forEach(function (id) {
      var s = byId[id]; if (!stepMarks(s)) return;
      if (part.check.indexOf(id) >= 0) { if (okSteps[id]) auto += stepMarks(s); }
      else claim.push(id);
    });
    return { auto: auto, claim: claim };
  }
  function fam(fid) { return F.get(fid); }
  function hasRung(fid, rung) { return F.get(fid).rungs.indexOf(rung) >= 0; }
  function blankCount(fid) {
    var f = F.get(fid); if (f.rungs.indexOf('R1') < 0) return 0;
    return f.steps(F.params(fid, 'R1', 'count')).filter(function (s) { return s.blank; }).length;
  }
  /* variants: one object per kind, tagged with the module name the plans use */
  var VMAKE = { 'cari-silap': 'cariSilap', 'skrip-belum-lengkap': 'unfinished', 'apa-diminta': 'whatAsked' };
  function variant(kind, fid, sd) {
    var v = F[VMAKE[kind]] ? F[VMAKE[kind]](fid, sd) : null;
    if (v) v.vkind = kind;
    return v;
  }
  /* a family offers a variant when the family has what it needs and the builder succeeds (some families have too few
   * misconceptions for four reasons, or no marked last line); the answer is kept per kind and family */
  var canV = {};
  function canVariant(kind, fid) {
    var key = kind + '|' + fid;
    if (canV[key] === undefined) {
      var f = F.get(fid), notFor = (P.variants && P.variants.unfinished && P.variants.unfinished.not_for) || {};
      var has = kind === 'cari-silap' ? !!f.errorStep : kind === 'skrip-belum-lengkap' ? f.rungs.indexOf('R3b') >= 0 && !notFor[fid] : kind === 'apa-diminta' ? !!f.asks : false;
      canV[key] = has && ['p1', 'p2', 'p3'].some(function (sd) { return !!variant(kind, fid, sd); });
    }
    return canV[key];
  }
  function secure(sid) {
    var s = skills[sid], sc = (s && s.secure) || {};
    var m = P.mastery.secured_today;
    return { format: sc.format || m.format, streak: sc.streak || (sc.format === 'choice' ? m.choice_only_streak : m.streak) };
  }
  function wordProblem(sid) { return (skills[sid] ? skills[sid].families : []).some(function (f) { return !!F.get(f).asks; }); }

  /* ---- answers as text ---- */
  function T(ms, en) { return { ms: ms, en: en }; }
  function valT(slot, v) {
    if (slot.type === 'choice') {
      var o = (slot.opts || []).filter(function (x) { return x.k === v; })[0];
      return o ? o.t : T(String(v), String(v));
    }
    var list = Array.isArray(v) ? v : [v];
    var s = list.map(function (x) { return typeof x === 'number' ? '$' + TX.numTex(x) + '$' : String(x); }).join(', ');
    if (slot.unit) s += ' ' + slot.unit;
    return T(s, s);
  }
  function labelled(slot, v) {
    var val = valT(slot, v);
    if (!slot.label) return val;
    var lab = slot.label, ms = lab.ms, en = lab.en;
    if (/\\square/.test(ms) && typeof v === 'number') {        /* a box in the label takes the value: (x + \square) -> (x + 3) */
      var num = TX.numTex(v);
      var fill = function (s) { return s.replace(/\+\s*\\square/, v < 0 ? '- ' + TX.numTex(-v) : '+ ' + num).replace(/\\square/, num); };
      return T(fill(ms), fill(en));
    }
    /* "$x =$" + "$3$" -> "$x = 3$" so the maths reads as one formula */
    var join = function (l, x) { return /\$$/.test(l) && /^\$/.test(x) ? l.slice(0, -1) + ' ' + x.slice(1) : l + ' ' + x; };
    return T(join(ms, val.ms), join(en, val.en));
  }
  function slotsT(slots, ans) {
    var parts = slots.filter(function (s) { return ans[s.k] !== undefined; }).map(function (s) { return labelled(s, ans[s.k]); });
    return { ms: parts.map(function (p) { return p.ms; }).join('; '), en: parts.map(function (p) { return p.en; }).join('; ') };
  }
  function answerT(it) {
    var f = F.get(it.family);
    if (it.rung === 'R3a') { var k = it.options.filter(function (o) { return o.correct; })[0]; return k.text; }
    if (f.key) return f.key(it.P);
    return slotsT(it.slots || f.slots(it.P), it.answer || f.answer(it.P));
  }
  function blankT(step) { var b = step.blank; return b ? slotsT(b.slots, b.answer) : null; }
  function letterOf(it) { var k = it.options.filter(function (o) { return o.correct; })[0]; return k.label; }

  /* ---- Kelas: one lesson plan ----
   * card.plans: [{n, skills, segments: [{seg, min, steps: [{module, items|screens|tasks|ref}]}]}]; the segment names,
   * purposes and minutes come from modes.kelas.plan.segments. Minutes are advisory (the teacher moves on at the
   * decision points); they are given here as from/to marks for the clock. */
  function plan(cid, n) {
    var card = cards[cid], list = card.plans || [], p = list.filter(function (x) { return x.n === n; })[0] || list[0];
    var defs = {}; P.modes.kelas.plan.segments.forEach(function (d) { defs[d.id] = d; });
    var t = 0;
    return { n: p.n, skills: p.skills, segments: p.segments.map(function (sg) {
      var d = defs[sg.seg] || {}, min = sg.min || d.min || 0, out = { seg: sg.seg, name: d.name, does: d.does, min: min, from: t, to: t + min, steps: sg.steps };
      t += min; return out;
    }) };
  }
  function lessons(cid) { return (cards[cid].plans || []).map(function (p) { return p.n; }); }
  /* the items of one step, in order; the seed holds the set code, card, lesson and position */
  function stepItems(code, cid, n, si, ki, step) {
    var out = [];
    (step.items || []).forEach(function (r, ri) {
      for (var k = 0; k < (r.n || 1); k++) {
        var sd = seed(code, cid, n, si, ki, ri, k);
        if (r.variant) { var v = variant(r.variant, r.family, sd); if (v) out.push(v); continue; }
        var fade = r.rung === 'R1' ? Math.min(k + 1, Math.max(1, blankCount(r.family))) : 1;
        /* the flags mark the first worked example of a skill; a second one of the same entry is a later example */
        out.push(item(r.family, r.rung, sd, { fade: fade, simple: !!r.simple && k === 0, explain: !!r.explain && k === 0 }));
      }
    });
    return out;
  }
  /* Semak Asas second attempt: one new item of the same family for each check item (same code, same item) */
  function secondItem(code, cid, n, si, ki, idx, it) { return item(it.family, it.rung, seed(code, cid, n, si, ki, 'second', idx)); }
  /* items a Kelas decision point adds (d1 Baiki, d2 extra example and hinge, d3 solve together, d4 carried skill) */
  function extraItem(code, cid, n, why, fid, rung, k) { return item(fid, rung, seed(code, cid, n, why, fid, rung, k || 0)); }
  /* does any of these texts (TeX source, both languages) state an answer value or the chosen option? Used to keep
   * feedback and the bottom-out step from giving away what the pupil is about to write. 0 and 1 count only when
   * strict (they are everywhere in algebra: x + 1, "set each factor equal to 0"). A positive value is not found
   * inside a negative one ("x = -4" does not state 4). */
  function leaks(list, slots, ans, strict) {
    var src = list.filter(Boolean).map(function (x) { return typeof x === 'string' ? x : (x.ms || '') + ' ' + (x.en || ''); }).join(' ')
      .replace(/\^\{[^}]*\}|\^[0-9]/g, ' ');                           /* powers (x^{2}) state no answer */
    if (!src) return false;
    var esc = function (w) { return String(w).replace(/[\\{}()[\]^$.*+?|]/g, '\\$&'); };
    return (slots || []).some(function (sl) {
      var v = ans[sl.k]; if (v === undefined) return false;
      if (sl.type === 'choice') {
        var o = (sl.opts || []).filter(function (x) { return x.k === v; })[0];
        return !!o && [o.t.ms, o.t.en].some(function (w) {
          return !!w && new RegExp('(^|[^\\p{L}])' + esc(w) + '([^\\p{L}]|$)', 'iu').test(src);
        });
      }
      return (Array.isArray(v) ? v : [v]).some(function (x) {
        if (typeof x !== 'number' || (!strict && Math.abs(x) <= 1)) return false;
        return new RegExp((x < 0 ? '(^|[^0-9.])' : '(^|[^0-9.\\u2212-])') + esc(TX.numTex(x)) + '([^0-9.]|$)').test(src);
      });
    });
  }
  /* does the text state every value the blank asks for (0 and 1 included, but not 0s and 1s alone: "x means 1x" is a
   * rule)? A rule sentence that shares one number with the answer ("the product is -4" for (x + 1)(x - 4)) is not a
   * give-away; "the roots are -5 and 2" is */
  function statesAll(list, slots, ans) {
    var vals = [];
    (slots || []).forEach(function (sl) {
      var v = ans[sl.k]; if (v === undefined) return;
      (Array.isArray(v) ? v : [v]).forEach(function (x) { var a = {}; a[sl.k] = x; vals.push({ sl: sl, a: a }); });
    });
    var telling = vals.some(function (p) { var x = p.a[p.sl.k]; return typeof x !== 'number' || Math.abs(x) > 1; });  /* not only 0s and 1s */
    return telling && vals.every(function (p) { return leaks(list, [p.sl], p.a, true); });
  }
  /* Cari Silap: the line the pupil rewrites (pack: fixLine, the planted line or a later carried line), its number
   * among the shown lines, and the correct version of it */
  function fixOf(v) {
    var id = v.fixLine || v.answer.line;
    return { id: id, n: v.steps.map(function (s) { return s.id; }).indexOf(id) + 1, step: v.fix && v.fix.blank ? v.fix : null,
      correct: (v.correct || []).filter(function (s) { return s.id === id; })[0] || null, prompt: v.fixPrompt || null };
  }
  function decision(module) { return (P.modes.kelas.plan.decisions || []).filter(function (d) { return d.after === module; })[0] || null; }
  function frame(id) { return P.frames.filter(function (f) { return f.id === id; })[0] || null; }

  var CT = { packs: PACKS, chapter: chapter, prereq: prereq, byId: byId, cards: cards, skills: skills, mis: mis, fam2skill: fam2skill, checks: checks, P: P,
    seed: seed, item: item, fam: fam, hasRung: hasRung, blankCount: blankCount, variant: variant, canVariant: canVariant, secure: secure,
    wordProblem: wordProblem, valT: valT, labelled: labelled, slotsT: slotsT, answerT: answerT, blankT: blankT, letterOf: letterOf,
    plan: plan, lessons: lessons, stepItems: stepItems, secondItem: secondItem, extraItem: extraItem, decision: decision, frame: frame,
    leaks: leaks, statesAll: statesAll, fixOf: fixOf, r0Flags: r0Flags, principle: principle, whyRight: whyRight, stepMarks: stepMarks, partMarks: partMarks };
  root.CT = CT;
  if (typeof module !== 'undefined' && module.exports) module.exports = CT;
})(typeof window !== 'undefined' ? window : globalThis);
