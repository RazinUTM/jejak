/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * murid: the phone player (Murid mode): a pupil at home, alone, for about 10 minutes (content schema 0.4).
 * Tabs: Utama · Bab · Latih · Formula · Saya. "Mula 10 minit" opens the session runner:
 * Ulang kaji, Sambung, Satu variasi, Rehat (core/session.js), with the ladder rules of core/ladder.js.
 * Feedback, hints and the bottom-out step follow the pack's feedback and hints policies; the counts the pack's
 * logging policy names are kept in the same state object. Progress stays in this browser (localStorage
 * mspm.murid.v1): no account, no name, no network request. A counts file is written only when the pupil saves it.
 */
(function () {
  'use strict';
  var UI = window.UI, CT = window.CT, LD = window.LD, SS = window.SS, BG = window.BG, W = window.W, EX = window.EX,
    F = window.F, ML = window.ML, TX = window.TX, JE = window.JE, CK = window.CK, TQ = window.TQ;
  var t = UI.t, L = UI.L, R = UI.R, esc = TX.esc;
  var KEY = 'mspm.murid.v1', PKEY = 'mspm.prefs';
  var CH = CT.chapter, CARDS = CH.cards, P = CT.P;
  var HMIN = P.hints.min_seconds_per_level || 5, CAP = P.schedule.relearn.cap || 3, FAD = P.ladder.fading;
  var LADDER = { contoh: 1, mula: 1, biasa: 1, spm1: 1 };
  var LOGK = { mula: 1, biasa: 1, spm1: 1, silap: 1, skrip: 1, apa: 1 };
  /* the names of the two mastery states come from the pack (mastery.secured_today.name, mastery.mastered.name; the
   * author's decision of 21 Dec 2026: "Dikuasai" and "Mahir"); the sentences below that use them are built from them */
  var SEC = (P.mastery.secured_today && P.mastery.secured_today.name) || { ms: 'Dikuasai', en: 'Secured' },
    MAS = (P.mastery.mastered && P.mastery.mastered.name) || { ms: 'Mahir', en: 'Mastered' };
  function lo(x) { return x.charAt(0).toLowerCase() + x.slice(1); }

  UI.add({
    'tab.utama': ['Utama', 'Home'], 'tab.bab': ['Bab', 'Chapter'], 'tab.latih': ['Latih', 'Practise'], 'tab.formula': ['Formula', 'Formulas'], 'tab.saya': ['Saya', 'Me'],
    'home.card': ['Kad {i} daripada {n}', 'Card {i} of {n}'],
    'home.next': ['Seterusnya: {x}', 'Next: {x}'],
    'home.due': ['{n} kemahiran menunggu ulang kaji.', '{n} skills are due for review.'],
    'home.start': ['Mula 10 minit', 'Start 10 minutes'],
    'home.alldone.h': ['Bab 1 selesai', 'Chapter 1 done'],
    'home.alldone': ['Semua kemahiran bab ini sudah ' + lo(SEC.ms) + '. Ulang kaji muncul apabila tiba masanya.', 'Every skill in this chapter is ' + lo(SEC.en) + '. Reviews appear when they are due.'],
    'home.teka': ['Teka dulu', 'Guess first'], 'home.teka.note': ['Ketuk sekali. Tiada markah.', 'Tap once. No marks.'],
    'home.chapter': ['Bab 1', 'Chapter 1'],
    'teka.yes': ['Tekaan kamu tepat.', 'Your guess is right.'], 'teka.no': ['Jawapannya {x}.', 'The answer is {x}.'],
    'card.notstarted': ['Belum mula', 'Not started'], 'card.progress': ['{a} daripada {b} kemahiran ' + lo(SEC.ms), '{a} of {b} skills ' + lo(SEC.en)], 'card.done': ['Selesai', 'Done'],
    'card.pick': ['Sambung kad ini', 'Continue this card'], 'card.picked': ['Kad semasa kamu', 'Your current card'],
    'st.new': ['Belum mula', 'Not started'], 'st.at': ['Aras {r}', 'Level {r}'], 'st.run': ['{r} · {a}/{b} betul berturut-turut', '{r} · {a}/{b} right in a row'],
    'st.secured': [SEC.ms, SEC.en], 'st.mastered': [MAS.ms, MAS.en], 'st.review': ['ulang kaji {d}', 'review {d}'],
    'st.duenow': ['ulang kaji hari ini', 'review today'], 'st.fell': ['perlu diulang', 'needs relearning'],
    'bab.t4': ['Tingkatan 4', 'Form 4'], 'bab.t5': ['Tingkatan 5 (akan datang)', 'Form 5 (coming)'], 'bab.lesson': ['Pelajaran {n}', 'Lesson {n}'],
    'bab.pre': ['Semak Asas: Tingkatan 1 dan 2', 'Basics check: Forms 1 and 2'],
    'pre.ok': ['Sedia', 'Ready'], 'pre.baiki': ['Dibaiki; masuk jadual ulang kaji', 'Repaired; in the review schedule'],
    'pre.skip': ['Baiki dilangkau; disemak semula hari lain', 'Repair skipped; checked again another day'], 'pre.none': ['Belum disemak', 'Not checked yet'],
    'pre.from': ['Tingkatan {f}, Bab {c}', 'Form {f}, Chapter {c}'],
    'lat.intro': ['Pilih kemahiran dan aras. Latihan pada aras semasa kamu dikira dalam tangga kemahiran; aras lain hanya latihan. Cari Silap dan Skrip Belum Lengkap dibuka selepas kemahiran ' + lo(SEC.ms) + '.',
      'Pick a skill and a level. Practice at your current level counts on the skill ladder; other levels are practice only. Find the error and Unfinished script open once a skill is secured.'],
    'lat.skill': ['Kemahiran', 'Skill'], 'lat.level': ['Aras', 'Level'], 'lat.go': ['Mula latihan', 'Start practice'], 'lat.more': ['Tugasan lain', 'Other tasks'],
    'lat.mix': ['Latihan campur', 'Mixed practice'], 'lat.mix.note': ['6 soalan Biasa daripada kemahiran yang sudah kamu capai, bercampur.', '6 mixed Biasa items from skills you have reached.'],
    'lat.mix.none': ['Capai aras Biasa dalam dua kemahiran dahulu.', 'Reach Biasa in two skills first.'],
    'lat.n': ['{n} soalan', '{n} items'], 'lat.card': ['Kad {i}', 'Card {i}'], 'lat.cur': ['aras semasa', 'current level'], 'lat.locked': ['selepas ' + lo(SEC.ms), 'after ' + lo(SEC.en)],
    'v.silap': ['Cari Silap', 'Find the error'], 'v.skrip': ['Skrip Belum Lengkap', 'Unfinished script'], 'v.apa': ['Apa Diminta', 'What is asked'],
    'v.variasi': ['Variasi', 'Variation'], 'v.beri': ['Beri Contoh', 'Give an example'],
    'for.title': ['Formula dan nota', 'Formulas and notes'], 'for.intro': ['Idea utama setiap kad, daripada skrin Kenal.', 'The key idea of each card, from the Kenal screens.'],
    'for.gloss': ['Glosari BM dan English', 'Glossary, Malay and English'], 'for.verify': ['(istilah ini menunggu semakan guru)', '(term waiting for a teacher check)'],
    'for.tap': ['Dalam soalan, ketuk istilah bergaris titik untuk melihat bahasa lain.', 'In a question, tap a dotted term to see the other language.'],
    'me.progress': ['Kemajuan', 'Progress'], 'me.secured': [SEC.ms, SEC.en], 'me.mastered': [MAS.ms, MAS.en], 'me.sessions': ['Sesi selesai', 'Sessions done'], 'me.week': ['Minit dalam 7 hari', 'Minutes in 7 days'],
    'me.next': ['Ulang kaji akan datang', 'Coming reviews'], 'me.revn': ['ulang kaji ke-{k}', 'review {k}'],
    'me.none': ['Belum ada. Kemahiran masuk jadual ulang kaji pada hari ia ' + lo(SEC.ms) + '.', 'None yet. A skill joins the review schedule on the day it is ' + lo(SEC.en) + '.'],
    'me.rules': ['Cara kemajuan dikira', 'How progress is counted'],
    'me.rules.t': [SEC.ms + ': 3 jawapan Biasa betul berturut-turut pada cubaan pertama tanpa petunjuk (5 untuk kemahiran yang jawapannya pilihan sahaja). ' + MAS.ms + ': 2 ulang kaji kemudian, pada hari berlainan, semuanya betul pada cubaan pertama, termasuk satu soalan Gaya SPM. Ulang kaji pada hari ke-2, 7, 21, 45 dan 90 selepas ' + lo(SEC.ms) + ', kemudian setiap 75 hari.',
      SEC.en + ': 3 Biasa answers right in a row on the first try without a hint (5 for skills whose answers are choices only). ' + MAS.en + ': 2 later reviews, on different days, all right on the first try, with one SPM-style item among them. Reviews come 2, 7, 21, 45 and 90 days after a skill is ' + lo(SEC.en) + ', then every 75 days.'],
    'me.xp': ['XP (pilihan)', 'XP (optional)'], 'me.xp.on': ['Tunjuk XP dan tahap', 'Show XP and level'],
    'me.xp.note': ['XP hanya untuk cubaan pertama; petunjuk tidak mengurangkan XP. Tiada streak dan tiada leaderboard.', 'XP only for a first try; hints do not reduce XP. No streaks and no leaderboard.'],
    'me.level': ['Tahap {n}', 'Level {n}'],
    'me.code': ['Kod set', 'Set code'],
    'me.code.note': ['Jika guru beri kod set, masukkan di sini. Soalan kamu akan sama dengan rakan yang guna kod yang sama.', 'If your teacher gives a set code, enter it here. Your items will match classmates who use the same code.'],
    'me.code.save': ['Simpan', 'Save'], 'me.code.clear': ['Buang kod', 'Remove code'], 'me.code.now': ['Kod sekarang: {c}', 'Current code: {c}'],
    'me.code.bad': ['Kod mesti 3 hingga 8 huruf atau nombor.', 'A code is 3 to 8 letters or digits.'], 'me.code.ok': ['Kod disimpan.', 'Code saved.'],
    'me.teacher': ['Untuk guru', 'For your teacher'],
    'me.teacher.note': ['Ringkasan kiraan kemajuan kamu. Tunjukkan kepada guru jika diminta. Fail disimpan hanya jika kamu memilihnya; ia mengandungi kiraan sahaja, tiada nama.',
      'A summary of your progress counts. Show it to your teacher when asked. A file is saved only if you choose; it holds counts only, no name.'],
    'me.teacher.show': ['Tunjuk ringkasan', 'Show the summary'], 'me.teacher.save': ['Simpan fail kiraan (JSON)', 'Save the counts file (JSON)'],
    'sum.first': ['betul cubaan pertama {a}/{b}', 'right first try {a}/{b}'], 'sum.hints': ['petunjuk {n}', 'hints {n}'], 'sum.bottom': ['penyelesaian dibuka {n}', 'solution opened {n}'],
    'sum.why': ['Kenapa?: sebab betul {a}/{b}', 'Why?: reason right {a}/{b}'],
    'sum.rev': ['ulang kaji: {x}', 'reviews: {x}'], 'sum.mis': ['kesilapan kerap: {x}', 'frequent errors: {x}'],
    'sum.flags': ['Jawapan sangat cepat atau petunjuk dibuka terlalu cepat: {n} kali.', 'Very fast answers or hints opened too fast: {n} times.'],
    'sum.cap': ['Perlu bantuan guru: {x}.', 'Needs the teacher: {x}.'], 'sum.none': ['Belum ada data.', 'No data yet.'], 'sum.saved': ['Fail disimpan.', 'File saved.'],
    'me.data': ['Data kamu', 'Your data'],
    'me.data.note': ['Semua kemajuan disimpan dalam telefon ini sahaja. Tiada akaun, tiada nama, dan tiada data dihantar ke internet.', 'All progress stays on this phone. No account, no name, and nothing is sent over the internet.'],
    'me.data.blocked': ['Pelayar ini menyekat storan, jadi kemajuan hilang apabila halaman ditutup.', 'This browser blocks storage, so progress is lost when the page closes.'],
    'me.reset': ['Padam semua data', 'Delete all data'], 'me.reset.q': ['Padam semua kemajuan dalam telefon ini? Tindakan ini tidak boleh dibatalkan.', 'Delete all progress on this phone? This cannot be undone.'],
    'me.reset.yes': ['Ya, padam', 'Yes, delete'], 'me.reset.done': ['Data dipadam.', 'Data deleted.'],
    'me.about': ['Tentang', 'About'],
    'me.about.t': ['JEJAK Matematik SPM, pilot Tingkatan 4 Bab 1. Soalan dijana daripada matematik; tiada soalan disalin daripada buku teks atau kertas SPM.', 'JEJAK Matematik SPM, Form 4 Chapter 1 pilot. Items are generated from the mathematics; none is copied from a textbook or an SPM paper.'],
    'me.kelas': ['Mod Kelas untuk guru', 'Kelas mode for teachers'],
    'run.ulang': ['Ulang kaji', 'Review'], 'run.sambung': ['Sambung', 'Continue'], 'run.var': ['Satu variasi', 'One variation'], 'run.rehat': ['Rehat', 'Break'], 'run.latih': ['Latih', 'Practice'],
    'run.close': ['Tutup sesi', 'Close the session'],
    'sub.contoh': ['Contoh berlangkah', 'Worked example'], 'sub.mula': ['Aras Mula', 'Mula level'], 'sub.biasa': ['Aras Biasa', 'Biasa level'],
    'sub.spm1': ['Gaya SPM Kertas 1', 'SPM style Paper 1'], 'sub.spm2': ['Gaya SPM Kertas 2 · {m} markah', 'SPM style Paper 2 · {m} marks'],
    'sub.semak': ['Semak Asas', 'Basics check'], 'sub.semak2': ['Semak Asas · cubaan kedua', 'Basics check · second attempt'], 'sub.baiki': ['Baiki asas', 'Repair the basics'],
    'sub.review': ['Ulang kaji', 'Review'], 'sub.relearn': ['Ulang belajar', 'Relearn'], 'sub.warm': ['Panaskan', 'Warm-up'], 'sub.mixed': ['Campur', 'Mixed'], 'sub.remedy': ['Ulang asas', 'Revisit'],
    'sub.kenal': ['Kenal · {i} daripada {n}', 'Key idea · {i} of {n}'], 'sub.teka': ['Teka dulu · tiada markah', 'Guess first · no marks'],
    'sub.variasi': ['Variasi · {i} daripada {n}', 'Variation · {i} of {n}'], 'sub.beri': ['Beri Contoh · {i} daripada 3', 'Give an example · {i} of 3'],
    'sub.silap': ['Cari Silap', 'Find the error'], 'sub.skrip': ['Skrip Belum Lengkap', 'Unfinished script'], 'sub.apa': ['Apa Diminta', 'What is asked'],
    'contoh.think': ['Fikir langkah seterusnya dahulu, kemudian dedah.', 'Think of the next step first, then reveal it.'],
    'contoh.reveal': ['Langkah seterusnya', 'Next step'], 'contoh.skip': ['Tunjuk langkah', 'Show the step'],
    'contoh.try': ['Cuba langkah ini dahulu (tiada markah).', 'Try this step first (no marks).'],
    'contoh.good': ['Betul. Ramalan kamu tepat.', 'Right. Your prediction is correct.'], 'contoh.near': ['Belum tepat. Lihat langkahnya.', 'Not quite. Look at the step.'],
    'contoh.turn': ['Giliran kamu', 'Your turn'],
    'mula.good': ['Betul. Langkah ini lengkap.', 'Right. This step is complete.'], 'mula.shown': ['Ini langkahnya. Baca, kemudian teruskan.', 'Here is the step. Read it, then carry on.'],
    'mula.end': ['Jalan kira lengkap.', 'The working is complete.'],
    'biasa.hint': ['Petunjuk {i}', 'Hint {i}'], 'biasa.hintn': ['Petunjuk {i}/{n}', 'Hint {i}/{n}'],
    'biasa.hintwrong': ['Belum tepat. Baca petunjuk ini, kemudian cuba sekali lagi.', 'Not yet. Read this hint, then try once more.'],
    'biasa.steps': ['Lihat langkah', 'See the steps'], 'biasa.answer': ['Jawapan: {x}', 'Answer: {x}'],
    'biasa.bottom': ['Tunjuk penyelesaian', 'Show the solution'],
    'biasa.bottom.note': ['Penyelesaian dengan nombor yang sama. Lengkapkan baris terakhir. Soalan ini tidak dikira; satu soalan serupa menyusul.', 'The solution with the same numbers. Complete the last line. This item does not count; a similar item follows.'],
    'biasa.bottom.open': ['Lengkapkan baris terakhir.', 'Complete the last line.'],
    'biasa.bottom.ok': ['Betul. Baris terakhir lengkap.', 'Right. The last line is complete.'], 'biasa.bottom.no': ['Ini baris terakhir yang betul.', 'Here is the correct last line.'],
    'fb.step': ['Langkah yang betul', 'The correct step'],
    'fb.mis.iso': ['Item ini tidak dikira. Soalan serupa menyusul.', 'This one does not count. A similar question follows.'],
    'fb.mis.end': ['Item ini tidak dikira. Baca langkah yang betul, kemudian teruskan.', 'This one does not count. Read the correct step, then carry on.'], 'fb.key': ['Baris utama', 'Key line'],
    'spm1.pick': ['Pilih satu jawapan. Satu cubaan sahaja.', 'Pick one answer. One try only.'], 'spm1.key': ['Jawapan betul: {l}.', 'Correct answer: {l}.'],
    'spm2.paper': ['Jawab di atas kertas dahulu. Kemudian semak dengan skema pemarkahan.', 'Answer on paper first. Then check with the marking scheme.'],
    'spm2.parts': ['Tulis jalan kira di atas kertas. Isi jawapan setiap bahagian di sini; bahagian seterusnya dibuka selepas itu.', 'Write your working on paper. Enter each part\'s answer here; the next part opens after it.'],
    'spm2.check': ['Semak ({p})', 'Check ({p})'], 'spm2.open': ['Buka bahagian ({p})', 'Open part ({p})'],
    'spm2.onpaper': ['Buat bahagian ini di atas kertas, kemudian semak dengan skema.', 'Do this part on paper, then check it with the scheme.'],
    'spm2.partok': ['Betul: {a}/{b} markah.', 'Right: {a}/{b} marks.'], 'spm2.partno': ['Belum tepat: {a}/{b} markah setakat ini.', 'Not yet right: {a}/{b} marks so far.'],
    'spm2.confirm': ['Guna jawapan betul ini untuk bahagian seterusnya:', 'Use this right result in the next part:'], 'spm2.answer': ['Jawapan:', 'Answer:'],
    'spm2.claim': ['Bandingkan jalan kira kamu dengan baris di bawah. Tandakan markah kaedah yang kamu dapat.', 'Compare your working with the lines below. Tick the method marks you earned.'],
    'spm2.tick': ['Bandingkan lakaran atau jalan kira kamu dengan skema. Tandakan markah yang kamu dapat.', 'Compare your sketch or working with the scheme. Tick the marks you earned.'],
    'spm2.show': ['Tunjuk skema', 'Show the scheme'], 'spm2.got': ['Saya dapat markah ini', 'I got this mark'], 'spm2.total': ['Markah kamu: {a} daripada {b}', 'Your marks: {a} of {b}'],
    'semak.intro': ['{n} soalan pendek daripada {from}. Ini bukan ujian: ia memastikan asas kamu sedia.', '{n} short items from {from}. This is not a test: it checks that your basics are ready.'],
    'semak.ok': ['Asas sedia: {x}.', 'Basics ready: {x}.'], 'semak.again': ['Satu soalan lagi seperti ini menyusul.', 'One more item like this follows.'],
    'baiki.offer': ['Asas ini perlu dibaiki sedikit: satu contoh berlangkah dan dua soalan, lebih kurang 2 minit.', 'This basic needs a little repair: one worked example and two items, about 2 minutes.'],
    'baiki.go': ['Baiki sekarang', 'Repair now'], 'baiki.skip': ['Langkau dahulu', 'Skip for now'],
    'baiki.done': ['Asas ini masuk jadual ulang kaji.', 'This basic joins the review schedule.'], 'baiki.later': ['Kita semak asas ini semula pada hari lain.', 'We check this basic again another day.'],
    'kenal.check': ['Semak faham', 'Quick check'],
    'teroka.skip': ['Langkau tugasan', 'Skip the task'],
    'var.changed': ['Apa yang berubah', 'What changed'], 'var.close': ['Apa berubah, apa kekal?', 'What changed, what stayed the same?'],
    'beri.same': ['Beri contoh yang berlainan daripada tadi.', 'Give an example different from the last one.'], 'beri.good': ['Contoh kamu memenuhi syarat.', 'Your example meets the condition.'],
    'beri.skip': ['Langkau', 'Skip'],
    'silap.line': ['1. Ketuk baris yang salah.', '1. Tap the wrong line.'], 'silap.reason': ['2. Pilih sebabnya.', '2. Choose the reason.'],
    'silap.fixq': ['3. Tulis baris yang betul.', '3. Write the correct line.'], 'silap.fixn': ['3.', '3.'], 'silap.fixopen': ['Tulis baris ini dengan betul.', 'Write this line correctly.'], 'silap.pickfirst': ['Pilih satu baris dan satu sebab dahulu.', 'Pick a line and a reason first.'],
    'silap.lineok': ['Baris itu memang salah.', 'That line is indeed wrong.'], 'silap.lineno': ['Baris yang salah ialah baris {n}.', 'The wrong line is line {n}.'],
    'silap.reasonok': ['Sebab itu tepat.', 'That reason is right.'], 'silap.reasonno': ['Sebab sebenar:', 'The actual reason:'],
    'silap.fixok': ['Betul. Itulah baris yang betul.', 'Right. That is the correct line.'], 'silap.fixno': ['Baris yang betul:', 'The correct line:'],
    'silap.carried': ['membawa kesilapan tadi', 'carries the error forward'], 'silap.right': ['Penyelesaian yang betul', 'The correct solution'],
    'skrip.write': ['Tulis baris terakhir yang hilang.', 'Write the missing last line.'],
    'skrip.ok': ['Betul. Baris ini membawa markah {m}.', 'Right. This line carries the mark {m}.'], 'skrip.no': ['Baris terakhir yang betul:', 'The correct last line:'],
    'apa.ok': ['Betul. Sekarang kamu tahu apa yang dicari.', 'Right. Now you know what to find.'], 'apa.key': ['Jawapan betul: {l}.', 'Correct answer: {l}.'],
    'frame': ['Ayat bantu', 'Sentence frame'],
    'ev.promoted': ['Naik ke aras {r}.', 'Up to {r}.'],
    'ev.detour': ['Dua soalan terlepas. Mari lihat satu contoh baharu dahulu.', 'Two items missed. Let us look at a new worked example first.'],
    'ev.secured': [SEC.ms + ' hari ini: {s}. Ulang kaji pertama {d}.', SEC.en + ' today: {s}. First review {d}.'],
    'ev.mastered': [MAS.ms + ': {s}.', MAS.en + ': {s}.'],
    'ev.review.up': ['Ulang kaji lulus. Seterusnya {d}.', 'Review passed. Next {d}.'], 'ev.review.keep': ['Ulang kaji direkod. Ulang lagi {d}.', 'Review recorded. Again {d}.'],
    'ev.review.down': ['Ulang kaji seterusnya lebih awal: {d}.', 'Next review sooner: {d}.'],
    'ev.fell': ['{s} perlu dipelajari semula. Satu soalan Mula membuka sesi seterusnya.', '{s} needs relearning. One Mula item opens the next session.'],
    'ev.xp': ['+{n} XP', '+{n} XP'],
    'rehat.items': ['Kamu jawab {n} soalan; {r} betul pada cubaan pertama.', 'You answered {n} items; {r} right on the first try.'],
    'rehat.noitems': ['Kamu sudah mula. Itu langkah paling penting.', 'You have started. That is the most important step.'],
    'rehat.secured': [SEC.ms + ' hari ini', SEC.en + ' today'], 'rehat.reviews': ['Ulang kaji hari ini', 'Reviews today'],
    'rehat.fell': ['Perlu diulang', 'Needs relearning'], 'rehat.tell': ['Jika masih sukar, beritahu guru.', 'If it is still hard, tell your teacher.'],
    'rehat.next': ['Ulang kaji seterusnya: {d}.', 'Next review: {d}.'],
    'rehat.saved': ['Semua kemajuan sudah disimpan dalam telefon ini.', 'All progress is saved on this phone.'],
    'rehat.stop': ['Berhenti', 'Stop'], 'rehat.more': ['Teruskan 5 minit lagi', 'Carry on 5 more minutes'], 'rehat.min': ['{m} minit', '{m} min'],
    'rehat.allclear': ['Tiada lagi kerja untuk hari ini. Datang semula apabila ulang kaji tiba.', 'Nothing more for today. Come back when a review is due.'],
    /* badges (P18): names and rules; the two mastery names come from the pack */
    'bg.h': ['Badge', 'Badges'], 'bg.count': ['{n} daripada {m}', '{n} of {m}'], 'bg.none': ['Belum ada badge.', 'No badge yet.'],
    'bg.next': ['Badge seterusnya', 'Next badges'], 'bg.all': ['Semua badge dan syaratnya', 'All badges and how to earn them'],
    'bg.new': ['Badge baharu: {x}', 'New badge: {x}'], 'bg.new2': ['Badge baharu: {x}', 'New badges: {x}'], 'bg.rehat': ['Badge baharu', 'New badges'],
    'bg.on': ['diperoleh {d}', 'earned {d}'], 'bg.prog.skill': ['{a} daripada {b} kemahiran', '{a} of {b} skills'], 'bg.prog.pre': ['{a} daripada {b} semakan', '{a} of {b} checks'],
    'bg.keep': ['Badge kekal walaupun satu kemahiran perlu diulang kemudian. Badge tidak memberi XP.', 'A badge stays even if a skill needs relearning later. Badges give no XP.'],
    'bg.card': ['Kad {n}', 'Card {n}'], 'bg.asas': ['Asas sedia', 'Basics ready'], 'bg.ingat': ['Ingat semula', 'Remembered'], 'bg.silap': ['Belajar dari silap', 'Learnt from a mistake'],
    'bg.c.asas': ['Semua {n} Semak Asas (Tingkatan 1 dan 2) selesai, sama ada sedia terus atau selepas Baiki.', 'All {n} basics checks (Forms 1 and 2) done, ready at once or after a repair.'],
    'bg.c.sec': ['Setiap kemahiran {x} pernah ' + lo(SEC.ms) + '.', 'Every skill of {x} ' + lo(SEC.en) + ' at least once.'],
    'bg.c.mas': ['Setiap kemahiran {x} di tahap ' + MAS.ms + ' pada masa yang sama.', 'Every skill of {x} ' + lo(MAS.en) + ' at the same time.'],
    'bg.c.ingat': ['Lulus satu ulang kaji: setiap soalannya betul pada cubaan pertama, tanpa petunjuk. Ulang kaji pertama tiba {g} hari selepas kemahiran ' + lo(SEC.ms) + '.',
      'Pass a review: every question right on the first try, with no hint. The first review comes {g} days after a skill is ' + lo(SEC.en) + '.'],
    'bg.c.silap': ['Selepas satu kesilapan yang dikenal pasti, soalan serupa yang menyusul betul pada cubaan pertama, tanpa petunjuk.', 'After a mistake the app recognises, the similar question that follows right on the first try, with no hint.'],
    'd.yesterday': ['semalam', 'yesterday'],
    'rev.pass': ['lulus', 'passed'], 'rev.hold': ['separuh', 'half'], 'rev.fail': ['ulang', 'again'],
    'd.today': ['hari ini', 'today'], 'd.tomorrow': ['esok', 'tomorrow'],
    /* Cikgu (D3, D9) and Tanya Cikgu offline (D5) */
    'me.cikgu': ['Cikgu kamu', 'Your Cikgu'],
    'me.cikgu.note': ['Cikgu muncul dalam pelajaran dan pada butang Tanya. Pilihan ini kekal dalam telefon ini.', 'Cikgu appears in the lessons and on the Ask button. The choice stays on this phone.'],
    'ck.begin': ['Bismillah. Jom mula.', "Let's begin."], 'ck.done': ['Alhamdulillah.', 'All done.'], 'ck.syabas': ['Syabas!', 'Well done!'],
    'tq.btn': ['Tanya', 'Ask'], 'tq.title': ['Tanya Cikgu', 'Ask Cikgu'], 'tq.off': ['Luar talian', 'Offline'], 'tq.from': ['Dari: {x}', 'From: {x}'],
    'tq.wait': ['Tanya (selepas kamu jawab)', 'Ask (after you answer)'],
    'tq.hello': ['Assalamualaikum. Tanya apa-apa tentang langkah tadi. Saya bantu kamu faham dan tunjuk nota yang berkaitan, bukan beri jawapan untuk disalin.',
      'Hello. Ask anything about the step you are on. I help you understand and show you the notes that go with it, not an answer to copy.'],
    'tq.lock': ['Jawab soalan ini sendiri dulu. Selepas kamu semak jawapan, Cikgu boleh bantu.', 'Answer this question on your own first. Once you have checked your answer, Cikgu can help.'],
    'tq.lock.why': ['Semakan, ulang kaji dan Gaya SPM mengukur apa yang kamu ingat sendiri.', 'Checks, reviews and SPM style measure what you remember on your own.'],
    'tq.c.notes': ['Apa yang perlu saya ingat untuk kad ini?', 'What should I remember from this card?'],
    'tq.c.rules': ['Peraturan apa yang digunakan di sini?', 'Which rules are used here?'],
    'tq.c.slips': ['Apa silap yang biasa berlaku?', 'What slips are common here?'],
    'tq.c.words': ['Apa maksud istilah ini?', 'What do these terms mean?'],
    'tq.found': ['Jumpa dalam nota kamu', 'Found in your notes'],
    'tq.none': ['Cikgu tidak jumpa dalam nota. Cuba tulis perkataan Matematik daripada soalan, contohnya {x}, atau tanya guru kamu di kelas.',
      'Cikgu found nothing in the notes. Try a Maths word from the question, for example {x}, or ask your teacher in class.'],
    'tq.label': ['Soalan kamu', 'Your question'], 'tq.ph': ['Tanya soalan Matematik…', 'Ask a Maths question…'], 'tq.send': ['Hantar', 'Send'],
    'tq.note': ['Cikgu dalam talian belum diaktifkan. Buat masa ini Cikgu mencari dalam nota dan contoh di telefon kamu sahaja. Apa yang kamu taip tidak disimpan atau dihantar.',
      'Cikgu online is not switched on yet. For now Cikgu looks only in the notes and examples on your phone. What you type is not kept or sent.'],
    'tq.k.note': ['Nota', 'Note'], 'tq.k.rule': ['Peraturan', 'Rule'], 'tq.k.slip': ['Silap biasa', 'Common slip'], 'tq.k.word': ['Istilah', 'Term'],
    'guide.utama': ['Mula 10 minit membuka satu sesi: ulang kaji, sambung kad semasa, satu variasi, kemudian rehat. Teka dulu: ketuk sekali, tiada markah. Senarai kad menunjukkan kemajuan setiap kad.',
      'Start 10 minutes opens one session: review, continue the current card, one variation, then a break. Guess first: tap once, no marks. The card list shows your progress on each card.'],
    'guide.bab': ['Setiap kemahiran ada aras Contoh, Mula, Biasa dan Gaya SPM. Titik menunjukkan aras kamu. Ketuk kemahiran untuk berlatih. "Sambung kad ini" memilih kad yang kelas kamu sedang belajar.',
      'Each skill has the levels Contoh, Mula, Biasa and SPM style. The dots show your level. Tap a skill to practise it. "Continue this card" picks the card your class is on.'],
    'guide.latih': ['Pilih kemahiran dan aras, kemudian mula. Latihan campur mencampurkan soalan daripada beberapa kemahiran, cara yang membantu ingatan. Petunjuk dibuka apabila kamu minta; tiada markah ditolak.',
      'Pick a skill and a level, then start. Mixed practice mixes items from several skills, which helps memory. Hints open when you ask; no marks are taken off.'],
    'guide.formula': ['Ringkasan idea utama setiap kad dan glosari istilah dalam dua bahasa.', 'A summary of the key idea of each card, and a glossary of terms in two languages.'],
    'guide.saya': ['Kemajuan kamu, badge, jadual ulang kaji, XP pilihan, kod set daripada guru, ringkasan untuk guru, dan data dalam telefon ini.', 'Your progress, badges, the review schedule, optional XP, a set code from your teacher, a summary for your teacher, and the data on this phone.']
  });

  /* ---------- icons ---------- */
  function svg(p, cls) { return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + p + '</svg>'; }
  var IC = {
    utama: svg('<path d="M3.5 11.5 12 4.5l8.5 7"/><path d="M6 10v9.5h12V10"/><path d="M10 19.5v-5h4v5"/>'),
    bab: svg('<path d="M5 4.5h10.5a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M5 16.5a3 3 0 0 1 3-3h10.5"/>'),
    latih: svg('<path d="M5 19l3.6-.9L19 7.7a2 2 0 0 0-2.8-2.8L5.9 15.4z"/><path d="M14.5 6.5l3 3"/>'),
    formula: svg('<path d="M17.5 5H7l6 7-6 7h10.5"/>'),
    saya: svg('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1.2-3.6 4-5.4 7-5.4s5.8 1.8 7 5.4"/>'),
    chev: svg('<path d="M9.5 6l6 6-6 6"/>'),
    close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    play: svg('<path d="M8 5.5v13l10.5-6.5z"/>'),
    check: svg('<path d="M5 12.5l4.2 4L19 7"/>'),
    star: svg('<path d="M12 4.5l2.3 4.7 5.2.8-3.8 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1L4.5 10l5.2-.8z"/>')
  };
  /* one icon per kind of badge, drawn for this app */
  var BGIC = {
    asas: svg('<path d="M3.5 19.5h17"/><rect x="5" y="13" width="6" height="6.5" rx="1.2"/><rect x="13" y="13" width="6" height="6.5" rx="1.2"/><rect x="9" y="6" width="6" height="6.5" rx="1.2"/>'),
    sec: svg('<circle cx="12" cy="12" r="8.5"/><path d="M8.2 12.3l2.6 2.6 5-5.4"/>'),
    mas: svg('<path d="M12 3.5l2.5 5.1 5.6.8-4.05 3.95.95 5.6L12 16.3l-5 2.65.95-5.6L3.9 9.4l5.6-.8z"/>'),
    ingat: svg('<path d="M19.2 12a7.2 7.2 0 1 1-2.1-5.1"/><path d="M19.5 4.5v3.6h-3.6"/><path d="M12 8.5V12l2.4 1.6"/>'),
    silap: svg('<path d="M9.2 17.2h5.6"/><path d="M10.2 20.2h3.6"/><path d="M12 3.6a5.8 5.8 0 0 0-3.4 10.5c.7.5 1 1.3 1 2.1V17h4.8v-.8c0-.8.3-1.6 1-2.1A5.8 5.8 0 0 0 12 3.6z"/>')
  };
  var LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0F766E"/><path d="M7 9c3 13.5 15 13.5 18 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="19" r="2.3" fill="#FDE68A"/></svg>';

  /* ---------- state ---------- */
  var prefs = UI.loadPrefs(PKEY);
  UI.ui.lang = prefs.lang;      /* the saved language from the first screen on (applyPrefs runs once the header exists) */
  function load() {
    var s = UI.store.get(KEY, null);
    if (!s || s.v !== 4 || !s.skills) s = LD.fresh();             /* earlier pilot builds (v1) start afresh */
    s.remedy = s.remedy || []; s.sessions = s.sessions || []; s.pre = s.pre || {}; s.cards = s.cards || {};
    s.log = s.log || {}; s.log.items = s.log.items || {}; s.log.rev = s.log.rev || []; s.log.flags = s.log.flags || 0; s.log.cap = s.log.cap || {}; s.log.why = s.log.why || {};
    s.badges = s.badges && typeof s.badges === 'object' ? s.badges : {};
    s.cikgu = CK.set(s.cikgu);    /* D3: Cikgu perempuan by default ('p'), lelaki by choice ('l') */
    BG.sweep(s, today());        /* badges the record already shows (P18), kept quietly with the dates it gives */
    return s;
  }
  var S = load();
  function save() { UI.store.set(KEY, S); }
  function today() { return UI.today(); }
  var MON = { ms: ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  function fmtDate(iso) {
    if (!iso) return '';
    var d = JE.dayOf(iso) - JE.dayOf(today());
    if (d <= 0) return t('d.today');
    if (d === 1) return t('d.tomorrow');
    var p = iso.split('-');
    return (+p[2]) + ' ' + MON[UI.ui.lang][+p[1] - 1];
  }
  /* a day that has passed (the date a badge was earned): today, yesterday, else "21 Dis" (with the year if not this one) */
  function fmtPast(iso) {
    if (!iso) return '';
    var d = JE.dayOf(iso) - JE.dayOf(today()), p = iso.split('-');
    if (d === 0) return t('d.today');
    if (d === -1) return t('d.yesterday');
    return (+p[2]) + ' ' + MON[UI.ui.lang][+p[1] - 1] + (p[0] !== today().slice(0, 4) ? ' ' + p[0] : '');
  }
  function rungName(r) { return t('p.' + r); }
  function sname(sid) { return ML.textOf(L(CT.skills[sid].title)); }
  function need(sid, s) { return s.rung === 'R1' ? FAD.R1_to_R2.correct : CT.secure(sid).streak; }

  /* ---------- small HTML helpers ---------- */
  function $(sel, el) { return (el || document).querySelector(sel); }
  function btn(act, label, primary, disabled, cls) {
    return '<button type="button" class="btn' + (primary ? ' btn-p' : '') + (cls ? ' ' + cls : '') + '" data-act="' + act + '"' + (disabled ? ' disabled' : '') + '>' + label + '</button>';
  }
  function qpanel(sub, askHTML) { return '<section class="qpanel"><div class="q-sub">' + esc(sub) + '</div><div class="q-ask">' + askHTML + '</div></section>'; }
  function draftNote() { return '<p class="foot-note">' + esc(t('draft')) + '</p>'; }
  /* feedback with Cikgu's face, as in JEJAK: thumbs up on a good answer, thinking on a wrong one (only the first
   * face in a feedback area shows, app.css) */
  function fbck(pose, cls, html) { return '<div class="fb ' + cls + ' fb-ck">' + CK.face(pose, S.cikgu) + '<div class="fb-t">' + html + '</div></div>'; }
  function good(key, p) { return fbck('bagus', 'fb-good', esc(t(key, p))); }
  function warm(key, p) { return fbck('fikir', 'fb-warm', esc(t(key, p))); }
  function misF(ids, cls) { return W.misHTML(ids, cls, CK.face('fikir', S.cikgu)); }
  function frameHTML(id) { var f = CT.frame(id); return f ? '<div class="frame"><b>' + esc(t('frame')) + ':</b> ' + R(f.text) + '</div>' : ''; }
  function stepsOf(fid, Pm) { return '<ol class="steps">' + CT.fam(fid).steps(Pm).map(function (s, i) { return W.stepHTML(s, i + 1, { marks: false }); }).join('') + '</ol>'; }
  /* the key line of the worked solution: shown with a right answer, so feedback is never "right" alone */
  function keyLine(fid, Pm) {
    var st = CT.fam(fid).steps(Pm), s = st[st.length - 1];
    return '<p class="lab-h">' + esc(t('fb.key')) + '</p><ol class="steps">' + W.stepHTML(s, st.length, { marks: false }) + '</ol>';
  }
  /* the correct step after a known misconception (pack feedback.wrong_known; the author's decision of 21 Dec 2026):
   * the step the error touches, in full with the same numbers. That is the family's planted step when it carries the
   * misconception, else the first step with a blank, else the first step. No retry follows, so nothing is held back. */
  function fullStep(fid, Pm, misIds) {
    var f = CT.fam(fid), st = f.steps(Pm), e = f.errorStep ? f.errorStep(Pm) : null, idx = -1;
    if (e && (misIds || []).some(function (id) { return e.mis.indexOf(id) >= 0; })) st.forEach(function (s, i) { if (s.id === e.stepId) idx = i; });
    if (idx < 0) st.forEach(function (s, i) { if (idx < 0 && s.blank) idx = i; });
    if (idx < 0) idx = 0;
    return '<div class="fb-step"><p class="lab-h">' + esc(t('fb.step')) + '</p><ol class="steps">' + W.stepHTML(st[idx], idx + 1, { marks: false }) + '</ol></div>';
  }
  /* the bottom-out's open last line as shown before the pupil completes it: its goal; else its rule sentence, unless
   * that sentence states the whole answer (f07 read from a graph: "So the roots are x = -5 and x = 2"), then a plain prompt */
  function bottomLine(s) { return openLine(s, t('biasa.bottom.open')); }
  /* an open line (bottom-out, Cari Silap fix) shows its goal, else its rule sentence, unless that sentence states the
   * whole answer; then the plain prompt */
  function openLine(s, prompt) {
    if (s.goal) return s;
    return CT.statesAll([s.say], s.blank.slots, s.blank.answer || {}) ? { id: s.id, say: prompt, mark: s.mark } : s;
  }

  /* =====================================================================================
   * Tabs
   * ===================================================================================== */
  var TABS = ['utama', 'bab', 'latih', 'formula', 'saya'];
  var view = { tab: 'utama', arg: '', lat: { cid: null, sid: null, rung: null } };
  function readHash() {
    var h = (location.hash || '').replace(/^#/, '').split('/');
    view.tab = TABS.indexOf(h[0]) >= 0 ? h[0] : 'utama'; view.arg = h[1] || '';
  }
  function shell() {
    document.getElementById('app').innerHTML =
      '<header class="mu-top"><a class="brand" href="#utama">' + LOGO + '<span class="brand-t"><b>JEJAK</b><small>' + esc(t('app.sub')) + '</small></span></a>' + UI.PREFS_HTML + '</header>' +
      '<main class="mu-main" id="main" tabindex="-1"></main>' +
      '<nav class="mu-tabs" aria-label="Menu">' + TABS.map(function (k) {
        if (k === 'latih') return '<a href="#latih" class="fab" data-tab="latih"><span class="fb2">' + IC.latih + '</span><span>' + esc(t('tab.latih')) + '</span></a>';
        return '<a href="#' + k + '" data-tab="' + k + '">' + IC[k] + '<span>' + esc(t('tab.' + k)) + '</span></a>';
      }).join('') + '</nav>';
    UI.applyPrefs(prefs);
    UI.wirePrefs(prefs, { lang: rerender, theme: function () {}, font: function () {}, guide: guide });
  }
  function rerender() {
    var y = window.scrollY;
    shell(); render();
    if (RUN) { drawTop(); if (RUN.redraw) RUN.redraw(); }
    window.scrollTo(0, y);
  }
  function render() {
    readHash();
    document.querySelectorAll('.mu-tabs a').forEach(function (a) {
      if (a.dataset.tab === view.tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var mainEl = document.getElementById('main');
    mainEl.innerHTML = ({ utama: vUtama, bab: vBab, latih: vLatih, formula: vFormula, saya: vSaya })[view.tab]();
    UI.gloss(mainEl);
    if (view.tab === 'bab' && view.arg) { var el = document.getElementById('c-' + view.arg); if (el) el.scrollIntoView(); }
    else window.scrollTo(0, 0);
  }

  function heroCard() { return S.cur && CT.cards[S.cur] && !LD.cardDone(S, S.cur) ? S.cur : LD.currentCard(S); }
  function cardProgress(c) {
    var n = c.skills.length, a = c.skills.filter(function (sid) { return S.skills[sid] && S.skills[sid].sec; }).length;
    var started = c.skills.some(function (sid) { return !!S.skills[sid]; }) || !!(S.cards[c.id] && S.cards[c.id].teka != null);
    return { n: n, a: a, started: started, done: LD.cardDone(S, c.id) };
  }

  function vUtama() {
    var cid = heroCard(), card = cid ? CT.cards[cid] : null, td = today(), due = LD.dueSkills(S, td, 99).length;
    var i = card ? CARDS.indexOf(card) : CARDS.length, html = '<section class="hero">';
    html += '<div class="hero-top"><span class="chip-l">' + esc(card ? t('home.card', { i: i + 1, n: CARDS.length }) : t('card.done')) + '</span><span class="dots" aria-hidden="true">' +
      CARDS.map(function (c) { return '<i class="' + (LD.cardDone(S, c.id) ? 'on' : '') + '"></i>'; }).join('') + '</span></div>';
    html += '<div class="hero-mid"><div class="hero-txt"><svg class="art" viewBox="0 0 320 64" aria-hidden="true"><path d="M8 60 C 90 -14, 230 -14, 312 60" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2.5" stroke-dasharray="6 7"/><circle cx="214" cy="12" r="7" fill="#FDE68A"/></svg>';
    html += '<h1>' + (card ? R(card.title) : esc(t('home.alldone.h'))) + '</h1>';
    var lines = [];
    if (due) lines.push(esc(t('home.due', { n: due })));
    if (card) { var sid = card.skills.filter(function (s) { return !(S.skills[s] && S.skills[s].sec); })[0]; if (sid) lines.push(esc(t('home.next', { x: sname(sid) }))); }
    else if (!due) lines.push(esc(t('home.alldone')));
    html += '<p>' + lines.join(' ') + '</p></div>' + CK.img(card || due ? 'tunjuk' : 'tepuk', S.cikgu, 'hero-ck') + '</div>';
    html += '<button type="button" class="btn" data-go="start">' + IC.play + esc(t('home.start')) + '</button></section>';
    if (card && card.hook && LD.cs(S, cid).teka == null) {
      var hk = card.hook;
      html += '<section class="card teka" data-teka="' + cid + '"><div class="sec-h"><h2>' + esc(t('home.teka')) + '</h2><small>' + esc(t('home.teka.note')) + '</small></div>' +
        '<p class="teka-q">' + R(hk.prompt) + '</p><div class="teka-opts">' + hk.opts.map(function (o, j) {
          return '<button type="button" class="opt" data-teka-i="' + j + '"><span class="opt-l">' + 'ABCD'[j] + '</span><span class="opt-t">' + R(o) + '</span></button>';
        }).join('') + '</div><div class="teka-out" aria-live="polite"></div></section>';
    }
    html += '<div class="sec-h"><h2>' + esc(t('home.chapter')) + ' · ' + R(CH.title) + '</h2></div><div class="row-list">' + CARDS.map(function (c, j) {
      var p = cardProgress(c), cls = p.done ? 'done' : p.started ? 'warm' : '';
      return '<a class="row" href="#bab/' + c.id + '"><span class="num ' + cls + '">' + (p.done ? IC.check : j + 1) + '</span><span class="rt"><b>' + R(c.title) + '</b><small>' +
        esc(p.done ? t('card.done') : p.started ? t('card.progress', { a: p.a, b: p.n }) : t('card.notstarted')) + '</small></span>' + IC.chev + '</a>';
    }).join('') + '</div>' + draftNote();
    return html;
  }

  /* a skill's line on the Bab and Latih screens: its status, and the dots of its rung (4 = secured, 5 = mastered) */
  function skillStatus(sid) {
    var s = S.skills[sid], td = today(), st = LD.status(S, sid, td);
    if (st === 'new') return { txt: t('st.new') + (s && s.fell ? ' · ' + t('st.fell') : ''), lvl: -1 };
    if (st === 'learning') {
      var txt = (s.rung === 'R1' || s.rung === 'R2') ? t('st.run', { r: rungName(s.rung), a: s.streak, b: need(sid, s) }) : t('st.at', { r: rungName(s.rung) });
      if (s.fell) txt += ' · ' + t('st.fell');
      return { txt: txt, lvl: LD.ORDER.indexOf(s.rung) };
    }
    var due = st === 'due', when = due ? t('st.duenow') : (s.sched ? t('st.review', { d: fmtDate(s.sched.due) }) : '');
    return { txt: t(st === 'mastered' ? 'st.mastered' : 'st.secured') + (when ? ' · ' + when : ''), lvl: st === 'mastered' ? 5 : 4, due: due };
  }
  function secured(sid) { var st = LD.status(S, sid, today()); return st === 'secured' || st === 'due' || st === 'mastered'; }
  function dots(lvl) {
    var h = '<span class="rung-dots' + (lvl >= 5 ? ' star' : '') + '" aria-hidden="true">';
    for (var i = 0; i < 4; i++) h += '<i class="' + (i < lvl || lvl >= 4 ? 'on' : '') + '"></i>';
    return h + (lvl >= 5 ? IC.star : '') + '</span>';
  }
  function skillRow(sid, attr) {
    var st = skillStatus(sid);
    return '<button type="button" class="row' + (attr.on ? ' on' : '') + '" ' + attr.data + (attr.on != null ? ' aria-pressed="' + !!attr.on + '"' : '') + '><span class="rt"><b>' + R(CT.skills[sid].title) + '</b><small>' + esc(st.txt) + '</small></span>' + dots(st.lvl) + '</button>';
  }

  function vBab() {
    var cur = heroCard();
    var html = '<div class="seg" role="group"><button type="button" class="on" aria-pressed="true">' + esc(t('bab.t4')) + '</button><button type="button" disabled>' + esc(t('bab.t5')) + '</button></div>';
    html += '<h1 class="page-h">' + esc(t('home.chapter')) + ' · ' + R(CH.title) + '</h1>';
    CARDS.forEach(function (c, i) {
      html += '<section class="card bab-card" id="c-' + c.id + '"><div class="bab-h"><span class="num-b">' + (i + 1) + '</span><div><h2>' + R(c.title) + '</h2><small class="muted">SP ' + esc(c.sp.join(', ')) + '</small></div></div>';
      var plans = c.plans || [{ n: 1, skills: c.skills }];
      plans.forEach(function (p) {
        if (plans.length > 1) html += '<p class="lesson-h">' + esc(t('bab.lesson', { n: p.n })) + '</p>';
        html += '<div class="row-list skill-rows">' + p.skills.map(function (sid) { return skillRow(sid, { data: 'data-skill="' + sid + '"' }); }).join('') + '</div>';
      });
      if (!LD.cardDone(S, c.id)) html += c.id === cur ? '<p class="pill done cur-pill">' + esc(t('card.picked')) + '</p>' : '<button type="button" class="btn btn-sm" data-pick="' + c.id + '">' + esc(t('card.pick')) + '</button>';
      html += '</section>';
    });
    html += '<section class="card"><h2>' + esc(t('bab.pre')) + '</h2><div class="row-list skill-rows">' + CT.prereq.checks.map(function (ck) {
      var p = S.pre[ck.id], txt = !p ? t('pre.none') : p.ok ? t('pre.ok') : p.how === 'skip' ? t('pre.skip') : t('pre.baiki');
      if (p && p.how === 'baiki' && S.skills[ck.id] && S.skills[ck.id].sched) txt += ' · ' + t('st.review', { d: fmtDate(S.skills[ck.id].sched.due) });
      return '<button type="button" class="row" data-skill="' + ck.id + '"><span class="rt"><b>' + R(ck.title) + '</b><small>' + esc(t('pre.from', { f: ck.from.form, c: ck.from.chapter })) + ' · ' + esc(txt) + '</small></span>' + IC.chev + '</button>';
    }).join('') + '</div></section>' + draftNote();
    return html;
  }

  /* Latih: one skill, one level or one task */
  function famWith(sid, test) { return CT.skills[sid].families.filter(test)[0] || null; }
  function rungsOf(sid) {
    var fams = CT.skills[sid].families, out = [];
    ['R0', 'R1', 'R2', 'R3a', 'R3b'].forEach(function (r) { if (fams.some(function (f) { return CT.hasRung(f, r); })) out.push(r); });
    return out;
  }
  var VTASK = {
    silap: { vkind: 'cari-silap', after: true, test: function (f) { return CT.canVariant('cari-silap', f); } },
    skrip: { vkind: 'skrip-belum-lengkap', after: true, test: function (f) { return CT.canVariant('skrip-belum-lengkap', f); } },
    apa: { vkind: 'apa-diminta', after: false, test: function (f) { return CT.canVariant('apa-diminta', f); } },
    variasi: { after: false, test: function (f) { return !!CT.fam(f).variation; } },
    beri: { after: false, test: function (f) { return !!CT.fam(f).example; } }
  };
  function tasksOf(sid) { return Object.keys(VTASK).filter(function (k) { return !!famWith(sid, VTASK[k].test); }); }
  function taskOpen(sid, k) { return !VTASK[k].after || secured(sid); }
  function vLatih() {
    var L2 = view.lat;
    if (view.arg && CT.skills[view.arg]) { L2.sid = view.arg; L2.rung = null; L2.cid = CT.skills[view.arg].card || L2.cid; }
    if (!L2.cid || !CT.cards[L2.cid]) L2.cid = (L2.sid && CT.skills[L2.sid] && CT.skills[L2.sid].card) || heroCard() || CARDS[0].id;
    var card = CT.cards[L2.cid];
    if (!L2.sid || !CT.skills[L2.sid] || (CT.skills[L2.sid].card && CT.skills[L2.sid].card !== L2.cid)) L2.sid = card.skills[0];
    var opts = rungsOf(L2.sid), tasks = tasksOf(L2.sid), s = S.skills[L2.sid];
    var valid = opts.concat(tasks.filter(function (k) { return taskOpen(L2.sid, k); }));
    if (!L2.rung || valid.indexOf(L2.rung) < 0) L2.rung = s && opts.indexOf(s.rung) >= 0 && !s.sec ? s.rung : (opts.indexOf('R2') >= 0 ? 'R2' : opts[0]);
    var html = '<h1 class="page-h">' + esc(t('tab.latih')) + '</h1><p class="muted small">' + esc(t('lat.intro')) + '</p>';
    html += '<section class="card"><h2 class="lab-h">' + esc(t('lat.skill')) + '</h2><div class="seg seg-cards" role="group">' + CARDS.map(function (c, i) {
      return '<button type="button" data-lat-card="' + c.id + '" aria-pressed="' + (c.id === L2.cid) + '"' + (c.id === L2.cid ? ' class="on"' : '') + ' title="' + esc(ML.textOf(L(c.title))) + '">' + esc(t('lat.card', { i: i + 1 })) + '</button>';
    }).join('') + '</div><p class="small muted card-name">' + R(card.title) + '</p><div class="row-list skill-rows">';
    var list = CT.skills[L2.sid] && CT.skills[L2.sid].pre ? [L2.sid].concat(card.skills) : card.skills;
    list.forEach(function (sid) { html += skillRow(sid, { data: 'data-lat-skill="' + sid + '"', on: sid === L2.sid }); });
    html += '</div></section><section class="card"><h2 class="lab-h">' + esc(t('lat.level')) + '</h2><div class="rungs">' + opts.map(function (r) {
      var cur = s && !s.sec && s.rung === r;
      return '<button type="button" class="pill pill-b' + (r === L2.rung ? ' on' : '') + '" data-lat-rung="' + r + '" aria-pressed="' + (r === L2.rung) + '">' + esc(rungName(r)) + (cur ? ' · ' + esc(t('lat.cur')) : '') + '</button>';
    }).join('') + '</div>';
    if (tasks.length) {
      html += '<h2 class="lab-h lat-more">' + esc(t('lat.more')) + '</h2><div class="rungs">' + tasks.map(function (k) {
        var open = taskOpen(L2.sid, k);
        return '<button type="button" class="pill pill-b' + (k === L2.rung ? ' on' : '') + '" data-lat-rung="' + k + '" aria-pressed="' + (k === L2.rung) + '"' + (open ? '' : ' disabled') + '>' + esc(t('v.' + k)) + (open ? '' : ' · ' + esc(t('lat.locked'))) + '</button>';
      }).join('') + '</div>';
    }
    html += '<p class="muted small">' + esc(t('lat.n', { n: practiceCount(L2.rung) })) + '</p>' +
      '<button type="button" class="btn btn-p btn-w" data-go="practice">' + esc(t('lat.go')) + '</button></section>';
    var mixable = mixSkills();
    html += '<section class="card"><h2 class="lab-h">' + esc(t('lat.mix')) + '</h2><p class="muted small">' + esc(mixable.length >= 2 ? t('lat.mix.note') : t('lat.mix.none')) + '</p>' +
      '<button type="button" class="btn btn-w" data-go="mix"' + (mixable.length >= 2 ? '' : ' disabled') + '>' + esc(t('lat.mix')) + '</button></section>' + draftNote();
    return html;
  }
  function practiceCount(r) { return VTASK[r] || r === 'R0' || r === 'R3b' ? 1 : 5; }
  function mixSkills() {
    return Object.keys(S.skills).filter(function (sid) {
      var s = S.skills[sid]; return CT.skills[sid] && !CT.skills[sid].pre && (s.sec || s.rung === 'R2');
    });
  }

  function vFormula() {
    var html = '<h1 class="page-h">' + esc(t('for.title')) + '</h1><p class="muted">' + esc(t('for.intro')) + '</p>';
    CARDS.forEach(function (c, i) {
      html += '<section class="card note-card"><h2>' + (i + 1) + '. ' + R(c.title) + '</h2>' + c.kenal.map(function (k) {
        return '<h3>' + R(k.title) + '</h3><p>' + R(k.body) + '</p>' + (k.figure ? W.figHTML(k.figure, { w: 260, h: 170, labels: true }) : '');
      }).join('') + '</section>';
    });
    html += '<section class="card"><h2>' + esc(t('for.gloss')) + '</h2><p class="muted small">' + esc(t('for.tap')) + '</p><div class="gloss"><div class="gh">BM</div><div class="gh">English</div>' + CH.glossary.map(function (g) {
      return '<div>' + esc(g.ms) + (g.status === 'verify' ? ' <small class="muted">' + esc(t('for.verify')) + '</small>' : '') + '</div><div>' + esc(g.en) + '</div>';
    }).join('') + '</div></section>' + draftNote();
    return html;
  }

  /* ---------- badges (P18): names, rules and tiles ---------- */
  function bgWhere(b) { return b.bab ? t('home.chapter') : t('bg.card', { n: b.n }); }
  function bgName(id) {
    var b = BG.BY[id];
    return b.kind === 'sec' || b.kind === 'mas' ? bgWhere(b) + ' ' + L(b.kind === 'sec' ? SEC : MAS) : t('bg.' + b.kind);
  }
  function bgRule(id) {
    var b = BG.BY[id];
    if (b.kind === 'asas') return t('bg.c.asas', { n: BG.CHECKS.length });
    if (b.kind === 'sec' || b.kind === 'mas') return t('bg.c.' + b.kind, { x: bgWhere(b) });
    return b.kind === 'ingat' ? t('bg.c.ingat', { g: P.schedule.offsets_days[0] }) : t('bg.c.silap');
  }
  function bgTile(id, mode) {
    var b = BG.BY[id], pr = BG.progress(S, id), on = mode === 'on';
    var sub = on ? t('bg.on', { d: fmtPast(S.badges[id]) }) : (pr ? t(b.kind === 'asas' ? 'bg.prog.pre' : 'bg.prog.skill', { a: pr.have, b: pr.need }) + ' · ' : '') + bgRule(id);
    return '<div class="bg bg-' + b.kind + (on ? ' on' : ' next') + '" data-badge="' + esc(id) + '"><span class="bg-ic">' + BGIC[b.kind] + '</span><span class="bg-t"><b>' + esc(bgName(id)) + '</b><small>' + esc(sub) + '</small></span></div>';
  }
  function badgeCard() {
    var have = BG.earned(S), nx = BG.next(S, 2, heroCard());
    var html = '<section class="card bg-card"><div class="sec-h"><h2>' + esc(t('bg.h')) + '</h2><small>' + esc(t('bg.count', { n: have.length, m: BG.LIST.length })) + '</small></div>';
    html += have.length ? '<div class="bg-grid">' + have.map(function (x) { return bgTile(x.id, 'on'); }).join('') + '</div>' : '<p class="muted small">' + esc(t('bg.none')) + '</p>';
    if (nx.length) html += '<p class="lab-h bg-nh">' + esc(t('bg.next')) + '</p><div class="bg-grid bg-one">' + nx.map(function (id) { return bgTile(id, 'next'); }).join('') + '</div>';
    html += '<details class="rules"><summary>' + esc(t('bg.all')) + '</summary><ul class="bg-all">' + BG.LIST.map(function (b) {
      var on = BG.has(S, b.id);
      return '<li' + (on ? ' class="on"' : '') + '><b>' + esc(bgName(b.id)) + '</b>' + (on ? ' · ' + esc(t('bg.on', { d: fmtPast(S.badges[b.id]) })) : '') + '<br><small>' + esc(bgRule(b.id)) + '</small></li>';
    }).join('') + '</ul><p class="small muted">' + esc(t('bg.keep')) + '</p></details></section>';
    return html;
  }
  function vSaya() {
    var td = today(), chap = CH.skills.map(function (x) { return x.id; });
    var nSec = chap.filter(function (sid) { return S.skills[sid] && S.skills[sid].sec; }).length;
    var nMas = chap.filter(function (sid) { return S.skills[sid] && S.skills[sid].mastered; }).length;
    var week = S.sessions.filter(function (x) { return JE.dayOf(td) - JE.dayOf(x.d) < 7; }).reduce(function (a, x) { return a + (x.min || 0); }, 0);
    var html = '<h1 class="page-h">' + esc(t('tab.saya')) + '</h1>';
    html += '<section class="card"><h2>' + esc(t('me.progress')) + '</h2><div class="stat-grid stat-4">' +
      '<div><b>' + nSec + '/' + chap.length + '</b><small>' + esc(t('me.secured')) + '</small></div>' +
      '<div><b>' + nMas + '/' + chap.length + '</b><small>' + esc(t('me.mastered')) + '</small></div>' +
      '<div><b>' + S.sessions.length + '</b><small>' + esc(t('me.sessions')) + '</small></div>' +
      '<div><b>' + week + '</b><small>' + esc(t('me.week')) + '</small></div></div>' +
      '<details class="rules"><summary>' + esc(t('me.rules')) + '</summary><p class="small">' + esc(t('me.rules.t')) + '</p></details></section>';
    html += badgeCard();
    var sched = Object.keys(S.skills).filter(function (sid) { var s = S.skills[sid]; return CT.skills[sid] && s.sec && s.sched; })
      .sort(function (p, q) { return JE.dayOf(S.skills[p].sched.due) - JE.dayOf(S.skills[q].sched.due); });
    html += '<section class="card"><h2>' + esc(t('me.next')) + '</h2>' + (sched.length ? '<div class="row-list skill-rows">' + sched.slice(0, 8).map(function (sid) {
      var due = LD.isDue(S, sid, td), sc = S.skills[sid].sched;
      return '<div class="row"><span class="num ' + (due ? 'warm' : 'done') + '">' + (sc.k + 1) + '</span><span class="rt"><b>' + R(CT.skills[sid].title) + '</b><small>' +
        esc(t('me.revn', { k: sc.k + 1 }) + ' · ' + (due ? t('d.today') : fmtDate(sc.due))) + '</small></span></div>';
    }).join('') + '</div>' : '<p class="muted small">' + esc(t('me.none')) + '</p>') + '</section>';
    html += '<section class="card"><h2>' + esc(t('me.cikgu')) + '</h2><div class="cpick" role="radiogroup" aria-label="' + esc(t('me.cikgu')) + '">' +
      ['p', 'l'].map(function (k) {
        var on = S.cikgu === k;
        return '<button type="button" class="cpk" role="radio" aria-checked="' + on + '" data-ck="' + k + '">' + CK.face('satu', k) + '<span>' + esc(t('ck.' + k)) + '</span></button>';
      }).join('') + '</div><p class="muted small">' + esc(t('me.cikgu.note')) + '</p></section>';
    html += '<section class="card"><h2>' + esc(t('me.xp')) + '</h2><label class="switch"><input type="checkbox" data-set="xp"' + (S.xpOn ? ' checked' : '') + '> ' + esc(t('me.xp.on')) + '</label>';
    if (S.xpOn) {
      var lv = JE.levelOf(S.xp || 0), span = lv.next ? lv.next - lv.base : 1, got = (S.xp || 0) - lv.base;
      html += '<div class="xp-line"><b>' + esc(t('me.level', { n: lv.level })) + '</b><span>' + (S.xp || 0) + ' XP</span></div><div class="bar"><i style="width:' + Math.min(100, Math.round(100 * got / span)) + '%"></i></div>';
    }
    html += '<p class="muted small">' + esc(t('me.xp.note')) + '</p></section>';
    html += '<section class="card"><h2>' + esc(t('me.code')) + '</h2><p class="muted small">' + esc(t('me.code.note')) + '</p><div class="form-row"><input class="inp" data-set="code" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="' + esc(t('me.code')) + '" value="' + esc(S.code || '') + '">' +
      '<button type="button" class="btn" data-go="code">' + esc(t('me.code.save')) + '</button>' + (S.code ? '<button type="button" class="btn" data-go="nocode">' + esc(t('me.code.clear')) + '</button>' : '') + '</div>' +
      (S.code ? '<p class="small">' + esc(t('me.code.now', { c: S.code })) + '</p>' : '') + '</section>';
    html += '<section class="card"><h2>' + esc(t('me.teacher')) + '</h2><p class="small">' + esc(t('me.teacher.note')) + '</p><div class="form-row">' +
      '<button type="button" class="btn" data-go="summary">' + esc(t('me.teacher.show')) + '</button><button type="button" class="btn" data-go="export">' + esc(t('me.teacher.save')) + '</button></div></section>';
    html += '<section class="card"><h2>' + esc(t('me.data')) + '</h2><p class="small">' + esc(t('me.data.note')) + '</p>' + (UI.store.ok() ? '' : '<p class="fb fb-warm">' + esc(t('me.data.blocked')) + '</p>') +
      '<button type="button" class="btn" data-go="reset">' + esc(t('me.reset')) + '</button></section>';
    html += '<section class="card"><h2>' + esc(t('me.about')) + '</h2><p class="small">' + esc(t('me.about.t')) + '</p><p class="small">' + esc(t('draft')) + '</p><a class="btn" href="kelas.html">' + esc(t('me.kelas')) + '</a></section>';
    return html;
  }

  /* ---------- the summary for the teacher (pack logging policy): counts per skill, never a name ---------- */
  function sumSkill(sid) {
    var out = { n: 0, first: 0, hl: 0, bottom: 0, mis: {}, why: 0, whyRight: 0 };
    CT.skills[sid].families.forEach(function (fid) {
      Object.keys(S.log.why || {}).forEach(function (k) { if (k.split('|')[0] === fid) { out.why += S.log.why[k].n; out.whyRight += S.log.why[k].right; } });
      Object.keys(S.log.items).forEach(function (k) {
        if (k.split('|')[0] !== fid) return;
        var e = S.log.items[k];
        if (/\|R/.test(k)) { out.n += e.n; out.first += e.first; }
        out.hl += e.hl || 0; out.bottom += e.bottom || 0;
        Object.keys(e.mis || {}).forEach(function (m) { out.mis[m] = (out.mis[m] || 0) + e.mis[m]; });
      });
    });
    return out;
  }
  function summaryHTML() {
    var rows = CH.skills.concat(CT.prereq.checks.filter(function (c) { return S.skills[c.id]; }).map(function (c) { return CT.skills[c.id]; })).map(function (sk) {
      var sid = sk.id, a = sumSkill(sid), revs = S.log.rev.filter(function (r) { return r.s === sid; });
      if (!S.skills[sid] && !a.n) return '';
      var mis = Object.keys(a.mis).sort(function (p, q) { return a.mis[q] - a.mis[p]; }).slice(0, 2).filter(function (id) { return CT.mis[id]; })
        .map(function (id) { return ML.textOf(L(CT.mis[id].name)) + ' (' + a.mis[id] + ')'; });
      var bits = [];
      if (a.n) bits.push(t('sum.first', { a: a.first, b: a.n }));
      if (a.hl) bits.push(t('sum.hints', { n: a.hl }));
      if (a.bottom) bits.push(t('sum.bottom', { n: a.bottom }));
      if (a.why) bits.push(t('sum.why', { a: a.whyRight, b: a.why }));
      if (revs.length) bits.push(t('sum.rev', { x: revs.slice(-4).map(function (r) { return (r.k + 1) + ': ' + r.c + '/' + r.n; }).join(', ') }));
      if (mis.length) bits.push(t('sum.mis', { x: mis.join('; ') }));
      return '<li><b>' + R(sk.title) + '</b> · ' + esc(skillStatus(sid).txt) + (bits.length ? '<br><small>' + esc(bits.join(' · ')) + '</small>' : '') + '</li>';
    }).filter(Boolean);
    var cap = Object.keys(S.log.cap || {}).filter(function (sid) { return CT.skills[sid]; }).map(sname);
    return (rows.length ? '<ul class="sum-list">' + rows.join('') + '</ul>' : '<p class="muted">' + esc(t('sum.none')) + '</p>') +
      (S.log.flags ? '<p class="small">' + esc(t('sum.flags', { n: S.log.flags })) + '</p>' : '') +
      (cap.length ? '<p class="small fb fb-warm">' + esc(t('sum.cap', { x: cap.join(', ') })) + '</p>' : '');
  }
  function exportCounts() {
    var td = today(), out = { app: 'JEJAK Matematik SPM', kind: 'murid-counts', schema: 1, saved: td, chapter: CH.id, code: S.code || null,
      note: 'Counts kept on the pupil\'s phone (pack logging policy). No name or other personal data.',
      skills: {}, items: S.log.items, why: S.log.why || {}, reviews: S.log.rev, flags: S.log.flags || 0, relearn_cap: S.log.cap || {}, sessions: S.sessions.length };
    Object.keys(S.skills).forEach(function (sid) {
      if (!CT.skills[sid]) return;
      var s = S.skills[sid];
      out.skills[sid] = { status: LD.status(S, sid, td), rung: s.rung, secured: s.secured || null, mastered: !!s.mastered, review: s.sched ? s.sched.k : null, due: s.sched ? s.sched.due : null };
    });
    if (UI.download('mspm-kiraan-' + td + '.json', out)) UI.toast(esc(t('sum.saved')));
  }

  function guide() {
    UI.sheet('<p>' + esc(t('guide.' + view.tab)) + '</p><p class="muted">' + esc(t('pref.guide.line')) + '</p>', { title: t('pref.guide') });
  }

  /* clicks on the tab screens */
  function onMainClick(e) {
    var b = e.target.closest('button, a'); if (!b) return;
    var ds = b.dataset;
    if (ds.go === 'start') return startSession();
    if (ds.go === 'practice') return startPractice(view.lat.sid, view.lat.rung);
    if (ds.go === 'mix') return startMix();
    if (ds.go === 'code') {
      var v = String($('[data-set="code"]').value || '').trim().toUpperCase();
      if (!/^[A-Z0-9]{3,8}$/.test(v)) { UI.toast(esc(t('me.code.bad'))); return; }
      S.code = v; save(); UI.toast(esc(t('me.code.ok'))); render(); return;
    }
    if (ds.go === 'nocode') { S.code = ''; save(); render(); return; }
    if (ds.ck) { S.cikgu = CK.set(ds.ck); save(); render(); var pk = document.querySelector('[data-ck="' + S.cikgu + '"]'); if (pk) pk.focus(); return; }
    if (ds.go === 'summary') { UI.gloss(UI.sheet(summaryHTML(), { title: t('me.teacher') })); return; }
    if (ds.go === 'export') { exportCounts(); return; }
    if (ds.go === 'reset') {
      var sh = UI.sheet('<p>' + esc(t('me.reset.q')) + '</p><div class="form-row"><button type="button" class="btn btn-p" data-reset="yes">' + esc(t('me.reset.yes')) + '</button><button type="button" class="btn" data-close>' + esc(t('btn.close')) + '</button></div>', { title: t('me.reset') });
      sh.querySelector('[data-reset]').addEventListener('click', function () { var ck = S.cikgu; UI.store.del(KEY); S = load(); S.cikgu = ck; save(); UI.closeSheet(); UI.toast(esc(t('me.reset.done'))); render(); });
      return;
    }
    if (ds.tekaI != null) {
      var box = b.closest('[data-teka]'), cid = box.dataset.teka, hk = CT.cards[cid].hook, i = +ds.tekaI;
      if (box.dataset.done) return;
      box.dataset.done = '1'; LD.cs(S, cid).teka = i; save();
      box.querySelectorAll('[data-teka-i]').forEach(function (o, j) { o.classList.toggle('right', j === hk.ans); o.classList.toggle('picked', j === i && j !== hk.ans); o.setAttribute('aria-disabled', 'true'); });
      box.querySelector('.teka-out').innerHTML = fbck(i === hk.ans ? 'bagus' : 'fikir', 'fb-info', (i === hk.ans ? esc(t('teka.yes')) : esc(t('teka.no', { x: 'ABCD'[hk.ans] }))) + ' ' + R(hk.reveal));
      return;
    }
    if (ds.skill) { location.hash = '#latih/' + ds.skill; return; }
    if (ds.pick) { S.cur = ds.pick; save(); render(); UI.toast(esc(t('card.picked'))); return; }
    if (ds.latCard) { view.lat.cid = ds.latCard; view.lat.sid = null; view.lat.rung = null; clearArg(); refreshLatih(); return; }
    if (ds.latSkill) { view.lat.sid = ds.latSkill; view.lat.rung = null; clearArg(); refreshLatih(); return; }
    if (ds.latRung) { view.lat.rung = ds.latRung; refreshLatih(); return; }
  }
  function clearArg() { if (view.arg) { try { history.replaceState(null, '', '#latih'); } catch (e) { /* sandboxed */ } view.arg = ''; } }
  function refreshLatih() { var y = window.scrollY; document.getElementById('main').innerHTML = vLatih(); window.scrollTo(0, y); }
  function onMainChange(e) {
    if (e.target.dataset.set === 'xp') { S.xpOn = e.target.checked; save(); render(); }
  }

  /* =====================================================================================
   * Session runner
   * ===================================================================================== */
  var RUN = null, main = null;
  function runEl() { return document.getElementById('run'); }
  function elapsed() { return RUN ? Date.now() - RUN.t0 : 0; }

  function openRunner() {
    var el = runEl();
    el.innerHTML = '<div class="run-top"><button type="button" class="run-x" data-run="close" aria-label="' + esc(t('run.close')) + '">' + IC.close + '</button>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div><span class="run-ph" aria-live="polite"></span>' +
      '<button type="button" class="tq-pill" data-run="tanya" aria-haspopup="dialog" hidden><span class="tq-f"></span><span class="tq-l"></span></button></div>' +
      '<main class="run-main" id="run-main" tabindex="-1"></main>';
    el.hidden = false; document.getElementById('app').hidden = true;
    main = document.getElementById('run-main');
    el.querySelector('[data-run="close"]').addEventListener('click', function () { if (RUN && RUN.phase !== 'rehat') showRehat(); else closeRunner(); });
    el.querySelector('[data-run="tanya"]').addEventListener('click', tanya);
    try { history.pushState({ run: 1 }, ''); } catch (e) { /* sandboxed */ }
  }
  function closeRunner(fromPop) {
    if (RUN && !RUN.logged) logSession();
    if (RUN) clearTimeout(RUN.gate);
    RUN = null; runEl().hidden = true; runEl().innerHTML = ''; document.getElementById('app').hidden = false; main = null;
    if (!fromPop) { try { if (history.state && history.state.run) history.back(); } catch (e) { /* ignore */ } }
    render();
  }
  function logSession() {
    if (!RUN) return;
    RUN.logged = true;
    if (RUN.kind === 'session' || RUN.items > 0) {
      S.sessions.push({ d: today(), min: Math.max(1, Math.round(elapsed() / 60000)), n: RUN.items, r: RUN.right, k: RUN.kind });
      if (S.sessions.length > 90) S.sessions = S.sessions.slice(-90);
      save();
    }
  }
  function newRun(kind, queue) {
    RUN = { kind: kind, t0: Date.now(), phase: kind === 'session' ? 'ulang' : 'latih', queue: queue || [], items: 0, right: 0, xp: 0,
      secured: [], mastered: [], reviews: [], fell: [], badges: [], rev: {}, semakMiss: false, extra: false, varDone: false,
      total: (queue || []).length, done: 0, cur: null, answer: null, logged: false, gate: null };
    openRunner();
  }
  function startSession() {
    var first = !S.sessions.some(function (x) { return x.d === today(); });
    newRun('session', SS.reviewPlan(S, today())); save();
    if (first) UI.toast(CK.face(CK.pose('doa', S.cikgu, 'satu'), S.cikgu) + esc(t('ck.begin')));       /* D9: Murid only */
    nextAct();
  }
  function startPractice(sid, rung) {
    var n = practiceCount(rung), q = [];
    for (var i = 0; i < n; i++) {
      if (VTASK[rung]) {
        var fid = famWith(sid, VTASK[rung].test);
        q.push({ kind: rung, vkind: VTASK[rung].vkind, sid: sid, fid: fid, seed: LD.seedOf(S, sid, rung), mode: 'practice' });
      } else {
        var fams = CT.skills[sid].families.filter(function (f) { return CT.hasRung(f, rung); }), f0 = fams[i % fams.length];
        q.push({ kind: LD.KIND[rung], sid: sid, fid: f0, rung: rung, fade: rung === 'R1' ? Math.min(i + 1, Math.max(1, CT.blankCount(f0))) : 1,
          seed: LD.seedOf(S, sid, rung), mode: 'practice' });
      }
    }
    newRun('practice', q); save(); nextAct();
  }
  function startMix() {
    var sk = mixSkills(), q = [];
    for (var i = 0; i < 6 && sk.length; i++) {
      var sid = sk[(i * 7 + (S.n || 0)) % sk.length], fid = LD.famFor(S, sid, 'R2'); LD.sk(S, sid).fam++;
      if (fid) q.push({ kind: 'biasa', sid: sid, fid: fid, rung: 'R2', seed: LD.seedOf(S, sid, 'R2'), mode: 'practice' });
    }
    newRun('practice', q); save(); nextAct();
  }

  /* the phases: Ulang kaji (the queue from SS.reviewPlan), Sambung (ladder until the budget), Satu variasi, Rehat */
  function nextAct() {
    if (!RUN) return;
    RUN.answer = null; RUN.redraw = null; clearTimeout(RUN.gate);
    var nb = BG.sweep(S, today()); if (nb.length) { save(); badgeNews(nb); }      /* after every activity (P18) */
    if (RUN.queue.length) return play(RUN.queue.shift());
    if (RUN.kind === 'practice') return showRehat();
    var el = elapsed();
    if (RUN.phase === 'ulang') { RUN.phase = 'sambung'; RUN.sambungAt = el; }
    if (RUN.phase === 'sambung') {
      if (SS.sambungOpen(el, RUN.sambungAt, RUN.extra)) { var a = LD.nextAct(S, today()); if (a) { save(); return play(a); } }
      if (!RUN.extra && !RUN.varDone) { RUN.phase = 'var'; RUN.varDone = true; var v = SS.variantAct(S); if (v) { save(); return play(v); } }
    }
    showRehat();
  }
  function drawTop() {
    var el = runEl(); if (!RUN || !el.querySelector('.bar')) return;
    var pct = RUN.kind === 'session' ? Math.min(100, Math.round(100 * elapsed() / 600000)) : Math.round(100 * RUN.done / Math.max(1, RUN.total));
    if (RUN.phase === 'rehat') pct = 100;
    el.querySelector('.bar i').style.width = pct + '%';
    el.querySelector('.bar').setAttribute('aria-valuenow', pct);
    var ph = { ulang: t('run.ulang'), sambung: t('run.sambung'), 'var': t('run.var'), rehat: t('run.rehat'), latih: t('run.latih') + ' · ' + Math.min(RUN.done + 1, RUN.total) + '/' + RUN.total }[RUN.phase];
    el.querySelector('.run-ph').textContent = ph;
    el.querySelector('.run-x').setAttribute('aria-label', t('run.close'));
    tqPill();
  }
  function play(act) {
    RUN.cur = act;
    RUN.tqLock = tqLockFor(act); RUN.tried = false; RUN.helped = false;
    drawTop();
    var h = H[act.kind];
    if (!h) return nextAct();
    main.innerHTML = ''; main.onclick = null;
    window.scrollTo(0, 0);
    h(act);
    main.focus({ preventScroll: true });
  }
  /* feedback written into .z-f is scrolled into view above the sticky footer; new text gets its glossary taps */
  var glossQ = false;
  var fbObs = typeof MutationObserver !== 'undefined' ? new MutationObserver(function (list) {
    list.forEach(function (m) { var el = m.target.closest ? m.target.closest('.z-f') : null; if (el && el.innerHTML) el.scrollIntoView({ block: 'nearest' }); });
    if (!glossQ) { glossQ = true; (window.requestAnimationFrame || setTimeout)(function () { glossQ = false; if (main) UI.gloss(main); }); }
  }) : null;
  function onActs(map) {
    if (fbObs && main && !main._obs) { fbObs.observe(main, { childList: true, subtree: true }); main._obs = true; }
    main.onclick = function (e) {
      var b = e.target.closest('[data-act]'); if (!b || b.disabled || !main.contains(b)) return;
      if (map[b.dataset.act]) map[b.dataset.act](b, e);
    };
  }
  /* ---------- Tanya Cikgu, offline (D5; GURU-AI online is E1, after the pilot) ----------
   * One-try work (checks and Semak Asas items, reviews, relearning, Gaya SPM) opens Tanya once the item is answered,
   * so those measure what the pupil remembers alone. Elsewhere it opens at any time; a note shown before the first
   * attempt counts as help, as a hint does, so that item does not count towards Dikuasai (proposal P19). */
  var TQ_ITEM = { contoh: 1, mula: 1, biasa: 1, spm1: 1, spm2: 1, kenal: 1, teroka: 1, teka: 1, variasi: 1, beri: 1, silap: 1, skrip: 1, apa: 1 };   /* not the Semak Asas intro */
  function tqLockFor(act) {
    return act.kind === 'spm1' || act.kind === 'spm2' || (act.kind === 'biasa' && (act.mode === 'check' || act.mode === 'review' || act.mode === 'relearn'));
  }
  function tqFree() { if (RUN && RUN.tqLock) { RUN.tqLock = false; tqPill(); } }
  function tqPill() {
    var b = runEl().querySelector('.tq-pill'); if (!b || !RUN) return;
    var a = RUN.cur, on = RUN.phase !== 'rehat' && !!a && !!TQ_ITEM[a.kind];
    b.hidden = !on; if (!on) return;
    b.classList.toggle('locked', !!RUN.tqLock);
    b.querySelector('.tq-f').innerHTML = CK.face(RUN.tqLock ? 'satu' : 'phone', S.cikgu);
    b.querySelector('.tq-l').textContent = t('tq.btn');
    b.setAttribute('aria-label', t(RUN.tqLock ? 'tq.wait' : 'tq.title'));
  }
  function tqSay(pose, html) { return '<div class="tq-say">' + CK.face(pose, S.cikgu) + '<div class="bubble">' + html + '</div></div>'; }
  function tqEntry(e) {
    var h = '<div class="tq-e"><span class="tq-tag">' + esc(t('tq.k.' + e.kind)) + '</span>';
    if (e.kind === 'note') h += '<b>' + R(e.title) + '</b><p>' + R(e.body) + '</p>' + (e.figure ? W.figHTML(e.figure, { w: 300, h: 190, labels: true }) : '');
    else if (e.kind === 'rule') h += '<p>' + R(e.body) + '</p>';
    else if (e.kind === 'slip') h += '<b>' + R(e.title) + '</b>' + (e.does ? '<p>' + R(e.does) + '</p>' : '') + (e.fb ? '<p>' + R(e.fb) + '</p>' : '');
    else h += '<b>' + esc(e.title.ms) + '</b> · <i lang="en">' + esc(e.title.en) + '</i>';
    return h + '</div>';
  }
  function tanya() {
    if (!RUN || !RUN.cur || !main) return;
    var act = RUN.cur, qs = main.querySelector('.q-sub'), from = qs ? qs.textContent.trim() : '';
    var html = '<div class="tq-from">' + (from ? '<span>' + esc(t('tq.from', { x: from })) + '</span>' : '<span></span>') + '<span class="pill tq-off">' + esc(t('tq.off')) + '</span></div>';
    var c = null, ch = [];
    if (RUN.tqLock) html += tqSay('satu', esc(t('tq.lock'))) + '<p class="muted small">' + esc(t('tq.lock.why')) + '</p>';
    else {
      c = TQ.context(act.sid || act.pre || null, act.fid || null, act.cid || null); ch = TQ.chips(c);
      html += tqSay('phone', esc(t('tq.hello'))) +
        (ch.length ? '<div class="tq-chips">' + ch.map(function (x, i) { return '<button type="button" class="tq-chip" data-tq="' + i + '">' + esc(t('tq.c.' + x.key)) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="tq-log" aria-live="polite"></div>' +
        '<form class="tq-ask" autocomplete="off"><label for="tq-q">' + esc(t('tq.label')) + '</label><div class="form-row"><input class="inp" id="tq-q" type="text" maxlength="120" enterkeyhint="send" spellcheck="false" placeholder="' + esc(t('tq.ph')) + '">' +
        '<button type="submit" class="btn btn-p">' + esc(t('tq.send')) + '</button></div></form>';
    }
    html += '<p class="muted small tq-note">' + esc(t('tq.note')) + '</p>';
    var sh = UI.sheet(html, { title: esc(t('tq.title')), cls: 'tq' });
    if (!c) return;
    var log = sh.querySelector('.tq-log');
    function answer(q, list) {
      if (!RUN || RUN.cur !== act) return;
      if (list.length && !RUN.tried) RUN.helped = true;             /* help before the first attempt (P19) */
      var ex = (c.words.length ? c.words : TQ.index().filter(function (e) { return e.kind === 'word'; })).slice(0, 2).map(function (e) { return '"' + L(e.title) + '"'; }).join(', ');
      log.insertAdjacentHTML('beforeend', '<p class="tq-me">' + esc(q) + '</p>' + (list.length ?
        tqSay('phone', '<p class="tq-found">' + esc(t('tq.found')) + '</p>' + list.map(tqEntry).join('')) : tqSay('fikir', esc(t('tq.none', { x: ex })))));
      var last = log.lastElementChild; if (last && last.scrollIntoView) last.scrollIntoView({ block: 'nearest' });
    }
    sh.querySelectorAll('[data-tq]').forEach(function (b) { b.addEventListener('click', function () { var x = ch[+b.dataset.tq]; answer(t('tq.c.' + x.key), x.list); }); });
    sh.querySelector('.tq-ask').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = sh.querySelector('#tq-q'), q = String(inp.value || '').trim(); if (!q) return;
      answer(q, TQ.search(q, c, 3)); inp.value = ''; inp.focus();
    });
  }
  function foot(btns) { return '<div class="run-foot">' + btns.join('') + '</div>'; }
  function setFoot(btns) { var f = main.querySelector('.run-foot'); if (f) f.innerHTML = btns.join(''); }
  function subOf(act, base) {
    var m = act.mode, k = { review: 'sub.review', relearn: 'sub.relearn', warm: 'sub.warm', mixed: 'sub.mixed', remedy: 'sub.remedy' }[m];
    if (k) return t(k) + ' · ' + base;
    if (m === 'check') return t(act.baiki ? 'sub.baiki' : act.iso ? 'sub.semak2' : 'sub.semak') + ' · ' + base;
    return base;
  }
  function checkAct(pre, extra) { return Object.assign({ kind: 'biasa', sid: pre, fid: pre, rung: 'R2', seed: LD.seedOf(S, pre, 'R2'), mode: 'check' }, extra || {}); }
  function isoAct(act, extra) {
    return Object.assign({ kind: act.kind, sid: act.sid, fid: act.fid, rung: act.rung, fade: act.fade || 1, seed: LD.seedOf(S, act.sid, act.rung), mode: act.mode, iso: true }, extra || {});
  }

  /* the counts the pack's logging policy names, per family and rung (or task), on this device only */
  function logItem(act, out) {
    if (!LOGK[act.kind] || !act.fid) return;
    var lg = S.log, k = act.fid + '|' + (act.rung || act.vkind || act.kind);
    var e = lg.items[k] || (lg.items[k] = { n: 0, first: 0, hl: 0, hs: 0, bottom: 0, secs: 0, fast: 0, quick: 0, mis: {} });
    e.n++;
    if (out.first && !out.hint && !out.bottom) e.first++;
    e.hl += out.hl || 0; e.hs += Math.round(out.hs || 0); if (out.bottom) e.bottom++;
    e.secs += Math.round(out.secs || 0);
    if (out.fast) { e.fast++; lg.flags++; }
    if (out.quick) { e.quick += out.quick; lg.flags += out.quick; }
    (out.mis || []).forEach(function (id) { e.mis[id] = (e.mis[id] || 0) + 1; });
  }

  /* explanation prompts (pack logging: the rule chosen and whether it was right); kept apart from the item counts,
   * since a prompt is never scored */
  function logWhy(fid, where, ex, picked) {
    var o = ex && ex.options[picked]; if (!o) return;
    var lg = S.log.why = S.log.why || {}, k = fid + '|' + where + '|' + ex.step;
    var e = lg[k] || (lg[k] = { n: 0, right: 0, rules: {} });
    e.n++; if (o.correct) e.right++; e.rules[o.rule] = (e.rules[o.rule] || 0) + 1;
    save();
  }

  /* a wrong review item is relearned: its worked solution was shown; now new items of the same family and rung,
   * one at a time, until one is right, at most CAP (pack schedule.relearn) */
  function relearn(act, tries) { RUN.queue.unshift(isoAct(act, { mode: 'relearn', tries: tries })); }
  function capSkill(sid) {
    LD.unsecure(S, sid, today());
    var r = RUN.rev[sid] = RUN.rev[sid] || { c: 0, n: 0 }; r.capped = true;
    RUN.queue = RUN.queue.filter(function (a) { return !(a.sid === sid && (a.mode === 'review' || a.mode === 'relearn' || a.kind === 'rev-end')); });
    RUN.fell.push(sid);
    S.log.cap[sid] = (S.log.cap[sid] || 0) + 1;
    if (CT.skills[sid].pre) S.pre[sid] = { ok: false, d: today(), how: 'skip' };   /* a prerequisite is checked again another day */
    UI.toast(esc(t('ev.fell', { s: sname(sid) })));
  }

  /* one act is over: ladder or review, logs, XP, then the next act */
  function finishAct(act, out) {
    out = out || {};
    var td = today(), ev = null, m = act.mode, sid = act.sid;
    RUN.done++;
    if (out.counted) { RUN.items++; if (out.first) RUN.right++; }
    logItem(act, out);
    if (out.mis && out.mis.length) SS.addRemedy(S, out.mis);
    if (m === 'review') {
      var r = RUN.rev[sid] = RUN.rev[sid] || { c: 0, n: 0, r3a: false, capped: false }, cr = SS.credit(out);
      r.c += cr; r.n++; if (cr && act.rung === 'R3a') r.r3a = true;
      if (!out.first) relearn(act, 1);
    } else if (m === 'relearn') {
      if (!out.first) { if ((act.tries || 1) < CAP) relearn(act, (act.tries || 1) + 1); else capSkill(sid); }
    } else if (m === 'check') {
      if (!act.baiki && !out.first) { if (!act.iso) RUN.queue.unshift(checkAct(sid, { iso: true })); else RUN.semakMiss = true; }
    } else if (m === 'remedy') SS.doneRemedy(S, act.remedy);
    else if (m === 'warm') { var ws = S.skills[sid]; if (ws && !ws.sec) { ws.warm = false; ws.rest = null; } }
    else if (m === 'before') LD.doneExtra(S, sid, 'apa');
    else if (m === 'variant' || m === 'mixed') { /* practice only: nothing moves on the ladder */ }
    else if (LADDER[act.kind]) {
      ev = LD.record(S, sid, act.rung, out, td, m);
      if (out.bottom && m === 'practice') { RUN.queue.unshift(isoAct(act)); RUN.total++; }
      /* a known misconception ends the item with the full step and no retry; a similar item follows (pack wrong_known) */
      else if (out.known && !act.iso && (m === 'practice' || !m)) { RUN.queue.unshift(isoAct(act, { isoMis: true })); if (m === 'practice') RUN.total++; }
    }
    var nb = BG.afterItem(S, act, out, td);                     /* Belajar dari silap: that similar item, right first try */
    if (S.xpOn && out.counted && LADDER[act.kind]) { var x = LD.xpFor(act.rung, out); if (x) { S.xp = (S.xp || 0) + x; RUN.xp += x; UI.toast(esc(t('ev.xp', { n: x }))); } }
    if (ev) {
      if (ev.secured) { RUN.secured.push(sid); UI.toast(esc(t('ev.secured', { s: sname(sid), d: fmtDate(S.skills[sid].sched.due) }))); }
      else if (ev.promoted) UI.toast(esc(t('ev.promoted', { r: rungName(ev.promoted) })));
      else if (ev.detour) UI.toast(esc(t('ev.detour')));
    }
    badgeNews(nb);
    save();
    nextAct();
  }
  /* new badges: one toast line joined to the message already showing, and a line on the Rehat screen */
  function badgeNews(ids) {
    if (!ids || !ids.length) return;
    if (RUN) ids.forEach(function (id) { if (RUN.badges.indexOf(id) < 0) RUN.badges.push(id); });
    UI.toast(CK.face('tepuk', S.cikgu) + esc(t(ids.length > 1 ? 'bg.new2' : 'bg.new', { x: ids.map(bgName).join(', ') })), true);
  }

  /* ---------- act handlers ---------- */
  var H = {};

  H.teka = function (act) {
    var hk = CT.cards[act.cid].hook, picked = null;
    main.innerHTML = qpanel(t('sub.teka'), R(hk.prompt)) +
      '<div class="teka-opts">' + hk.opts.map(function (o, i) { return '<button type="button" class="opt" data-act="pick" data-i="' + i + '"><span class="opt-l">' + 'ABCD'[i] + '</span><span class="opt-t">' + R(o) + '</span></button>'; }).join('') + '</div>' +
      '<div class="z-f" aria-live="polite"></div>' + foot([btn('next', esc(t('btn.next')), true, true, 'btn-w')]);
    onActs({
      pick: function (b) {
        if (picked != null) return;
        picked = +b.dataset.i; LD.cs(S, act.cid).teka = picked; save();
        main.querySelectorAll('[data-act="pick"]').forEach(function (o, j) { o.classList.toggle('right', j === hk.ans); o.classList.toggle('picked', j === picked && j !== hk.ans); o.setAttribute('aria-disabled', 'true'); });
        $('.z-f', main).innerHTML = fbck(picked === hk.ans ? 'bagus' : 'fikir', 'fb-info', (picked === hk.ans ? esc(t('teka.yes')) : esc(t('teka.no', { x: 'ABCD'[hk.ans] }))) + ' ' + R(hk.reveal));
        setFoot([btn('next', esc(t('btn.next')), true, false, 'btn-w')]);
      },
      next: function () { finishAct(act, {}); }
    });
  };

  /* Semak Asas: n quick items, one try each; a wrong item gets its feedback and one new item (second attempt);
   * still wrong after that, Baiki is offered (design doc, prerequisite check and repair) */
  H.semak = function (act) {
    var ck = CT.checks[act.pre], from = t('pre.from', { f: ck.from.form, c: ck.from.chapter });
    main.innerHTML = qpanel(t('sub.semak'), '<b>' + R(ck.title) + '</b>') + '<p class="lead">' + esc(t('semak.intro', { n: act.n, from: from })) + '</p>' + foot([btn('go', esc(t('btn.start')), true, false, 'btn-w')]);
    onActs({
      go: function () {
        RUN.semakMiss = false;
        var q = []; for (var i = 0; i < act.n; i++) q.push(checkAct(act.pre));
        q.push({ kind: 'semak-end', pre: act.pre });
        RUN.queue = q.concat(RUN.queue); RUN.done++; save(); nextAct();
      }
    });
  };
  H['semak-end'] = function (act) {
    var ck = CT.checks[act.pre];
    if (!RUN.semakMiss) { S.pre[act.pre] = { ok: true, d: today() }; save(); UI.toast(esc(t('semak.ok', { x: ML.textOf(L(ck.title)) }))); return nextAct(); }
    main.innerHTML = qpanel(t('sub.baiki'), '<b>' + R(ck.title) + '</b>') + '<p class="lead">' + esc(t('baiki.offer')) + '</p>' +
      foot([btn('skip', esc(t('baiki.skip'))), btn('go', esc(t('baiki.go')), true, false, 'btn-w')]);
    onActs({
      skip: function () { S.pre[act.pre] = { ok: false, d: today(), how: 'skip' }; save(); UI.toast(esc(t('baiki.later'))); nextAct(); },
      go: function () {
        RUN.queue = [{ kind: 'contoh', sid: act.pre, fid: act.pre, rung: 'R0', seed: LD.seedOf(S, act.pre, 'R0'), mode: 'check', baiki: true },
          checkAct(act.pre, { baiki: true }), checkAct(act.pre, { baiki: true }), { kind: 'baiki-end', pre: act.pre }].concat(RUN.queue);
        nextAct();
      }
    });
  };
  /* a prerequisite that needed Baiki joins the review schedule like a skill */
  H['baiki-end'] = function (act) {
    S.pre[act.pre] = { ok: false, d: today(), how: 'baiki' };
    LD.secureSkill(S, act.pre, today()); LD.sk(S, act.pre).spm = false;
    save(); UI.toast(esc(t('baiki.done'))); nextAct();
  };
  H['rev-end'] = function (act) {
    var r = RUN.rev[act.sid];
    if (r && r.n && !r.capped) {
      var was = !!(S.skills[act.sid] && S.skills[act.sid].mastered);
      var res = LD.recordReview(S, act.sid, { c: r.c, n: r.n, clean: r.c === r.n && !!r.r3a }, today());
      if (res) {
        RUN.reviews.push({ sid: act.sid, c: r.c, n: r.n, result: res.result, due: res.due });
        if (res.mastered && !was) { RUN.mastered.push(act.sid); UI.toast(esc(t('ev.mastered', { s: sname(act.sid) }))); }
        else UI.toast(esc(t(res.result === 'pass' ? 'ev.review.up' : res.result === 'hold' ? 'ev.review.keep' : 'ev.review.down', { d: fmtDate(res.due) })));
        badgeNews(BG.afterReview(S, act.sid, { c: r.c, n: r.n, result: res.result }, today()));      /* Ingat semula */
        save();
      }
    }
    nextAct();
  };

  H.kenal = function (act) {
    var card = CT.cards[act.cid], kn = card.kenal[act.idx], ck = kn.check, picked = null;
    main.innerHTML = qpanel(t('sub.kenal', { i: act.idx + 1, n: card.kenal.length }), '<b class="q-title">' + R(kn.title) + '</b>') +
      '<section class="card kenal-body"><p>' + R(kn.body) + '</p>' + (kn.figure ? W.figHTML(kn.figure, { w: 300, h: 190, labels: true }) : '') + '</section>' +
      '<section class="kc"><h2 class="lab-h">' + esc(t('kenal.check')) + '</h2><p class="kc-ask">' + R(ck.ask) + '</p><div class="opts">' + ck.opts.map(function (o, i) {
        return '<button type="button" class="opt" data-act="pick" data-i="' + i + '"><span class="opt-l">' + 'ABC'[i] + '</span><span class="opt-t">' + R(o) + '</span></button>';
      }).join('') + '</div></section><div class="z-f" aria-live="polite"></div>' + foot([btn('next', esc(t('btn.next')), true, true, 'btn-w')]);
    onActs({
      pick: function (b) {
        if (picked != null) return;
        picked = +b.dataset.i;
        main.querySelectorAll('[data-act="pick"]').forEach(function (o, j) { o.classList.toggle('right', j === ck.ans); o.classList.toggle('wrong', j === picked && j !== ck.ans); o.setAttribute('aria-disabled', 'true'); });
        var mis = (ck.mis && ck.mis[picked]) || [], fb = '';
        if (picked === ck.ans) fb = good('fb.right');
        else { fb = misF(mis); SS.addRemedy(S, mis); }
        $('.z-f', main).innerHTML = fb + '<div class="fb fb-info">' + R(ck.why) + '</div>';
        setFoot([btn('next', esc(t('btn.next')), true, false, 'btn-w')]);
      },
      next: function () { LD.cs(S, act.cid).kenal[act.idx] = true; finishAct(act, {}); }
    });
  };

  H.teroka = function (act) {
    var ok = false;
    main.innerHTML = qpanel(t('ex.sub'), '') + '<div class="z-ex"></div><div class="z-f" aria-live="polite"></div>' +
      foot([btn('skip', esc(t('teroka.skip')), false, false, 'skip-b'), btn('next', esc(t('btn.next')), true, true, 'btn-w')]);
    main.querySelector('.qpanel .q-ask').remove();
    main.querySelector('.skip-b').hidden = true;
    new EX.Explorer($('.z-ex', main), {
      task: act.task, predict: true,
      onSolved: function () { ok = true; $('.z-f', main).innerHTML = good('ex.done'); setFoot([btn('next', esc(t('btn.next')), true, false, 'btn-w')]); },
      onHint: function () { var s = main.querySelector('.skip-b'); if (s && !ok) s.hidden = false; }
    });
    onActs({
      next: function () { LD.cs(S, act.cid).teroka[act.task] = 'ok'; finishAct(act, {}); },
      skip: function () { LD.cs(S, act.cid).teroka[act.task] = 'skip'; finishAct(act, {}); }
    });
  };

  /* R0 Contoh: steps revealed one at a time; a step with a blank invites a prediction first (no marks).
   * The first worked example of a skill has the plainest numbers (act.simple; pack ladder.first_example). Where a
   * lesson plan marks the family's example explain (act.explain), the step with a rule (it.explain) first shows its
   * maths with "Kenapa langkah ini betul?" and three rules; its say follows the choice (pack explain: never scored). */
  H.contoh = function (act) {
    var it = CT.item(act.fid, 'R0', act.seed, { simple: act.simple, explain: act.explain }), steps = it.steps, k = 0, trying = false;
    var ex = it.explain || null, exAt = ex ? steps.map(function (s) { return s.id; }).indexOf(ex.step) : -1, exPick = null;
    main.innerHTML = qpanel(subOf(act, t('sub.contoh') + ' · ' + ML.textOf(L(it.title))), R(it.ask)) + (it.figure ? W.figHTML(it.figure, { labels: true }) : '') +
      '<ol class="steps z-s"></ol><div class="z-f" aria-live="polite"></div>' + foot([]);
    function draw(freshIdx) {
      var html = '', asking = false;
      for (var i = 0; i < k; i++) {
        if (i === exAt && exPick === null) {
          asking = true;
          html += W.stepHTML(steps[i], i + 1, { why: ex.prompt, fresh: true, marks: false, inner: W.whyHTML(ex) + '<p class="muted small">' + esc(t('why.pick')) + '</p>' });
        } else if (i === exAt) {
          html += W.stepHTML(steps[i], i + 1, { fresh: i === k - 1, marks: false, inner: i === k - 1 ? W.whyHTML(ex, { picked: exPick, done: true }) : W.whyLine(ex) });
        } else html += W.stepHTML(steps[i], i + 1, { fresh: i === freshIdx, marks: false });
      }
      var s = steps[k];
      if (!asking && s && s.blank && trying) html += W.stepHTML(s, k + 1, { open: true, inner: '<div class="z-try"></div>', marks: false });
      $('.z-s', main).innerHTML = html;
      if (asking) { RUN.answer = null; setFoot([]); return; }
      if (s && s.blank && trying) {
        RUN.answer = new W.Answer($('.z-try', main), s.blank.slots, { live: s.blank.live, onEnter: function () { check(); } });
        setFoot([btn('show', esc(t('contoh.skip'))), btn('check', esc(t('btn.check')), true, false, 'btn-w')]);
      } else if (k < steps.length) {
        setFoot([btn('reveal', esc(t('contoh.reveal')) + ' (' + (k + 1) + '/' + steps.length + ')', true, false, 'btn-w')]);
      } else {
        var nxt = RUN.queue[0], turn = nxt && nxt.sid === act.sid && (nxt.kind === 'mula' || nxt.kind === 'biasa');
        setFoot([btn('done', esc(turn || (!act.mode && S.skills[act.sid] && S.skills[act.sid].rung === 'R0') ? t('contoh.turn') : t('btn.next')), true, false, 'btn-w')]);
      }
    }
    function check() {
      var a = RUN.answer; if (!a) return;
      if (!a.complete()) { UI.toast(esc(t('fb.fill'))); return; }
      var r = F.checkSlots(steps[k].blank.slots, steps[k].blank.answer, a.values());
      $('.z-f', main).innerHTML = r.ok ? good('contoh.good') : warm('contoh.near');
      trying = false; RUN.answer = null; k++; draw(k - 1);
    }
    function reveal() {
      $('.z-f', main).innerHTML = '';
      var s = steps[k];
      if (s && s.blank && !trying && !s._tried) { s._tried = true; trying = true; $('.z-f', main).innerHTML = '<p class="muted small">' + esc(t('contoh.try')) + '</p>'; draw(); return; }
      k++; draw(k - 1);
    }
    function why(b) {
      if (exPick !== null || exAt < 0 || k !== exAt + 1) return;
      exPick = +b.dataset.why;
      logWhy(act.fid, 'R0', ex, exPick);
      $('.z-f', main).innerHTML = W.whyFeedback(ex, exPick);
      draw();
    }
    RUN.redraw = function () { draw(); };
    $('.z-f', main).innerHTML = '<p class="muted small">' + esc(t('contoh.think')) + '</p>';
    draw();
    onActs({ reveal: reveal, check: check, why: why, show: function () { trying = false; RUN.answer = null; k++; $('.z-f', main).innerHTML = ''; draw(k - 1); }, done: function () { finishAct(act, {}); } });
  };

  /* R1 Mula: shown steps in full; an open step shows its goal and blanks only, and its working after the attempt */
  H.mula = function (act) {
    var it = CT.item(act.fid, 'R1', act.seed, act.fade), steps = it.steps, k = 0, att = 0, first = true, shown = false, freshIdx = -1, t0 = Date.now(), secs = null;
    main.innerHTML = qpanel(subOf(act, t('sub.mula') + ' · ' + ML.textOf(L(it.title))), R(it.ask)) + (it.figure ? W.figHTML(it.figure, { labels: true }) : '') +
      '<ol class="steps z-s"></ol><div class="z-f" aria-live="polite"></div>' + foot([]);
    function skipShown() { while (k < steps.length && !steps[k].open) k++; }
    function draw() {
      var html = '';
      for (var i = 0; i < Math.min(k, steps.length); i++) html += W.stepHTML(steps[i], i + 1, { fresh: i === freshIdx, marks: false });
      if (k < steps.length) html += W.stepHTML(steps[k], k + 1, { open: true, inner: '<div class="z-try"></div>', marks: false });
      $('.z-s', main).innerHTML = html;
      if (k < steps.length) {
        RUN.answer = new W.Answer($('.z-try', main), steps[k].blank.slots, { live: steps[k].blank.live, onEnter: function () { check(); } });
        setFoot([btn('clear', esc(t('btn.clear'))), btn('check', esc(t('btn.check')), true, false, 'btn-w')]);
      } else {
        RUN.answer = null;
        setFoot([btn('done', esc(t('btn.next')), true, false, 'btn-w')]);
      }
    }
    function next(msg, cls) { att = 0; freshIdx = k; k++; skipShown(); draw(); $('.z-f', main).innerHTML = fbck(cls === 'fb-good' ? 'bagus' : 'fikir', cls, esc(msg) + (k >= steps.length ? ' ' + esc(t('mula.end')) : '')); }
    function check() {
      var a = RUN.answer; if (!a) return;
      if (!a.complete()) { UI.toast(esc(t('fb.fill'))); return; }
      if (secs == null) secs = (Date.now() - t0) / 1000;
      var r = F.checkSlots(steps[k].blank.slots, steps[k].blank.answer, a.values());
      att++; RUN.tried = true;
      if (r.ok) return next(t('mula.good'), 'fb-good');
      first = false;
      if (att === 1) { a.mark(r.each); $('.z-f', main).innerHTML = warm('fb.tryagain'); return; }
      shown = true; next(t('mula.shown'), 'fb-warm');
    }
    skipShown(); draw();
    RUN.redraw = function () { var v = RUN.answer ? RUN.answer.v : null; draw(); if (v && RUN.answer) { RUN.answer.v = v; RUN.answer.render(); } };
    onActs({ check: check, clear: function () { if (RUN.answer) { RUN.answer.v = {}; RUN.answer.marks = {}; RUN.answer.render(); } },
      done: function () { finishAct(act, { first: first, hint: !!RUN.helped, solved: !shown, counted: true, fid: act.fid, secs: secs, fast: secs != null && secs < 5 }); } });
  };

  /* R2 Biasa (pack feedback and hints policies):
   *   hints on demand, one level at a time, at least HMIN s per level, no penalty beyond "not counted";
   *   a wrong first answer that matches a distractor (pack feedback.wrong_known; the author's decision of 21 Dec 2026):
   *   that misconception in one sentence, then the correct step in full with the same numbers and the answer; no
   *   retry; the item does not count, and a similar item (same family and rung, new seed) follows, unless this item
   *   was itself that similar item;
   *   a wrong answer that matches none (wrong_unknown): the next hint; one retry, then the full worked solution;
   *   after a genuine attempt (every slot filled and submitted) the bottom-out step: the worked solution with the last
   *   line open, which the pupil completes; the item is then not counted and a similar item follows.
   * One try only in a check, a review and relearning (the first attempt decides; the solution follows at once). */
  H.biasa = function (act) {
    var it = CT.item(act.fid, 'R2', act.seed), m = act.mode;
    var oneTry = m === 'check' || m === 'review' || m === 'relearn', noHint = m === 'check';
    var att = 0, hints = 0, over = false, ok = false, bottom = false, bottomOk = false, mis = [], known = false;
    var isoNext = !act.iso && (m === 'practice' || !m);      /* finishAct queues the similar item in these modes only */
    var t0 = Date.now(), secs = null, lastHint = 0, openAt = 0, hs = 0, quick = 0, bans = null, bopen = null, stepsShown = false;
    var bex = it.bottom && it.bottom.explain || null, bpick = null, basking = false;      /* the bottom-out line's explanation prompt */
    main.innerHTML = qpanel(subOf(act, t('sub.biasa') + ' · ' + ML.textOf(L(it.title))), R(it.ask)) + (it.figure ? W.figHTML(it.figure, { labels: true }) : '') +
      '<div class="z-h"></div><div class="z-a"></div><div class="z-f" aria-live="polite"></div><div class="z-s"></div>' + foot([]);
    var ans = RUN.answer = new W.Answer($('.z-a', main), it.slots, { onEnter: function () { if (!over && !bottom) check(); } });
    function closeHint() { if (openAt) { hs += (Date.now() - openAt) / 1000; openAt = 0; } }
    function hintReady() { return !lastHint || Date.now() - lastHint >= HMIN * 1000; }
    function drawHints() {
      $('.z-h', main).innerHTML = it.hints.slice(0, hints).map(function (h, i) { return '<div class="fb fb-info hint-line"><b>' + esc(t('biasa.hint', { i: i + 1 })) + '.</b> ' + R(h) + '</div>'; }).join('');
    }
    function drawFoot() {
      if (basking) { setFoot([]); return; }
      if (over) { setFoot((stepsShown ? [] : [btn('steps', esc(t('biasa.steps')))]).concat([btn('done', esc(t('btn.next')), true, false, 'btn-w')])); return; }
      if (bottom) { setFoot([btn('bcheck', esc(t('btn.check')), true, false, 'btn-w')]); return; }
      var b = [];
      if (!noHint && it.hints.length) {
        var left = hints < it.hints.length, lab = left ? t('biasa.hintn', { i: hints + 1, n: it.hints.length }) : t('btn.hint');
        b.push(btn('hint', esc(lab), false, !left || !hintReady()));
      }
      if (att >= 1 && !oneTry) b.push(btn('bottom', esc(t('biasa.bottom'))));
      b.push(btn('check', esc(t('btn.check')), true, false, 'btn-w'));
      setFoot(b);
    }
    function openHint(auto) {
      if (hints >= it.hints.length || (!auto && !hintReady())) return;
      var now = Date.now();
      if (!auto && (now - (lastHint || t0)) < 2000) quick++;
      closeHint(); hints++; lastHint = now; openAt = now;
      drawHints(); drawFoot();
      clearTimeout(RUN.gate);
      RUN.gate = setTimeout(function () { if (RUN && RUN.cur === act && !over && !bottom) drawFoot(); }, HMIN * 1000 + 60);
    }
    function showSteps() { $('.z-s', main).innerHTML = stepsOf(act.fid, it.P); stepsShown = true; }
    function check() {
      if (over || bottom) return;
      if (!ans.complete()) { UI.toast(esc(t('fb.fill'))); return; }
      if (secs == null) secs = (Date.now() - t0) / 1000;
      closeHint();
      var r = F.check(act.fid, it.P, ans.values()); att++; RUN.tried = true;
      if (r.mis.length) mis = mis.concat(r.mis);
      var fb = '';
      if (r.ok) {
        ok = true; over = true; ans.mark(r.each); ans.lock();
        fb = good(att === 1 ? 'fb.right' : 'fb.right2') + keyLine(act.fid, it.P);
        if (m === 'review' || m === 'relearn') showSteps();
      } else if (att === 1 && !oneTry) {
        ans.mark(r.each);
        if (r.mis.length) {
          known = true; over = true; ans.lock();
          fb = misF(r.mis) + fullStep(act.fid, it.P, r.mis) + '<div class="fb fb-warm">' + esc(t('biasa.answer', { x: '' })) + R(CT.answerT(it)) +
            '<br>' + esc(t(isoNext ? 'fb.mis.iso' : 'fb.mis.end')) + '</div>';
        }
        else if (hints < it.hints.length) { openHint(true); fb = warm('biasa.hintwrong'); }
        else fb = warm('fb.tryagain');
      } else {
        over = true; ans.fill(it.answer); ans.mark({}); ans.lock();
        var shownT = esc(t('fb.shown')) + ' ' + esc(t('biasa.answer', { x: '' })) + R(CT.answerT(it));
        fb = r.mis.length ? misF(r.mis) + '<div class="fb fb-warm">' + shownT + '</div>' : fbck('fikir', 'fb-warm', shownT);
        showSteps();
      }
      $('.z-f', main).innerHTML = fb;
      if (over) tqFree();
      drawFoot();
    }
    function showBottom() {
      if (att < 1 || over) return;
      closeHint(); bottom = true; ans.lock();
      var st = it.bottom.steps;
      bopen = st.filter(function (s) { return s.open; })[0];
      $('.z-s', main).innerHTML = '<ol class="steps">' + st.map(function (s, i) {
        if (!s.open) return W.stepHTML(s, i + 1, { marks: false });
        return W.stepHTML(bottomLine(s), i + 1, { open: true, inner: '<div class="z-b"></div>', marks: false });
      }).join('') + '</ol><div class="z-why"></div>';
      $('.z-f', main).innerHTML = '<div class="fb fb-info">' + esc(t('biasa.bottom.note')) + '</div>';
      bans = RUN.answer = new W.Answer($('.z-b', main), bopen.blank.slots, { onEnter: function () { bcheck(); } });
      stepsShown = true;
      drawFoot();
      var z = $('.z-b', main); if (z) z.scrollIntoView({ block: 'nearest' });
    }
    function bcheck() {
      if (!bottom || over || !bans) return;
      if (!bans.complete()) { UI.toast(esc(t('fb.fill'))); return; }
      var r = F.checkSlots(bopen.blank.slots, bopen.blank.answer, bans.values());
      bottomOk = r.ok; over = true;
      if (r.ok) bans.mark(r.each); else { bans.fill(bopen.blank.answer); bans.mark({}); }
      bans.lock();
      $('.z-f', main).innerHTML = r.ok ? good('biasa.bottom.ok') : warm('biasa.bottom.no');
      if (bex && bopen.why) { basking = true; drawWhy(); }
      drawFoot();
    }
    /* pack explain, R2: after the completed bottom-out line, its maths with "Kenapa langkah ini betul?" and three rules;
     * the line's say (when the open line showed its goal instead) follows the choice. Never scored. */
    function drawWhy() {
      var z = $('.z-why', main); if (!z) return;
      var done = bpick !== null, sayHidden = !!bopen.goal || bottomLine(bopen) !== bopen;
      z.innerHTML = '<ol class="steps"><li class="step why fresh"><div class="st-row"><span class="st-n">?</span><div class="st-body">' +
        (bopen.math ? '<div class="st-math">' + TX.tex(bopen.math, true) + '</div>' : '') + '<div class="st-whyq">' + R(bex.prompt) + '</div>' +
        W.whyHTML(bex, done ? { picked: bpick, done: true } : null) + (done ? '' : '<p class="muted small">' + esc(t('why.pick')) + '</p>') + '</div></div></li></ol>' +
        (done ? W.whyFeedback(bex, bpick) + (sayHidden ? '<div class="fb fb-info"><b>' + esc(t('why.step')) + '</b> ' + R(bopen.say) + '</div>' : '') : '');
      if (!done) z.scrollIntoView({ block: 'nearest' });
    }
    function bwhy(b) {
      if (!basking || bpick !== null) return;
      bpick = +b.dataset.why; basking = false;
      logWhy(act.fid, 'R2', bex, bpick);
      drawWhy(); drawFoot();
    }
    drawHints(); drawFoot();
    RUN.redraw = function () { drawHints(); drawFoot(); ans.render(); if (bans) bans.render(); if (bex && (basking || bpick !== null)) drawWhy(); };
    onActs({
      check: check, bcheck: bcheck, bottom: showBottom, why: bwhy,
      hint: function () { openHint(false); },
      steps: function () { showSteps(); drawFoot(); },
      done: function () {
        closeHint();
        finishAct(act, { first: ok && att === 1, hint: hints > 0 || !!RUN.helped, hl: hints, hs: hs, quick: quick, solved: ok || bottomOk, bottom: bottom, fid: act.fid,
          counted: true, secs: secs, fast: secs != null && secs < 5, mis: mis, known: known });
      }
    });
  };

  /* R3a Gaya SPM Kertas 1: four options, one try; a wrong option shows the misconception it carries. The stem and the
   * options are in the paper's layout (it.exam; pack bilingual.exam_stem, provisional): Malay, the English beneath. */
  H.spm1 = function (act) {
    var it = CT.item(act.fid, 'R3a', act.seed), picked = null, t0 = Date.now(), out = null, bi = !!it.exam;
    main.innerHTML = qpanel(subOf(act, t('sub.spm1')), bi ? '<div class="exam">' + UI.RB(it.ask) + '</div>' : R(it.ask)) + (it.figure ? W.figHTML(it.figure, { labels: true }) : '') +
      '<p class="muted small">' + esc(t('spm1.pick')) + '</p><div class="z-o">' + W.optionsHTML(it.options, { bi: bi }) + '</div><div class="z-f" aria-live="polite"></div><div class="z-s"></div>' + foot([]);
    function showSteps() { $('.z-s', main).innerHTML = stepsOf(act.fid, it.P); }
    main.querySelector('.z-o').addEventListener('click', function (e) {
      var b = e.target.closest('[data-opt]'); if (!b || picked != null) return;
      picked = +b.dataset.opt;
      var o = it.options[picked], right = !!o.correct, secs = (Date.now() - t0) / 1000;
      $('.z-o', main).innerHTML = W.optionsHTML(it.options, { picked: picked, done: true, bi: bi });
      $('.z-f', main).innerHTML = right ? good('fb.right') + keyLine(act.fid, it.P) :
        misF(o.mis) + '<p class="small">' + esc(t('spm1.key', { l: CT.letterOf(it) })) + '</p>';
      tqFree();
      var auto = act.mode === 'review' || act.mode === 'relearn';
      if (auto) showSteps();
      setFoot((auto ? [] : [btn('steps', esc(t('biasa.steps')))]).concat([btn('done', esc(t('btn.next')), true, false, 'btn-w')]));
      out = { first: right, hint: false, solved: right, counted: true, fid: act.fid, secs: secs, fast: secs < 5, mis: right ? [] : (o.mis || []) };
    });
    onActs({
      steps: function (b) { showSteps(); b.disabled = true; },
      done: function () { finishAct(act, out); }
    });
  };

  /* R3b Gaya SPM Kertas 2, in the paper's layout (it.exam: the stem in Malay with the English beneath, marks in both
   * languages; provisional). One part: on paper, then tick the marking lines. In parts: spm2Parts. */
  H.spm2 = function (act) {
    var it = CT.item(act.fid, 'R3b', act.seed), pp = it.paper;
    if (it.parts && it.parts.length) return spm2Parts(act, it);
    main.innerHTML = qpanel(subOf(act, t('sub.spm2', { m: pp.marks })), examAsk(it.ask, it.exam && it.exam.marks)) + (it.figure ? W.figHTML(it.figure, { labels: true }) : '') +
      '<p class="lead">' + esc(t('spm2.paper')) + '</p><div class="z-s"></div><div class="z-f" aria-live="polite"></div>' + foot([btn('show', esc(t('spm2.show')), true, false, 'btn-w')]);
    function total() { var n = main.querySelectorAll('.z-s input:checked').length; $('.z-f', main).innerHTML = '<div class="fb fb-info"><b>' + esc(t('spm2.total', { a: n, b: pp.marks })) + '</b></div>'; }
    onActs({
      show: function () {
        $('.z-s', main).innerHTML = '<ol class="steps scheme">' + pp.scheme.map(function (s, i) {
          var marks = s.mark.trim().split(/\s+/);
          return W.stepHTML(s, i + 1, { inner: '<div class="ticks">' + marks.map(function (mk) { return '<label class="tick-l"><input type="checkbox"> ' + esc(mk) + ' · ' + esc(t('spm2.got')) + '</label>'; }).join('') + '</div>' });
        }).join('') + '</ol><p class="muted small">' + esc(t('mark.note')) + '</p>';
        main.querySelector('.z-s').addEventListener('change', total); total();
        setFoot([btn('done', esc(t('btn.next')), true, false, 'btn-w')]); tqFree();
      },
      done: function () { finishAct(act, {}); }
    });
  };

  function examAsk(ask, marks) { return '<div class="exam"><div class="exam-q">' + UI.RB(ask) + '</div>' + (marks ? UI.marksB(marks) : '') + '</div>'; }
  /* Paper 2 in parts (pack ladder.paper2): the stem, then part (a). A part with slots is answered here, one try, and
   * its right result (confirm) is shown before the next part opens, so a wrong value is never carried into it. A part
   * with no slots (a sketch, a reason, "Tunjukkan bahawa") is done on paper and self-marked from its lines. Marks
   * (CT.partMarks): a part answered right gets all its marks; otherwise the marks of the check lines answered right,
   * and the pupil may tick the other marked lines from the working on paper. R3b counts for nothing on the ladder. */
  function spm2Parts(act, it) {
    var pp = it.paper, parts = it.parts, f = CT.fam(act.fid), byId = {}, cur = 0;
    var st = parts.map(function () { return { done: false, ok: null, auto: 0, claim: [], tick: {}, ans: null }; });
    it.steps.forEach(function (x) { byId[x.id] = x; });
    var sketch = f.figure ? f.figure(it.P, 'R0') : null;           /* the expected sketch, for a part answered on paper */
    main.innerHTML = qpanel(subOf(act, t('sub.spm2', { m: pp.marks })), '<div class="exam"><div class="exam-q">' + UI.RB(it.stem) + '</div></div>') +
      (it.figure ? W.figHTML(it.figure, { labels: true }) : '') + '<p class="lead">' + esc(t('spm2.parts')) + '</p><div class="z-p"></div>' +
      '<div class="z-f" aria-live="polite"></div>' + foot([]);
    function block(i) { return main.querySelector('.exam-blk[data-i="' + i + '"]'); }
    function claimOf(i) { var q = parts[i]; return q.paperOnly ? q.steps.filter(function (id) { return CT.stepMarks(byId[id]); }) : st[i].claim; }
    function score(i) { var x = st[i]; return x.auto + Object.keys(x.tick).filter(function (k) { return x.tick[k]; }).length; }
    function lines(i) {
      var q = parts[i], claim = claimOf(i);
      return '<ol class="steps scheme">' + q.steps.map(function (id, j) {
        var x = byId[id], mk = x.mark ? x.mark.trim().split(/\s+/) : [], inner = '';
        if (claim.indexOf(id) >= 0) inner = '<div class="ticks">' + mk.map(function (m, mi) {
          var key = id + ':' + mi;
          return '<label class="tick-l"><input type="checkbox" data-tick="' + i + '|' + key + '"' + (st[i].tick[key] ? ' checked' : '') + '> ' + esc(m) + ' · ' + esc(t('spm2.got')) + '</label>';
        }).join('') + '</div>';
        return W.stepHTML(x, j + 1, { inner: inner });
      }).join('') + '</ol>' + (q.paperOnly && sketch ? W.figHTML(sketch, { labels: true }) : '') + '<p class="muted small">' + esc(t('mark.note')) + '</p>';
    }
    function open(i) {
      var q = parts[i], sec = document.createElement('section');
      sec.className = 'exam-blk'; sec.dataset.i = String(i);
      sec.innerHTML = '<div class="exam exam-part"><span class="exam-l">(' + esc(q.id) + ')</span><div class="exam-q">' + UI.RB(q.ask) + '</div>' + UI.marksB(q.marksText) + '</div>' +
        '<div class="z-pa"></div><div class="z-pf"></div><div class="z-pl"></div>';
      $('.z-p', main).appendChild(sec);
      if (q.paperOnly) { $('.z-pa', sec).innerHTML = '<p class="muted small">' + esc(t('spm2.onpaper')) + '</p>'; RUN.answer = null; }
      else st[i].ans = RUN.answer = new W.Answer($('.z-pa', sec), q.slots, { onEnter: function () { checkPart(); } });
      drawFoot();
      sec.scrollIntoView({ block: 'nearest' });
    }
    function drawDone(i) {
      var q = parts[i], x = st[i], sec = block(i); if (!sec || !x.done) return;
      var fb = '';
      if (!q.paperOnly) {
        fb = (x.ok ? good('spm2.partok', { a: x.auto, b: q.marks }) : warm('spm2.partno', { a: x.auto, b: q.marks })) +
          '<div class="fb fb-info"><b>' + esc(t(q.confirm ? 'spm2.confirm' : 'spm2.answer')) + '</b> ' + R(q.confirm || CT.slotsT(q.slots, q.answer)) + '</div>' +
          (x.claim.length ? '<p class="small">' + esc(t('spm2.claim')) + '</p>' : '');
      } else fb = '<p class="small">' + esc(t('spm2.tick')) + '</p>';
      $('.z-pf', sec).innerHTML = fb;
      $('.z-pl', sec).innerHTML = q.paperOnly || x.claim.length ? lines(i) : '';
    }
    function totalLine() {
      if (!st.every(function (x) { return x.done; })) return;
      var a = st.reduce(function (sum, x, i) { return sum + score(i); }, 0);
      $('.z-f', main).innerHTML = '<div class="fb fb-info"><b>' + esc(t('spm2.total', { a: a, b: pp.marks })) + '</b></div>';
    }
    function drawFoot() {
      var q = parts[cur], x = st[cur];
      if (!x.done) { setFoot([q.paperOnly ? btn('pshow', esc(t('spm2.show')), true, false, 'btn-w') : btn('pcheck', esc(t('spm2.check', { p: q.id })), true, false, 'btn-w')]); return; }
      if (cur < parts.length - 1) { setFoot([btn('pnext', esc(t('spm2.open', { p: parts[cur + 1].id })), true, false, 'btn-w')]); return; }
      setFoot([btn('done', esc(t('btn.next')), true, false, 'btn-w')]); tqFree();
      totalLine();
    }
    function checkPart() {
      var q = parts[cur], x = st[cur]; if (x.done || q.paperOnly || !x.ans) return;
      if (!x.ans.complete()) { UI.toast(esc(t('fb.fill'))); return; }
      var v = x.ans.values(), ok = {}, each = {};
      q.check.forEach(function (id) {
        var b = byId[id].blank, r = F.checkSlots(b.slots, b.answer, v); ok[id] = r.ok;
        Object.keys(r.each).forEach(function (k) { each[k] = r.each[k]; });
      });
      var pm = CT.partMarks(it, q, ok);
      x.ok = q.check.every(function (id) { return ok[id]; }); x.auto = pm.auto; x.claim = pm.claim; x.done = true;
      x.ans.mark(each); x.ans.lock(); RUN.answer = null;
      drawDone(cur); drawFoot();
    }
    $('.z-p', main).addEventListener('change', function (e) {
      var k = e.target.dataset && e.target.dataset.tick; if (!k) return;
      var bits = k.split('|'); st[+bits[0]].tick[bits[1]] = e.target.checked; totalLine();
    });
    RUN.redraw = function () { st.forEach(function (x, i) { if (x.ans) x.ans.render(); drawDone(i); }); drawFoot(); };
    onActs({
      pcheck: checkPart,
      pshow: function () { if (!parts[cur].paperOnly) return; st[cur].done = true; drawDone(cur); drawFoot(); },
      pnext: function () { if (cur < parts.length - 1 && st[cur].done) { cur++; open(cur); } },
      done: function () { finishAct(act, {}); }
    });
    open(0);
  }

  /* Variasi: an ordered set where one thing changes; ends with "apa berubah, apa kekal?" */
  H.variasi = function (act) {
    var f = CT.fam(act.fid), V = f.variation, i = 0;
    function item() {
      var Pm = V.items[i], slots = f.slots(Pm), over = false;
      main.innerHTML = qpanel(t('sub.variasi', { i: i + 1, n: V.items.length }) + ' · ' + ML.textOf(L(V.title)), R(f.ask(Pm, 'R2'))) +
        (f.figure && f.figure(Pm, 'R2') ? W.figHTML(f.figure(Pm, 'R2'), { labels: true }) : '') +
        '<div class="z-a"></div><div class="z-f" aria-live="polite"></div>' + foot([btn('check', esc(t('btn.check')), true, false, 'btn-w')]);
      var ans = RUN.answer = new W.Answer($('.z-a', main), slots, { onEnter: function () { if (!over) check(); } });
      function check() {
        if (!ans.complete()) { UI.toast(esc(t('fb.fill'))); return; }
        var r = F.check(act.fid, Pm, ans.values()); over = true;
        var fb = r.ok ? good('fb.right') : (r.mis.length ? misF(r.mis) : '') + '<div class="fb fb-warm">' + esc(t('biasa.answer', { x: '' })) + R(CT.answerT({ family: act.fid, rung: 'R2', P: Pm })) + '</div>';
        if (!r.ok) { ans.fill(f.answer(Pm)); ans.mark({}); }
        ans.lock();
        if (i > 0 && V.changes[i - 1]) fb += '<div class="fb fb-info"><b>' + esc(t('var.changed')) + ':</b> ' + R(V.changes[i - 1]) + '</div>';
        $('.z-f', main).innerHTML = fb;
        setFoot([btn('next', esc(t('btn.next')), true, false, 'btn-w')]);
      }
      onActs({ check: check, next: function () { i++; if (i < V.items.length) item(); else close(); } });
    }
    function close() {
      RUN.answer = null;
      main.innerHTML = qpanel(t('var.close'), R(V.close)) + foot([btn('done', esc(t('btn.next')), true, false, 'btn-w')]);
      onActs({ done: function () { finishAct(act, {}); } });
    }
    item();
  };

  /* Beri Contoh: build an example that meets a condition, then another, then an unusual one */
  H.beri = function (act) {
    var E = CT.fam(act.fid).example, round = 0, prev = null;
    var prompts = [E.prompt, E.again, E.unusual.prompt], tests = [E.accepts, E.accepts, E.unusual.accepts];
    function draw() {
      var tries = 0;
      main.innerHTML = qpanel(t('sub.beri', { i: round + 1 }), R(round === 1 ? ML.join([E.prompt, E.again]) : prompts[round])) +
        '<div class="z-a"></div><div class="z-f" aria-live="polite"></div>' + foot([btn('skip', esc(t('beri.skip')), false, false, 'skip-b'), btn('check', esc(t('btn.check')), true, false, 'btn-w')]);
      main.querySelector('.skip-b').hidden = true;
      var ans = RUN.answer = new W.Answer($('.z-a', main), E.slots, { onEnter: function () { check(); } });
      function check() {
        if (!ans.complete()) { UI.toast(esc(t('fb.fill'))); return; }
        var v = ans.values(), key = JSON.stringify(v);
        if (round === 1 && key === prev) { $('.z-f', main).innerHTML = warm('beri.same'); return; }
        var r = tests[round](v) || {};
        if (r.ok) {
          prev = round === 0 ? key : prev; ans.lock();
          $('.z-f', main).innerHTML = fbck('bagus', 'fb-good', esc(t('beri.good')) + (r.why ? ' ' + R(r.why) : ''));
          setFoot([btn('next', esc(t('btn.next')), true, false, 'btn-w')]);
        } else {
          tries++;
          $('.z-f', main).innerHTML = fbck('fikir', 'fb-warm', r.why ? R(r.why) : esc(t('fb.tryagain')));
          if (tries >= 2) main.querySelector('.skip-b').hidden = false;
        }
      }
      onActs({ check: check, skip: function () { advance(); }, next: function () { advance(); } });
    }
    function advance() { round++; if (round < 3) draw(); else { RUN.answer = null; finishAct(act, {}); } }
    draw();
  };

  /* Cari Silap (pack variants.cari_silap): the error is announced; pick the wrong line and the reason (3 or 4
   * misconception names), write the corrected line when it has slots; then the correct solution, with the lines that
   * carried the error marked */
  H.silap = function (act) {
    var v = CT.variant('cari-silap', act.fid, act.seed);
    if (!v) { RUN.done++; return nextAct(); }
    var line = null, reason = null, stage = 'pick', okLine = false, okReason = false, okFix = null, fixAns = null, t0 = Date.now(), secs = null;
    var ids = v.steps.map(function (s) { return s.id; }), errIdx = ids.indexOf(v.answer.line), fx = CT.fixOf(v), fixHas = !!fx.step;
    main.innerHTML = qpanel(subOf(act, t('sub.silap') + ' · ' + ML.textOf(L(v.title))), R(v.ask)) + '<p class="lead">' + R(v.announce) + '</p>' +
      '<p class="lab-h">' + esc(t('silap.line')) + '</p><ol class="steps z-s"></ol><p class="lab-h">' + esc(t('silap.reason')) + '</p><div class="z-r"></div>' +
      frameHTML('error') + '<div class="z-x"></div><div class="z-f" aria-live="polite"></div><div class="z-c"></div>' + foot([]);
    function draw() {
      var after = stage !== 'pick';
      $('.z-s', main).innerHTML = v.steps.map(function (s, i) {
        var car = after && v.carried.indexOf(s.id) >= 0;
        return W.stepHTML(s, i + 1, { pick: !after, picked: line === s.id, planted: after && s.id === v.answer.line, carried: car, tag: car ? t('silap.carried') : '', marks: false });
      }).join('');
      $('.z-r', main).innerHTML = '<div class="opts reasons">' + v.reasons.map(function (id, i) {
        var mm = CT.mis[id], cls = 'opt' + (reason === id ? ' picked' : '');
        if (after) { if (id === v.answer.reason) cls += ' right'; else if (reason === id) cls += ' wrong'; }
        return '<button type="button" class="' + cls + '" data-reason="' + esc(id) + '" aria-pressed="' + (reason === id) + '"' + (after ? ' aria-disabled="true"' : '') + '><span class="opt-l">' + 'ABCD'[i] + '</span><span class="opt-t">' + R(mm ? mm.name : id) + '</span></button>';
      }).join('') + '</div>';
      if (stage === 'pick') setFoot([btn('check', esc(t('btn.check')), true, false, 'btn-w')]);
      else if (stage === 'fix') setFoot([btn('fixcheck', esc(t('btn.check')), true, false, 'btn-w')]);
      else setFoot([btn('done', esc(t('btn.next')), true, false, 'btn-w')]);
    }
    function showCorrect() {
      stage = 'done';
      var mark = [v.answer.line].concat(v.carried);
      $('.z-c', main).innerHTML = '<p class="lab-h">' + esc(t('silap.right')) + '</p><ol class="steps">' + v.correct.map(function (s, i) { return W.stepHTML(s, i + 1, { fresh: mark.indexOf(s.id) >= 0, marks: false }); }).join('') + '</ol>';
      RUN.answer = null; draw();
    }
    function check() {
      if (!line || !reason) { UI.toast(esc(t('silap.pickfirst'))); return; }
      secs = (Date.now() - t0) / 1000;
      okLine = line === v.answer.line; okReason = reason === v.answer.reason;
      $('.z-f', main).innerHTML = (okLine ? good('silap.lineok') : warm('silap.lineno', { n: errIdx + 1 })) +
        (okReason ? good('silap.reasonok') : warm('silap.reasonno')) + W.misHTML([v.answer.reason], 'fb-info');
      if (fixHas) {
        stage = 'fix';
        $('.z-x', main).innerHTML = '<p class="lab-h">' + (fx.prompt ? esc(t('silap.fixn')) + ' ' + R(fx.prompt) : esc(t('silap.fixq'))) + '</p><ol class="steps">' +
          W.stepHTML(openLine(v.fix, t('silap.fixopen')), fx.n, { open: true, inner: '<div class="z-fa"></div>', marks: false }) + '</ol>';
        draw();
        fixAns = RUN.answer = new W.Answer($('.z-fa', main), v.fix.blank.slots, { onEnter: function () { fixcheck(); } });
      } else showCorrect();
    }
    function fixcheck() {
      if (stage !== 'fix' || !fixAns) return;
      if (!fixAns.complete()) { UI.toast(esc(t('fb.fill'))); return; }
      var r = F.checkSlots(v.fix.blank.slots, v.fix.blank.answer, fixAns.values());
      okFix = r.ok;
      if (r.ok) fixAns.mark(r.each); else { fixAns.fill(v.fix.blank.answer); fixAns.mark({}); }
      fixAns.lock();
      $('.z-x', main).insertAdjacentHTML('beforeend', r.ok ? good('silap.fixok') : warm('silap.fixno'));
      showCorrect();
    }
    main.addEventListener('click', function (e) {
      if (stage !== 'pick') return;
      var p = e.target.closest('[data-pick]'), q = e.target.closest('[data-reason]');
      if (p && main.contains(p)) { line = p.dataset.pick; draw(); }
      else if (q && main.contains(q)) { reason = q.dataset.reason; draw(); }
    });
    draw();
    RUN.redraw = function () { draw(); if (fixAns) fixAns.render(); };
    onActs({ check: check, fixcheck: fixcheck,
      done: function () { finishAct(act, { first: okLine && okReason && okFix !== false, fid: act.fid, secs: secs, mis: okReason ? [] : [v.answer.reason] }); } });
  };

  /* Skrip Belum Lengkap (pack variants.unfinished): a correct Paper 2 answer that stops one line short */
  H.skrip = function (act) {
    var v = CT.variant('skrip-belum-lengkap', act.fid, act.seed);
    if (!v) { RUN.done++; return nextAct(); }
    var f = CT.fam(act.fid), fg = f.figure ? f.figure(v.P, 'R3b') : null, over = false, ok = false, t0 = Date.now(), secs = null;
    var mid = P.variants.unfinished.misconception, n = v.steps.length;
    main.innerHTML = qpanel(subOf(act, t('sub.skrip') + ' · ' + ML.textOf(L(v.title))), R(v.ask)) + (fg ? W.figHTML(fg, { labels: true }) : '') + '<p class="lead">' + R(v.announce) + '</p>' +
      '<ol class="steps z-s">' + v.steps.map(function (s, i) { return W.stepHTML(s, i + 1, {}); }).join('') +
      W.stepHTML({ id: v.missing.id, say: v.missing.goal || t('skrip.write'), goal: v.missing.goal || t('skrip.write') }, n + 1, { open: true, inner: '<div class="z-a"></div>', marks: false }) + '</ol>' +
      (v.final ? frameHTML('answer') : '') + '<div class="z-f" aria-live="polite"></div>' + foot([btn('check', esc(t('btn.check')), true, false, 'btn-w')]);
    var ans = RUN.answer = new W.Answer($('.z-a', main), v.missing.slots, { onEnter: function () { if (!over) check(); } });
    function check() {
      if (over) return;
      if (!ans.complete()) { UI.toast(esc(t('fb.fill'))); return; }
      secs = (Date.now() - t0) / 1000;
      var r = F.checkSlots(v.missing.slots, v.missing.answer, ans.values());
      ok = r.ok; over = true;
      if (r.ok) ans.mark(r.each); else { ans.fill(v.missing.answer); ans.mark({}); }
      ans.lock();
      $('.z-f', main).innerHTML = r.ok ? good('skrip.ok', { m: v.missing.mark }) :
        warm('skrip.no') + '<ol class="steps">' + W.stepHTML(v.solution, n + 1, {}) + '</ol>' + (CT.mis[mid] ? W.misHTML([mid], 'fb-info') : '');
      setFoot([btn('done', esc(t('btn.next')), true, false, 'btn-w')]);
    }
    RUN.redraw = function () { ans.render(); };
    onActs({ check: check, done: function () { finishAct(act, { first: ok, fid: act.fid, secs: secs, mis: ok || !CT.mis[mid] ? [] : [mid] }); } });
  };

  /* Apa Diminta (pack variants.what_asked): choose what the question finally asks for, before any solving */
  H.apa = function (act) {
    var v = CT.variant('apa-diminta', act.fid, act.seed);
    if (!v) { if (act.mode === 'before') LD.doneExtra(S, act.sid, 'apa'); RUN.done++; return nextAct(); }
    var picked = null, out = {}, t0 = Date.now();
    main.innerHTML = qpanel(subOf(act, t('sub.apa') + ' · ' + ML.textOf(L(v.title))), R(v.ask)) + '<p class="lead"><b>' + R(v.prompt) + '</b></p>' +
      '<div class="z-o">' + W.optionsHTML(v.options) + '</div>' + frameHTML(v.frame || 'asks') + '<div class="z-f" aria-live="polite"></div>' + foot([]);
    main.querySelector('.z-o').addEventListener('click', function (e) {
      var b = e.target.closest('[data-opt]'); if (!b || picked != null) return;
      picked = +b.dataset.opt;
      var o = v.options[picked], right = !!o.correct;
      $('.z-o', main).innerHTML = W.optionsHTML(v.options, { picked: picked, done: true });
      $('.z-f', main).innerHTML = right ? good('apa.ok') : misF(o.mis) + '<p class="small">' + esc(t('apa.key', { l: v.options.filter(function (x) { return x.correct; })[0].label })) + '</p>';
      setFoot([btn('done', esc(t('btn.next')), true, false, 'btn-w')]);
      out = { first: right, fid: act.fid, secs: (Date.now() - t0) / 1000, mis: right ? [] : (o.mis || []) };
    });
    onActs({ done: function () { finishAct(act, out); } });
  };

  function showRehat() {
    if (!RUN) return;
    RUN.phase = 'rehat'; RUN.answer = null; RUN.redraw = showRehat; clearTimeout(RUN.gate);
    drawTop(); logSession();
    var td = today(), mins = Math.max(1, Math.round(elapsed() / 60000));
    var dues = Object.keys(S.skills).map(function (sid) { var s = S.skills[sid]; return s.sec && s.sched ? s.sched.due : null; }).filter(Boolean).sort();
    var more = RUN.kind === 'session' && hasMore(), clear = RUN.kind === 'session' && !more && !LD.dueSkills(S, td, 1).length;
    var did = RUN.items || RUN.secured.length || RUN.badges.length || RUN.reviews.length;
    var pose = clear ? CK.pose('doa', S.cikgu, 'tepuk') : did ? 'tepuk' : 'satu', say = clear ? t('ck.done') : did ? t('ck.syabas') : '';
    var html = '<div class="done-big">' + CK.img(pose, S.cikgu, 'rehat-ck') + '<div class="h">' + esc(t('run.rehat')) + '</div>' + (say ? '<p class="ck-say">' + esc(say) + '</p>' : '') +
      '<p class="muted">' + esc(t('rehat.min', { m: mins })) + '</p>';
    html += '<p>' + esc(RUN.items ? t('rehat.items', { n: RUN.items, r: RUN.right }) : t('rehat.noitems')) + '</p>';
    if (RUN.secured.length) html += '<div class="card left"><b>' + esc(t('rehat.secured')) + '</b><ul>' + RUN.secured.map(function (sid) { return '<li>' + R(CT.skills[sid].title) + '</li>'; }).join('') + '</ul></div>';
    if (RUN.badges.length) html += '<div class="card left bg-rehat"><b>' + esc(t('bg.rehat')) + '</b><div class="bg-grid">' + RUN.badges.map(function (id) { return bgTile(id, 'on'); }).join('') + '</div></div>';
    if (RUN.reviews.length) html += '<div class="card left"><b>' + esc(t('rehat.reviews')) + '</b><ul>' + RUN.reviews.map(function (x) {
      return '<li>' + R(CT.skills[x.sid].title) + ' · ' + x.c + '/' + x.n + ' · ' + esc(t('rev.' + x.result)) + (RUN.mastered.indexOf(x.sid) >= 0 ? ' · ' + esc(t('st.mastered')) : '') + '</li>';
    }).join('') + '</ul></div>';
    if (RUN.fell.length) html += '<div class="card left fb-warm"><b>' + esc(t('rehat.fell')) + '</b><ul>' + RUN.fell.map(function (sid) { return '<li>' + R(CT.skills[sid].title) + '</li>'; }).join('') + '</ul><p class="small">' + esc(t('rehat.tell')) + '</p></div>';
    if (S.xpOn && RUN.xp) html += '<p class="pill done">' + esc(t('ev.xp', { n: RUN.xp })) + '</p>';
    if (dues.length) html += '<p>' + esc(t('rehat.next', { d: fmtDate(dues[0]) })) + '</p>';
    if (clear) html += '<p class="muted">' + esc(t('rehat.allclear')) + '</p>';
    html += '<p class="muted small">' + esc(t('rehat.saved')) + '</p></div>';
    main.innerHTML = html + foot((more ? [btn('more', esc(t('rehat.more')))] : []).concat([btn('stop', esc(t('rehat.stop')), true, false, 'btn-w')]));
    main.onclick = null;
    onActs({
      stop: function () { closeRunner(); },
      more: function () { RUN.extra = true; RUN.phase = 'sambung'; RUN.sambungAt = elapsed(); RUN.logged = false; S.sessions.pop(); save(); nextAct(); }
    });
  }

  /* is there ladder work left today? asked on a copy, since choosing an act moves item counters */
  function hasMore() { try { return !!LD.nextAct(JSON.parse(JSON.stringify(S)), today()); } catch (e) { return false; } }

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (!RUN || document.getElementById('modal').hidden === false) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'range') return;
    if (e.target && e.target.classList && e.target.classList.contains('gl')) return;
    if (RUN.answer && RUN.answer.onKey(e)) return;
    if (e.key === 'Enter' && !(e.target && e.target.tagName === 'BUTTON')) {
      var p = main && main.querySelector('.run-foot .btn-p:not(:disabled)'); if (p) { e.preventDefault(); p.click(); }
    }
  });
  window.addEventListener('popstate', function () { if (RUN) closeRunner(true); });
  window.addEventListener('hashchange', function () { if (!RUN) render(); });

  /* ---------- start ---------- */
  function boot() {
    UI.glossSetup(CH.glossary); UI.wireGloss();
    shell(); UI.wireSheet(); render();
    document.getElementById('app').addEventListener('click', function (e) { if (e.target.closest('#main')) onMainClick(e); });
    document.getElementById('app').addEventListener('change', function (e) { if (e.target.closest('#main')) onMainChange(e); });
    UI.registerSW();
  }
  /* for automated checks only: the current act and item seed, never used by the app itself */
  window.MU = { state: function () { return S; }, run: function () { return RUN; }, bottomLine: bottomLine, openLine: openLine,
    play: function (acts) { newRun('practice', acts); nextAct(); } };
  boot();
})();
