/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * ui: what both players share outside the mathematics: storage that survives a blocked localStorage,
 * the language, theme and text-size buttons (owner's rz-settings-buttons spec of 6 Nov 2026), the
 * chrome strings in Malay and English, a toast, and a modal sheet.
 */
(function (root) {
  'use strict';
  var TX = root.TX;

  /* ---------- storage: every read and write in try/catch; a memory copy keeps the page working ---------- */
  var mem = {};
  var store = {
    get: function (k, dflt) {
      try { var s = root.localStorage.getItem(k); if (s != null) return JSON.parse(s); } catch (e) { /* blocked or bad JSON */ }
      return Object.prototype.hasOwnProperty.call(mem, k) ? JSON.parse(mem[k]) : dflt;
    },
    set: function (k, v) {
      var s = JSON.stringify(v); mem[k] = s;
      try { root.localStorage.setItem(k, s); return true; } catch (e) { return false; }
    },
    del: function (k) { delete mem[k]; try { root.localStorage.removeItem(k); } catch (e) { /* ignore */ } },
    ok: function () { try { var k = '__mspm_t'; root.localStorage.setItem(k, '1'); root.localStorage.removeItem(k); return true; } catch (e) { return false; } }
  };

  /* ---------- strings ---------- */
  var S = { ms: {}, en: {} };
  function add(dict) { Object.keys(dict).forEach(function (k) { S.ms[k] = dict[k][0]; S.en[k] = dict[k][1]; }); }
  add({
    'pref.lang': ['Language', 'Bahasa'],
    'pref.theme.dark': ['Tema gelap', 'Dark theme'],
    'pref.theme.light': ['Tema cerah', 'Light theme'],
    'pref.font': ['Saiz teks', 'Text size'],
    'pref.font.tip': ['Saiz teks {pct}% (klik: {next}%)', 'Text size {pct}% (click: {next}%)'],
    'pref.guide': ['Panduan skrin ini', 'Guide to this screen'],
    'pref.guide.line': ['Bahasa (BM / EN), tema cerah atau gelap, saiz teks (AA: empat saiz bergilir), dan panduan ini (ⓘ).',
      'Language (BM / EN), light or dark theme, text size (AA: four sizes in turn), and this guide (ⓘ).'],
    'app.sub': ['Matematik SPM', 'SPM Mathematics'],
    'btn.close': ['Tutup', 'Close'],
    'ck.p': ['Perempuan', 'Female'], 'ck.l': ['Lelaki', 'Male'],
    'btn.next': ['Seterusnya', 'Next'],
    'btn.back': ['Kembali', 'Back'],
    'btn.check': ['Semak', 'Check'],
    'btn.clear': ['Kosongkan', 'Clear'],
    'btn.hint': ['Petunjuk', 'Hint'],
    'btn.show': ['Tunjuk jawapan', 'Show the answer'],
    'btn.reveal': ['Dedah', 'Reveal'],
    'btn.continue': ['Teruskan', 'Continue'],
    'btn.stop': ['Berhenti', 'Stop'],
    'btn.print': ['Cetak', 'Print'],
    'btn.start': ['Mula', 'Start'],
    'w.or': ['atau', 'or'],
    'w.and': ['dan', 'and'],
    'w.step': ['Langkah', 'Step'],
    'w.marks': ['markah', 'marks'],
    'w.answer': ['Jawapan', 'Answer'],
    'w.question': ['Soalan', 'Question'],
    'w.min': ['min', 'min'],
    'fb.right': ['Betul.', 'Right.'],
    'fb.right2': ['Betul pada cubaan kedua.', 'Right on the second try.'],
    'fb.tryagain': ['Belum tepat. Cuba sekali lagi.', 'Not yet. Try once more.'],
    'fb.shown': ['Ini jawapannya. Baca langkahnya, kemudian teruskan.', 'Here is the answer. Read the steps, then carry on.'],
    'fb.fill': ['Isi semua petak dahulu.', 'Fill every box first.'],
    'fb.rule': ['Peraturan', 'Rule'],
    'kp.del': ['Padam satu aksara', 'Delete one character'],
    'kp.minus': ['Tanda negatif', 'Minus sign'],
    'slot.box': ['Petak jawapan', 'Answer box'],
    'opt.key': ['Jawapan betul', 'Correct answer'],
    'mark.note': ['K: markah kaedah. N: markah nilai (jawapan). P: markah persembahan. Markah ini cadangan, belum disahkan guru SPM.',
      'K: method mark. N: value (answer) mark. P: presentation mark. Suggested marks, not yet checked by an SPM teacher.'],
    'draft': ['Draf: kandungan belum disemak oleh guru SPM.', 'Draft: content not yet reviewed by an SPM teacher.'],
    'p.R0': ['Contoh', 'Worked example'], 'p.R1': ['Mula', 'Mula'], 'p.R2': ['Biasa', 'Biasa'], 'p.R3a': ['Gaya SPM K1', 'SPM style P1'],
    'p.R3b': ['Gaya SPM K2', 'SPM style P2'], 'p.silap': ['Cari Silap', 'Spot the error'],
    'why.rule': ['Sebab', 'Reason'],
    'why.right': ['Betul. Itulah sebab langkah ini betul.', 'Right. That is why this step is right.'],
    'why.foil': ['Peraturan itu benar, tetapi ia bukan sebab langkah ini betul.', 'That rule is true, but it is not why this step is right.'],
    'why.pick': ['Pilih satu sebab. Tiada markah.', 'Choose one reason. No marks.'],
    'why.step': ['Langkah ini:', 'This step:']
  });
  var ui = { lang: 'ms' };
  function t(key, params) {
    var s = (S[ui.lang] && S[ui.lang][key]) || S.ms[key] || key;
    if (params) s = s.replace(/\{(\w+)\}/g, function (_, k) { return params[k] != null ? params[k] : ''; });
    return s;
  }
  function L(T) { if (T == null) return ''; if (typeof T === 'string') return T; return T[ui.lang] || T.ms || ''; }
  function R(T) { return TX.rich(L(T)); }   // a T object as HTML with maths
  /* the exam layout (pack bilingual.exam_stem, provisional): the Malay text, then the English text beneath it, as the
   * bilingual paper prints them; the one place where a screen holds both languages. Text that reads the same in both
   * (a formula) is shown once. The line not in the screen's language gets no glossary taps. */
  function RB(T) {
    if (T == null) return '';
    if (typeof T === 'string' || T.ms === T.en) return TX.rich(L(T));
    return '<span class="bi-ms" lang="ms"' + (ui.lang === 'ms' ? '' : ' data-nogloss') + '>' + TX.rich(T.ms) + '</span>' +
      '<span class="bi-en" lang="en"' + (ui.lang === 'en' ? '' : ' data-nogloss') + '>' + TX.rich(T.en) + '</span>';
  }
  /* marks as the paper shows them: [2 markah] over [2 marks] */
  function marksB(T) { return T ? '<span class="bi-mk"><span>' + TX.esc(T.ms) + '</span><span lang="en">' + TX.esc(T.en) + '</span></span>' : ''; }

  /* ---------- settings buttons (rz-settings-buttons) ---------- */
  var FONT_STEPS = [0.9, 1, 1.15, 1.3];
  function fontStep(f) { var k = 0; FONT_STEPS.forEach(function (v, i) { if (Math.abs(v - f) < Math.abs(FONT_STEPS[k] - f)) k = i; }); return k; }
  function nextFont(f, dir) {
    if (dir > 0) { var up = FONT_STEPS.filter(function (v) { return v > f + 1e-6; })[0]; return up !== undefined ? up : FONT_STEPS[0]; }
    var down = FONT_STEPS.filter(function (v) { return v < f - 1e-6; }).pop(); return down !== undefined ? down : FONT_STEPS[FONT_STEPS.length - 1];
  }
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
  var PREFS_HTML = '<div class="prefs">' +
    '<button type="button" id="btn-lang" class="iconbtn langbtn" title="Language">EN</button>' +
    '<button type="button" id="btn-theme" class="iconbtn" title="Theme"></button>' +
    '<button type="button" id="btn-font" class="iconbtn fontbtn" title="Text size"><span class="aa" aria-hidden="true">A<small>A</small></span><span class="lvl" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>' +
    '<button type="button" id="btn-info" class="iconbtn" aria-label="Panduan"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6h.01"/></svg></button>' +
    '</div>';
  /* the theme follows the system (prefers-color-scheme) until the user presses the theme button; only a chosen
   * theme is stored */
  function systemTheme() { try { return root.matchMedia && root.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  function loadPrefs(key) {
    var p = store.get(key, {}) || {}, chosen = p.theme === 'dark' || p.theme === 'light';
    return { key: key, lang: p.lang === 'en' ? 'en' : 'ms', theme: chosen ? p.theme : systemTheme(), themeChosen: chosen, font: +p.font || 1, seen: !!p.seen,
      save: function () { var o = { lang: this.lang, font: this.font, seen: this.seen }; if (this.themeChosen) o.theme = this.theme; store.set(key, o); } };
  }
  function applyPrefs(prefs) {
    var html = document.documentElement;
    ui.lang = prefs.lang;
    html.dataset.theme = prefs.theme; html.lang = prefs.lang;
    html.style.setProperty('--font-scale', String(prefs.font));
    var tb = document.getElementById('btn-theme');
    if (tb) { tb.innerHTML = prefs.theme === 'dark' ? SUN : MOON; tb.title = t(prefs.theme === 'dark' ? 'pref.theme.light' : 'pref.theme.dark'); tb.setAttribute('aria-label', tb.title); }
    var lb = document.getElementById('btn-lang');
    if (lb) { lb.textContent = prefs.lang === 'ms' ? 'EN' : 'BM'; lb.title = t('pref.lang'); lb.setAttribute('aria-label', lb.title); }
    var fb = document.getElementById('btn-font');
    if (fb) {
      var k = fontStep(prefs.font);
      fb.querySelectorAll('.lvl i').forEach(function (d, i) { d.classList.toggle('on', i <= k); });
      fb.title = t('pref.font.tip', { pct: Math.round(prefs.font * 100), next: Math.round(nextFont(prefs.font, 1) * 100) });
      fb.setAttribute('aria-label', fb.title);
    }
    var ib = document.getElementById('btn-info');
    if (ib) { ib.title = t('pref.guide'); ib.setAttribute('aria-label', ib.title); }
  }
  function wirePrefs(prefs, on) {
    on = on || {};
    var done = function (cb) { prefs.save(); applyPrefs(prefs); if (cb) cb(); };
    document.getElementById('btn-theme').addEventListener('click', function () { prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark'; prefs.themeChosen = true; done(on.theme); });
    try {
      var mq = root.matchMedia && root.matchMedia('(prefers-color-scheme: dark)');
      if (mq && !prefs._mq) {
        prefs._mq = true;
        var follow = function () { if (!prefs.themeChosen) { prefs.theme = systemTheme(); applyPrefs(prefs); if (on.theme) on.theme(); } };
        if (mq.addEventListener) mq.addEventListener('change', follow); else if (mq.addListener) mq.addListener(follow);
      }
    } catch (e) { /* no matchMedia */ }
    document.getElementById('btn-lang').addEventListener('click', function () { prefs.lang = prefs.lang === 'ms' ? 'en' : 'ms'; done(on.lang); });
    document.getElementById('btn-font').addEventListener('click', function (e) { prefs.font = nextFont(prefs.font, e.shiftKey ? -1 : 1); done(on.font); });
    var ib = document.getElementById('btn-info');
    if (!prefs.seen) ib.classList.add('hint');
    ib.addEventListener('click', function () { ib.classList.remove('hint'); prefs.seen = true; prefs.save(); if (on.guide) on.guide(); });
  }

  /* ---------- toast and sheet ---------- */
  var toastTimer = null;
  /* one message at a time; with add, the message joins the one still showing (a new badge after "secured today")
   * instead of replacing it, and both stay a little longer */
  function toast(msg, add) {
    var el = document.getElementById('toast'); if (!el) return;
    var join = !!add && el.classList.contains('on') && !!el.innerHTML;
    el.innerHTML = join ? el.innerHTML + '<br>' + msg : msg; el.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('on'); }, join ? 4200 : 2600);
  }
  var lastFocus = null;
  function sheet(html, opts) {
    opts = opts || {};
    var m = document.getElementById('modal'), sh = document.getElementById('sheet');
    lastFocus = document.activeElement;
    sh.className = 'sheet' + (opts.cls ? ' ' + opts.cls : '');
    sh.innerHTML = '<div class="sheet-head"><h2 id="sheet-title">' + (opts.title || '') + '</h2><button type="button" class="iconbtn sheet-x" data-close aria-label="' + t('btn.close') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="sheet-body">' + html + '</div>';
    sh.setAttribute('aria-labelledby', 'sheet-title');
    m.hidden = false;
    var x = sh.querySelector('[data-close]'); if (x) x.focus();
    return sh;
  }
  function closeSheet() {
    var m = document.getElementById('modal'); if (!m || m.hidden) return false;
    m.hidden = true; document.getElementById('sheet').innerHTML = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    return true;
  }
  function wireSheet() {
    var m = document.getElementById('modal');
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-close]')) closeSheet(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
  }

  /* ---------- dates (local calendar) ---------- */
  function today(offset) { return root.JE ? root.JE.todayISO(offset || 0) : new Date().toISOString().slice(0, 10); }
  /* offline cache for every page of the app (one service worker, scope = the app folder); only over https,
   * so local file:// and test servers run without it */
  function registerSW() {
    try {
      if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () { /* optional */ });
    } catch (e) { /* sandboxed frame */ }
  }

  /* ---------- glossary on tap (pack bilingual.gloss): a glossary term in the screen's language is wrapped in a
   * span; a tap or Enter shows the other language in the toast. Only text outside maths, buttons and inputs is
   * touched, inside the blocks listed in GLOSS_IN; nothing is translated at run time. ---------- */
  add({ 'gl.verify': ['istilah menunggu semakan guru', 'term waiting for a teacher check'], 'gl.tip': ['Ketuk untuk bahasa lain', 'Tap for the other language'] });
  var GL = [], GLRE = {}, GLMAP = {};
  var GLOSS_IN = '.q-ask, .kenal-body, .hint-line, .fb, .st-say, .kc-ask, .lead, .teka-q, .k-ask, .k-body, .k-fb';
  function escRe(x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function glossSetup(list) {
    GL = (list || []).filter(function (g) { return g && g.ms && g.en && g.ms.toLowerCase() !== g.en.toLowerCase(); });
    GLRE = {}; GLMAP = { ms: {}, en: {} };
    ['ms', 'en'].forEach(function (lg) {
      var terms = GL.map(function (g, i) { GLMAP[lg][g[lg].toLowerCase()] = i; return g[lg]; }).sort(function (a, b) { return b.length - a.length; });
      try { GLRE[lg] = terms.length ? new RegExp('(?<![\\p{L}\\p{N}-])(?:' + terms.map(escRe).join('|') + ')' + (lg === 'en' ? '(?:es|s)?' : '') + '(?![\\p{L}\\p{N}])', 'giu') : null; }
      catch (e) { GLRE[lg] = null; }                       /* an old engine without lookbehind: no glossary taps */
    });
  }
  function gloss(rootEl) {
    var re = GLRE[ui.lang]; if (!re || !rootEl || !rootEl.querySelectorAll) return;
    var blocks = [].slice.call(rootEl.querySelectorAll(GLOSS_IN));
    if (rootEl.matches && rootEl.matches(GLOSS_IN)) blocks.push(rootEl);
    blocks.forEach(function (el) {
      var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
        var p = n.parentElement; return !p || p.closest('.m, .gl, button, input, label, a, [data-nogloss]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      } });
      var nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
      nodes.forEach(function (n) {
        var s = n.nodeValue, m, last = 0, frag = null;
        re.lastIndex = 0;
        while ((m = re.exec(s))) {
          var w = m[0].toLowerCase(), mp = GLMAP[ui.lang], i = mp[w];
          if (i == null) i = mp[w.replace(/s$/, '')];
          if (i == null) i = mp[w.replace(/es$/, '')];
          if (i == null) continue;
          frag = frag || document.createDocumentFragment();
          frag.appendChild(document.createTextNode(s.slice(last, m.index)));
          var sp = document.createElement('span');
          sp.className = 'gl'; sp.tabIndex = 0; sp.setAttribute('role', 'button'); sp.dataset.gl = String(i); sp.title = t('gl.tip'); sp.textContent = m[0];
          frag.appendChild(sp); last = m.index + m[0].length;
        }
        if (!frag) return;
        frag.appendChild(document.createTextNode(s.slice(last)));
        n.parentNode.replaceChild(frag, n);
      });
    });
  }
  function glossShow(el) {
    var g = GL[+el.dataset.gl]; if (!g) return;
    var other = ui.lang === 'ms' ? 'en' : 'ms';
    toast('<b>' + TX.esc(g[ui.lang]) + '</b> · ' + (other === 'en' ? 'EN' : 'BM') + ': ' + TX.esc(g[other]) + (g.status === 'verify' ? ' <small>(' + TX.esc(t('gl.verify')) + ')</small>' : ''));
  }
  function wireGloss() {
    document.addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('.gl'); if (el) { e.preventDefault(); glossShow(el); } });
    document.addEventListener('keydown', function (e) {
      var el = e.target && e.target.classList && e.target.classList.contains('gl') ? e.target : null;
      if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); glossShow(el); }
    }, true);
  }

  /* ---------- a JSON file the user chooses to save (counts only; nothing is sent anywhere) ---------- */
  function download(name, obj) {
    try {
      var blob = new Blob([JSON.stringify(obj, null, 1)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      return true;
    } catch (e) { return false; }
  }

  var UI = { store: store, S: S, add: add, t: t, L: L, R: R, RB: RB, marksB: marksB, ui: ui, PREFS_HTML: PREFS_HTML, loadPrefs: loadPrefs, applyPrefs: applyPrefs,
    wirePrefs: wirePrefs, FONT_STEPS: FONT_STEPS, nextFont: nextFont, fontStep: fontStep, toast: toast, sheet: sheet, closeSheet: closeSheet,
    wireSheet: wireSheet, today: today, registerSW: registerSW, esc: TX.esc, glossSetup: glossSetup, gloss: gloss, wireGloss: wireGloss, download: download };
  root.UI = UI;
})(typeof window !== 'undefined' ? window : globalThis);
