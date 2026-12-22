/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * auto: runs inside the Murid page during the browser checks (tests/e2e.cjs); never loaded by the app.
 * AUTO.step(opts) looks at the runner's current act, recomputes its item from the seed exactly as the player does,
 * and does one thing a pupil would do: tap, type on the on-screen keypad or the keyboard, check, go on.
 * opts.wrong (0..1): chance that an act's first try is wrong; opts.wrong2: chance that the second try is wrong too.
 * opts.script {kind: [codes]}: scripted outcomes for ladder and practice acts, in order; codes for Biasa:
 *   0 right · 1 wrong, then right · 2 wrong twice · 'h' wrong with no distractor (hint feedback) ·
 *   'H' open one hint on demand, then right · 'b' wrong, then the bottom-out step (last line right)
 * A wrong typed answer uses a family distractor when one exists, so misconception feedback is exercised.
 * Returns a short label of what was done, and counts what feedback appeared in AUTO.seen.
 */
(function () {
  'use strict';
  function typed(v) {
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
    for (var d = 2; d <= 60; d++) { var p = v * d; if (Math.abs(p - Math.round(p)) < 1e-9) return Math.round(p) + '/' + d; }
    return String(v);
  }
  function key(k) { document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })); }
  function main() { return document.getElementById('run-main'); }
  function click(sel, root) {
    var el = (root || main()).querySelector(sel);
    if (!el) throw new Error('missing ' + sel + ' in ' + (window.MU.run().cur || {}).kind);
    el.click();
  }
  function has(sel) { return !!main().querySelector(sel); }

  /* enter values into the Answer inside root (default: the runner): typed slots are emptied first, then typed by
   * keyboard (via the keypad for the first slot, so both input paths are used) */
  function enter(slots, values, rootSel) {
    var root = rootSel ? main().querySelector(rootSel) : main();
    slots.forEach(function (s, si) {
      var v = values[s.k]; if (v === undefined) return;
      if (s.type === 'choice') { click('[data-choice="' + s.k + '::' + v + '"]:not(:disabled)', root); return; }
      if (s.type === 'chips') {
        root.querySelectorAll('[data-chip^="' + s.k + '::"].on').forEach(function (b) { b.click(); });
        v.forEach(function (x) { click('[data-chip="' + s.k + '::' + x + '"]', root); });
        return;
      }
      click('[data-slot="' + s.k + '"]:not(:disabled)', root);
      for (var i = 0; i < 9; i++) key('Backspace');
      var str = typed(v);
      if (si === 0 && root.querySelector('.keypad')) {
        str.split('').forEach(function (ch) {
          if (ch === '-') return;                     /* minus toggles a sign: press it after the digits, as on the keypad */
          click('.keypad [data-key="' + ch + '"]', root);
        });
        if (str.charAt(0) === '-') click('.keypad [data-key="-"]', root);
      } else str.split('').forEach(function (ch) { key(ch); });
    });
  }
  function wrongValues(slots, answer, distractors) {
    var d = (distractors || []).filter(function (x) { return x.values && slots.every(function (s) { return x.values[s.k] === undefined || s.type === 'int' || s.type === 'num' || s.type === 'choice'; }); })[0];
    var bad = {}; Object.keys(answer).forEach(function (k) { bad[k] = answer[k]; });
    if (d) { Object.keys(d.values).forEach(function (k) { if (bad[k] !== undefined) bad[k] = d.values[k]; }); if (JSON.stringify(bad) !== JSON.stringify(answer)) return bad; }
    var s = slots.filter(function (x) { return x.type === 'int' || x.type === 'num'; })[0];
    if (s) { bad[s.k] = answer[s.k] + 97; return bad; }
    var c = slots.filter(function (x) { return x.type === 'choice'; })[0];
    if (c) { bad[c.k] = c.opts.filter(function (o) { return o.k !== answer[c.k]; })[0].k; return bad; }
    var h = slots.filter(function (x) { return x.type === 'chips'; })[0];
    if (h) { bad[h.k] = h.chips.filter(function (x) { return answer[h.k].indexOf(x) < 0; }).slice(0, h.pick || 2); return bad; }
    return bad;
  }
  /* a value set that an example's accepts() takes, by search over small integers */
  function findExample(slots, accepts, not) {
    var ks = slots.map(function (s) { return s.k; }), vals = [];
    for (var v = -9; v <= 9; v++) vals.push(v);
    var idx = ks.map(function () { return 0; });
    for (;;) {
      var o = {}; ks.forEach(function (k, i) { o[k] = String(vals[idx[i]]); });
      var kk = JSON.stringify(o);
      if (kk !== not) { var r = accepts(o); if (r && r.ok) return o; }
      var j = 0; while (j < ks.length) { idx[j]++; if (idx[j] < vals.length) break; idx[j] = 0; j++; }
      if (j === ks.length) return null;
    }
  }
  var SOL = { 't4b01.x1': { a: -1 }, 't4b01.x2': { a: 1, b: 0, c: -4 }, 't4b01.x3': { a: 1, b: -4, c: 4 }, 't4b01.x4': { a: 1, b: -4, c: 3 } };
  var RUNG = { contoh: 'R0', mula: 'R1', biasa: 'R2', spm1: 'R3a', spm2: 'R3b' };
  var VK = { silap: 'cari-silap', skrip: 'skrip-belum-lengkap', apa: 'apa-diminta' };
  function item() {
    var R = window.MU.run(); if (!R || !R.cur) return null;
    var a = R.cur;
    if (VK[a.kind]) return CT.variant(VK[a.kind], a.fid, a.seed);
    return RUNG[a.kind] ? CT.item(a.fid, RUNG[a.kind], a.seed, { fade: a.fade, simple: a.simple, explain: a.explain }) : null;
  }
  var seed = 12345;
  function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  var seen = { mis: 0, hint: 0, hintOpen: 0, shown: 0, worked: 0, leak: 0, wrong: 0, bottom: 0, step: 0, key: 0, silap: 0, fix: 0, skrip: 0, apa: 0, gloss: 0, relearn: 0, check2: 0, misEnd: 0, misRetry: 0,
    why: 0, whyFoil: 0, whySay: 0, whyBottom: 0, simple: 0, parts: 0, partOpen: 0, partEarly: 0, paperPart: 0, exam: 0, r0first: 0, r0simple: 0, whyFams: {} };
  function note() {
    var f = main().querySelector('.z-f');
    if (!f) return;
    if (f.querySelector('.fb-warm b')) seen.mis++;
    if (f.querySelector('.steps')) seen.step++;
  }

  function step(opts) {
    opts = opts || {};
    var R = window.MU.run(); if (!R) return 'no-run';
    if (R.phase === 'rehat') return 'rehat';
    var a = R.cur, k = a && a.kind, primary = main().querySelector('.run-foot .btn-p:not(:disabled)');
    if (main().querySelector('.gl')) seen.gloss++;
    if (a && a.__w === undefined) {
      var sc = opts.script && opts.script[k] && (!a.mode || a.mode === 'practice') ? opts.script[k] : null;   /* scripted outcomes, in order */
      var u = AUTO.used[k] || 0;
      /* codes: 1 a wrong answer that is a known misconception (the item ends, pack wrong_known); 2 two wrong answers that
         are not (hint, retry, then the worked solution); 'h' one such wrong answer, then right; 'H' a hint on demand;
         'b' one such wrong answer, then the bottom-out step */
      if (sc && u < sc.length) { AUTO.used[k] = u + 1; var c = sc[u]; a.__w = c === 'h' || c === 'b' ? 1 : c === 'H' ? 0 : c; a.__nd = c === 'h' || c === 'b' || c === 2; a.__b = c === 'b'; a.__H = c === 'H'; }
      else a.__w = rnd() < (opts.wrong || 0) ? (rnd() < (opts.wrong2 || 0) ? 2 : 1) : 0;
      a.__n = 0;
      if (k === 'contoh' && !a.mode) { seen.r0first++; if (a.simple) seen.r0simple++; }      /* a skill's first worked example */
      if (a.mode === 'relearn') seen.relearn++;
      if (a.mode === 'check' && a.iso) seen.check2++;
    }
    var wrongNow = a && a.__n < a.__w;

    if (main().querySelector('.bi-en')) seen.exam++;
    /* an explanation prompt (never scored): the step's say stays hidden until a reason is chosen; every other
       prompt picks a true rule that is not the reason, so both kinds of feedback are exercised */
    if (has('[data-act="why"]:not([aria-disabled])')) {
      var wstep = main().querySelector('.step.why');
      if (wstep && wstep.querySelector('.st-say')) seen.whySay++;
      var wb = main().querySelectorAll('[data-act="why"]'), wi = -1, wex = null, wit = item();
      wex = k === 'biasa' ? wit.bottom.explain : wit.explain;
      var good = wex.options.findIndex(function (o) { return o.correct; });
      wi = seen.why % 2 ? (good + 1) % wex.options.length : good;
      if (wi !== good) seen.whyFoil++;
      if (k === 'biasa') seen.whyBottom++; else seen.whyFams[a.fid] = 1;
      if (a.simple) seen.simple++;
      seen.why++; wb[wi].click(); return 'why';
    }
    /* Paper 2 in parts: one part at a time; a later part is not on screen before the earlier one is answered */
    if (k === 'spm2' && has('[data-act="pcheck"], [data-act="pshow"], [data-act="pnext"]')) {
      var itp = item(), blocks = main().querySelectorAll('.exam-blk');
      var openIdx = blocks.length - 1, q = itp.parts[openIdx];
      if (has('[data-act="pnext"]')) { click('[data-act="pnext"]'); seen.partOpen++; return 'spm2-next'; }
      if (blocks.length > 1 && !main().querySelector('.exam-blk[data-i="' + (openIdx - 1) + '"] .z-pf .fb')) seen.partEarly++;
      if (has('[data-act="pshow"]')) { click('[data-act="pshow"]'); var tb = main().querySelectorAll('.exam-blk[data-i="' + openIdx + '"] input[type=checkbox]'); if (tb[0]) tb[0].click(); seen.paperPart++; return 'spm2-paper'; }
      var vals = q.answer;
      if (wrongNow) { vals = wrongValues(q.slots, q.answer, []); seen.wrong++; }
      a.__n++;
      enter(q.slots, vals, '.exam-blk[data-i="' + openIdx + '"] .z-pa'); click('[data-act="pcheck"]'); seen.parts++;
      return 'spm2-part';
    }
    if (k === 'teka' && has('[data-act="pick"]:not([aria-disabled])')) { main().querySelectorAll('[data-act="pick"]')[a.__w ? 1 : 0].click(); return 'teka'; }
    if (k === 'kenal' && has('[data-act="pick"]:not([aria-disabled])')) {
      var ck = CT.cards[a.cid].kenal[a.idx].check, n = ck.opts.length;
      main().querySelectorAll('[data-act="pick"]')[wrongNow ? (ck.ans + 1) % n : ck.ans].click(); a.__n++;
      if (wrongNow) { seen.wrong++; note(); }
      return 'kenal';
    }
    if (k === 'teroka' && !(primary && primary.dataset.act === 'next')) {
      var pr = main().querySelector('[data-pred]'); if (pr) pr.click();
      if (a.__w && !a.__h) { a.__h = 1; click('[data-ex="hint"]'); return 'teroka-hint'; }
      var sol = SOL[a.task];
      Object.keys(sol).forEach(function (kk) { var inp = main().querySelector('input[data-k="' + kk + '"]'); inp.value = sol[kk]; inp.dispatchEvent(new Event('input', { bubbles: true })); });
      return 'teroka';
    }
    if (k === 'contoh' && has('[data-act="check"]')) {
      var itc = item(), ic = main().querySelectorAll('.z-s .step').length - 1, scc = itc.steps[ic];
      enter(scc.blank.slots, wrongNow ? wrongValues(scc.blank.slots, scc.blank.answer, []) : scc.blank.answer); a.__n++;
      click('[data-act="check"]'); return 'contoh-check';
    }
    if (k === 'contoh' && has('[data-act="reveal"]')) { click('[data-act="reveal"]'); return 'contoh-reveal'; }
    if (k === 'mula' && has('[data-act="check"]')) {
      var itm = item(), im = main().querySelectorAll('.z-s .step').length - 1, sm = itm.steps[im];
      /* open-step contract: before the attempt, the step's working is not on screen */
      var open = main().querySelector('.z-s .step.open');
      if (open && sm.math && open.querySelector('.st-math')) seen.leak++;
      if (wrongNow) { enter(sm.blank.slots, wrongValues(sm.blank.slots, sm.blank.answer, [])); seen.wrong++; }
      else { if (a.__n) click('[data-act="clear"]'); enter(sm.blank.slots, sm.blank.answer); }
      a.__n++;
      click('[data-act="check"]'); return 'mula-check';
    }
    if (k === 'biasa' && has('[data-act="bcheck"]')) {
      var itx = item(), bo = itx.bottom.steps.filter(function (s) { return s.open; })[0];
      /* bottom-out contract: the open last line shows its goal only before it is completed */
      var bop = main().querySelector('.z-s .step.open');
      if (bop && bo.math && bop.querySelector('.st-math')) seen.leak++;
      enter(bo.blank.slots, bo.blank.answer, '.z-b'); click('[data-act="bcheck"]'); seen.bottom++;
      return 'biasa-bottom';
    }
    if (k === 'biasa' && has('[data-act="check"]')) {
      var itb = item(), fb = CT.fam(a.fid);
      if (a.__b && a.__n >= 1 && has('[data-act="bottom"]')) { click('[data-act="bottom"]'); return 'biasa-open-bottom'; }
      if (a.__H && !a.__hh && has('[data-act="hint"]:not(:disabled)')) { a.__hh = 1; click('[data-act="hint"]'); seen.hintOpen++; return 'biasa-hint'; }
      if (wrongNow) {
        enter(itb.slots, wrongValues(itb.slots, itb.answer, fb.distractors && !a.__nd ? fb.distractors(itb.P) : [])); seen.wrong++;
      } else enter(itb.slots, itb.answer);
      a.__n++;
      click('[data-act="check"]');
      note();
      if (has('.z-h .hint-line')) seen.hint++;
      if (has('.z-s .steps')) seen.worked++;
      if (has('.z-f .lab-h')) seen.key++;
      /* a known misconception (pack wrong_known): its sentence, the correct step in full and the answer; no retry */
      if (a.__n === 1 && wrongNow && has('.z-f .fb-step')) { seen.misEnd++; if (has('[data-act="check"]') || has('[data-act="bottom"]')) seen.misRetry++; }
      return 'biasa-check';
    }
    if (k === 'spm1' && has('[data-opt]:not([aria-disabled])')) {
      var its = item(), right = its.options.findIndex(function (o) { return o.correct; });
      main().querySelectorAll('[data-opt]')[a.__w ? (right + 1) % its.options.length : right].click();
      if (a.__w) { seen.wrong++; note(); }
      return 'spm1';
    }
    if (k === 'spm2' && has('[data-act="show"]')) { click('[data-act="show"]'); var bx = main().querySelectorAll('.z-s input[type=checkbox]'); if (bx[0]) bx[0].click(); return 'spm2'; }
    if (k === 'variasi' && has('[data-act="check"]')) {
      var f = CT.fam(a.fid), V = f.variation, vi = +(/(\d+)/.exec(main().querySelector('.q-sub').textContent)[1]) - 1, P = V.items[vi];
      enter(f.slots(P), f.answer(P)); click('[data-act="check"]'); return 'variasi-check';
    }
    if (k === 'beri' && has('[data-act="check"]')) {
      var E = CT.fam(a.fid).example, bi = +(/(\d+)/.exec(main().querySelector('.q-sub').textContent)[1]) - 1;
      var acc = bi === 2 ? E.unusual.accepts : E.accepts;
      if (bi === 0) a.__prev = null;
      var ex = findExample(E.slots, acc, bi === 1 ? a.__prev : null);
      if (!ex) { if (has('[data-act="skip"]:not([hidden])')) { click('[data-act="skip"]'); return 'beri-skip'; } return 'stuck:beri no example'; }
      if (bi === 0) a.__prev = JSON.stringify(ex);
      var vals = {}; Object.keys(ex).forEach(function (kk) { vals[kk] = +ex[kk]; });
      enter(E.slots, vals); click('[data-act="check"]'); return 'beri-check';
    }
    if (k === 'silap' && has('[data-act="check"]')) {
      var v = item(), wl = v.steps.filter(function (s) { return s.id !== v.answer.line; })[0];
      click('[data-pick="' + (wrongNow && wl ? wl.id : v.answer.line) + '"]');
      click('[data-reason="' + v.answer.reason + '"]');
      a.__n++; click('[data-act="check"]'); seen.silap++; return 'silap';
    }
    if (k === 'silap' && has('[data-act="fixcheck"]')) {
      var vf = item(); enter(vf.fix.blank.slots, vf.fix.blank.answer, '.z-x'); click('[data-act="fixcheck"]'); seen.fix++; return 'silap-fix';
    }
    if (k === 'skrip' && has('[data-act="check"]')) {
      var vs = item(); enter(vs.missing.slots, wrongNow ? wrongValues(vs.missing.slots, vs.missing.answer, []) : vs.missing.answer); a.__n++;
      click('[data-act="check"]'); seen.skrip++; return 'skrip';
    }
    if (k === 'apa' && has('[data-opt]:not([aria-disabled])')) {
      var va = item(), ra = va.options.findIndex(function (o) { return o.correct; });
      main().querySelectorAll('[data-opt]')[wrongNow ? (ra + 1) % va.options.length : ra].click(); a.__n++; seen.apa++;
      return 'apa';
    }
    if (k === 'semak-end' && has('[data-act="skip"]') && opts.skipBaiki) { click('[data-act="skip"]'); return 'baiki-skip'; }
    if (primary) { var lab = primary.dataset.act; primary.click(); return k + ':' + lab; }
    return 'stuck:' + k + ' ' + main().innerText.slice(0, 200);
  }
  window.AUTO = { used: {}, typed: typed, enter: enter, wrongValues: wrongValues, findExample: findExample, SOL: SOL, item: item, step: step, seen: seen,
    reseed: function (s) { seed = s; } };
})();
