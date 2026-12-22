/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * cetak: the printable pages of one Kelas lesson (content schema 0.4), built by js/core/lesson.js from the same set
 * code as the projector, so a worksheet printed today matches what the teacher reveals in class.
 *   Lembaran Biasa (worksheet) · Kertas 2 item · Tiket Keluar (two slips per page) · Skema jawapan (teacher's key,
 *   every item of the lesson in screen order, including Semak Asas second attempts and items carried from the last
 *   exit ticket on this laptop).
 * The Kertas 2 page uses the paper's layout (Malay, the English beneath, marks in both languages; pack
 * bilingual.exam_stem, provisional), whatever the page language; an item in parts prints each part with its own space.
 * URL: cetak.html?kad=t4b01.k1&p=1&kod=ABCD&lang=ms
 */
(function () {
  'use strict';
  var UI = window.UI, CT = window.CT, W = window.W, ML = window.ML, TX = window.TX, LS = window.LS;
  var t = UI.t, L = UI.L, R = UI.R, esc = TX.esc;
  UI.add({
    'c.title': ['Cetak: lembaran, tiket dan skema', 'Print: worksheet, slips and key'],
    'c.parts': ['Bahagian', 'Parts'], 'c.ws': ['Lembaran Biasa', 'Biasa worksheet'], 'c.k2': ['Soalan Kertas 2', 'Paper 2 item'],
    'c.slip': ['Tiket Keluar', 'Exit ticket'], 'c.key': ['Skema jawapan (guru)', 'Answer key (teacher)'],
    'c.print': ['Cetak', 'Print'], 'c.back': ['Kembali ke Mod Kelas', 'Back to Kelas mode'],
    'c.note': ['Kertas A4. Soalan dijana daripada kod set; kod yang sama di skrin kelas memberi soalan yang sama.', 'A4 paper. Items come from the set code; the same code on the class screen gives the same items.'],
    'c.name': ['Nama', 'Name'], 'c.class': ['Kelas', 'Class'], 'c.date': ['Tarikh', 'Date'],
    'c.code': ['Kod set', 'Set code'], 'c.lesson': ['Pelajaran {i}', 'Lesson {i}'],
    'c.work': ['Jalan kira', 'Working'], 'c.sketch': ['Lakaran atau jalan kira', 'Sketch or working'], 'c.ans': ['Jawapan', 'Answer'], 'c.marks': ['{m} markah', '{m} marks'],
    'c.conf': ['Seberapa yakin kamu dengan kad hari ini? Bulatkan satu.', 'How confident are you with today\'s card? Circle one.'],
    'c.circle': ['Bulatkan satu:', 'Circle one:'],
    'c.k.seg': ['{s} ({a}–{b} min)', '{s} ({a}–{b} min)'], 'c.k.errs': ['Jika murid menjawab', 'If a pupil answers'],
    'c.k.wrong': ['pilihan salah', 'wrong option'],
    'c.draft': ['Draf: kandungan belum disemak oleh guru SPM. Markah K/N/P ialah cadangan.', 'Draft: content not yet reviewed by an SPM teacher. K/N/P marks are suggestions.'],
    'c.peer': ['Tukar kertas dengan rakan. Tandakan dengan skema yang guru tunjukkan.', 'Swap papers with a partner. Mark with the scheme your teacher shows.'],
    'c.second': ['cubaan kedua', 'second attempt'], 'c.carry': ['dari tiket keluar lepas', 'from the last exit ticket'],
    'c.line': ['Baris {n} salah', 'Line {n} is wrong'], 'c.reason': ['sebab {l}', 'reason {l}'], 'c.fix': ['baris {n} yang betul', 'correct line {n}'],
    'c.missing': ['Baris terakhir', 'Last line'], 'c.nomarks': ['tiada markah', 'no marks'],
    'c.why': ['Kenapa? (langkah {n}, tiada markah): sebab yang betul', 'Why? (step {n}, no marks): the right reason'],
    'c.added': ['Skrin yang ditambah pada titik keputusan (Baiki, engsel kedua, selesaikan bersama) menunjukkan jawapan dan jalan kira di skrin.',
      'Screens added at a decision point (Baiki, second hinge, solve together) show their answers and working on screen.'],
    'm.semak-asas': ['Semak Asas', 'Basics check'], 'm.campur': ['Campur', 'Mixed review'], 'm.cari-silap': ['Cari Silap', 'Find the error'],
    'm.skrip-belum-lengkap': ['Skrip Belum Lengkap', 'Unfinished script'], 'm.apa-diminta': ['Apa Diminta', 'What is asked'], 'm.teka': ['Teka', 'Guess'],
    'm.kenal': ['Kenal', 'Key idea'], 'm.contoh': ['Contoh berlangkah', 'Worked example'], 'm.mula': ['Mula', 'Faded example'],
    'm.engsel': ['Engsel', 'Hinge question'], 'm.biasa': ['Biasa: lembaran', 'Biasa: worksheet'], 'm.pasukan': ['Pasukan', 'Team round'],
    'm.gaya-spm-k2': ['Gaya SPM Kertas 2', 'SPM style Paper 2'], 'm.tiket-keluar': ['Tiket Keluar', 'Exit ticket'], 'm.carry': ['Ulang tiket', 'Ticket review']
  });

  var q = new URLSearchParams(location.search);
  var kp = UI.loadPrefs('mspm.kelas.prefs');
  if (q.get('lang') === 'en' || q.get('lang') === 'ms') kp.lang = q.get('lang');
  UI.ui.lang = kp.lang; document.documentElement.lang = kp.lang;
  var cid = CT.cards[q.get('kad')] ? q.get('kad') : CT.chapter.cards[0].id, card = CT.cards[cid];
  var lessons = CT.lessons(cid), lesson = lessons.indexOf(+q.get('p')) >= 0 ? +q.get('p') : lessons[0];
  var code = String(q.get('kod') || 'ABCD').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'ABCD';
  var kstore = UI.store.get('mspm.kelas.v1', null) || {};                 /* only for skills carried into Ulang */
  var segs = LS.build(cid, lesson, code, LS.carried(kstore, cid, lesson)).filter(function (g) { return g.si >= 0; });
  var parts = { ws: true, k2: true, slip: true, key: true };

  function screens(type) { var out = []; segs.forEach(function (g) { g.sc.forEach(function (s) { if (s.type === type) out.push(s); }); }); return out; }
  function head(title) {
    return '<header class="p-head"><div><b>' + esc(title) + '</b><span>JEJAK Matematik SPM · ' + esc(UI.ui.lang === 'ms' ? 'Tingkatan 4 Bab 1' : 'Form 4 Chapter 1') + ' · ' + R(card.title) +
      (lessons.length > 1 ? ' · ' + esc(t('c.lesson', { i: lesson })) : '') + '</span></div><div class="p-code">' + esc(t('c.code')) + '<b>' + esc(code) + '</b></div></header>';
  }
  function who() { return '<div class="p-who"><span>' + esc(t('c.name')) + ': <i></i></span><span>' + esc(t('c.class')) + ': <i></i></span><span>' + esc(t('c.date')) + ': <i></i></span></div>'; }
  function blanks(slots) {
    return '<div class="p-ans"><b>' + esc(t('c.ans')) + ':</b> ' + slots.map(function (s) {
      if (s.type === 'choice') return (s.label ? R(s.label) + ' ' : '') + s.opts.map(function (o) { return '<span class="p-opt">☐ ' + R(o.t) + '</span>'; }).join(' ');
      if (s.type === 'chips') return '<span class="p-line"></span> ' + esc(t('w.and')) + ' <span class="p-line"></span>';
      return (s.label ? R(s.label) + ' ' : '') + '<span class="p-line"></span>' + (s.unit ? ' ' + esc(s.unit) : '');
    }).join('<span class="p-sep"></span>') + '</div>';
  }
  function fig(f, w) { return f ? '<div class="p-fig">' + W.figHTML(f, { w: w || 300, h: Math.round((w || 300) * 0.7), labels: true }) + '</div>' : ''; }
  function stepLine(s) { return R(s.say || s.goal || '') + (s.math ? ' ' + TX.tex(s.math) : ''); }

  function worksheet() {
    var items = [].concat.apply([], screens('sheet').map(function (s) { return s.items; }));
    if (!items.length) return '';
    return '<section class="page p-sheet">' + head(t('c.ws')) + who() + '<ol class="p-items">' + items.map(function (it) {
      return '<li class="p-item"><div class="p-ask">' + R(it.ask) + '</div>' + fig(it.figure, 260) + '<div class="p-work"><small>' + esc(t('c.work')) + '</small></div>' + blanks(it.slots) + '</li>';
    }).join('') + '</ol><p class="p-foot">' + esc(t('c.draft')) + '</p></section>';
  }
  /* the Paper 2 page in the paper's own layout (it.exam; pack bilingual.exam_stem, provisional): the Malay text, the
   * English beneath, marks in both languages, parts (a), (b), (c) with working space for each */
  function paper2() {
    var items = screens('r3b').map(function (s) { return s.it; });
    if (!items.length) return '';
    return '<section class="page p-k2">' + head(t('c.k2')) + who() + items.map(function (it) {
      if (!it.parts || !it.parts.length) {
        return '<div class="p-item"><div class="p-ask exam"><div class="exam-q">' + UI.RB(it.ask) + '</div>' + UI.marksB(it.exam.marks) + '</div>' + fig(it.figure, 260) +
          '<div class="p-work tall"><small>' + esc(t('c.work')) + '</small></div><p class="p-note">' + esc(t('c.peer')) + '</p></div>';
      }
      return '<div class="p-item"><div class="p-ask exam"><div class="exam-q">' + UI.RB(it.stem) + '</div></div>' + fig(it.figure, 260) + it.parts.map(function (q) {
        return '<div class="p-part"><div class="p-ask exam exam-part"><span class="exam-l">(' + esc(q.id) + ')</span><div class="exam-q">' + UI.RB(q.ask) + '</div>' + UI.marksB(q.marksText) + '</div>' +
          '<div class="p-work" style="height:' + (q.paperOnly ? 80 : Math.max(30, 20 * q.marks)) + 'mm"><small>' + esc(t(q.paperOnly ? 'c.sketch' : 'c.work')) + '</small></div></div>';
      }).join('') + '<p class="p-note">' + esc(t('c.peer')) + '</p></div>';
    }).join('') + '</section>';
  }
  function slips() {
    var items = [].concat.apply([], screens('exit').map(function (s) { return s.items; }));
    if (!items.length) return '';
    var lab = UI.ui.lang === 'ms' ? ['belum faham', 'sedikit', 'kebanyakannya', 'yakin'] : ['not yet', 'a little', 'mostly', 'confident'];
    var one = '<div class="slip">' + head(t('c.slip')) + '<div class="p-who"><span>' + esc(t('c.name')) + ': <i></i></span></div><ol class="p-items">' + items.map(function (it) {
      var body = it.rung === 'R3a' ? '<div class="p-mcq">' + it.options.map(function (o) { return '<span>' + o.label + '. ' + R(o.text) + '</span>'; }).join('') + '</div><div class="p-ans"><b>' + esc(t('c.circle')) + '</b> A &nbsp; B &nbsp; C &nbsp; D</div>' : blanks(it.slots);
      return '<li class="p-item"><div class="p-ask">' + R(it.ask) + '</div>' + body + '</li>';
    }).join('') + '<li class="p-item"><div class="p-ask">' + esc(t('c.conf')) + '</div><div class="p-scale">' + [1, 2, 3, 4].map(function (n, i) { return '<span><b>' + n + '</b> ' + esc(lab[i]) + '</span>'; }).join('') + '</div></li></ol></div>';
    return '<section class="page slips">' + one + one + '</section>';
  }

  /* ---------- the teacher's key: every item of the lesson, in screen order ---------- */
  function tag(s) {
    var m = t('m.' + s.mod);
    if (s.mod === 'carry') return m + ' (' + t('c.carry') + ')';
    if (s.second) return m + ' ' + s.n + ' · ' + t('c.second');
    return m + (s.of > 1 ? ' ' + s.n : '');
  }
  function r2Key(it) {
    var f = CT.fam(it.family), html = '<p><b>' + esc(t('c.ans')) + ':</b> ' + R(CT.answerT(it)) + '</p>', errs = [];
    (f.distractors ? f.distractors(it.P) : []).forEach(function (d) {
      if (!d.values || !d.mis || !d.mis.length || errs.length >= 2) return;
      var m = CT.mis[d.mis[0]]; if (!m) return;
      errs.push(it.slots.filter(function (s) { return d.values[s.k] !== undefined; }).map(function (s) { return R(CT.labelled(s, d.values[s.k])); }).join('; ') + ': ' + R(m.name));
    });
    return html + (errs.length ? '<p class="p-errs"><i>' + esc(t('c.k.errs')) + '</i> ' + errs.join(' · ') + '</p>' : '');
  }
  function r3aKey(it) {
    return '<p><b>' + esc(t('c.ans')) + ': ' + CT.letterOf(it) + '.</b> ' + R(CT.answerT(it)) + '</p><ul class="p-mis">' + it.options.filter(function (o) { return !o.correct; }).map(function (o) {
      var m = o.mis && o.mis[0] && CT.mis[o.mis[0]]; return '<li>' + o.label + ': ' + (m ? R(m.name) : esc(t('c.k.wrong'))) + '</li>';
    }).join('') + '</ul>';
  }
  /* a worked example with an explanation prompt: the step it asks about and the right reason (no marks) */
  function whyKey(it) {
    var ex = it.explain, r = CT.whyRight(ex); if (!r) return '';
    var n = it.steps.map(function (x) { return x.id; }).indexOf(ex.step) + 1;
    return '<p class="p-errs"><i>' + esc(t('c.why', { n: n })) + '</i> <b>' + esc(r.label) + '.</b> ' + R(W.ruleT(r)) + '</p>';
  }
  function keyEntry(s) {
    var it = s.it, v = s.v, h = '';
    switch (s.type) {
      case 'r2': return '<li><div class="p-ask small"><i>' + esc(tag(s)) + '.</i> ' + R(it.ask) + '</div>' + r2Key(it) + '</li>';
      case 'r3a': return '<li><div class="p-ask small"><i>' + esc(tag(s)) + '.</i> ' + R(it.ask) + '</div>' + r3aKey(it) + '</li>';
      case 'r0': case 'r1':
        return '<li><div class="p-ask small"><i>' + esc(tag(s)) + '.</i> ' + R(it.ask) + '</div><ol class="p-scheme">' + it.steps.map(function (x) { return '<li>' + stepLine(x) + '</li>'; }).join('') + '</ol>' + whyKey(it) + '</li>';
      case 'r3b':
        if (it.parts && it.parts.length) {
          var byId = {}; it.steps.forEach(function (x) { byId[x.id] = x; });
          return '<li><div class="p-ask small"><i>' + esc(tag(s)) + '.</i> ' + R(it.stem) + ' [' + esc(t('c.marks', { m: it.paper.marks })) + ']</div>' + it.parts.map(function (q) {
            var res = q.confirm || (q.slots ? CT.slotsT(q.slots, q.answer) : null);
            return '<p class="p-partk"><b>(' + esc(q.id) + ')</b> ' + R(q.ask) + ' [' + esc(t('c.marks', { m: q.marks })) + ']' + (res ? ' <b>' + esc(t('c.ans')) + ':</b> ' + R(res) : '') + '</p><ol class="p-scheme">' +
              q.steps.map(function (id) { var x = byId[id]; return '<li>' + (x.mark ? '<span class="mk">' + esc(x.mark) + '</span> ' : '') + stepLine(x) + '</li>'; }).join('') + '</ol>';
          }).join('') + '</li>';
        }
        return '<li><div class="p-ask small"><i>' + esc(tag(s)) + '.</i> ' + R(it.ask) + ' [' + esc(t('c.marks', { m: it.paper.marks })) + ']</div><ol class="p-scheme">' +
          it.paper.scheme.map(function (x) { return '<li><span class="mk">' + esc(x.mark) + '</span> ' + stepLine(x) + '</li>'; }).join('') + '</ol></li>';
      case 'silap':
        var line = v.steps.findIndex(function (x) { return x.id === v.answer.line; }) + 1, ri = v.reasons.indexOf(v.answer.reason), fx = CT.fixOf(v);
        h = '<p><b>' + esc(t('c.line', { n: line })) + '</b>; ' + esc(t('c.reason', { l: 'ABCD'[ri] })) + ' (' + R(CT.mis[v.answer.reason].name) + ').' +
          (fx.correct ? ' ' + esc(t('c.fix', { n: fx.n })) + ': ' + stepLine(fx.correct) : '') + '</p>';
        return '<li><div class="p-ask small"><i>' + esc(tag(s)) + '.</i> ' + R(v.ask) + '</div>' + h + '</li>';
      case 'skrip':
        return '<li><div class="p-ask small"><i>' + esc(tag(s)) + '.</i> ' + R(v.ask) + '</div><p><b>' + esc(t('c.missing')) + ':</b> ' + stepLine(v.solution) + '</p></li>';
      case 'apa':
        var ok = v.options.findIndex(function (o) { return o.correct; });
        return '<li><div class="p-ask small"><i>' + esc(tag(s)) + '.</i> ' + R(v.ask) + '</div><p><b>' + esc(t('c.ans')) + ': ' + 'ABCD'[ok] + '.</b> ' + R(v.options[ok].text) + '</p></li>';
      case 'hook':
        return '<li><div class="p-ask small"><i>' + esc(t('m.teka')) + ' (' + esc(t('c.nomarks')) + ').</i> ' + R(card.hook.prompt) + '</div><p><b>' + 'ABCD'[card.hook.ans] + '.</b> ' + R(card.hook.opts[card.hook.ans]) + '</p></li>';
      case 'kcheck':
        var ck = card.kenal[s.i].check;
        return '<li><div class="p-ask small"><i>' + esc(t('m.kenal')) + '.</i> ' + R(ck.ask) + '</div><p><b>' + 'ABC'[ck.ans] + '.</b> ' + R(ck.opts[ck.ans]) + '</p></li>';
      case 'exit':
        return s.items.map(function (x) { return '<li><div class="p-ask small"><i>' + esc(t('m.tiket-keluar')) + '.</i> ' + R(x.ask) + '</div>' + (x.rung === 'R3a' ? r3aKey(x) : r2Key(x)) + '</li>'; }).join('');
      default: return '';
    }
  }
  function key() {
    var html = '<section class="page key">' + head(t('c.key')) + '<p class="p-note">' + esc(t('c.draft')) + '</p>';
    segs.forEach(function (g) {
      var rows = g.sc.map(keyEntry).join('');
      if (!rows) return;
      html += '<h2>' + esc(t('c.k.seg', { s: ML.textOf(L(g.seg.name)), a: g.from, b: g.to })) + '</h2><ol class="k-list">' + rows + '</ol>';
    });
    return html + '<p class="p-note">' + esc(t('c.added')) + '</p></section>';
  }

  function draw() {
    document.title = 'JEJAK Matematik SPM · ' + t('c.title') + ' · ' + code;
    var bar = '<div class="p-bar"><b>' + esc(t('c.title')) + '</b><span>' + esc(t('c.parts')) + ':</span>' + ['ws', 'k2', 'slip', 'key'].map(function (k) {
      return '<label><input type="checkbox" data-part="' + k + '"' + (parts[k] ? ' checked' : '') + '> ' + esc(t('c.' + k)) + '</label>';
    }).join('') + '<button type="button" class="btn btn-p" data-p="print">' + esc(t('c.print')) + '</button><button type="button" class="btn" data-p="lang">' + (UI.ui.lang === 'ms' ? 'EN' : 'BM') + '</button>' +
      '<a class="btn" href="kelas.html">' + esc(t('c.back')) + '</a><small>' + esc(t('c.note')) + '</small></div>';
    document.getElementById('app').innerHTML = bar + (parts.ws ? worksheet() : '') + (parts.k2 ? paper2() : '') + (parts.slip ? slips() : '') + (parts.key ? key() : '');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-p]'); if (!b) return;
    if (b.dataset.p === 'print') { try { window.print(); } catch (err) { /* blocked in some previews */ } }
    if (b.dataset.p === 'lang') { UI.ui.lang = UI.ui.lang === 'ms' ? 'en' : 'ms'; document.documentElement.lang = UI.ui.lang; draw(); }
  });
  document.addEventListener('change', function (e) { var k = e.target.dataset.part; if (k) { parts[k] = e.target.checked; draw(); } });
  draw();
  window.CE = { segs: segs, code: code, cid: cid, lesson: lesson };          /* for automated checks only */
})();
