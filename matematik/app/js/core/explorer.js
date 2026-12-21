/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * explorer: the Teroka graph for y = ax^2 + bx + c, with the equation, the graph and a table of values linked.
 * Sliders come from the task (families.js F.addTask: a in [-3, 3] by 0.5, b in [-6, 6], c in [-9, 9]); each has
 * - and + buttons, so nothing depends on dragging. The task test runs only after a change made by the user,
 * so the starting graph never counts as a solution. Murid: the pupil first taps a prediction (no marks).
 * Kelas: the teacher moves the sliders while the class calls out predictions.
 */
(function (root) {
  'use strict';
  var UI = root.UI, TX = root.TX, FG = root.FG, ML = root.ML, F = root.F, CT = root.CT;
  var t = UI.t, R = UI.R, esc = TX.esc;
  UI.add({
    'ex.sub': ['Teroka graf', 'Explore the graph'],
    'ex.task': ['Tugasan', 'Task'],
    'ex.hint': ['Petunjuk', 'Hint'],
    'ex.done': ['Berjaya. Graf ini memenuhi tugasan.', 'Done. This graph meets the task.'],
    'ex.predict': ['Ramal dahulu: nilai yang mana akan kamu ubah?', 'Predict first: which value will you change?'],
    'ex.predict.note': ['Tiada markah. Selepas ketuk, gerakkan nilai itu dan lihat graf.', 'No marks. After you tap, change that value and watch the graph.'],
    'ex.pred.was': ['Ramalan kamu: ubah {k}.', 'Your prediction: change {k}.'],
    'ex.table': ['Jadual nilai', 'Table of values'],
    'ex.less': ['Kurangkan {k}', 'Decrease {k}'],
    'ex.more': ['Tambah {k}', 'Increase {k}'],
    'ex.reset': ['Set semula', 'Reset']
  });

  var uid = 0;
  function fix(v) { return Math.round(v * 1000) / 1000; }
  function texNum(v) { return ML.n(fix(v)); }          /* decimals, as in the equation (a moves by 0.5) */

  /* el: container; o: {task: id, start: {a, b, c}, win, big, predict, onSolved(), onHint(), onChange(v)} */
  function Explorer(el, o) {
    this.el = el; this.o = o || {};
    var ex = CT.chapter.explorer;
    this.task = this.o.task ? F.tasks[this.o.task] : null;
    this.sl = (this.task && this.task.sliders) || { a: [-3, 3, 0.5], b: [-6, 6, 1], c: [-9, 9, 1] };
    var st = this.o.start || ex.start;
    this.v = { a: st.a, b: st.b, c: st.c };
    this.win = this.o.win || ex.window;
    this.solved = false; this.pred = null; this.id = 'ex' + (++uid);
    this.build();
  }
  Explorer.prototype.build = function () {
    var self = this, id = this.id, big = !!this.o.big;
    var html = '<div class="explorer' + (big ? ' big' : '') + '">';
    if (this.task) {
      html += '<div class="task" data-ex="task"><span class="task-ic" aria-hidden="true">◎</span><p>' + R(this.task.ask) + '</p>' +
        '<button type="button" class="btn btn-sm" data-ex="hint">' + esc(t('ex.hint')) + '</button></div>' +
        '<div class="fb fb-info" data-ex="hinttext" hidden>' + R(this.task.hint) + '</div>';
    }
    html += '<div class="ex-cols"><div class="ex-left"><div class="ex-eq" data-ex="eq" aria-live="polite"></div><div class="ex-graph" data-ex="graph"></div></div>' +
      '<div class="ex-right">';
    if (this.o.predict && this.task) {
      html += '<div class="ex-predict" data-ex="predict"><p>' + esc(t('ex.predict')) + '</p><div class="choices">' +
        ['a', 'b', 'c'].map(function (k) { return '<button type="button" class="choice" data-pred="' + k + '">' + TX.tex(k) + '</button>'; }).join('') +
        '</div><p class="muted small">' + esc(t('ex.predict.note')) + '</p></div>';
    }
    html += '<div class="sliders" data-ex="sliders">' + ['a', 'b', 'c'].map(function (k) {
      var r = self.sl[k];
      return '<div class="sl"><label for="' + id + '-' + k + '">' + TX.tex(k + ' =') + ' <output data-out="' + k + '"></output></label>' +
        '<button type="button" class="step-b" data-step="' + k + ':-1" aria-label="' + esc(t('ex.less', { k: k })) + '">−</button>' +
        '<input type="range" id="' + id + '-' + k + '" data-k="' + k + '" min="' + r[0] + '" max="' + r[1] + '" step="' + r[2] + '" value="' + self.v[k] + '">' +
        '<button type="button" class="step-b" data-step="' + k + ':1" aria-label="' + esc(t('ex.more', { k: k })) + '">+</button></div>';
    }).join('') + '</div>' +
      '<details class="ex-tab"' + (big ? ' open' : '') + '><summary>' + esc(t('ex.table')) + '</summary><div data-ex="table"></div></details>' +
      '</div></div></div>';
    this.el.innerHTML = html;
    this.q = function (sel) { return self.el.querySelector(sel); };
    if (this.o.predict && this.task) this.lock(true);
    this.el.addEventListener('input', function (e) {
      var k = e.target.dataset && e.target.dataset.k; if (!k) return;
      self.set(k, +e.target.value, true);
    });
    this.el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !self.el.contains(b)) return;
      if (b.dataset.step) { var p = b.dataset.step.split(':'), r = self.sl[p[0]]; self.set(p[0], self.v[p[0]] + (+p[1]) * r[2], true); return; }
      if (b.dataset.pred) { self.predict(b.dataset.pred); return; }
      if (b.dataset.ex === 'hint') { var h = self.q('[data-ex="hinttext"]'); h.hidden = false; if (self.o.onHint) self.o.onHint(); }
    });
    this.update();
  };
  Explorer.prototype.lock = function (on) {
    this.el.querySelectorAll('.sliders input, .sliders button').forEach(function (x) { x.disabled = on; });
    var s = this.q('[data-ex="sliders"]'); if (s) s.classList.toggle('locked', on);
  };
  Explorer.prototype.predict = function (k) {
    if (this.pred) return;
    this.pred = k;
    var box = this.q('[data-ex="predict"]');
    box.innerHTML = '<p class="pred-was">' + esc(t('ex.pred.was', { k: k })) + '</p>';
    this.lock(false);
    var inp = this.el.querySelector('input[data-k="' + k + '"]'); if (inp) inp.focus();
  };
  Explorer.prototype.set = function (k, v, byUser) {
    var r = this.sl[k];
    v = Math.max(r[0], Math.min(r[1], fix(Math.round(v / r[2]) * r[2])));
    if (v === 0) v = 0;                                  /* no -0 */
    this.v[k] = v;
    var inp = this.el.querySelector('input[data-k="' + k + '"]'); if (inp && +inp.value !== v) inp.value = v;
    this.update();
    if (byUser) this.test();
    if (this.o.onChange) this.o.onChange(this.v);
  };
  Explorer.prototype.test = function () {
    if (!this.task || this.solved) return;
    var v = this.v;
    if (this.task.test(v.a, v.b, v.c)) {
      this.solved = true;
      var tk = this.q('[data-ex="task"]'); if (tk) tk.classList.add('ok');
      if (this.o.onSolved) this.o.onSolved(v);
    }
  };
  Explorer.prototype.update = function () {
    var v = this.v, a = v.a, b = v.b, c = v.c;
    this.q('[data-ex="eq"]').innerHTML = TX.tex('y = ' + ML.quad(fix(a), fix(b), fix(c)), true);
    var W = this.o.big ? 520 : 340, H = this.o.big ? 380 : 250;
    this.q('[data-ex="graph"]').innerHTML = FG.parabola(a, b, c, { w: W, h: H, win: this.win, labels: true,
      ariaLabel: 'y = ' + ML.texToText(ML.quad(fix(a), fix(b), fix(c))) });
    var self = this;
    ['a', 'b', 'c'].forEach(function (k) { var out = self.el.querySelector('[data-out="' + k + '"]'); if (out) out.innerHTML = TX.tex(texNum(self.v[k])); });
    var xs = [-3, -2, -1, 0, 1, 2, 3];
    this.q('[data-ex="table"]').innerHTML = '<table class="vt"><tr><th>' + TX.tex('x') + '</th>' + xs.map(function (x) { return '<td>' + TX.tex(ML.n(x)) + '</td>'; }).join('') +
      '</tr><tr><th>' + TX.tex('y') + '</th>' + xs.map(function (x) { return '<td>' + TX.tex(texNum(a * x * x + b * x + c)) + '</td>'; }).join('') + '</tr></table>';
  };

  var EX = { Explorer: Explorer };
  root.EX = EX;
})(typeof window !== 'undefined' ? window : globalThis);
