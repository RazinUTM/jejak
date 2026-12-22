/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * kelas: the projector player (Kelas mode, content schema 0.4). The teacher runs one lesson of a card from the pack's
 * plan: four segments in a fixed order (Ulang, Ajar, Latih, Semak; minutes advisory) and four decision points
 * (d1 after Semak Asas, d2 after Engsel, d3 after Biasa, d4 after Tiket Keluar), at which the teacher may add a
 * Baiki, a second worked example and hinge, a solve-together screen, or carry a skill into the next lesson's Ulang.
 * Pupils answer alone on mini whiteboards, paper or A-D cards. Routines: Semua Jawab (everyone commits before the
 * reveal), Kira Kelas (the teacher taps how many chose A-D and sees the misconception behind each wrong choice) and
 * Pasukan (teams of four; a team's score is the number of members right on each item; recognition for beating the
 * team's own previous score; no individual ranking, no speed bonus).
 * Content v0.4.1: a worked example a plan marks explain asks "Kenapa langkah ini betul?" at its rule step (three
 * reasons, pairs choose on mini whiteboards, Kira Kelas may count them; never scored); a Paper 2 item in parts opens
 * part by part, each part's right result shown before the next; Gaya SPM Kertas 2 uses the paper's bilingual layout.
 * Nothing about pupils is stored: the laptop keeps the class's place, the set code, class size, the carried skills,
 * the teams' last scores and class tallies per item (counts only), in localStorage mspm.kelas.v1.
 * Keys: Right, Space or PageDown = reveal the next part or go on; Left or PageUp = back; R reveal all; P teacher panel;
 * T Kira Kelas; S team scores; F full screen; Esc closes a panel.
 */
(function () {
  'use strict';
  var UI = window.UI, CT = window.CT, W = window.W, EX = window.EX, ML = window.ML, TX = window.TX, LS = window.LS, CK = window.CK;
  var t = UI.t, L = UI.L, R = UI.R, esc = TX.esc;
  var KEY = 'mspm.kelas.v1', PKEY = 'mspm.kelas.prefs';
  var CH = CT.chapter, CARDS = CH.cards, KP = CT.P.modes.kelas, TEAM = KP.team || { size: 4 }, DEC = {};
  (KP.plan.decisions || []).forEach(function (d) { DEC[d.id] = d; });
  var LESSONS = [];
  CARDS.forEach(function (c, ci) { CT.lessons(c.id).forEach(function (n) { LESSONS.push({ cid: c.id, n: n, ci: ci, many: CT.lessons(c.id).length > 1 }); }); });

  UI.add({
    'k.mode': ['Mod Kelas', 'Kelas mode'],
    'k.setup.h': ['Sediakan pelajaran', 'Set up the lesson'],
    'k.setup.p': ['Satu pelajaran 40 minit dalam empat segmen. Minit hanya panduan: guru bergerak pada titik keputusan. Murid menjawab sendiri di papan putih mini, kertas atau kad A–D. Aplikasi ini tidak menyimpan apa-apa tentang murid.',
      'One 40-minute lesson in four segments. The minutes are a guide: the teacher moves on at the decision points. Pupils answer alone on mini whiteboards, paper or A–D cards. This app stores nothing about pupils.'],
    'k.card': ['Kad', 'Card'], 'k.lesson': ['Pelajaran {i}', 'Lesson {i}'], 'k.plan': ['Rancangan pelajaran', 'Lesson plan'],
    'k.code': ['Kod set', 'Set code'], 'k.code.new': ['Kod baharu', 'New code'],
    'k.code.note': ['Kod yang sama memberi soalan yang sama pada skrin, lembaran dan skema.', 'The same code gives the same items on screen, worksheet and answer key.'],
    'k.size': ['Bilangan murid', 'Number of pupils'], 'k.teams': ['{n} pasukan berempat', '{n} teams of four'], 'k.teamOn': ['Skor pasukan', 'Team score'],
    'k.size.note': ['Untuk titik keputusan (1 dalam 3, 4 dalam 5) dan pasukan berempat.', 'For the decision points (1 in 3, 4 in 5) and teams of four.'],
    'k.ck': ['Cikgu pada skrin', 'Cikgu on screen'],
    'k.ck.note': ['Muncul pada skrin bahagian dan skrin akhir sahaja, dengan pose neutral.', 'Appears on the segment and end screens only, in neutral poses.'],
    'k.start': ['Mula pelajaran', 'Start the lesson'], 'k.resume': ['Sambung dari skrin {n}', 'Resume from screen {n}'],
    'k.print': ['Cetak lembaran, tiket dan skema', 'Print worksheet, slips and key'],
    'k.murid': ['Mod telefon murid', 'Pupil phone mode'],
    'k.items': ['{n} soalan', '{n} items'], 'k.min': ['{a}–{b} min', '{a}–{b} min'], 'k.segn': ['Segmen {i} daripada 4', 'Segment {i} of 4'],
    'k.carry': ['Dari tiket keluar lepas: {x}', 'From the last exit ticket: {x}'],
    'k.export': ['Simpan kiraan kelas (JSON)', 'Save class tallies (JSON)'], 'k.export.none': ['Belum ada kiraan kelas.', 'No class tallies yet.'],
    'k.export.note': ['Kiraan kelas per soalan, dikira oleh guru; tiada nama. Fail disimpan hanya apabila guru memilihnya.', 'Class tallies per item, counted by the teacher; no names. A file is saved only when the teacher chooses.'],
    'k.saved': ['Fail disimpan.', 'File saved.'],
    'm.semak-asas': ['Semak Asas', 'Basics check'], 'm.campur': ['Campur', 'Mixed review'], 'm.cari-silap': ['Cari Silap', 'Find the error'],
    'm.skrip-belum-lengkap': ['Skrip Belum Lengkap', 'Unfinished script'], 'm.apa-diminta': ['Apa Diminta', 'What is asked'], 'm.teka': ['Teka', 'Guess'],
    'm.kenal': ['Kenal', 'Key idea'], 'm.teroka': ['Teroka', 'Explore'], 'm.contoh': ['Contoh berlangkah', 'Worked example'], 'm.mula': ['Mula', 'Faded example'],
    'm.engsel': ['Engsel', 'Hinge question'], 'm.biasa': ['Biasa: lembaran', 'Biasa: worksheet'], 'm.pasukan': ['Pasukan', 'Team round'],
    'm.gaya-spm-k2': ['Gaya SPM Kertas 2', 'SPM style Paper 2'], 'm.tiket-keluar': ['Tiket Keluar', 'Exit ticket'], 'm.baiki': ['Baiki', 'Repair'], 'm.carry': ['Ulang tiket', 'Ticket review'],
    'rt.semua': ['Semua Jawab: setiap murid tulis jawapan di papan putih mini, kemudian semua angkat serentak.', 'Everyone Answers: each pupil writes on a mini whiteboard, then everyone holds it up together.'],
    'rt.second': ['Cubaan kedua: murid yang salah tadi jawab soalan baharu ini; yang betul semak jawapan rakan.', 'Second attempt: pupils who were wrong answer this new item; those who were right check a partner.'],
    'rt.teroka': ['Kelas meramal dahulu; guru menggerakkan nilai a, b atau c.', 'The class predicts first; the teacher moves a, b or c.'],
    'rt.contoh': ['Tulis langkah seterusnya sebelum setiap dedahan.', 'Write the next line before each reveal.'],
    'rt.mula': ['Kelas mengisi tempat kosong di papan putih mini, kemudian dedah.', 'The class fills the blank on mini whiteboards, then reveal.'],
    'rt.engsel': ['Setiap murid jawab sendiri dengan kad A–D, serentak. Kira dengan Kira Kelas (T): ini bukti untuk titik keputusan d2.', 'Every pupil answers alone with an A–D card, all at once. Count with Kira Kelas (T): this is the evidence for decision d2.'],
    'rt.biasa': ['Edarkan lembaran berkod set. Setiap murid menulis sendiri di atas kertas. Guru beredar dan membaca papan putih dan kertas.', 'Hand out the set-coded worksheet. Every pupil writes alone on paper. The teacher circulates and reads boards and papers.'],
    'rt.pasukan': ['Pasukan berempat, pencapaian bercampur. Setiap murid jawab sendiri dengan kad A–D; skor pasukan ialah bilangan ahli yang betul. Pasukan yang mengatasi skor sendiri kali lepas diiktiraf. Tiada ranking individu, tiada bonus kelajuan.',
      'Teams of four, mixed attainment. Every pupil answers alone with an A–D card; a team scores the number of its members who are right. A team that beats its own last score is recognised. No individual ranking, no speed bonus.'],
    'rt.silap': ['Berpasangan: tulis nombor baris yang salah dan huruf sebabnya. Selepas jawapan didedahkan, tulis baris yang diminta.', 'In pairs: write the number of the wrong line and the letter of the reason. After the reveal, write the line asked for.'],
    'k.silap.fix': ['Seterusnya, baris {n}:', 'Next, line {n}:'], 'k.silap.fixw': ['Tulis baris ini dengan betul.', 'Write this line correctly.'],
    'rt.skrip': ['Berpasangan: tulis baris terakhir yang hilang. Tanpanya markah penuh hilang.', 'In pairs: write the missing last line. Without it, full marks are lost.'],
    'rt.apa': ['Sebelum menyelesaikan: setiap murid tunjuk huruf apa yang diminta, dengan kad A–D.', 'Before solving: every pupil shows the letter of what is asked, with an A–D card.'],
    'rt.k2': ['Jawab di atas kertas, kemudian tanda kertas rakan dengan skema.', 'Answer on paper, then mark a partner\'s paper with the scheme.'],
    'rt.k2part': ['Murid menjawab bahagian ({p}) di atas kertas. Kemudian dedah jawapan betul dan skemanya.', 'Pupils answer part ({p}) on paper. Then reveal the right result and its scheme.'],
    'rt.k2paper': ['Murid membuat bahagian ({p}) di atas kertas. Kemudian dedah skemanya dan tanda kertas rakan.', 'Pupils do part ({p}) on paper. Then reveal its scheme and mark a partner\'s paper.'],
    'rt.why': ['Berpasangan: pilih sebab A, B atau C pada papan putih mini. Tiada markah.', 'In pairs: choose reason A, B or C on mini whiteboards. No marks.'],
    'k.confirm': ['Jawapan betul ({p}):', 'Right result ({p}):'], 'k.answer': ['Jawapan ({p}):', 'Answer ({p}):'],
    'k.part.scheme': ['Skema bahagian ({p})', 'Scheme for part ({p})'], 'k.part.paper': ['dibuat di atas kertas', 'done on paper'],
    'rt.tiket': ['Jawab di atas kertas dan serahkan sebelum keluar.', 'Answer on paper and hand it in before leaving.'],
    'k.q': ['Soalan {i} daripada {n}', 'Item {i} of {n}'], 'k.sheet.q': ['Lembaran, soalan {i}', 'Worksheet, item {i}'], 'k.second': ['Cubaan kedua', 'Second attempt'],
    'k.answer': ['Jawapan', 'Answer'], 'k.errors': ['Kesilapan yang biasa', 'Common errors'], 'k.if': ['Jika jawapan {v}:', 'If the answer is {v}:'],
    'k.steps': ['Jalan kira', 'Working'], 'k.reveal': ['Dedah', 'Reveal'], 'k.next': ['Seterusnya', 'Next'], 'k.back': ['Kembali', 'Back'],
    'k.hook': ['Teka · undi dengan tangan atau kad', 'Guess · vote with hands or cards'], 'k.nomarks': ['Tiada markah.', 'No marks.'],
    'k.check': ['Semak faham', 'Quick check'], 'k.why': ['Sebab', 'Why'], 'k.frame': ['Ayat bantu', 'Sentence frame'],
    'k.sheet.h': ['Lembaran Biasa · kod {c}', 'Biasa worksheet · code {c}'],
    'k.sheet.p': ['{n} soalan. Murid menulis jalan kira di atas kertas. Selepas itu, dedah jawapan satu demi satu.', '{n} items. Pupils write their working on paper. Then reveal the answers one by one.'],
    'k.r3b': ['Kertas 2 · {m} markah · jawab di atas kertas', 'Paper 2 · {m} marks · answer on paper'], 'k.scheme': ['Skema pemarkahan (tanda kertas rakan)', 'Marking scheme (mark a partner\'s paper)'],
    'k.exit.h': ['Tiket Keluar', 'Exit ticket'], 'k.conf': ['Seberapa yakin kamu dengan kad hari ini?', 'How confident are you with today\'s card?'],
    'k.conf.s': ['1 belum faham · 2 sedikit · 3 kebanyakannya · 4 yakin', '1 not yet · 2 a little · 3 mostly · 4 confident'],
    'k.silap.ask': ['Satu baris salah. Baris mana, dan kenapa?', 'One line is wrong. Which line, and why?'], 'k.reasons': ['Sebab', 'Reasons'],
    'k.silap.right': ['Penyelesaian yang betul', 'The correct solution'], 'k.carried': ['membawa kesilapan', 'carries the error'],
    'k.skrip.last': ['Baris terakhir yang hilang', 'The missing last line'],
    'k.mis.h': ['Selesaikan bersama', 'Solve together'], 'k.mis.q': ['Soalan baharu', 'A new item'], 'k.baiki.h': ['Baiki 5 minit: {x}', '5-minute Baiki: {x}'],
    'k.baiki.p': ['Satu contoh berlangkah, kemudian dua soalan. Murid yang masih salah mendapat Baiki dalam mod Murid.', 'One worked example, then two items. Pupils still wrong get Baiki in Murid mode.'],
    'k.end.h': ['Pelajaran selesai', 'Lesson complete'], 'k.end.acc': ['Ketepatan kelas dalam pusingan pasukan: {p}%', 'Class accuracy in the team round: {p}%'],
    'k.end.next': ['Pelajaran seterusnya: {x}', 'Next lesson: {x}'], 'k.end.setup': ['Kembali ke persediaan', 'Back to set-up'],
    'k.end.carry': ['Masuk Ulang pelajaran seterusnya: {x}', 'Into the next lesson\'s Ulang: {x}'],
    'k.end.murid': ['Murid yang salah pada tiket keluar meneruskan tangga kemahiran itu dalam mod Murid (telefon).', 'Pupils wrong on the exit ticket continue that skill\'s ladder in Murid mode (phone).'],
    'k.panel': ['Panel guru', 'Teacher panel'], 'k.tally': ['Kira Kelas', 'Class tally'], 'k.scores': ['Skor pasukan', 'Team scores'],
    'k.full': ['Skrin penuh', 'Full screen'], 'k.exit': ['Keluar', 'Exit'], 'k.pause': ['Jeda', 'Pause'], 'k.play': ['Teruskan jam', 'Resume clock'],
    'p.why': ['Kenapa tugasan ini', 'Why this task'], 'p.approach': ['Cara yang mungkin', 'Possible approach'], 'p.questions': ['Soalan utama', 'Key questions'],
    'p.support': ['Sokongan dan lanjutan', 'Support and extension'], 'p.note': ['Segmen ini', 'This segment'], 'p.stems': ['Ayat pemula perbincangan', 'Talk stems'],
    'p.decisions': ['Titik keputusan', 'Decision points'], 'p.frames': ['Ayat bantu murid', 'Pupil sentence frames'],
    'p.stem1': ['Terangkan langkah kamu kepada pasangan.', 'Explain your step to your partner.'], 'p.stem2': ['Mengapa kamu pilih jawapan itu?', 'Why did you choose that answer?'],
    'p.stem3': ['Siapa dapat jawapan lain? Bagaimana?', 'Who got a different answer? How?'], 'p.stem4': ['Apa yang sama, dan apa yang berbeza?', 'What is the same, and what is different?'],
    'p.keys': ['Kekunci: → atau Space seterusnya · ← kembali · R dedah semua · T Kira Kelas · S skor · P panel · F skrin penuh', 'Keys: → or Space next · ← back · R reveal all · T tally · S scores · P panel · F full screen'],
    'p.answers': ['Jawapan tidak ditunjukkan di sini kerana skrin ini dipancar. Gunakan skema yang dicetak.', 'Answers are not shown here because this screen is projected. Use the printed answer key.'],
    'ta.h': ['Kira Kelas: berapa murid pilih setiap jawapan?', 'Class tally: how many chose each answer?'], 'ta.most': ['Paling ramai memilih {l}.', 'Most chose {l}.'],
    'ta.show': ['Tunjuk maksud setiap pilihan', 'Show what each choice means'], 'ta.reset': ['Kosongkan', 'Clear'], 'ta.none': ['Tiada pilihan A–D pada skrin ini.', 'This screen has no A–D choices.'],
    'ta.key': ['jawapan betul', 'correct answer'], 'ta.add': ['Tambah satu untuk {l}', 'Add one for {l}'], 'ta.sub': ['Tolak satu untuk {l}', 'Take one from {l}'],
    'sc.team': ['Pasukan {i}', 'Team {i}'], 'sc.h': ['Berapa ahli setiap pasukan betul pada soalan ini?', 'How many members of each team are right on this item?'],
    'sc.reset': ['Set semula skor', 'Reset scores'], 'sc.none': ['Skor diisi pada soalan pusingan pasukan.', 'Scores are entered on the team-round items.'],
    'sc.of': ['{a} daripada {b}', '{a} of {b}'], 'sc.prev': ['kali lepas {p}%', 'last time {p}%'], 'sc.best': ['Rekod baharu pasukan', 'New team record'],
    'sc.bestn': ['(kali ke-{n})', '({n} so far)'], 'k.recs': ['Rekod baharu pasukan setakat ini:', 'New team records so far:'], 'k.recn': ['{n} kali', '{n}×'],
    'sc.enter': ['Isi skor pasukan (S)', 'Enter team scores (S)'], 'sc.members': ['{n} ahli', '{n} members'],
    'd.h': ['Titik keputusan {id}', 'Decision point {id}'], 'd.ok': ['Teruskan', 'Carry on'], 'd.added': ['Ditambah selepas skrin ini', 'Added after this screen'],
    'd.of': ['{n} daripada {m} murid', '{n} of {m} pupils'],
    'd1.q': ['Berapa murid masih salah selepas cubaan kedua?', 'How many pupils are still wrong after the second attempt?'], 'd1.add': ['Tambah Baiki 5 minit', 'Add a 5-minute Baiki'],
    'd2.q': ['Berapa murid betul pada soalan engsel?', 'How many pupils were right on the hinge question?'], 'd2.add': ['Tambah satu contoh dan engsel kedua', 'Add one worked example and a second hinge'],
    'd2.tally': ['Kira Kelas tadi: {a} daripada {b} betul.', 'Kira Kelas earlier: {a} of {b} right.'],
    'd3.q': ['Adakah satu kesilapan kelihatan pada banyak papan putih?', 'Does one error show on many whiteboards?'], 'd3.add': ['Tunjuk dan selesaikan bersama', 'Show it and solve together'],
    'd4.q': ['Soalan tiket keluar yang ramai murid salah:', 'Exit-ticket items many pupils got wrong:'], 'd4.mark': ['Ramai salah', 'Many wrong'],
    'k.over': ['lebih masa', 'over time']
  });

  /* ---------- state ---------- */
  var prefs = UI.loadPrefs(PKEY);
  UI.ui.lang = prefs.lang;      /* the saved language from the first screen on (applyPrefs runs once the header exists) */
  var store = UI.store.get(KEY, null) || {};
  if (!store.code) store.code = newCode();
  store.size = Math.min(50, Math.max(4, +store.size || 32));
  if (store.teamOn == null) store.teamOn = true;
  store.last = store.last || {}; store.place = store.place || {}; store.carry = store.carry || {}; store.log = store.log || [];
  if (!Array.isArray(store.teamPrev)) store.teamPrev = [];
  if (!Array.isArray(store.teamRec)) store.teamRec = [];       /* the team badge (P18): per team, records so far and the last date */
  store.cikgu = CK.set(store.cikgu);                            /* D3: female by default */
  if (!store.cid || !CT.cards[store.cid]) store.cid = CARDS[0].id;
  if (CT.lessons(store.cid).indexOf(+store.lesson) < 0) store.lesson = CT.lessons(store.cid)[0];
  function saveStore() { UI.store.set(KEY, store); }
  function newCode() { var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = ''; for (var i = 0; i < 4; i++) s += A[Math.floor(Math.random() * A.length)]; return s; }
  function teamSizes(n) {
    var k = Math.max(1, Math.ceil(n / (TEAM.size || 4))), base = Math.floor(n / k), extra = n % k, out = [];
    for (var i = 0; i < k; i++) out.push(base + (i < extra ? 1 : 0));
    return out;
  }
  var K = null;                                   /* the lesson being run */

  function $(sel, el) { return (el || document).querySelector(sel); }
  function modName(m) { return t('m.' + m); }
  var lessonKey = LS.lessonKey;
  function today() { return UI.today(); }

  /* ---------- the lesson as screens (js/core/lesson.js, shared with the print page) ---------- */
  function carriedFor(cid, n) { return LS.carried(store, cid, n); }
  function buildPlan(cid, n, code) { return LS.build(cid, n, code, carriedFor(cid, n)); }
  function maxReveal(s) {
    switch (s.type) {
      case 'r2': case 'mis': case 'silap': return 2;
      case 'hook': case 'kcheck': case 'teroka': case 'r3a': case 'exit': case 'apa': case 'skrip': return 1;
      case 'r3b': return s.it.parts && s.it.parts.length ? 2 * s.it.parts.length - 1 : 1;
      case 'r0': return r0Seq(s.it).seq.length;
      case 'r1': return s.it.steps.filter(function (x) { return x.open; }).length;
      default: return 0;
    }
  }
  var stepCount = LS.stepCount;
  /* a worked example's reveals: each step in turn; the step with an explanation prompt (it.explain, pack explain)
   * takes two: first its maths with "Kenapa langkah ini betul?" and three rules, then its say with the rule marked */
  function r0Seq(it) {
    var exAt = it.explain ? it.steps.map(function (x) { return x.id; }).indexOf(it.explain.step) : -1, seq = [];
    it.steps.forEach(function (x, i) { if (i === exAt) seq.push({ i: i, why: true }); seq.push({ i: i }); });
    return { seq: seq, exAt: exAt };
  }
  /* is the explanation prompt on screen (asked, or just answered)? */
  function r0Why(s) {
    if (s.type !== 'r0' || !s.it.explain || !K.rv) return null;
    var q = r0Seq(s.it), last = q.seq[K.rv - 1];
    return last && last.i === q.exAt ? { asking: !!last.why } : null;
  }

  /* ---------- set-up screen ---------- */
  function setup() {
    K = null;
    var app = document.getElementById('app');
    app.className = 'kl kl-setup-mode';
    var card = CT.cards[store.cid], pl = CT.plan(store.cid, store.lesson), many = CT.lessons(store.cid).length > 1;
    var place = store.place[lessonKey(store.cid, store.lesson)], carry = carriedFor(store.cid, store.lesson);
    var html = '<header class="kl-top"><span class="kl-brand">' + LOGO + '<b>JEJAK</b> ' + esc(t('app.sub')) + ' · ' + esc(t('k.mode')) + '</span>' + UI.PREFS_HTML + '</header>';
    html += '<main class="kl-setup"><h1>' + esc(t('k.setup.h')) + '</h1><p class="muted">' + esc(t('k.setup.p')) + '</p>';
    html += '<section class="kl-box"><h2>' + esc(t('k.card')) + ' · ' + R(CH.title) + '</h2><div class="kl-cards">';
    LESSONS.forEach(function (x) {
      var c = CT.cards[x.cid], on = x.cid === store.cid && x.n === store.lesson;
      html += '<button type="button" class="kl-card' + (on ? ' on' : '') + '" data-card="' + x.cid + '" data-lesson="' + x.n + '" aria-pressed="' + on + '"><span class="num-b">' + (x.ci + 1) + '</span><span><b>' + R(c.title) + '</b>' +
        '<small>' + (x.many ? esc(t('k.lesson', { i: x.n })) + ' · ' : '') + esc(CT.plan(x.cid, x.n).skills.map(function (s) { return s.replace(/^.*\./, ''); }).join(', ')) + '</small></span></button>';
    });
    html += '</div></section>';
    html += '<section class="kl-box"><h2>' + esc(t('k.plan')) + ' · ' + R(card.title) + (many ? ' · ' + esc(t('k.lesson', { i: store.lesson })) : '') + '</h2><table class="kl-plan"><tbody>' +
      pl.segments.map(function (g) {
        var dec = (KP.plan.decisions || []).filter(function (d) { return g.steps.some(function (st) { return st.module === d.after; }); });
        return '<tr><td class="kp-min">' + esc(t('k.min', { a: g.from, b: g.to })) + '</td><td><b>' + R(g.name) + '</b> · ' + g.steps.map(function (st) {
          var c = stepCount(st); return esc(modName(st.module)) + (c && st.items ? ' ' + c : '');
        }).join(' · ') + (g.seg === 'ulang' && carry.length ? ' · <i>' + esc(t('k.carry', { x: carry.map(function (s) { return ML.textOf(L(CT.skills[s].title)); }).join(', ') })) + '</i>' : '') +
          '<br><small class="muted">' + R(g.does) + (dec.length ? ' ' + dec.map(function (d) { return '<b>' + d.id + '</b> ' + R(d['if']); }).join(' ') : '') + '</small></td></tr>';
      }).join('') + '</tbody></table></section>';
    var sizes = teamSizes(store.size);
    html += '<section class="kl-box kl-opts"><div><h2>' + esc(t('k.code')) + '</h2><div class="form-row"><input class="inp" id="k-code" maxlength="8" value="' + esc(store.code) + '" aria-label="' + esc(t('k.code')) + '" spellcheck="false" autocomplete="off">' +
      '<button type="button" class="btn" data-k="newcode">' + esc(t('k.code.new')) + '</button></div><p class="muted small">' + esc(t('k.code.note')) + '</p></div>' +
      '<div><h2>' + esc(t('k.size')) + '</h2><div class="form-row"><input class="inp inp-num" id="k-size" type="number" inputmode="numeric" min="4" max="50" value="' + store.size + '" aria-label="' + esc(t('k.size')) + '">' +
      '<span class="muted small">' + esc(t('k.teams', { n: sizes.length })) + '</span><label class="switch"><input type="checkbox" id="k-teamon"' + (store.teamOn ? ' checked' : '') + '> ' + esc(t('k.teamOn')) + '</label></div>' +
      '<p class="muted small">' + esc(t('k.size.note')) + '</p>' + recLine() + '</div>' +
      '<div><h2>' + esc(t('k.ck')) + '</h2><div class="cpick" role="radiogroup" aria-label="' + esc(t('k.ck')) + '">' + ['p', 'l'].map(function (k) {
        return '<button type="button" class="cpk" role="radio" aria-checked="' + (store.cikgu === k) + '" data-ck="' + k + '">' + CK.face('satu', k) + '<span>' + esc(t('ck.' + k)) + '</span></button>';
      }).join('') + '</div><p class="muted small">' + esc(t('k.ck.note')) + '</p></div></section>';
    html += '<div class="kl-go"><button type="button" class="btn btn-p" data-k="start">' + esc(t('k.start')) + '</button>' +
      (place && (place.si > 0 || place.k > 0) ? '<button type="button" class="btn" data-k="resume">' + esc(t('k.resume', { n: place.n || 1 })) + '</button>' : '') +
      '<a class="btn" href="' + printURL() + '" target="_blank" rel="noopener">' + esc(t('k.print')) + '</a>' +
      '<a class="btn" href="index.html">' + esc(t('k.murid')) + '</a></div>' +
      '<section class="kl-box"><p class="small">' + esc(t('k.export.note')) + '</p><div class="form-row"><button type="button" class="btn" data-k="export"' + (store.log.length ? '' : ' disabled') + '>' + esc(t('k.export')) + '</button>' +
      (store.log.length ? '' : '<span class="muted small">' + esc(t('k.export.none')) + '</span>') + '</div></section>' +
      '<p class="muted small">' + esc(t('draft')) + ' ' + esc(t('p.keys')) + '</p></main>';
    app.innerHTML = html;
    UI.applyPrefs(prefs);
    UI.wirePrefs(prefs, { lang: setup, guide: guideSetup });
  }
  /* the teams that have set a new record so far, by number only (no names) */
  function recLine() {
    var x = store.teamRec.map(function (r, i) { return r && r.n ? '<span>' + esc(t('sc.team', { i: i + 1 }) + ': ' + t('k.recn', { n: r.n })) + '</span>' : ''; }).filter(Boolean);
    return x.length ? '<p class="small k-recs">★ ' + esc(t('k.recs')) + ' ' + x.join(' · ') + '</p>' : '';
  }
  function printURL() { return 'cetak.html?kad=' + encodeURIComponent(store.cid) + '&p=' + store.lesson + '&kod=' + encodeURIComponent(store.code) + '&lang=' + prefs.lang; }
  function guideSetup() { UI.sheet('<p>' + esc(t('k.setup.p')) + '</p><p>' + esc(t('p.keys')) + '</p><p class="muted">' + esc(t('pref.guide.line')) + '</p>', { title: t('pref.guide') }); }
  function readInputs() {
    var el = document.getElementById('k-code');
    if (el) { var v = String(el.value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, ''); if (v.length >= 3) store.code = v.slice(0, 8); }
    var sz = document.getElementById('k-size');
    if (sz && +sz.value) store.size = Math.min(50, Math.max(4, Math.round(+sz.value)));
  }
  function exportLog() {
    var out = { app: 'JEJAK Matematik SPM', kind: 'kelas-tallies', schema: 1, saved: today(), chapter: CH.id,
      note: 'Class tallies per item, counted by the teacher (pack logging policy). No names.', lessons: store.log };
    if (UI.download('mspm-kelas-' + today() + '.json', out)) UI.toast(esc(t('k.saved')));
  }
  function onSetupClick(e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.card) { readInputs(); store.cid = b.dataset.card; store.lesson = +b.dataset.lesson; saveStore(); setup(); return; }
    if (b.dataset.k === 'newcode') { readInputs(); store.code = newCode(); saveStore(); setup(); return; }
    if (b.dataset.ck) { readInputs(); store.cikgu = CK.set(b.dataset.ck); saveStore(); setup(); var pk = document.querySelector('[data-ck="' + store.cikgu + '"]'); if (pk) pk.focus(); return; }
    if (b.dataset.k === 'export') { exportLog(); return; }
    if (b.dataset.k === 'start' || b.dataset.k === 'resume') {
      readInputs(); var tg = document.getElementById('k-teamon'); store.teamOn = !!(tg && tg.checked); saveStore();
      begin(b.dataset.k === 'resume');
    }
  }
  function onSetupChange(e) { if (e.target && e.target.id === 'k-size') { readInputs(); saveStore(); setup(); var s = document.getElementById('k-size'); if (s) s.focus(); } }

  /* ---------- the lesson ---------- */
  var LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0F766E"/><path d="M7 9c3 13.5 15 13.5 18 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="19" r="2.3" fill="#FDE68A"/></svg>';
  function begin(resume) {
    var segs = buildPlan(store.cid, store.lesson, store.code);
    K = { cid: store.cid, lesson: store.lesson, code: store.code, segs: segs, si: 0, k: 0, rv: 0, t0: Date.now(), paused: 0, pausedAt: null,
      tally: {}, marks: {}, dec: {}, ins: {}, insN: 0, panel: false, ov: null, size: store.size, sizes: teamSizes(store.size), teamOn: store.teamOn,
      carried: carriedFor(store.cid, store.lesson) };
    var place = store.place[lessonKey(K.cid, K.lesson)];
    if (resume && place && segs[place.si]) { K.si = place.si; K.k = Math.min(place.k || 0, segs[place.si].sc.length - 1); }
    var app = document.getElementById('app');
    app.className = 'kl';
    app.innerHTML = '<header class="kl-top"><span class="kl-brand">' + LOGO + '</span><div class="kl-title"></div><nav class="kl-line" aria-label="Segmen"></nav>' +
      '<span class="kl-clock" aria-live="off"></span><div class="kl-tools">' +
      '<button type="button" class="kbtn" data-k="full" title="' + esc(t('k.full')) + ' (F)" aria-label="' + esc(t('k.full')) + '">⛶</button>' + UI.PREFS_HTML +
      '<button type="button" class="kbtn" data-k="exit">' + esc(t('k.exit')) + '</button></div></header>' +
      '<div class="kl-body"><main class="kl-stage" id="stage" tabindex="-1"></main><aside class="kl-panel" id="panel" hidden></aside></div>' +
      '<footer class="kl-foot"><button type="button" class="kbtn kb-big" data-k="prev">← ' + esc(t('k.back')) + '</button>' +
      '<button type="button" class="kbtn kb-mid" data-k="tally" title="T">' + esc(t('k.tally')) + '</button>' +
      '<button type="button" class="kbtn kb-mid" data-k="scores" title="S">' + esc(t('k.scores')) + '</button>' +
      '<button type="button" class="kbtn kb-mid" data-k="panel" title="P">' + esc(t('k.panel')) + '</button><span class="kl-where"></span>' +
      '<button type="button" class="kbtn kb-big" data-k="reveal">' + esc(t('k.reveal')) + ' (R)</button><button type="button" class="kbtn kb-big kb-p" data-k="next">' + esc(t('k.next')) + ' →</button></footer>' +
      '<div class="kl-ov" id="ov" hidden></div>';
    UI.applyPrefs(prefs);
    UI.wirePrefs(prefs, { lang: function () { relang(); }, font: function () { draw(); }, guide: function () { togglePanel(true); } });
    clearInterval(K.timer); K.timer = setInterval(tick, 1000);
    draw();
  }
  /* language switch mid-lesson: the screens are the same objects, so only the chrome is drawn again */
  function relang() {
    var keep = K; clearInterval(K.timer);
    var segs = K.segs; begin(false); Object.keys(keep).forEach(function (k) { if (k !== 'timer') K[k] = keep[k]; }); K.segs = segs;
    clearInterval(K.timer); K.timer = setInterval(tick, 1000); draw();
  }
  function cur() { return K.segs[K.si].sc[K.k]; }
  function screenNo() { var n = 0; for (var i = 0; i < K.si; i++) n += K.segs[i].sc.length; return n + K.k + 1; }
  function screensTotal() { return K.segs.reduce(function (a, g) { return a + g.sc.length; }, 0); }
  function savePlace() { store.place[lessonKey(K.cid, K.lesson)] = { si: K.si, k: K.k, n: screenNo() }; saveStore(); }

  function elapsedMin() { var now = K.pausedAt || Date.now(); return (now - K.t0 - K.paused) / 60000; }
  function tick() {
    if (!K) return;
    var m = elapsedMin(), mm = Math.floor(m), ss = Math.floor((m - mm) * 60);
    var c = $('.kl-clock'); if (c) c.innerHTML = '<button type="button" class="kbtn kb-clock" data-k="clock" title="' + esc(t(K.pausedAt ? 'k.play' : 'k.pause')) + '">' + (K.pausedAt ? '▶ ' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss + '</button>';
    document.querySelectorAll('.kl-line .seg-chip').forEach(function (el) {
      var g = K.segs[+el.dataset.si]; el.classList.toggle('late', +el.dataset.si === K.si && m > g.to + 0.5);
    });
  }
  function drawTop() {
    var card = CT.cards[K.cid], many = CT.lessons(K.cid).length > 1;
    $('.kl-title').innerHTML = '<b>' + R(card.title) + '</b><small>' + (many ? esc(t('k.lesson', { i: K.lesson })) + ' · ' : '') + esc(t('k.code')) + ' ' + esc(K.code) + '</small>';
    $('.kl-line').innerHTML = K.segs.filter(function (g) { return g.si >= 0; }).map(function (g) {
      return '<button type="button" class="seg-chip' + (g.si === K.si ? ' on' : '') + (g.si < K.si ? ' done' : '') + '" data-si="' + g.si + '" title="' + esc(ML.textOf(L(g.seg.name))) + '"><span>' + g.from + '</span>' + R(g.seg.name) + '</button>';
    }).join('');
    var s = cur(), g = K.segs[K.si];
    $('.kl-where').textContent = (g.si >= 0 ? ML.textOf(L(g.seg.name)) + (s.mod ? ' · ' + modName(s.mod) : '') + ' · ' : '') + screenNo() + '/' + screensTotal();
    var rb = $('[data-k="reveal"]'); if (rb) rb.disabled = K.rv >= maxReveal(s);
    tick();
  }

  /* ---------- drawing one screen ---------- */
  function slotsHTML(slots, answer) {
    return '<div class="k-slots">' + slots.map(function (s) {
      var v = answer ? answer[s.k] : undefined, has = v !== undefined && answer;
      if (s.type === 'choice') {
        return '<div class="k-slot k-choice">' + (s.label ? '<span>' + R(s.label) + '</span>' : '') + '<span class="k-chs">' + s.opts.map(function (o) {
          return '<span class="k-ch' + (has && o.k === v ? ' on' : '') + '">' + R(o.t) + '</span>';
        }).join('<span class="k-or">' + esc(t('w.or')) + '</span>') + '</span></div>';
      }
      if (s.type === 'chips') return '<div class="k-slot">' + (has ? TX.tex(v.join(',\\; ')) : '<span class="k-box"></span><span class="k-or">' + esc(t('w.and')) + '</span><span class="k-box"></span>') + '</div>';
      return '<div class="k-slot">' + (s.label ? '<span>' + R(s.label) + '</span>' : '') + (has ? '<span class="k-box on">' + TX.tex(TX.numTex(v)) + '</span>' : '<span class="k-box"></span>') + (s.unit ? '<span>' + esc(s.unit) + '</span>' : '') + '</div>';
    }).join('') + '</div>';
  }
  function errorsHTML(it) {
    var f = CT.fam(it.family); if (!f.distractors) return '';
    var seen = {}, rows = [];
    f.distractors(it.P).forEach(function (d) {
      if (!d.values || !d.mis || !d.mis.length || rows.length >= 3) return;
      var m = CT.mis[d.mis[0]]; if (!m || seen[m.id]) return; seen[m.id] = 1;
      var shown = it.slots.filter(function (s) { return d.values[s.k] !== undefined; }).map(function (s) { return L(CT.labelled(s, d.values[s.k])); }).join('; ');
      rows.push('<li><span class="k-if">' + TX.rich(t('k.if', { v: shown })) + '</span> <b>' + R(m.name) + '.</b> ' + R(m.feedback) + '</li>');
    });
    return rows.length ? '<div class="k-errs"><h3>' + esc(t('k.errors')) + '</h3><ul>' + rows.join('') + '</ul></div>' : '';
  }
  function stepsHTML(steps, n, opts) {
    opts = opts || {};
    return '<ol class="steps k-steps">' + steps.slice(0, n).map(function (s, i) { return W.stepHTML(s, i + 1, { fresh: (i === n - 1 && opts.fresh) || (opts.hi && opts.hi.indexOf(s.id) >= 0), marks: !!opts.marks }); }).join('') + '</ol>';
  }
  function figK(fig) { return fig ? '<div class="k-fig">' + W.figHTML(fig, { w: 420, h: 300, labels: true, fs: 15 }) + '</div>' : ''; }
  function qHTML(tag, ask) { return '<div class="k-q"><div class="k-tag">' + esc(tag) + '</div><div class="k-ask">' + R(ask) + '</div></div>'; }
  /* the sentence frames a family's answers use (pack frames) */
  function framesFor(fid) {
    var short = fid.replace(/^.*\./, ''), f = CT.fam(fid), ids = [];
    if (short === 'f01') ids = ['quad-yes', 'quad-no'];
    else if (short === 'f07') ids = ['root'];
    else if (f.asks) ids = ['reject', 'answer'];
    return ids;
  }
  function frameHTML(ids) {
    var list = ids.map(CT.frame).filter(Boolean);
    return list.length ? '<div class="k-frame"><b>' + esc(t('k.frame')) + ':</b> ' + list.map(function (f) { return R(f.text); }).join(' · ') + '</div>' : '';
  }
  function itemTag(s) {
    if (s.mod === 'carry') return t('k.carry', { x: ML.textOf(L(CT.skills[s.carry].title)) });
    if (s.mod === 'baiki') return modName('baiki');
    if (s.second) return modName(s.mod) + ' · ' + t('k.second') + ' · ' + t('k.q', { i: s.n, n: s.of });
    if (s.sheet) return t('k.sheet.q', { i: s.n });
    return modName(s.mod) + (s.of > 1 ? ' · ' + t('k.q', { i: s.n, n: s.of }) : '');
  }
  function routineOf(s) {
    if (s.second) return 'rt.second';
    return { 'semak-asas': 'rt.semua', campur: 'rt.semua', carry: 'rt.semua', baiki: 'rt.semua', 'cari-silap': 'rt.silap', 'skrip-belum-lengkap': 'rt.skrip', 'apa-diminta': 'rt.apa',
      teroka: 'rt.teroka', contoh: 'rt.contoh', mula: 'rt.mula', engsel: 'rt.engsel', biasa: 'rt.biasa', pasukan: 'rt.pasukan', 'gaya-spm-k2': 'rt.k2', 'tiket-keluar': 'rt.tiket' }[s.mod];
  }
  function optsHTML(options, s, big) {
    return '<div class="k-opts' + (big ? ' k-opts4' : '') + '">' + options.map(function (o, i) {
      var mis = K.rv && !o.correct && o.mis && o.mis[0] && CT.mis[o.mis[0]];
      return '<div class="k-opt' + (K.rv && o.correct ? ' right' : '') + (K.rv && !o.correct ? ' dim' : '') + '"><span class="opt-l">' + (o.label || 'ABCD'[i]) + '</span><span>' + R(o.text) + (mis ? '<small class="k-mis">' + R(mis.name) + '</small>' : '') + '</span>' +
        (o.fig ? W.figHTML(o.fig, { w: 180, h: 120 }) : '') + tallyBadge(s, i) + '</div>';
    }).join('') + '</div>';
  }

  /* the three rules of an explanation prompt, as the class sees them; done marks the right one and names the
   * misconception a foil carries */
  function whyK(ex, done, s) {
    return '<div class="k-opts k-why">' + ex.options.map(function (o, i) {
      var mis = done && !o.correct && o.mis && o.mis[0] && CT.mis[o.mis[0]];
      return '<div class="k-opt' + (done && o.correct ? ' right' : '') + (done && !o.correct ? ' dim' : '') + '"><span class="opt-l">' + esc(o.label || 'ABC'[i]) + '</span><span>' + R(W.ruleT(o)) +
        (mis ? '<small class="k-mis">' + R(mis.name) + '</small>' : '') + '</span>' + tallyBadge(s, i) + '</div>';
    }).join('') + '</div>';
  }
  /* Gaya SPM Kertas 2 in the paper's layout (it.exam; pack bilingual.exam_stem, provisional: the Malay text, the
   * English beneath, marks in both languages). One part: the scheme at the reveal. In parts (pack ladder.paper2):
   * each part opens, then its right result (confirm) and its marking lines are shown before the next part opens. */
  function examQ(tag, askT, marksT) {
    return '<div class="k-q"><div class="k-tag">' + esc(tag) + '</div><div class="k-ask exam"><div class="exam-q">' + UI.RB(askT) + '</div>' + (marksT ? UI.marksB(marksT) : '') + '</div></div>';
  }
  function schemeK(lines, title, noNote) {
    return '<h3>' + esc(title) + '</h3><ol class="steps k-steps">' + lines.map(function (y, j) { return W.stepHTML(y, j + 1, {}); }).join('') + '</ol>' +
      (noNote ? '' : '<p class="muted small">' + esc(t('mark.note')) + '</p>');
  }
  function r3bHTML(s) {
    var it = s.it, tag = t('k.r3b', { m: it.paper.marks });
    if (!it.parts || !it.parts.length) {
      return '<div class="k-cols"><div class="k-left">' + examQ(tag, it.ask, it.exam && it.exam.marks) + figK(it.figure) + (K.rv ? '' : '<p class="k-routine small">' + esc(t('rt.k2')) + '</p>') + '</div><div class="k-right">' +
        (K.rv ? schemeK(it.paper.scheme, t('k.scheme')) : '') + '</div></div>';
    }
    /* parts: the stem, the figure and the earlier parts' right results on the left; the part being asked on the right,
     * then its right result and marking lines there once revealed (a sketch answered on paper goes on the left) */
    var byId = {}; it.steps.forEach(function (x) { byId[x.id] = x; });
    var openN = Math.floor(K.rv / 2) + 1, doneN = Math.ceil(K.rv / 2), cur = it.parts[openN - 1], curDone = doneN === openN;
    var resOf = function (q) { return q.confirm || (q.slots ? CT.slotsT(q.slots, q.answer) : null); };
    var f = CT.fam(it.family), sketch = cur.paperOnly && curDone && f.figure ? f.figure(it.P, 'R0') : null;
    var left = '<div class="k-q"><div class="k-tag">' + esc(tag) + '</div><div class="k-ask exam"><div class="exam-q">' + UI.RB(it.stem) + '</div></div></div>' + figK(it.figure) +
      it.parts.slice(0, openN - 1).map(function (q) {
        var res = resOf(q);
        return '<div class="k-part-done"><b>(' + esc(q.id) + ')</b> ' + (res ? R(res) : esc(t('k.part.paper'))) + '</div>';
      }).join('') + (sketch ? figK(sketch) : '');
    var res = resOf(cur);
    var right = '<div class="k-part' + (curDone ? ' k-part-ans' : '') + '"><div class="k-ask exam exam-part"><span class="exam-l">(' + esc(cur.id) + ')</span><div class="exam-q">' + UI.RB(cur.ask) + '</div>' + UI.marksB(cur.marksText) + '</div></div>' +
      (curDone ? (res ? '<div class="fb fb-info k-fb"><b>' + esc(t(cur.confirm ? 'k.confirm' : 'k.answer', { p: cur.id })) + '</b> ' + R(res) + '</div>' : '') +
        schemeK(cur.steps.map(function (id) { return byId[id]; }), t('k.part.scheme', { p: cur.id }), openN < it.parts.length) :
        '<p class="k-routine small">' + esc(t(cur.paperOnly ? 'rt.k2paper' : 'rt.k2part', { p: cur.id })) + '</p>');
    return '<div class="k-cols"><div class="k-left">' + left + '</div><div class="k-right">' + right + '</div></div>';
  }

  /* Cikgu on the projector (D9): neutral poses only, never the prayer or card poses; segment and end screens only */
  var SEG_POSE = { ulang: 'fikir', ajar: 'tunjuk', latih: 'tulis', semak: 'satu' };
  function ckK(pose, cls) { return CK.img(CK.NEUTRAL.indexOf(pose) >= 0 ? pose : 'satu', store.cikgu, cls); }
  function draw() {
    if (!K) return;
    var s = cur(), g = K.segs[K.si], card = CT.cards[K.cid], st = $('#stage'), html = '';
    st.className = 'kl-stage ks-' + s.type;
    switch (s.type) {
      case 'seg':
        var sg = g.seg, decs = (KP.plan.decisions || []).filter(function (d) { return sg.steps.some(function (x) { return x.module === d.after; }); });
        html = '<div class="k-intro k-seg k-ckrow"><div class="k-cktxt"><div class="k-tag">' + esc(t('k.min', { a: g.from, b: g.to })) + ' · ' + esc(t('k.segn', { i: g.si + 1 })) + '</div><h1>' + R(sg.name) + '</h1><p class="k-does">' + R(sg.does) + '</p>' +
          '<ol class="k-steplist">' + sg.steps.map(function (x) { var c = stepCount(x); return '<li>' + esc(modName(x.module)) + (c && x.items ? ' · ' + esc(t('k.items', { n: c })) : '') + '</li>'; }).join('') + '</ol>' +
          (sg.seg === 'ulang' && K.carried.length ? '<p class="k-routine small">' + esc(t('k.carry', { x: K.carried.map(function (x) { return ML.textOf(L(CT.skills[x].title)); }).join(', ') })) + '</p>' : '') +
          decs.map(function (d) { return '<p class="k-dec-rule"><b>' + d.id + '</b> ' + R(d['if']) + ' → ' + R(d.then) + '</p>'; }).join('') + '</div>' + ckK(SEG_POSE[sg.seg] || 'satu', 'k-ck') + '</div>';
        break;
      case 'r2':
        /* reveal 1: answer and the common errors beside the question; reveal 2: the answer moves under the question
         * and the worked steps take the right column (the errors were discussed at reveal 1; Kembali shows them again) */
        var qL = qHTML(itemTag(s), s.it.ask) + figK(s.it.figure);
        if (K.rv >= 2) html = '<div class="k-cols"><div class="k-left">' + qL + slotsHTML(s.it.slots, s.it.answer) + '</div><div class="k-right"><h3>' + esc(t('k.steps')) + '</h3>' +
          stepsHTML(CT.fam(s.it.family).steps(s.it.P), 99) + '</div></div>';
        else html = '<div class="k-cols"><div class="k-left">' + qL + (K.rv === 0 && !s.sheet ? '<p class="k-routine small">' + esc(t(routineOf(s) || 'rt.semua')) + '</p>' : '') +
          (K.rv === 0 ? frameHTML(framesFor(s.it.family)) : '') + '</div><div class="k-right">' +
          slotsHTML(s.it.slots, K.rv >= 1 ? s.it.answer : null) + (K.rv >= 1 ? errorsHTML(s.it) : '') + '</div></div>';
        break;
      case 'mis':
        var mm = CT.mis[s.mis];
        html = '<div class="k-cols"><div class="k-left"><div class="k-tag">' + esc(t('k.mis.h')) + '</div><div class="fb fb-warm k-fb"><b>' + R(mm.name) + '.</b> ' + R(mm.feedback) + '</div>' +
          qHTML(t('k.mis.q'), s.it.ask) + figK(s.it.figure) + '</div><div class="k-right">' + slotsHTML(s.it.slots, K.rv >= 1 ? s.it.answer : null) +
          (K.rv >= 2 ? '<h3>' + esc(t('k.steps')) + '</h3>' + stepsHTML(CT.fam(s.it.family).steps(s.it.P), 99) : '') + '</div></div>';
        break;
      case 'hook':
        var hk = card.hook;
        html = '<div class="k-q"><div class="k-tag">' + esc(t('k.hook')) + '</div><div class="k-ask">' + R(hk.prompt) + '</div></div><div class="k-opts k-opts4">' + hk.opts.map(function (o, i) {
          return '<div class="k-opt' + (K.rv && i === hk.ans ? ' right' : '') + '"><span class="opt-l">' + 'ABCD'[i] + '</span><span>' + R(o) + '</span>' + tallyBadge(s, i) + '</div>';
        }).join('') + '</div>' + (K.rv ? '<div class="fb fb-info k-fb">' + R(hk.reveal) + ' <i>' + esc(t('k.nomarks')) + '</i></div>' : '');
        break;
      case 'kenal':
        var kn = card.kenal[s.i];
        html = '<div class="k-kenal"><div class="k-tag">' + esc(modName('kenal')) + ' · ' + (s.i + 1) + '/' + card.kenal.length + '</div><h1>' + R(kn.title) + '</h1><div class="k-cols"><div class="k-left"><p class="k-body">' + R(kn.body) + '</p></div>' +
          (kn.figure ? '<div class="k-right">' + figK(kn.figure) + '</div>' : '') + '</div></div>';
        break;
      case 'kcheck':
        var ck = card.kenal[s.i].check;
        html = '<div class="k-q"><div class="k-tag">' + esc(t('k.check')) + ' · ' + R(card.kenal[s.i].title) + '</div><div class="k-ask">' + R(ck.ask) + '</div></div><div class="k-opts">' + ck.opts.map(function (o, i) {
          var mis = K.rv && i !== ck.ans && ck.mis && ck.mis[i] && ck.mis[i][0] && CT.mis[ck.mis[i][0]];
          return '<div class="k-opt' + (K.rv && i === ck.ans ? ' right' : '') + (K.rv && i !== ck.ans ? ' dim' : '') + '"><span class="opt-l">' + 'ABC'[i] + '</span><span>' + R(o) + (mis ? '<small class="k-mis">' + R(mis.name) + '</small>' : '') + '</span>' + tallyBadge(s, i) + '</div>';
        }).join('') + '</div>' + (K.rv ? '<div class="fb fb-info k-fb"><b>' + esc(t('k.why')) + ':</b> ' + R(ck.why) + '</div>' : '');
        break;
      case 'teroka':
        html = '<div class="k-ex"></div>';
        break;
      case 'r0':
        var q0 = r0Seq(s.it), last0 = K.rv ? q0.seq[K.rv - 1] : null, shown0 = last0 ? last0.i + 1 : 0, ex0 = s.it.explain, asking0 = !!(last0 && last0.why);
        var lines0 = '<ol class="steps k-steps">' + s.it.steps.slice(0, shown0).map(function (y, j) {
          if (j === q0.exAt && asking0) return W.stepHTML(y, j + 1, { why: ex0.prompt, fresh: true, marks: false, inner: whyK(ex0, false, s) });
          if (j === q0.exAt) return W.stepHTML(y, j + 1, { fresh: j === shown0 - 1, marks: false, inner: j === shown0 - 1 ? whyK(ex0, true, s) : W.whyLine(ex0) });
          return W.stepHTML(y, j + 1, { fresh: j === shown0 - 1, marks: false });
        }).join('') + '</ol>';
        html = '<div class="k-cols"><div class="k-left">' + qHTML(modName(s.mod === 'baiki' ? 'baiki' : 'contoh') + ' · ' + ML.textOf(L(s.it.title)), s.it.ask) + figK(s.it.figure) + '</div><div class="k-right">' +
          lines0 + (asking0 ? '<p class="k-routine small">' + esc(t('rt.why')) + '</p>' : K.rv < q0.seq.length ? '<p class="k-routine small">' + esc(t('rt.contoh')) + '</p>' : '') + '</div></div>';
        break;
      case 'r1':
        var opens = 0, out = '', shownOpen = K.rv;
        for (var i = 0; i < s.it.steps.length; i++) {
          var x = s.it.steps[i];
          if (x.open) {
            if (opens < shownOpen) out += W.stepHTML(x, i + 1, { fresh: opens === shownOpen - 1, marks: false });
            else { out += W.stepHTML(x, i + 1, { open: true, inner: slotsHTML(x.blank.slots, null), marks: false }); break; }
            opens++;
          } else out += W.stepHTML(x, i + 1, { marks: false });
        }
        html = '<div class="k-cols"><div class="k-left">' + qHTML(modName('mula') + ' · ' + ML.textOf(L(s.it.title)), s.it.ask) + figK(s.it.figure) + '</div><div class="k-right"><ol class="steps k-steps">' + out + '</ol></div></div>';
        break;
      case 'sheet':
        html = '<div class="k-intro"><div class="k-tag">' + esc(t('k.min', { a: g.from, b: g.to })) + '</div><h1>' + esc(t('k.sheet.h', { c: K.code })) + '</h1><p class="k-routine">' + esc(t('rt.biasa')) + '</p>' +
          '<p>' + esc(t('k.sheet.p', { n: s.items.length })) + '</p><p><a class="btn" href="' + printURL() + '" target="_blank" rel="noopener">' + esc(t('btn.print')) + '</a></p></div>';
        break;
      case 'team-intro':
        html = '<div class="k-intro"><div class="k-tag">' + esc(t('k.min', { a: g.from, b: g.to })) + ' · ' + esc(t('k.items', { n: s.n })) + '</div><h1>' + esc(modName('pasukan')) + '</h1><p class="k-routine">' + esc(t('rt.pasukan')) + '</p>' +
          (K.teamOn ? '<p class="muted">' + esc(t('k.teams', { n: K.sizes.length })) + '</p>' : '') + '</div>';
        break;
      case 'r3a':
        var tag = s.hinge ? modName('engsel') + (s.hinge2 ? ' · 2' : '') : s.team ? modName('pasukan') + ' · ' + t('k.q', { i: s.n, n: s.of }) : itemTag(s);
        var optsH = optsHTML(s.it.options, s, !s.it.figure);
        var extra = (K.rv === 0 && (s.hinge || s.team) ? '<p class="k-routine small">' + esc(t(s.hinge ? 'rt.engsel' : 'rt.pasukan').split('. ')[0]) + '.</p>' : '') + (K.rv && s.team && K.teamOn ? teamStrip(s) : '');
        if (s.it.figure) html = '<div class="k-cols"><div class="k-left">' + qHTML(tag, s.it.ask) + figK(s.it.figure) + '</div><div class="k-right">' + optsH + extra + '</div></div>';
        else html = qHTML(tag, s.it.ask) + optsH + extra;
        break;
      case 'apa':
        var va = s.v;
        html = qHTML(modName('apa-diminta') + ' · ' + ML.textOf(L(va.title)), va.ask) + '<p class="k-big">' + R(va.prompt) + '</p>' + optsHTML(va.options, s, true) +
          (K.rv ? frameHTML([va.frame || 'asks']) : '<p class="k-routine small">' + esc(t('rt.apa')) + '</p>');
        break;
      case 'silap':
        var v = s.v, after = K.rv >= 1, fx = CT.fixOf(v);
        var lines = '<ol class="steps k-steps">' + v.steps.map(function (y, j) {
          var car = after && v.carried.indexOf(y.id) >= 0;
          return W.stepHTML(y, j + 1, { planted: after && y.id === v.answer.line, carried: car, tag: car ? t('k.carried') : '', marks: false });
        }).join('') + '</ol>' +
          (K.rv === 1 && fx.step ? '<p class="k-routine">' + esc(t('k.silap.fix', { n: fx.n })) + ' ' + (fx.prompt ? R(fx.prompt) : esc(t('k.silap.fixw'))) + '</p>' : '');
        var reasons = '<div class="k-opts k-reasons">' + v.reasons.map(function (id, j) {
          var mmis = CT.mis[id], right = after && id === v.answer.reason;
          return '<div class="k-opt' + (right ? ' right' : '') + (after && !right ? ' dim' : '') + '"><span class="opt-l">' + 'ABCD'[j] + '</span><span>' + R(mmis ? mmis.name : id) + '</span>' + tallyBadge(s, j) + '</div>';
        }).join('') + '</div>';
        if (K.rv >= 2) html = '<div class="k-cols"><div class="k-left">' + qHTML(modName('cari-silap') + ' · ' + ML.textOf(L(v.title)), v.ask) + lines + '</div><div class="k-right"><h3>' + esc(t('k.silap.right')) + '</h3>' +
          stepsHTML(v.correct, 99, { hi: [v.answer.line].concat(v.carried) }) + '</div></div>';
        else html = '<div class="k-cols"><div class="k-left">' + qHTML(modName('cari-silap') + ' · ' + ML.textOf(L(v.title)), v.ask) + '<p class="k-routine small">' + R(v.announce) + '</p>' + lines + '</div>' +
          '<div class="k-right"><h3>' + esc(t('k.reasons')) + '</h3>' + reasons + (after ? '<div class="fb fb-info k-fb"><b>' + R(CT.mis[v.answer.reason].name) + '.</b> ' + R(CT.mis[v.answer.reason].feedback) + '</div>' : frameHTML(['error'])) + '</div></div>';
        break;
      case 'skrip':
        var u = s.v, n2 = u.steps.length;
        html = '<div class="k-cols"><div class="k-left">' + qHTML(modName('skrip-belum-lengkap') + ' · ' + ML.textOf(L(u.title)), u.ask) + '<p class="k-routine small">' + R(u.announce) + '</p>' + (u.final ? frameHTML(['answer']) : '') + '</div>' +
          '<div class="k-right"><ol class="steps k-steps">' + u.steps.map(function (y, j) { return W.stepHTML(y, j + 1, { marks: true }); }).join('') +
          (K.rv ? W.stepHTML(u.solution, n2 + 1, { fresh: true, marks: true }) : W.stepHTML({ id: u.missing.id, say: u.missing.goal || t('k.skrip.last'), goal: u.missing.goal || t('k.skrip.last') }, n2 + 1, { open: true, inner: slotsHTML(u.missing.slots, null), marks: false })) + '</ol>' +
          (K.rv && CT.mis[CT.P.variants.unfinished.misconception] ? '<div class="fb fb-info k-fb"><b>' + R(CT.mis[CT.P.variants.unfinished.misconception].name) + '.</b> ' + R(CT.mis[CT.P.variants.unfinished.misconception].feedback) + '</div>' : '') + '</div></div>';
        break;
      case 'r3b':
        html = r3bHTML(s);
        break;
      case 'exit':
        html = '<div class="k-exit"><div class="k-tag">' + esc(t('k.min', { a: g.from, b: g.to })) + ' · ' + esc(t('rt.tiket')) + '</div><h1>' + esc(t('k.exit.h')) + ' · ' + esc(t('k.code')) + ' ' + esc(K.code) + '</h1><ol class="k-exit-list">' +
          s.items.map(function (it) {
            return '<li><div class="k-ask">' + R(it.ask) + '</div>' + (it.rung === 'R3a' ? '<div class="k-opts k-opts4 k-small">' + it.options.map(function (o) { return '<div class="k-opt' + (K.rv && o.correct ? ' right' : '') + '"><span class="opt-l">' + o.label + '</span><span>' + R(o.text) + '</span></div>'; }).join('') + '</div>' :
              slotsHTML(it.slots, K.rv ? it.answer : null)) + '</li>';
          }).join('') + '<li><div class="k-ask">' + esc(t('k.conf')) + '</div><p class="muted">' + esc(t('k.conf.s')) + '</p></li></ol></div>';
        break;
      case 'dec':
        html = decHTML(s);
        break;
      case 'baiki-intro':
        html = '<div class="k-intro"><div class="k-tag">' + esc(modName('baiki')) + '</div><h1>' + esc(t('k.baiki.h', { x: ML.textOf(L(CT.checks[s.pre].title)) })) + '</h1><p class="k-routine">' + esc(t('k.baiki.p')) + '</p></div>';
        break;
      case 'end':
        html = endHTML(card);
        break;
    }
    st.innerHTML = html;
    if (s.type === 'teroka') {
      K.ex = new EX.Explorer($('.k-ex', st), { task: s.task, big: true, onSolved: function () { var tk = $('.k-ex .task', st); if (tk) tk.classList.add('ok'); } });
      if (K.rv) { var h = $('[data-ex="hinttext"]', st); if (h) h.hidden = false; }
    }
    UI.gloss(st);
    fit(st);
    var fresh = st.querySelector('.step.fresh'); if (fresh) fresh.scrollIntoView({ block: 'nearest' });
    drawTop();
    if (K.panel) drawPanel();
    if (K.ov === 'tally') drawTally(); else if (K.ov === 'scores') drawScores();
    savePlace();
  }
  /* shrink the secondary blocks until the screen fits the projector (see kelas.css); scrolling is the last resort */
  function fit(st) {
    var f = 1;
    st.style.setProperty('--fit', '1');
    while (st.scrollHeight > st.clientHeight + 2 && f > 0.71) { f = Math.round((f - 0.05) * 100) / 100; st.style.setProperty('--fit', String(f)); }
  }
  function tallyBadge(s, i) { var c = K.tally[s.key]; return c && c[i] ? '<span class="k-count" aria-label="' + c[i] + '">' + c[i] + '</span>' : ''; }

  /* ---------- decision points d1-d4 (pack modes.kelas.plan.decisions; thresholds are starting values) ---------- */
  function counter(key, sub, n) {
    return '<span class="k-cnt"><button type="button" class="kbtn" data-cnt="' + key + '|' + sub + '|-1" aria-label="−1">−</button><b>' + n + '</b><button type="button" class="kbtn" data-cnt="' + key + '|' + sub + '|1" aria-label="+1">+</button></span>';
  }
  function hingeTally(s) {
    var segSc = K.segs[s.si].sc, idx = segSc.indexOf(s), hs = null;
    for (var i = idx - 1; i >= 0; i--) if (segSc[i].type === 'r3a' && segSc[i].hinge) { hs = segSc[i]; break; }
    var c = hs && K.tally[hs.key]; if (!c) return null;
    var keyIdx = hs.it.options.findIndex(function (o) { return o.correct; }), tot = c.reduce(function (a, b) { return a + b; }, 0);
    return tot ? { right: c[keyIdx], of: tot } : null;
  }
  function decHTML(s) {
    var d = DEC[s.d], st = K.dec[s.key] = K.dec[s.key] || {}, body = '', q = t(s.d + '.q');
    if (s.d === 'd1') {
      body = '<div class="k-drows">' + s.pres.map(function (pre) {
        var n = st[pre] || 0, frac = n / K.size, over = frac > d.start_value, added = K.ins[s.key + ':' + pre];
        return '<div class="k-drow' + (over ? ' over' : '') + '"><span class="k-dl">' + R(CT.checks[pre].title) + '</span>' + counter(s.key, pre, n) +
          '<span class="k-dv">' + esc(t('d.of', { n: n, m: K.size })) + ' · ' + Math.round(100 * frac) + '%</span>' +
          (over ? (added ? '<span class="pill done">' + esc(t('d.added')) + '</span>' : '<button type="button" class="kbtn kb-p" data-add="' + s.key + '|baiki|' + pre + '">' + esc(t('d1.add')) + '</button>') : '<span class="pill">' + esc(t('d.ok')) + '</span>') + '</div>';
      }).join('') + '</div>';
    } else if (s.d === 'd2') {
      var ht = hingeTally(s);
      if (st.right == null && ht) st.right = ht.right;
      var r = st.right == null ? 0 : st.right, frac2 = r / K.size, low = frac2 < d.start_value, added2 = K.ins[s.key + ':d2'];
      body = (ht ? '<p class="k-big">' + esc(t('d2.tally', { a: ht.right, b: ht.of })) + '</p>' : '') + '<div class="k-drows"><div class="k-drow' + (low ? ' over' : '') + '"><span class="k-dl">' + esc(modName('engsel')) + '</span>' +
        counter(s.key, 'right', r) + '<span class="k-dv">' + esc(t('d.of', { n: r, m: K.size })) + ' · ' + Math.round(100 * frac2) + '%</span>' +
        (low ? (added2 ? '<span class="pill done">' + esc(t('d.added')) + '</span>' : '<button type="button" class="kbtn kb-p" data-add="' + s.key + '|d2|' + s.fam + '">' + esc(t('d2.add')) + '</button>') : '<span class="pill">' + esc(t('d.ok')) + '</span>') + '</div></div>';
    } else if (s.d === 'd3') {
      var seen = {}, list = [];
      s.items.forEach(function (it) {
        var f = CT.fam(it.family);
        (f.distractors ? f.distractors(it.P) : []).forEach(function (dd) {
          (dd.mis || []).slice(0, 1).forEach(function (id) { if (CT.mis[id] && !seen[id]) { seen[id] = it.family; list.push(id); } });
        });
      });
      body = '<div class="k-drows k-two">' + list.slice(0, 6).map(function (id) {
        var added3 = K.ins[s.key + ':' + id];
        return '<div class="k-drow"><span class="k-dl"><b>' + R(CT.mis[id].name) + '</b></span>' +
          (added3 ? '<span class="pill done">' + esc(t('d.added')) + '</span>' : '<button type="button" class="kbtn" data-add="' + s.key + '|mis|' + id + '|' + seen[id] + '">' + esc(t('d3.add')) + '</button>') + '</div>';
      }).join('') + '</div>';
    } else if (s.d === 'd4') {
      body = '<div class="k-drows">' + s.items.map(function (it, i) {
        var sid = CT.fam2skill[it.family], on = !!(store.carry[sid] && store.carry[sid].from === lessonKey(K.cid, K.lesson));
        return '<div class="k-drow"><span class="k-dl">' + (i + 1) + '. ' + R(CT.skills[sid].title) + '</span><button type="button" class="kbtn' + (on ? ' on' : '') + '" data-carry="' + sid + '" aria-pressed="' + on + '">' + (on ? '✓ ' : '') + esc(t('d4.mark')) + '</button></div>';
      }).join('') + '</div><p class="muted">' + esc(t('k.end.murid')) + '</p>';
    }
    return '<div class="k-dec"><div class="k-tag">' + esc(t('d.h', { id: d.id })) + '</div><h1>' + esc(q) + '</h1>' + body +
      '<p class="k-dec-rule"><b>' + d.id + '</b> ' + R(d['if']) + ' → ' + R(d.then) + '</p></div>';
  }
  /* screens a decision adds, placed after the decision screen (and after anything it added before) */
  function addScreens(spec) {
    var p = spec.split('|'), key = p[0], what = p[1], s = cur(), sc = K.segs[K.si].sc, code = K.code, out = [];
    if (s.key !== key) return;
    if (what === 'baiki') {
      var pre = p[2]; K.ins[key + ':' + pre] = true;
      out.push({ type: 'baiki-intro', mod: 'baiki', pre: pre });
      out.push({ type: 'r0', mod: 'baiki', it: CT.extraItem(code, K.cid, K.lesson, 'd1', pre, 'R0', 0) });
      [1, 2].forEach(function (k) { out.push({ type: 'r2', mod: 'baiki', it: CT.extraItem(code, K.cid, K.lesson, 'd1', pre, 'R2', k), n: k, of: 2 }); });
    } else if (what === 'd2') {
      var fid = p[2]; K.ins[key + ':d2'] = true;
      out.push({ type: 'r0', mod: 'contoh', it: CT.extraItem(code, K.cid, K.lesson, 'd2', fid, 'R0', 0) });
      out.push({ type: 'r3a', mod: 'engsel', it: CT.extraItem(code, K.cid, K.lesson, 'd2', fid, 'R3a', 1), n: 1, of: 1, hinge: true, hinge2: true });
    } else if (what === 'mis') {
      var mid = p[2], fam = p[3]; K.ins[key + ':' + mid] = true;
      out.push({ type: 'mis', mod: 'biasa', mis: mid, it: CT.extraItem(code, K.cid, K.lesson, 'd3', fam, 'R2', mid.length) });
    }
    var at = K.k + 1; while (at < sc.length && sc[at].from === key) at++;
    out.forEach(function (x) { x.si = K.si; x.from = key; x.key = K.si + '.x' + (++K.insN); });
    Array.prototype.splice.apply(sc, [at, 0].concat(out));
    draw();
  }

  /* ---------- Pasukan: members right on each item, from individual answers ---------- */
  function teamItems() { var out = []; K.segs.forEach(function (g) { g.sc.forEach(function (s) { if (s.type === 'r3a' && s.team) out.push(s); }); }); return out; }
  function totals() {
    var items = teamItems(), tot = K.sizes.map(function () { return 0; }), poss = K.sizes.map(function () { return 0; });
    items.forEach(function (s) { var m = K.marks[s.key]; if (!m) return; K.sizes.forEach(function (sz, i) { if (m[i] != null) { tot[i] += m[i]; poss[i] += sz; } }); });
    return { tot: tot, poss: poss, pct: tot.map(function (v, i) { return poss[i] ? Math.round(100 * v / poss[i]) : null; }) };
  }
  function accuracy() {
    var T = totals(), a = T.tot.reduce(function (x, y) { return x + y; }, 0), b = T.poss.reduce(function (x, y) { return x + y; }, 0);
    return b ? Math.round(100 * a / b) : null;
  }
  function teamStrip(s) {
    var m = K.marks[s.key] || [];
    return '<div class="k-teams"><span class="k-tl">' + esc(modName('pasukan')) + ':</span>' + K.sizes.map(function (sz, i) {
      return '<span class="k-team">' + (i + 1) + ': <b>' + (m[i] == null ? '–' : m[i]) + '</b>/' + sz + '</span>';
    }).join('') + '<button type="button" class="kbtn" data-k="scores">' + esc(t('sc.enter')) + '</button></div>';
  }
  function anyMarks() { return teamItems().some(function (s) { return (K.marks[s.key] || []).some(function (v) { return v != null; }); }); }
  /* one row per team: per cent of members right on the items marked so far, against the team's own last lesson */
  function scoreTable() {
    var T = totals(), prev = store.teamPrev;
    return '<div class="k-score' + (K.sizes.length > 4 ? ' k-many' : '') + '">' + K.sizes.map(function (sz, i) {
      var p = T.pct[i], pv = prev[i], best = p != null && pv != null && p > pv, rn = (store.teamRec[i] && store.teamRec[i].n) || 0;
      return '<div class="k-sc"><span>' + esc(t('sc.team', { i: i + 1 })) + '</span><span class="k-sc-bar"><i style="width:' + (p || 0) + '%"></i></span><b>' + (p == null ? '–' : p + '%') + '</b>' +
        '<small>' + [T.poss[i] ? '<span>' + T.tot[i] + '/' + T.poss[i] + '</span>' : '', pv != null ? '<span>' + esc(t('sc.prev', { p: pv })) + '</span>' : '',
          best ? '<b class="k-best">★ ' + esc(t('sc.best')) + (rn ? ' ' + esc(t('sc.bestn', { n: rn + 1 })) : '') + '</b>' : ''].filter(Boolean).join(' · ') + '</small></div>';
    }).join('') + '</div>';
  }
  function endHTML(card) {
    var acc = accuracy(), li = LESSONS.findIndex(function (x) { return x.cid === K.cid && x.n === K.lesson; }), nx = LESSONS[li + 1];
    var carry = Object.keys(store.carry).filter(function (sid) { return store.carry[sid].from === lessonKey(K.cid, K.lesson); });
    return '<div class="k-intro k-end"><div class="k-endh"><h1>' + esc(t('k.end.h')) + '</h1>' + ckK('tepuk', 'k-ck') + '</div>' + (K.teamOn && anyMarks() ? scoreTable() : '') +
      (acc != null ? '<p class="k-big">' + esc(t('k.end.acc', { p: acc })) + '</p>' : '') +
      (carry.length ? '<p>' + esc(t('k.end.carry', { x: carry.map(function (sid) { return ML.textOf(L(CT.skills[sid].title)); }).join(', ') })) + '</p><p class="muted">' + esc(t('k.end.murid')) + '</p>' : '') +
      (nx ? '<p>' + esc(t('k.end.next', { x: ML.textOf(L(CT.cards[nx.cid].title)) + (nx.many ? ' · ' + t('k.lesson', { i: nx.n }) : '') })) + '</p>' : '') +
      '<p><button type="button" class="btn" data-k="setup">' + esc(t('k.end.setup')) + '</button></p></div>';
  }

  /* ---------- overlays: Kira Kelas and team scores ---------- */
  function choicesOf(s) {
    var card = CT.cards[K.cid];
    if (s.type === 'hook') return { n: 4, key: card.hook.ans, mis: [] };
    if (s.type === 'kcheck') { var ck = card.kenal[s.i].check; return { n: ck.opts.length, key: ck.ans, mis: ck.mis || [] }; }
    if (s.type === 'r3a') return { n: 4, key: s.it.options.findIndex(function (o) { return o.correct; }), mis: s.it.options.map(function (o) { return o.mis || []; }) };
    if (s.type === 'apa') return { n: s.v.options.length, key: s.v.options.findIndex(function (o) { return o.correct; }), mis: s.v.options.map(function (o) { return o.correct ? [] : o.mis || []; }) };
    if (s.type === 'silap') return { n: s.v.reasons.length, key: s.v.reasons.indexOf(s.v.answer.reason), mis: s.v.reasons.map(function (id) { return [id]; }), reasons: true };
    if (r0Why(s)) { var ex = s.it.explain; return { n: ex.options.length, key: ex.options.findIndex(function (o) { return o.correct; }), mis: ex.options.map(function (o) { return o.correct ? [] : o.mis || []; }), why: true }; }
    return null;
  }
  function drawTally() {
    var s = cur(), ch = choicesOf(s), ov = $('#ov');
    if (!ch) { ov.innerHTML = '<div class="k-ovbox"><h2>' + esc(t('k.tally')) + '</h2><p>' + esc(t('ta.none')) + '</p><button type="button" class="kbtn" data-k="closeov">' + esc(t('btn.close')) + '</button></div>'; return; }
    var c = K.tally[s.key] = K.tally[s.key] || [0, 0, 0, 0], max = Math.max.apply(null, c.concat([1])), most = -1, mv = 0;
    c.forEach(function (v, i) { if (i < ch.n && v > mv) { mv = v; most = i; } });
    var html = '<div class="k-ovbox"><h2>' + esc(t('ta.h')) + '</h2><div class="k-tally">';
    for (var i = 0; i < ch.n; i++) {
      var L1 = 'ABCD'[i], misT = '';
      if (K.tallyShow && i !== ch.key && ch.mis[i] && ch.mis[i][0] && CT.mis[ch.mis[i][0]]) { var m = CT.mis[ch.mis[i][0]]; misT = '<small><b>' + R(m.name) + '.</b> ' + R(m.feedback) + '</small>'; }
      if (K.tallyShow && i === ch.key) misT = '<small>' + esc(t('ta.key')) + '</small>';
      html += '<div class="k-trow' + (K.tallyShow && i === ch.key ? ' right' : '') + '"><span class="opt-l">' + L1 + '</span><button type="button" class="kbtn" data-tally="' + i + ':-1" aria-label="' + esc(t('ta.sub', { l: L1 })) + '">−</button>' +
        '<b class="k-tn">' + c[i] + '</b><button type="button" class="kbtn" data-tally="' + i + ':1" aria-label="' + esc(t('ta.add', { l: L1 })) + '">+</button><span class="k-tbar"><i style="width:' + Math.round(100 * c[i] / max) + '%"></i></span><span class="k-tmis">' + misT + '</span></div>';
    }
    html += '</div>' + (most >= 0 ? '<p class="k-big">' + esc(t('ta.most', { l: 'ABCD'[most] })) + '</p>' : '') + '<div class="form-row"><button type="button" class="kbtn kb-p" data-k="tallyshow">' + esc(t('ta.show')) + '</button>' +
      '<button type="button" class="kbtn" data-k="tallyreset">' + esc(t('ta.reset')) + '</button><button type="button" class="kbtn" data-k="closeov">' + esc(t('btn.close')) + ' (Esc)</button></div></div>';
    ov.innerHTML = html;
  }
  function drawScores() {
    var s = cur(), here = s.type === 'r3a' && s.team, html = '<div class="k-ovbox"><h2>' + esc(t('k.scores')) + '</h2>';
    if (here) {
      var m = K.marks[s.key] || [];
      html += '<p>' + esc(t('sc.h')) + '</p><div class="k-tgrid">' + K.sizes.map(function (sz, i) {
        var btns = ''; for (var v = 0; v <= sz; v++) btns += '<button type="button" class="kbtn' + (m[i] === v ? ' on' : '') + '" data-mark="' + i + ':' + v + '" aria-pressed="' + (m[i] === v) + '">' + v + '</button>';
        return '<div class="k-trow2"><span>' + esc(t('sc.team', { i: i + 1 })) + ' <small class="muted">' + esc(t('sc.members', { n: sz })) + '</small></span><span class="k-pick">' + btns + '</span></div>';
      }).join('') + '</div>';
    } else html += '<p class="muted">' + esc(t('sc.none')) + '</p>';
    html += scoreTable() + (accuracy() != null ? '<p>' + esc(t('k.end.acc', { p: accuracy() })) + '</p>' : '') +
      '<div class="form-row"><button type="button" class="kbtn" data-k="scorereset">' + esc(t('sc.reset')) + '</button><button type="button" class="kbtn" data-k="closeov">' + esc(t('btn.close')) + ' (Esc)</button></div></div>';
    $('#ov').innerHTML = html;
  }
  function openOv(which) {
    if (K.ov === which) return closeOv();
    K.ov = which; K.tallyShow = false; $('#ov').hidden = false;
    if (which === 'tally') drawTally(); else drawScores();
    var f = $('#ov button'); if (f) f.focus();
  }
  function closeOv() { K.ov = null; var ov = $('#ov'); ov.hidden = true; ov.innerHTML = ''; $('#stage').focus({ preventScroll: true }); }

  /* ---------- teacher panel ---------- */
  function drawPanel() {
    var card = CT.cards[K.cid], te = card.teacher || {}, g = K.segs[K.si], p = $('#panel');
    var html = '<h2>' + esc(t('k.panel')) + '</h2>';
    if (g.si >= 0) {
      var decs = (KP.plan.decisions || []).filter(function (d) { return g.seg.steps.some(function (x) { return x.module === d.after; }); });
      html += '<h3>' + esc(t('p.note')) + ': ' + R(g.seg.name) + ' (' + esc(t('k.min', { a: g.from, b: g.to })) + ')</h3><p>' + R(g.seg.does) + '</p>';
      if (decs.length) html += '<h3>' + esc(t('p.decisions')) + '</h3><ul>' + decs.map(function (d) { return '<li><b>' + d.id + '</b> ' + R(d['if']) + ' → ' + R(d.then) + '</li>'; }).join('') + '</ul>';
    }
    html += '<h3>' + esc(t('p.why')) + '</h3><p>' + R(te.why) + '</p><h3>' + esc(t('p.approach')) + '</h3><p>' + R(te.approach) + '</p>' +
      '<h3>' + esc(t('p.questions')) + '</h3><ul>' + (te.questions || []).map(function (q) { return '<li>' + R(q) + '</li>'; }).join('') + '</ul>' +
      '<h3>' + esc(t('p.support')) + '</h3><p>' + R(te.support) + '</p><h3>' + esc(t('p.stems')) + '</h3><ul>' + [1, 2, 3, 4].map(function (i) { return '<li>' + esc(t('p.stem' + i)) + '</li>'; }).join('') + '</ul>' +
      '<h3>' + esc(t('p.frames')) + '</h3><ul>' + CT.P.frames.map(function (f) { return '<li>' + R(f.text) + '</li>'; }).join('') + '</ul>' +
      '<p class="muted small">' + esc(t('p.answers')) + '</p><p class="muted small">' + esc(t('p.keys')) + '</p>';
    p.innerHTML = html;
  }
  function togglePanel(force) {
    K.panel = typeof force === 'boolean' ? force : !K.panel;
    var p = $('#panel'); p.hidden = !K.panel; document.getElementById('app').classList.toggle('with-panel', K.panel);
    if (K.panel) drawPanel();
    fit($('#stage'));
  }

  /* ---------- navigation ---------- */
  function next() {
    var s = cur();
    if (K.rv < maxReveal(s)) { K.rv++; draw(); return; }
    if (K.k < K.segs[K.si].sc.length - 1) { K.k++; K.rv = 0; draw(); return; }
    if (K.si < K.segs.length - 1) { K.si++; K.k = 0; K.rv = 0; draw(); }
  }
  function prev() {
    if (K.rv > 0) { K.rv--; draw(); return; }
    if (K.k > 0) { K.k--; K.rv = 0; draw(); return; }
    if (K.si > 0) { K.si--; K.k = K.segs[K.si].sc.length - 1; K.rv = 0; draw(); }
  }
  function revealAll() { K.rv = maxReveal(cur()); draw(); }
  /* the class tallies of this lesson, for the device log (counts only) */
  function lessonLog() {
    var items = {};
    K.segs.forEach(function (g) {
      g.sc.forEach(function (s) {
        var c = K.tally[s.key], m = K.marks[s.key];
        if (!c && !m) return;
        var fam = s.it ? s.it.family : s.v ? s.v.family : null;
        items[s.key] = { type: s.type, module: s.mod || null, family: fam, rung: s.it ? s.it.rung : s.v ? s.v.variant : null, tally: c || null, team: m || null };
        if (s.type === 'r0' && s.it.explain) { items[s.key].why = s.it.explain.step; items[s.key].rules = s.it.explain.options.map(function (o) { return o.rule; }); }   /* the tally is of the reasons A-C */
      });
    });
    var dec = {};
    Object.keys(K.dec).forEach(function (k) { dec[k] = K.dec[k]; });
    return { d: today(), lesson: lessonKey(K.cid, K.lesson), code: K.code, size: K.size, items: items, decisions: dec, added: Object.keys(K.ins), accuracy: accuracy() };
  }
  /* leaving the lesson: at the end screen the lesson is over (team scores kept for next time, carried skills that were
   * reviewed cleared, place cleared); before it, the place stays so that "Sambung" picks up next period */
  function finish() {
    var key = lessonKey(K.cid, K.lesson), lg = lessonLog();
    if (Object.keys(lg.items).length || Object.keys(lg.decisions).length) { store.log.push(lg); if (store.log.length > 60) store.log = store.log.slice(-60); }
    if (cur().type === 'end') {
      var T = totals(), prev = store.teamPrev;
      if (T.pct.some(function (p) { return p != null; })) {
        /* "Rekod baharu pasukan" (P18): a team above its own last score keeps a record, counted, with the date; a team
           with no marks this lesson keeps its last score for next time */
        T.pct.forEach(function (p, i) { if (p != null && prev[i] != null && p > prev[i]) store.teamRec[i] = { n: ((store.teamRec[i] && store.teamRec[i].n) || 0) + 1, d: today() }; });
        store.teamPrev = T.pct.map(function (p, i) { return p != null ? p : prev[i] != null ? prev[i] : null; });
      }
      if (accuracy() != null) store.last[key] = accuracy();
      K.carried.forEach(function (sid) { if (store.carry[sid] && store.carry[sid].from !== key) delete store.carry[sid]; });
      delete store.place[key];
    } else savePlace();
    saveStore();
    clearInterval(K.timer); setup();
  }

  function onClick(e) {
    if (!K) { onSetupClick(e); return; }
    var b = e.target.closest('button'); if (!b) return;
    var k = b.dataset.k;
    if (b.dataset.si != null && b.classList.contains('seg-chip')) { K.si = +b.dataset.si; K.k = 0; K.rv = 0; draw(); return; }
    if (b.dataset.mark) {
      var p = b.dataset.mark.split(':'), key = cur().key, m = K.marks[key] = K.marks[key] || [];
      m[+p[0]] = m[+p[0]] === +p[1] ? null : +p[1]; drawScores(); draw(); return;
    }
    if (b.dataset.tally) {
      var q = b.dataset.tally.split(':'), c = K.tally[cur().key] = K.tally[cur().key] || [0, 0, 0, 0];
      c[+q[0]] = Math.max(0, c[+q[0]] + (+q[1])); drawTally(); draw(); return;
    }
    if (b.dataset.cnt) {
      var r = b.dataset.cnt.split('|'), st = K.dec[r[0]] = K.dec[r[0]] || {};
      st[r[1]] = Math.min(K.size, Math.max(0, (st[r[1]] || 0) + (+r[2]))); draw(); return;
    }
    if (b.dataset.add) { addScreens(b.dataset.add); return; }
    if (b.dataset.carry) {
      var sid = b.dataset.carry, lk = lessonKey(K.cid, K.lesson);
      if (store.carry[sid] && store.carry[sid].from === lk) delete store.carry[sid]; else store.carry[sid] = { from: lk, d: today() };
      saveStore(); draw(); return;
    }
    switch (k) {
      case 'next': return next();
      case 'prev': return prev();
      case 'reveal': return revealAll();
      case 'panel': return togglePanel();
      case 'tally': return openOv('tally');
      case 'scores': return openOv('scores');
      case 'closeov': return closeOv();
      case 'tallyshow': K.tallyShow = !K.tallyShow; return drawTally();
      case 'tallyreset': K.tally[cur().key] = [0, 0, 0, 0]; drawTally(); return draw();
      case 'scorereset': K.marks = {}; drawScores(); return draw();
      case 'full': return full();
      case 'clock': if (K.pausedAt) { K.paused += Date.now() - K.pausedAt; K.pausedAt = null; } else K.pausedAt = Date.now(); return tick();
      case 'exit': case 'setup': return finish();
    }
  }
  function full() {
    try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) { /* not allowed here */ }
  }
  function onKey(e) {
    if (!K || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.target && e.target.classList && e.target.classList.contains('gl')) return;
    if (!document.getElementById('modal').hidden) return;
    var k = e.key;
    if (K.ov === 'tally' && /^[a-dA-D]$/.test(k)) {
      var i = 'abcd'.indexOf(k.toLowerCase()), c = K.tally[cur().key] = K.tally[cur().key] || [0, 0, 0, 0];
      c[i] = Math.max(0, c[i] + (e.shiftKey ? -1 : 1)); drawTally(); draw(); e.preventDefault(); return;
    }
    if (k === 'Escape') { if (K.ov) closeOv(); else if (K.panel) togglePanel(false); return; }
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !(e.target && e.target.tagName === 'BUTTON'))) { e.preventDefault(); next(); return; }
    if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); return; }
    var l = k.toLowerCase();
    if (l === 'r') revealAll(); else if (l === 'p') togglePanel(); else if (l === 't') openOv('tally'); else if (l === 's') openOv('scores'); else if (l === 'f') full();
  }

  /* ---------- start ---------- */
  document.addEventListener('click', function (e) { if (e.target.closest('#app')) onClick(e); });
  document.addEventListener('change', function (e) { if (!K && e.target.closest('#app')) onSetupChange(e); });
  document.addEventListener('keydown', onKey);
  var rsz = null;
  window.addEventListener('resize', function () { clearTimeout(rsz); rsz = setTimeout(function () { var st = document.getElementById('stage'); if (K && st) fit(st); }, 150); });
  UI.glossSetup(CH.glossary); UI.wireGloss();
  UI.wireSheet();
  setup();
  UI.registerSW();
  window.KL = { state: function () { return K; }, store: function () { return store; },                /* for automated checks only */
    go: function (si, k, rv) { if (!K) return; K.si = si; K.k = k; K.rv = rv || 0; draw(); } };
})();
