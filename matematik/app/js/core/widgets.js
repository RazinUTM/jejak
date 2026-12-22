/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * widgets: HTML for the parts every module uses (steps, options, figures, explanation prompts) and the answer controller:
 * slot boxes filled from a per-question keypad, number chips with a live check, and choice buttons.
 * Typing on a hardware keyboard works too. No item depends on dragging, timing or colour alone.
 */
(function (root) {
  'use strict';
  var UI = root.UI, TX = root.TX, FG = root.FG, ML = root.ML, CT = root.CT;
  var t = UI.t, L = UI.L, R = UI.R, esc = TX.esc;

  /* ---------- static HTML ---------- */
  function figHTML(fig, opts) {
    if (!fig || fig.type !== 'parabola') return '';
    return '<div class="figwrap">' + FG.parabola(fig.a, fig.b, fig.c, opts || {}) + '</div>';
  }
  function markBadge(mark) {
    if (!mark) return '';
    return mark.trim().split(/\s+/).map(function (m) { return '<span class="mk" title="' + esc(t('mark.note')) + '">' + esc(m) + '</span>'; }).join('');
  }
  /* one step line; mode: 'shown' | 'open' (goal and blank only) | 'planted' | why (o.why = the prompt: an explanation
   * prompt shows the step's maths and text with the question, and keeps its say hidden until a rule is chosen) */
  function stepHTML(s, n, o) {
    o = o || {};
    var open = o.open, cls = 'step' + (o.fresh ? ' fresh' : '') + (open ? ' open' : '') + (o.planted ? ' planted' : '') + (o.pick ? ' pickable' : '') +
      (o.carried ? ' carried' : '') + (o.picked ? ' picked' : '') + (o.why ? ' why' : '');
    var body = '';
    if (open) {
      body = '<div class="st-say">' + R(s.goal || s.say) + '</div>' + (o.inner || '');
    } else if (o.why) {
      body = (s.math ? '<div class="st-math">' + TX.tex(s.math, true) + '</div>' : '') + (s.text ? '<div class="st-text">' + R(s.text) + '</div>' : '') +
        '<div class="st-whyq">' + R(o.why) + '</div>' + (o.inner || '');
    } else {
      body = '<div class="st-say">' + R(s.say) + '</div>' +
        (s.math ? '<div class="st-math">' + TX.tex(s.math, true) + '</div>' : '') +
        (s.text ? '<div class="st-text">' + R(s.text) + '</div>' : '') + (o.inner || '');
    }
    if (o.tag) body += '<div class="st-tag">' + esc(o.tag) + '</div>';
    var tag = o.pick ? 'button type="button" data-pick="' + esc(s.id) + '" aria-pressed="' + !!o.picked + '"' : 'div';
    return '<li class="' + cls + '"><' + tag + ' class="st-row"><span class="st-n">' + n + '</span><div class="st-body">' + body +
      '</div>' + (o.marks !== false ? markBadge(s.mark) : '') + '</' + (o.pick ? 'button' : 'div') + '></li>';
  }
  /* st: {picked, done, bi}; bi shows each option in the exam layout (Malay, the English beneath) */
  function optionsHTML(options, st) {
    st = st || {};
    return '<div class="opts">' + options.map(function (o, i) {
      var cls = 'opt';
      if (st.picked === i) cls += ' picked';
      if (st.done && o.correct) cls += ' right';
      if (st.done && st.picked === i && !o.correct) cls += ' wrong';
      return '<button type="button" class="' + cls + '" data-opt="' + i + '"' + (st.done ? ' aria-disabled="true"' : '') + '>' +
        '<span class="opt-l">' + esc(o.label || 'ABCD'[i]) + '</span><span class="opt-t">' + (st.bi ? UI.RB(o.text) : R(o.text)) + '</span>' +
        (o.fig ? figHTML(o.fig, { w: 160, h: 110 }) : '') + '</button>';
    }).join('') + '</div>';
  }
  /* the three rules of an explanation prompt (it.explain: rule ids from pack.principles); st: {picked, done} */
  function ruleT(o) { var p = CT.principle(o.rule); return p ? p.rule : { ms: o.rule, en: o.rule }; }
  function whyHTML(ex, st) {
    st = st || {};
    return '<div class="opts why-opts">' + ex.options.map(function (o, i) {
      var cls = 'opt';
      if (st.picked === i) cls += ' picked';
      if (st.done && o.correct) cls += ' right';
      if (st.done && st.picked === i && !o.correct) cls += ' wrong';
      return '<button type="button" class="' + cls + '" data-act="why" data-why="' + i + '"' + (st.done ? ' aria-disabled="true"' : '') + '>' +
        '<span class="opt-l">' + esc(o.label || 'ABC'[i]) + '</span><span class="opt-t">' + R(ruleT(o)) + '</span></button>';
    }).join('') + '</div>';
  }
  /* after the prompt: the rule the step uses, in one line */
  function whyLine(ex) { var r = CT.whyRight(ex); return r ? '<div class="st-why"><b>' + esc(t('why.rule')) + ':</b> ' + R(ruleT(r)) + '</div>' : ''; }
  /* feedback on the chosen rule: right, or "true but not the reason" with the misconception a foil names */
  function whyFeedback(ex, picked) {
    var o = ex.options[picked]; if (!o) return '';
    if (o.correct) return '<div class="fb fb-good">' + esc(t('why.right')) + '</div>';
    return '<div class="fb fb-warm">' + esc(t('why.foil')) + '</div>' + misHTML(o.mis, 'fb-info');
  }
  /* face: Murid's Cikgu face (HTML) beside the line; Kelas passes none */
  function misHTML(ids, cls, face) {
    ids = (ids || []).filter(function (id) { return CT.mis[id]; });
    if (!ids.length) return '';
    var m = CT.mis[ids[0]], body = '<b>' + R(m.name) + '.</b> ' + R(m.feedback);
    return '<div class="fb ' + (cls || 'fb-warm') + (face ? ' fb-ck">' + face + '<div class="fb-t">' + body + '</div>' : '">' + body) + '</div>';
  }

  /* ---------- the answer controller ----------
   * new Answer(el, slots, {live, onEnter, onChange}); slot types: int, num, choice, chips */
  function Answer(el, slots, o) {
    this.el = el; this.slots = slots; this.o = o || {}; this.v = {}; this.locked = false; this.marks = {};
    var typed = slots.filter(function (s) { return s.type === 'int' || s.type === 'num'; });
    this.active = typed.length ? typed[0].k : null;
    this.needsNum = typed.some(function (s) { return s.type === 'num'; });
    var self = this;
    el.addEventListener('click', function (e) { self.click(e); });
    this.render();
  }
  Answer.prototype.click = function (e) {
    if (this.locked) return;
    var b = e.target.closest('button'); if (!b || !this.el.contains(b)) return;
    if (b.dataset.slot) { this.active = b.dataset.slot; this.render(); return; }
    if (b.dataset.key) { this.key(b.dataset.key); return; }
    if (b.dataset.choice) { var p = b.dataset.choice.split('::'); this.v[p[0]] = p[1]; this.changed(); return; }
    if (b.dataset.chip) {
      var q = b.dataset.chip.split('::'), k = q[0], val = q[1], sl = this.slot(k), cur = (this.v[k] || []).slice();
      var at = cur.indexOf(val);
      if (at >= 0) cur.splice(at, 1);
      else { if (cur.length >= (sl.pick || 2)) cur.pop(); cur.push(val); }
      this.v[k] = cur; this.changed(); return;
    }
  };
  Answer.prototype.slot = function (k) { return this.slots.filter(function (s) { return s.k === k; })[0]; };
  Answer.prototype.key = function (k) {
    if (this.locked || !this.active) return;
    var cur = this.v[this.active] || '', sl = this.slot(this.active);
    if (k === 'del') cur = cur.slice(0, -1);
    else if (k === '-') cur = cur.charAt(0) === '−' ? cur.slice(1) : '−' + cur;
    else if (k === '.' || k === '/') { if (sl.type !== 'num' || cur.indexOf('.') >= 0 || cur.indexOf('/') >= 0 || !/[0-9]$/.test(cur)) return; cur += k; }
    else if (/^[0-9]$/.test(k)) { if (cur.replace(/[^0-9]/g, '').length >= 6) return; cur += k; }
    else if (k === 'next') { this.nextSlot(); return; }
    this.v[this.active] = cur; delete this.marks[this.active]; this.changed();
  };
  Answer.prototype.nextSlot = function () {
    var typed = this.slots.filter(function (s) { return s.type === 'int' || s.type === 'num'; }).map(function (s) { return s.k; });
    if (!typed.length) return;
    var i = typed.indexOf(this.active); this.active = typed[(i + 1) % typed.length]; this.render();
  };
  Answer.prototype.changed = function () { this.render(); if (this.o.onChange) this.o.onChange(this.values()); };
  /* keyboard: digits, minus, point, slash, Backspace, Tab, Enter */
  Answer.prototype.onKey = function (e) {
    if (this.locked) return false;
    var k = e.key;
    if (/^[0-9]$/.test(k)) this.key(k);
    else if (k === '-' || k === '−') this.key('-');
    else if (k === '.' || k === ',') this.key('.');
    else if (k === '/') this.key('/');
    else if (k === 'Backspace') this.key('del');
    else if (k === 'Tab' && this.active) { e.preventDefault(); this.nextSlot(); return true; }
    else if (k === 'Enter') { if (this.o.onEnter) this.o.onEnter(); }
    else return false;
    e.preventDefault(); return true;
  };
  Answer.prototype.values = function () {
    var out = {}, self = this;
    this.slots.forEach(function (s) {
      var v = self.v[s.k];
      if (s.type === 'chips') out[s.k] = (v || []).map(function (x) { return Number(x); });
      else if (s.type === 'choice') out[s.k] = v;
      else out[s.k] = v == null ? '' : String(v).replace(/−/g, '-');
    });
    return out;
  };
  Answer.prototype.complete = function () {
    var self = this;
    return this.slots.every(function (s) {
      var v = self.v[s.k];
      if (s.type === 'chips') return (v || []).length === (s.pick || 2);
      if (s.type === 'choice') return v != null;
      return v != null && /[0-9]/.test(v) && isFinite(ML.parseNum(String(v).replace(/−/g, '-')));
    });
  };
  Answer.prototype.fill = function (answer) {          /* show the right values (after "Tunjuk jawapan") */
    var self = this;
    this.slots.forEach(function (s) {
      var a = answer[s.k]; if (a === undefined) return;
      if (s.type === 'chips') self.v[s.k] = a.map(String);
      else if (s.type === 'choice') self.v[s.k] = a;
      else self.v[s.k] = TX.numTex(a).replace(/^-/, '−').replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2');
    });
    this.render();
  };
  Answer.prototype.mark = function (each) { this.marks = each || {}; this.render(); };
  Answer.prototype.lock = function () { this.locked = true; this.active = null; this.render(); };
  Answer.prototype.render = function () {
    var self = this, html = '<div class="slots">';
    this.slots.forEach(function (s) {
      var m = self.marks[s.k], mc = m === true ? ' ok' : m === false ? ' bad' : '';
      if (s.type === 'choice') {
        html += '<div class="slot-row choice-row">' + (s.label ? '<span class="slot-lab">' + R(s.label) + '</span>' : '') + '<div class="choices">' +
          s.opts.map(function (op) {
            var on = self.v[s.k] === op.k;
            return '<button type="button" class="choice' + (on ? ' on' + mc : '') + '" data-choice="' + esc(s.k + '::' + op.k) + '" aria-pressed="' + on + '"' + (self.locked ? ' disabled' : '') + '>' + R(op.t) + '</button>';
          }).join('') + '</div></div>';
      } else if (s.type === 'chips') {
        var cur = self.v[s.k] || [];
        html += '<div class="slot-row chips-row">' + (s.label ? '<span class="slot-lab">' + R(s.label) + '</span>' : '') +
          '<div class="chip-picked' + mc + '" aria-live="polite">' + (cur.length ? cur.map(function (x) { return TX.tex(String(x)); }).join('<span class="sep">' + esc(t('w.and')) + '</span>') : '<span class="ph">' + esc(t('mula.pick2')) + '</span>') + '</div>' +
          '<div class="chips">' + s.chips.map(function (c) {
            var on = cur.indexOf(String(c)) >= 0;
            return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-chip="' + esc(s.k + '::' + c) + '" aria-pressed="' + on + '"' + (self.locked ? ' disabled' : '') + '>' + TX.tex(String(c)) + '</button>';
          }).join('') + '</div></div>';
      } else {
        var val = self.v[s.k] || '', act = self.active === s.k && !self.locked;
        var show = val ? esc(val) : '<span class="ph" aria-hidden="true">?</span>';
        html += '<div class="slot-row">' + (s.label ? '<span class="slot-lab">' + R(s.label) + '</span>' : '') +
          '<button type="button" class="slot' + (act ? ' active' : '') + mc + '" data-slot="' + esc(s.k) + '" aria-label="' + esc(t('slot.box') + (s.label ? ': ' + ML.textOf(L(s.label)) : '')) + '"' + (self.locked ? ' disabled' : '') + '>' + show + '</button>' +
          (s.unit ? '<span class="slot-unit">' + esc(s.unit) + '</span>' : '') + '</div>';
      }
    });
    html += '</div>';
    if (this.o.live) {
      var rows = this.o.live(this.values()) || [];
      html += '<div class="live">' + rows.map(function (r) { return '<div class="live-row' + (r.ok ? ' ok' : '') + '"><span class="tick" aria-hidden="true">' + (r.ok ? '✓' : '·') + '</span>' + R(r.label) + '</div>'; }).join('') + '</div>';
    }
    var typed = this.slots.some(function (s) { return s.type === 'int' || s.type === 'num'; });
    if (typed && !this.locked && this.o.keypad !== false) html += keypadHTML(this.needsNum);
    this.el.innerHTML = html;
  };
  function keypadHTML(num) {
    var keys = ['1', '2', '3', '4', '5', 'del', '6', '7', '8', '9', '0', '-'];
    if (num) keys = keys.concat(['.', '/']);
    return '<div class="keypad' + (num ? ' num' : '') + '">' + keys.map(function (k) {
      var lab = k === 'del' ? '⌫' : k === '-' ? '−' : k === '/' ? '⁄' : k;
      var aria = k === 'del' ? ' aria-label="' + esc(t('kp.del')) + '"' : k === '-' ? ' aria-label="' + esc(t('kp.minus')) + '"' : '';
      return '<button type="button" class="key' + (k === 'del' || k === '-' ? ' key-fn' : '') + '" data-key="' + k + '"' + aria + '>' + lab + '</button>';
    }).join('') + '</div>';
  }

  UI.add({ 'mula.pick2': ['Pilih dua nombor', 'Pick two numbers'] });
  var W = { figHTML: figHTML, stepHTML: stepHTML, optionsHTML: optionsHTML, misHTML: misHTML, markBadge: markBadge, Answer: Answer, keypadHTML: keypadHTML,
    ruleT: ruleT, whyHTML: whyHTML, whyLine: whyLine, whyFeedback: whyFeedback };
  root.W = W;
})(typeof window !== 'undefined' ? window : globalThis);
