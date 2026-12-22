/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * familylib: the item-family registry, and the derivations that turn ONE family into six modules:
 *   R0 Contoh (worked steps) · R1 Mula (faded steps) · R2 Biasa (answer slots) ·
 *   R3a Gaya SPM Kertas 1 (four options, distractors from misconceptions) ·
 *   R3b Gaya SPM Kertas 2 (paper item, marking lines taken from the steps that carry marks) ·
 *   Cari Silap (the steps with one line replaced by a misconception's wrong line).
 *
 * Family spec (all text is a T object {ms, en}; mathematics is TeX between $...$):
 *   skill, sp, title, rungs: subset of ['R0','R1','R2','R3a','R3b'], marks?
 *   gen(R, rung) -> P                parameters of one item from the seeded generator R
 *   ask(P, rung) -> T                question text
 *   slots(P) -> [Slot]               R2 answer slots
 *   answer(P) -> {k: value}          the correct value of every slot
 *   equal?(P, values) -> bool        custom whole-answer check (e.g. equivalent equations)
 *   key(P) -> T                      the correct option text (R3a)
 *   distractors(P) -> [{text: T, mis: [ids], values?: {k: v}}]
 *                                    wrong options; `values` lets R2 recognise the same error when typed
 *   steps(P) -> [Step]               worked solution
 *   hints(P) -> [T]                  ladder, weakest first; never states the final answer
 *   errorStep?(P) -> {stepId, say?, math?, text?, mis, carry?, unaffected?} or null   (Cari Silap: one planted wrong line;
 *                                    carry: [{stepId, say?, math?, text?, drop?}] are later lines that follow from it;
 *                                    unaffected: [stepId] are later lines whose text stays right under the error.
 *                                    Every line after the planted one is in carry or in unaffected, so the working
 *                                    holds exactly one error and reads as one pupil's consistent script: tested.
 *                                    The planted line says what the erring pupil would write: its words never state
 *                                    the rule that its maths breaks, or they would point to the error.)
 *   guess?(P) -> number              chance that a guess is right, when the slots alone overstate it (R2)
 *   method?: 'factorisation'         the question names the method; Paper 2 may credit only that method (teacher to confirm)
 *   asks?(P) -> {key: T, others: [T], mis}   what the question finally asks for (word problems): it.final, F.whatAsked
 *   figure?(P, rung) -> {type: 'parabola', a, b, c, ...} or null   (drawn by the renderer; the text never depends on it)
 *   keyFig?(P), and distractor.fig    (R3a options drawn as sketches)
 *   ok?(P) -> bool                    extra constraint on generated parameters (the generator retries)
 *   example?   {prompt, slots, accepts(values) -> {ok, why?}, again, unusual: {prompt, accepts}}
 *   variation? {title, items: [P], changes: [T], close}
 * Slot: {k, type: 'int'|'num'|'choice'|'chips', label?, unit?, opts?, chips?, pick?, unordered?: group}
 * Step: {id, say: T, math?: TeX, text?: T, stage?: 'faham'|'bentuk'|'selesai'|'tafsir', mark?: 'K1'|'N1'|'P1'|'K1 N1'...,
 *        goal?: T, blank?: {slots, answer, live?(values) -> [{label, ok}]},
 *        why?: {rule: principleId, foils: [{rule: principleId, mis?: [misId]}]}}   (explanation prompt, see below)
 *   parts?(P) -> {stem: T, parts: [{id: 'a'|'b'|..., ask: T, steps: [stepId], check?: stepId | [stepId], confirm?: T}]}
 *                                    multi-part Paper 2 form of the R3b item (report 2: wrong values carried into later
 *                                    parts are a recurring examiner pattern). The parts cover the steps exactly once, not
 *                                    always in step order (f10 puts the shape line in part b, beside the turning point); a part's
 *                                    marks are its steps' marks; its slots are the blanks of its `check` steps. A part with
 *                                    no check is answered on paper (a sketch, a reason) and self-marked from its steps.
 *                                    show: true marks a "Tunjukkan bahawa" part, whose ask states its own result.
 *                                    `confirm` (the right result of the part) is shown once the part is answered, before
 *                                    the next part opens, so a wrong value is never carried into it: tested.
 * Explanation prompts (it.explain, from a step's `why`): the player shows that step's math and text, asks
 *   "Kenapa langkah ini betul?" with three rules (pack.principles), and shows the step's say after the choice.
 *   So a `why` step must carry math. A foil may name a misconception, whose sentence is shown when it is chosen.
 * Open steps (R1 Mula, from F.faded): the player reveals steps in order. An open step shows its `goal` (else its `say`)
 *   and its blank slots only; its say, math and text are shown after the attempt. A step after an open step is shown
 *   once that open step has been answered. So `goal` (or a `say` with no goal) must never give the answer away:
 *   tests/families.test.cjs checks this for every fade level.
 * Choice option: {k, t: T}
 *
 * Derived for every R2 item: it.format ('constructed' when any slot takes a typed or picked number, else 'choice'),
 * it.guess (chance of a right guess; the pack sets the streak so that guess^streak <= 0.02), and it.bottom (the hint's
 * last level, shown only after a genuine attempt: the worked solution with the same numbers and its last line open).
 * Options of F.item(fid, rung, seed, opt): fade (R1); explain: true (R0: it.explain on the first step with `why`);
 *   simple: true (the simplest of 40 drawn items by F.complexity: small numbers, few signs and fractions; for the
 *   first worked example of a skill; a family's simpleOk?(P) keeps it to the plainest kind). R2 items also get
 *   it.bottom.explain when the bottom-out line has a `why`.
 *   R3a and R3b items get it.exam {paper, marks}: the paper's own layout (bilingual stem, marks in both languages).
 * Variants, offered only after a skill is secured or inside a review (pack.json "variants"):
 *   F.cariSilap(fid, seed)   announced error: pick the wrong line and the reason, then write the first wrong line that
 *                            has slots (the planted line, or a later line that carries the error) as it should read
 *   F.unfinished(fid, seed)  a correct Paper 2 script that stops one step short: write the missing final line
 *   F.whatAsked(fid, seed)   "what does the question ask for?", before any solving
 */
(function (root) {
  'use strict';
  var ML = root.ML || (typeof require !== 'undefined' ? require('./mathlib.js') : null);
  var RUNGS = ['R0', 'R1', 'R2', 'R3a', 'R3b'];
  var LETTERS = ['A', 'B', 'C', 'D'];
  var F = { fams: {}, order: [], tasks: {}, taskOrder: [], RUNGS: RUNGS };

  F.add = function (id, spec) {
    if (F.fams[id]) throw new Error('duplicate family ' + id);
    spec.id = id; F.fams[id] = spec; F.order.push(id);
  };

  /* define a family: the generator retries until (1) an R3a item has three distinct distractors,
     (2) no distractor's typed values would be marked correct, and (3) the family's own ok(P) holds */
  function tkey(t) { return t.ms + '||' + t.en; }
  F.enough = function (key, ds) {
    var seen = {}, c = 0; seen[tkey(key)] = 1;
    (ds || []).forEach(function (d) { if (d && d.text && !seen[tkey(d.text)]) { seen[tkey(d.text)] = 1; c++; } });
    return c >= 3;
  };
  F.define = function (id, spec) {
    var make = spec.gen;
    function accept(P, rung) {
      if (spec.ok && !spec.ok(P)) return false;
      var ds = spec.distractors ? spec.distractors(P) : [];
      if (rung === 'R3a' && !F.enough(spec.key(P), ds)) return false;
      if (spec.slots && rung !== 'R3a') {
        var sl = spec.slots(P), ans = spec.answer(P);
        for (var i = 0; i < ds.length; i++) {
          if (!ds[i].values) continue;
          if (spec.equal ? spec.equal(P, ds[i].values) : F.checkSlots(sl, ans, ds[i].values).ok) return false;
        }
      }
      return true;
    }
    spec.gen = function (R, rung) {
      for (var i = 0; i < 500; i++) { var P = make(R, rung); P.rung = rung; if (accept(P, rung)) return P; }
      throw new Error(id + ': generator constraints not met after 500 tries');
    };
    F.add(id, spec);
  };
  F.get = function (id) { var f = F.fams[id]; if (!f) throw new Error('no family ' + id); return f; };
  F.addTask = function (id, spec) { spec.id = id; F.tasks[id] = spec; F.taskOrder.push(id); };   // Explorer: {ask, hint, test(a, b, c)}

  F.seedOf = function (fid, rung, seed) { return ML.hash(fid + '|' + rung + '|' + seed); };
  F.params = function (fid, rung, seed) { return F.get(fid).gen(ML.rng(F.seedOf(fid, rung, seed)), rung); };

  /* R1: blank the last k blankable steps (backward fading) */
  F.faded = function (f, P, k) {
    var st = f.steps(P), idx = [];
    st.forEach(function (s, i) { if (s.blank) idx.push(i); });
    var open = idx.slice(Math.max(0, idx.length - k));
    return st.map(function (s, i) { return Object.assign({}, s, { open: open.indexOf(i) >= 0 }); });
  };

  /* R3a: the key and three distractors with distinct texts, shuffled with R */
  F.mcq = function (f, P, R) {
    var key = f.key(P), seen = {}, pool = [];
    seen[key.ms + '||' + key.en] = true;
    f.distractors(P).forEach(function (d) {
      if (!d.text) return;
      var t = d.text.ms + '||' + d.text.en;
      if (!seen[t]) { seen[t] = true; pool.push(d); }
    });
    if (pool.length < 3) throw new Error(f.id + ': fewer than 3 distinct distractors for ' + JSON.stringify(P));
    var opts = [{ text: key, correct: true, mis: [], fig: f.keyFig ? f.keyFig(P) : undefined }]
      .concat(pool.slice(0, 3).map(function (d) { return { text: d.text, correct: false, mis: d.mis, fig: d.fig }; }));
    opts = R.shuffle(opts);
    opts.forEach(function (o, i) { o.label = LETTERS[i]; });
    return opts;
  };

  /* R3b: the steps that carry marks are the marking lines */
  F.paper = function (f, P) {
    var scheme = f.steps(P).filter(function (s) { return s.mark; })
      .map(function (s) { return { mark: s.mark, say: s.say, math: s.math, text: s.text }; });
    var marks = scheme.reduce(function (t, s) { return t + s.mark.trim().split(/\s+/).length; }, 0);
    return { marks: marks, scheme: scheme };
  };

  /* how hard the numbers of an item look: the largest number shown, plus 2 for each negative and 5 for each fraction */
  F.complexity = function (f, P, rung) {
    var tex = [ML.textOf(f.ask(P, rung).en)];
    f.steps(P).forEach(function (s) { if (s.math) tex.push(ML.texToText(s.math)); if (s.say) tex.push(ML.textOf(s.say.en)); });
    var all = tex.join(' '), nums = all.match(/[−-]?\d+(?:\.\d+)?/g) || [];
    var big = nums.reduce(function (mx, t) { return Math.max(mx, Math.abs(parseFloat(t.replace('−', '-')))); }, 0);
    var neg = nums.filter(function (t) { return /^[−-]/.test(t); }).length, frac = (all.match(/\d\/\d/g) || []).length;
    return big + 2 * neg + 5 * frac;
  };
  function simplest(f, fid, rung, seed) {
    var R = ML.rng(F.seedOf(fid, rung + '|simple', seed)), best = null, bs = Infinity;
    for (var i = 0; i < 40; i++) {
      var P = f.gen(R, rung);
      if (f.simpleOk && !f.simpleOk(P) && (best || i < 39)) continue;   // the family's plainest kind (a context, not only small numbers)
      var c = F.complexity(f, P, rung); if (c < bs) { bs = c; best = P; }
    }
    return best;
  }
  var EX_PROMPT = ML.T('Kenapa langkah ini betul?', 'Why is this step right?');
  /* the explanation prompt for one step: the rule it uses and two foils, shuffled with their own seed */
  F.explainFor = function (fid, step, key) {
    if (!step || !step.why) return null;
    var R = ML.rng(F.seedOf(fid, 'EX|' + step.id, key));
    var opts = [{ rule: step.why.rule, correct: true, mis: [] }].concat(step.why.foils.map(function (x) { return { rule: x.rule, correct: false, mis: x.mis || [] }; }));
    opts = R.shuffle(opts);
    opts.forEach(function (o, i) { o.label = LETTERS[i]; });
    return { step: step.id, prompt: EX_PROMPT, options: opts, after: 'the step\'s say is shown once a rule is chosen' };
  };
  function marksT(k) { return ML.T('[' + k + ' markah]', '[' + k + (k === 1 ? ' mark]' : ' marks]')); }
  F.marksText = marksT;

  /* one item at one rung */
  F.item = function (fid, rung, seed, opt) {
    var f = F.get(fid);
    if (f.rungs.indexOf(rung) < 0) throw new Error(fid + ' has no rung ' + rung);
    var R = ML.rng(F.seedOf(fid, rung, seed));
    var P = f.gen(R, rung);
    if (opt && opt.simple) P = simplest(f, fid, rung, seed);
    var it = { family: fid, skill: f.skill, rung: rung, seed: seed, P: P, title: f.title, ask: f.ask(P, rung) };
    if (f.figure) { var fig = f.figure(P, rung); if (fig) it.figure = fig; }
    if (rung === 'R0') {
      it.steps = f.steps(P);
      if (opt && opt.explain) { var ws = it.steps.filter(function (s) { return s.why; })[0]; if (ws) it.explain = F.explainFor(fid, ws, seed); }
      if (opt && opt.simple) it.simple = true;
    }
    if (rung === 'R1') it.steps = F.faded(f, P, (opt && opt.fade) || 1);
    if (rung === 'R2') {
      it.slots = f.slots(P); it.answer = f.answer(P); it.hints = f.hints(P);
      it.format = F.format(it.slots); it.guess = F.guess(f, P, it.slots);
      it.bottom = { after: 'attempt', steps: F.faded(f, P, 1) };
      var bo = it.bottom.steps.filter(function (s) { return s.open; })[0];
      if (bo && bo.why) it.bottom.explain = F.explainFor(fid, bo, seed);
    }
    if (f.method) it.method = f.method;
    if (f.asks) it.final = f.asks(P).key;
    if (rung === 'R3a') { it.options = F.mcq(f, P, R); it.exam = { paper: 1 }; }
    if (rung === 'R3b') {
      it.paper = F.paper(f, P); it.steps = f.steps(P); it.exam = { paper: 2, marks: marksT(it.paper.marks) };
      if (f.parts) {
        var pp = f.parts(P), byId = {};
        it.steps.forEach(function (s) { byId[s.id] = s; });
        it.stem = pp.stem;
        it.parts = pp.parts.map(function (q) {
          var mk = q.steps.reduce(function (t, id) { var s = byId[id]; return t + (s && s.mark ? s.mark.trim().split(/\s+/).length : 0); }, 0);
          var ck = q.check === undefined || q.check === null ? [] : [].concat(q.check), slots = [], answer = {};
          ck.forEach(function (id) {
            if (!byId[id] || !byId[id].blank) throw new Error(fid + ': part ' + q.id + ' checks step ' + id + ', which has no slots');
            var b = byId[id].blank; slots = slots.concat(b.slots); Object.keys(b.answer).forEach(function (k) { answer[k] = b.answer[k]; }); });
          return { id: q.id, ask: q.ask, steps: q.steps.slice(), marks: mk, marksText: marksT(mk), check: ck, paperOnly: ck.length === 0, show: !!q.show,
            slots: ck.length ? slots : null, answer: ck.length ? answer : null, confirm: q.confirm || null };
        });
      }
    }
    return it;
  };

  /* answer checking */
  function eqVal(slot, given, want) {
    if (slot.type === 'choice') return given === want;
    if (slot.type === 'chips') {
      var g = (given || []).map(ML.parseNum).sort(function (a, b) { return a - b; });
      var w = (want || []).slice().sort(function (a, b) { return a - b; });
      return g.length === w.length && g.every(function (x, i) { return ML.numEq(x, w[i]); });
    }
    return ML.numEq(ML.parseNum(given), want);
  }
  /* compares only the slots named in `answer`, so a distractor may describe part of an answer */
  F.checkSlots = function (slots, answer, values) {
    var each = {}, ok = true, groups = {};
    slots.forEach(function (s) {
      if (!Object.prototype.hasOwnProperty.call(answer, s.k)) return;
      if (s.unordered) { (groups[s.unordered] = groups[s.unordered] || []).push(s); return; }
      var good = eqVal(s, values[s.k], answer[s.k]); each[s.k] = good; if (!good) ok = false;
    });
    Object.keys(groups).forEach(function (g) {
      var ss = groups[g], want = ss.map(function (s) { return answer[s.k]; });
      ss.forEach(function (s) {
        var v = ML.parseNum(values[s.k]), hit = -1;
        for (var i = 0; i < want.length; i++) if (ML.numEq(v, want[i])) { hit = i; break; }
        each[s.k] = hit >= 0; if (hit >= 0) want.splice(hit, 1); else ok = false;
      });
    });
    return { ok: ok, each: each };
  };
  /* R2 check; a wrong answer that matches a distractor's values names its misconceptions */
  F.check = function (fid, P, values) {
    var f = F.get(fid), slots = f.slots(P), ans = f.answer(P);
    var r = f.equal ? { ok: f.equal(P, values), each: {} } : F.checkSlots(slots, ans, values);
    r.mis = [];
    if (!r.ok && f.distractors) {
      f.distractors(P).forEach(function (d) {
        if (d.values && F.checkSlots(slots, d.values, values).ok) r.mis = r.mis.concat(d.mis);
      });
    }
    return r;
  };

  /* Cari Silap: the steps with one line replaced */
  F.withError = function (fid, P) {
    var f = F.get(fid);
    if (!f.errorStep) return null;
    var e = f.errorStep(P);
    if (!e) return null;
    var swap = {}; swap[e.stepId] = e;
    (e.carry || []).forEach(function (r) { swap[r.stepId] = r; });
    var st = [];
    f.steps(P).forEach(function (s) {
      var r = swap[s.id];
      if (!r) return st.push(s);
      if (r.drop) return;
      var c = Object.assign({}, s, r === e ? { planted: true } : { carried: true });
      delete c.goal; delete c.blank; delete c.why;      // a wrong line is shown whole; its goal, slots and rule belong to the right line
      ['say', 'math', 'text', 'goal'].forEach(function (k) { if (r[k] !== undefined) c[k] = r[k]; });
      st.push(c);
    });
    return { steps: st, error: e };
  };

  /* response format and the chance that a guess is right (R2) */
  function choose(nn, k) { var r = 1; for (var i = 0; i < k; i++) r = r * (nn - i) / (i + 1); return r; }
  F.format = function (slots) {
    return slots.every(function (s) { return s.type === 'choice'; }) ? 'choice' : 'constructed';
  };
  F.guess = function (f, P, slots) {
    if (f.guess) return f.guess(P);
    return slots.reduce(function (g, s) {
      if (s.type === 'choice') return g / s.opts.length;
      if (s.type === 'chips') return g / choose(s.chips.length, s.pick || 2);
      return 0;                                           // a typed number: no useful guess
    }, 1);
  };

  /* every misconception a family can name (distractors and planted errors), from a fixed sample of seeds */
  F.familyMis = function (fid) {
    var f = F.get(fid);
    if (f._mis) return f._mis;
    var seen = {}, out = [];
    function add(ids) { (ids || []).forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(id); } }); }
    f.rungs.forEach(function (rung) {
      for (var sd = 0; sd < 40; sd++) {
        var P = F.params(fid, rung, sd);
        (f.distractors ? f.distractors(P) : []).forEach(function (d) { add(d.mis); });
        if (f.errorStep) { var e = f.errorStep(P); if (e) add(e.mis); }
      }
    });
    f._mis = out.sort();
    return f._mis;
  };
  /* every misconception the families of one skill can name */
  F.skillMis = function (skill) {
    var seen = {};
    F.order.forEach(function (id) { if (F.get(id).skill === skill) F.familyMis(id).forEach(function (m) { seen[m] = 1; }); });
    return Object.keys(seen).sort();
  };

  var CS_ANNOUNCE = ML.T('Jalan kerja ini mengandungi satu kesilapan. Pilih baris yang salah dan sebabnya, kemudian betulkan jalan kerja itu.',
    'This working contains one error. Choose the wrong line and the reason, then correct the working.');
  var CS_FIX_SAME = ML.T('Tulis baris ini dengan betul.', 'Write this line correctly.');
  var CS_FIX_LATER = ML.T('Apabila kesilapan itu dibetulkan, apakah baris ini sepatutnya?', 'Once the error is corrected, what should this line be?');
  var UF_ANNOUNCE = ML.T('Jalan kerja ini betul tetapi belum lengkap untuk markah penuh. Tulis baris terakhir yang masih kurang.',
    'This working is correct but not complete for full marks. Write the final line that is still missing.');
  var WA_PROMPT = ML.T('Sebelum menyelesaikan: apakah yang diminta oleh soalan ini?', 'Before solving: what does this question ask for?');
  function bare(s) { var c = Object.assign({}, s); delete c.planted; delete c.carried; delete c.open; return c; }

  /* Cari Silap: the error is announced; the pupil picks the line and the reason (misconception names), then writes the
   * first wrong line that has slots (fixLine: the planted line, or a later line carrying the error) as it should read.
   * Reasons come from the family's own misconceptions, and from the other families of the same skill when the family
   * names fewer than three. */
  F.cariSilap = function (fid, seed) {
    var f = F.get(fid);
    if (!f.errorStep) return null;
    var rung = f.rungs.indexOf('R0') >= 0 ? 'R0' : f.rungs[0], R = ML.rng(F.seedOf(fid, 'CS', seed)), P = null, e = null;
    for (var i = 0; i < 60 && !e; i++) { P = f.gen(R, rung); e = f.errorStep(P); }
    if (!e) return null;
    var w = F.withError(fid, P), right = f.steps(P);
    function notRight(id) { return e.mis.indexOf(id) < 0; }
    var pool = R.shuffle(F.familyMis(fid).filter(notRight));
    if (pool.length < 3) pool = pool.concat(R.shuffle(F.skillMis(f.skill).filter(function (id) { return notRight(id) && pool.indexOf(id) < 0; })));
    var reasons = [e.mis[0]].concat(pool.slice(0, 3));
    if (reasons.length < 3) return null;
    var fix = null;
    w.steps.some(function (s) {
      if (!s.planted && !s.carried) return false;
      var r = right.filter(function (x) { return x.id === s.id; })[0];
      if (r && r.blank) fix = r;
      return !!fix;
    });
    return {
      family: fid, skill: f.skill, variant: 'cari-silap', seed: seed, P: P, title: f.title, ask: f.ask(P, rung), announce: CS_ANNOUNCE,
      steps: w.steps.map(bare), lines: w.steps.map(function (s) { return s.id; }), reasons: R.shuffle(reasons),
      answer: { line: e.stepId, reason: e.mis[0] }, mis: e.mis,
      carried: w.steps.filter(function (s) { return s.carried; }).map(function (s) { return s.id; }),
      fix: fix, fixLine: fix ? fix.id : null, fixPrompt: fix ? (fix.id === e.stepId ? CS_FIX_SAME : CS_FIX_LATER) : null, correct: right
    };
  };

  /* unfinished script: a correct Paper 2 answer without its last marked line, which the pupil writes */
  F.unfinished = function (fid, seed) {
    var f = F.get(fid);
    if (f.rungs.indexOf('R3b') < 0) return null;
    var R = ML.rng(F.seedOf(fid, 'UF', seed));
    for (var i = 0; i < 60; i++) {
      var P = f.gen(R, 'R3b'), st = f.steps(P), last = st[st.length - 1];
      if (!last.mark || !last.blank) continue;
      return {
        family: fid, skill: f.skill, variant: 'unfinished', seed: seed, P: P, title: f.title, ask: f.ask(P, 'R3b'), announce: UF_ANNOUNCE,
        steps: st.slice(0, -1).map(bare), missing: { id: last.id, goal: last.goal || null, slots: last.blank.slots, answer: last.blank.answer, mark: last.mark },
        solution: bare(last), final: f.asks ? f.asks(P).key : null, paper: F.paper(f, P)
      };
    }
    return null;
  };

  /* what is the question asking? four options from the family's asks(P) */
  F.whatAsked = function (fid, seed) {
    var f = F.get(fid);
    if (!f.asks) return null;
    var R = ML.rng(F.seedOf(fid, 'WA', seed)), P = f.gen(R, 'R2'), a = f.asks(P);
    var opts = [{ text: a.key, correct: true, mis: [] }].concat(a.others.slice(0, 3).map(function (t) { return { text: t, correct: false, mis: a.mis || [] }; }));
    opts = R.shuffle(opts);
    opts.forEach(function (o, i) { o.label = LETTERS[i]; });
    return { family: fid, skill: f.skill, variant: 'what-asked', seed: seed, P: P, title: f.title, ask: f.ask(P, 'R2'), prompt: WA_PROMPT, options: opts, frame: 'asks' };
  };

  root.F = F;
  if (typeof module !== 'undefined' && module.exports) module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
