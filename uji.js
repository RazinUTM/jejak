/* JEJAK · Simulasi: mock papers in the format of SPM Sejarah (1249), built from the content packs.
 *   Kertas 1  40 objective questions, 1 hour, 40 marks. No feedback until the paper is handed in.
 *   Kertas 2  2 hours 30 minutes, 100 marks. Bahagian A: 4 structured questions (10 each), all answered.
 *             Bahagian B: 5 essays (20 each), 3 chosen. Written on paper, then marked against the scheme.
 * No XP: a mock paper measures, it does not reward. Kertas 1 misses go into Buku Silap. A paper in progress is a draft
 * under S.drafts["uji:k1"] / ["uji:k2"]; results are kept in S.uji and travel with the backup. Nothing leaves the device.
 * Loaded before app.js; app.js exposes its helpers as window.JEJAK.
 */
(function () {
"use strict";
const A = () => window.JEJAK;
const L = (ms, en) => A().L(ms, en);
const esc = (s) => A().esc(s);
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const K1 = { n: 40, sec: 3600 }, K2 = { sec: 9000, a: 4, b: 5, pick: 3 };
const PAUSE = 5; // seconds: a longer gap between two ticks means the app was closed or in the background
const clock = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s % 60).padStart(2, "0"); };
const logs = () => { const u = A().S.uji || {}; return { k1: u.k1 || [], k2: u.k2 || [] }; };
const addLog = (kind, rec) => { const S = A().S; S.uji = logs(); S.uji[kind].push(rec); if (S.uji[kind].length > 50) S.uji[kind] = S.uji[kind].slice(-50); A().save(); };
const bab = (ch) => { const c = A().PACKS[ch].chapter; return "T" + c.form + " Bab " + c.no; };

let timer = 0;
const stop = () => { clearInterval(timer); timer = 0; };
/* fn runs every second while el (the clock) is still on the screen */
const tick = (fn) => { stop(); const run = () => { if (!$("#ujtm")) return stop(); fn(); }; run(); if ($("#ujtm")) timer = setInterval(run, 1000); };
const showClock = (s, low) => { const el = $("#ujtm"); if (el) { el.textContent = clock(s); el.classList.toggle("low", s <= low); } };

/* ---------- scope: which chapters the paper draws from ---------- */
const SCOPES = [["ok", ["Kad yang sudah dipelajari", "Cards already learned"]], ["t4", ["Tingkatan 4", "Form 4"]], ["t5", ["Tingkatan 5", "Form 5"]], ["all", ["Tingkatan 4 dan 5", "Forms 4 and 5"]]];
const scopeName = (s) => { const x = SCOPES.find((y) => y[0] === s); return x ? L(x[1][0], x[1][1]) : ""; };
const packsIn = (s) => Object.values(A().PACKS).filter((p) => s === "ok" || s === "all" || p.chapter.form === (s === "t4" ? 4 : 5));
const cardsIn = (s) => packsIn(s).map((p) => p.cards.filter((k) => s !== "ok" || A().learned(k.id)));
const k1Groups = (s) => cardsIn(s).map((ks) => ks.flatMap((k) => k.mcq.map((_, j) => k.id + "#" + j))).filter((g) => g.length);
const okCount = () => k1Groups("ok").reduce((a, g) => a + g.length, 0);
let SC = null;

/* ---------- start page ---------- */
function mission() {
  return '<a class="mission" href="#uji"><span class="ms-ic t-y">' + A().svgI("hari") + '</span><span class="ms-t"><span class="small">' + L("Format sebenar · ada had masa", "Real format · timed") + "</span><b>" + L("Simulasi Kertas 1 dan 2", "Mock Papers 1 and 2") + '</b></span><span class="ms-go">' + L("Buka", "Open") + "</span></a>";
}
function view() {
  stop();
  const d1 = A().draftGet("uji:k1"), d2 = A().draftGet("uji:k2"), lg = logs(), nOk = okCount(), can = nOk >= K1.n;
  if (!SC || (SC === "ok" && !can)) SC = can ? "ok" : "t4";
  const last = (a, f) => (a.length ? '<ul class="uj-log">' + a.slice(-5).reverse().map((x) => "<li><span>" + esc(x.date) + " · " + scopeName(x.scope) + "</span><b>" + f(x) + "</b></li>").join("") + "</ul>" : "");
  A().view.innerHTML = '<div class="home uj">' + A().moodHead(L("Simulasi", "Mock papers"), L("Duduk macam hari peperiksaan. Tiada XP, tiada petunjuk.", "Sit it like exam day. No XP, no hints."), "m-jawab") +
    '<div class="card"><b>' + L("Soalan dari mana?", "Draw questions from") + '</b><div class="opts uj-sc">' + SCOPES.map(([s]) => '<button class="opt' + (s === SC ? " on" : "") + '" data-sc="' + s + '" aria-pressed="' + (s === SC) + '"' + (s === "ok" && !can ? " disabled" : "") + ">" + scopeName(s) + (s === "ok" && !can ? ' <span class="small muted">' + L("(" + nOk + "/40 soalan)", "(" + nOk + "/40 questions)") + "</span>" : "") + "</button>").join("") + "</div></div>" +
    '<div class="card"><h2>' + L("Kertas 1 · objektif", "Paper 1 · objective") + "</h2><p>" + L("40 soalan, 1 jam. Jawapan dan penjelasan keluar selepas kertas dihantar. Yang tersilap masuk Buku Silap.", "40 questions, 1 hour. Answers and explanations appear after you hand it in. Misses go into Buku Silap.") + "</p>" +
      (d1 ? '<button class="btn wide" id="k1go">' + L("Sambung · baki ", "Continue · ") + clock(d1.left) + L("", " left") + '</button><button class="btn ghost wide" id="k1x">' + L("Buang dan mula baharu", "Discard and start again") + "</button>" : '<button class="btn wide" id="k1new">' + L("Mula Kertas 1", "Start Paper 1") + "</button>") + last(lg.k1, (x) => x.right + "/" + x.total) + "</div>" +
    '<div class="card"><h2>' + L("Kertas 2 · struktur dan esei", "Paper 2 · structured and essay") + "</h2><p>" + L("Bahagian A: 4 soalan, jawab semua (40 markah). Bahagian B: pilih 3 daripada 5 esei (60 markah). 2 jam 30 minit. Tulis atas kertas, kemudian semak dengan skema bersama ibu atau ayah.", "Section A: 4 questions, answer all (40 marks). Section B: choose 3 of 5 essays (60 marks). 2 hours 30 minutes. Write on paper, then mark it against the scheme with a parent.") + "</p>" +
      (SC === "ok" && !d2 ? '<p class="small muted">' + L("Kertas 2 perlukan 9 bab yang berlainan, jadi ia diambil daripada Tingkatan 4 dan 5.", "Paper 2 needs 9 different chapters, so it draws from Forms 4 and 5.") + "</p>" : "") +
      (d2 ? '<button class="btn wide" id="k2go">' + (d2.stage === "semak" ? L("Sambung menyemak", "Continue marking") : L("Sambung Kertas 2", "Continue Paper 2")) + '</button><button class="btn ghost wide" id="k2x">' + L("Buang dan mula baharu", "Discard and start again") + "</button>" : '<button class="btn wide" id="k2new">' + L("Mula Kertas 2", "Start Paper 2") + "</button>") + last(lg.k2, (x) => x.total + "/100") + "</div>" +
    '<p class="small muted">' + L("Skor simulasi bukan ramalan gred. Soalan datang daripada bank app ini, dan sebahagiannya mungkin sudah pernah dijawab dalam latihan.", "A mock score is not a grade forecast. Questions come from this app's bank, and some may already have been seen in practice.") + "</p></div>";
  $$("[data-sc]").forEach((b) => b.addEventListener("click", () => { SC = b.dataset.sc; const y = scrollY; view(); window.scrollTo(0, y); }));
  const on = (id, fn) => { const b = $(id); if (b) b.addEventListener("click", () => { A().snd("tap"); fn(); }); };
  const drop = (key) => ask(L("Buang kertas ini? Jawapan di dalamnya akan hilang.", "Discard this paper? Its answers will be lost."), L("Buang", "Discard"), () => { A().draftDel(key); view(); });
  on("#k1new", newK1); on("#k1go", runK1); on("#k1x", () => drop("uji:k1"));
  on("#k2new", newK2); on("#k2go", () => (d2.stage === "semak" ? markK2() : runK2())); on("#k2x", () => drop("uji:k2"));
}
function ask(text, yes, fn) {
  A().modal("<h2>" + text + '</h2><div class="row" style="margin-top:12px"><button class="btn" id="ujyes">' + yes + '</button><button class="btn ghost" data-close>' + L("Batal", "Cancel") + "</button></div>", true);
  $("#ujyes").addEventListener("click", () => { A().closeModal(); fn(); });
}
const home = () => { stop(); location.hash = "uji"; A().route(); };

/* ---------- Kertas 1 ---------- */
function newK1() {
  const prev = logs().k1.slice(-1)[0], keys = A().shuffle(A().JE.pickSpread(k1Groups(SC), K1.n, prev && prev.keys, A().shuffle));
  A().draftSet("uji:k1", { scope: SC, keys, ord: keys.map(() => A().shuffle([0, 1, 2, 3]).join("")), ans: keys.map(() => null), flag: [], cur: 0, left: K1.sec, jeda: 0 });
  runK1();
}
function runK1() {
  const d = A().draftGet("uji:k1"); if (!d) return view();
  let at = Date.now(), n = 0;
  const keep = () => { if (A().draftGet("uji:k1") === d) A().draftSet("uji:k1", d); };
  /* the clock runs only while the paper is on the screen; a gap is counted as a pause and shown in the result */
  const beat = () => { const now = Date.now(), gap = (now - at) / 1000; at = now; if (gap > PAUSE) d.jeda++; else d.left -= gap; showClock(d.left, 300); if (d.left <= 0) { A().closeModal(); A().toast(L("Masa tamat. Kertas dihantar.", "Time is up. The paper is handed in.")); return doneK1(d); } if (++n % 10 === 0) keep(); };
  const paint = () => {
    A().setFlush(keep); // also called when the app goes to the background, so the clock is left alone
    const i = d.cur, { q } = A().qOf(d.keys[i]), o = d.ord[i].split("").map(Number), done = d.ans.filter((x) => x != null).length, last = i === d.keys.length - 1;
    A().view.innerHTML = '<div class="uj uj-q">' + A().head(L("Kertas 1", "Paper 1"), L("Soalan ", "Question ") + (i + 1) + "/" + d.keys.length + " · " + done + L(" dijawab", " answered"), null, null, '<span class="timer" id="ujtm" role="timer"></span>') +
      '<div class="card"><h2 style="margin-top:0;font-size:1.15em">' + (i + 1) + ". " + esc(q.q) + '</h2><div class="opts">' + o.map((x, j) => '<button class="opt' + (d.ans[i] === x ? " on" : "") + '" aria-pressed="' + (d.ans[i] === x) + '" data-x="' + x + '">' + "ABCD"[j] + ". " + esc(q.o[x]) + "</button>").join("") + "</div>" +
      '<button class="skb uj-flag" id="ujf" aria-pressed="' + d.flag.includes(i) + '">' + (d.flag.includes(i) ? "⚑ " + L("Ditanda untuk semak semula", "Marked to check again") : "⚐ " + L("Tanda untuk semak semula", "Mark to check again")) + "</button></div>" +
      '<div class="row uj-nav"><button class="btn ghost" id="ujp"' + (i ? "" : " disabled") + ">" + L("Sebelum", "Back") + '</button><button class="btn" id="ujn"' + (last ? " disabled" : "") + ">" + L("Seterusnya", "Next") + "</button></div>" +
      '<div class="card"><b>' + L("Helaian jawapan", "Answer sheet") + '</b><div class="uj-grid">' + d.keys.map((_, k) => '<button class="' + (d.ans[k] != null ? "a" : "") + (d.flag.includes(k) ? " f" : "") + (k === i ? " c" : "") + '" data-k="' + k + '" aria-label="' + L("Soalan ", "Question ") + (k + 1) + (d.ans[k] != null ? L(", dijawab", ", answered") : L(", belum dijawab", ", not answered")) + (d.flag.includes(k) ? L(", ditanda", ", marked") : "") + '">' + (k + 1) + "</button>").join("") + '</div><button class="btn wide" id="ujs">' + L("Hantar kertas", "Hand in the paper") + "</button></div></div>";
    const go = (k) => { d.cur = k; keep(); paint(); window.scrollTo(0, 0); };
    A().bindBack(() => { keep(); home(); });
    $$("[data-x]").forEach((b) => b.addEventListener("click", () => { const x = +b.dataset.x; d.ans[i] = d.ans[i] === x ? null : x; A().snd("tap"); keep(); const y = scrollY; paint(); window.scrollTo(0, y); }));
    $("#ujf").addEventListener("click", () => { d.flag = d.flag.includes(i) ? d.flag.filter((k) => k !== i) : d.flag.concat([i]); keep(); const y = scrollY; paint(); window.scrollTo(0, y); });
    $("#ujp").addEventListener("click", () => go(i - 1)); $("#ujn").addEventListener("click", () => go(i + 1));
    $$("[data-k]").forEach((b) => b.addEventListener("click", () => go(+b.dataset.k)));
    $("#ujs").addEventListener("click", () => { const blank = d.ans.filter((x) => x == null).length, fl = d.flag.length; ask(L("Hantar kertas sekarang?", "Hand in the paper now?") + (blank || fl ? '</h2><p>' + [blank ? blank + L(" soalan belum dijawab", " not answered") : "", fl ? fl + L(" soalan masih ditanda", " still marked") : ""].filter(Boolean).join(", ") + ".</p><h2>" : ""), L("Hantar", "Hand in"), () => doneK1(d)); });
    showClock(d.left, 300);
  };
  paint(); window.scrollTo(0, 0); tick(beat);
}
function doneK1(d) {
  stop(); A().setFlush(null);
  const miss = d.keys.filter((_, i) => d.ans[i] !== 0), by = {};
  d.keys.forEach((k, i) => { const ch = A().qOf(k).k.chapter.id, r = (by[ch] = by[ch] || [0, 0]); r[1]++; if (d.ans[i] === 0) r[0]++; A().silapMark(k, d.ans[i] === 0); });
  const rec = { date: A().today(), scope: d.scope, right: d.keys.length - miss.length, total: d.keys.length, sec: Math.round(K1.sec - Math.max(0, d.left)), blank: d.ans.filter((x) => x == null).length, jeda: d.jeda, by, miss, keys: d.keys };
  logs().k1.forEach((x) => delete x.keys); // only the last paper's keys are needed, to avoid repeating it
  addLog("k1", rec); A().draftDel("uji:k1"); A().noteDay();
  const fin = () => {
    stop();
    const rows = Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]), cnt = {}; miss.forEach((k) => { const id = k.split("#")[0]; cnt[id] = (cnt[id] || 0) + 1; });
    const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 3);
    A().view.innerHTML = '<div class="uj uj-q">' + A().head(L("Keputusan Kertas 1", "Paper 1 result"), scopeName(d.scope)) + '<div class="card result"><div class="big">' + rec.right + " / " + rec.total + '</div><p class="small muted">' + L("Masa ", "Time ") + clock(rec.sec) + (rec.blank ? " · " + rec.blank + L(" tidak dijawab", " not answered") : "") + (rec.jeda ? " · " + L("berhenti ", "paused ") + rec.jeda + L(" kali", "×") : "") + "</p></div>" +
      '<div class="card"><b>' + L("Ikut bab, yang paling lemah dahulu", "By chapter, weakest first") + "</b>" + rows.map(([ch, [r, n]]) => '<div class="uj-bar"><span>' + bab(ch) + '</span><i><u style="width:' + Math.round((r / n) * 100) + '%"></u></i><b>' + r + "/" + n + "</b></div>").join("") + '<p class="small muted">' + L("Setiap bab cuma ada beberapa soalan dalam satu kertas, jadi baca ini sebagai petanda sahaja.", "Each chapter has only a few questions in one paper, so read this as a pointer only.") + "</p></div>" +
      (top.length ? '<div class="card"><b>' + L("Baca semula kad ini dahulu", "Read these cards first") + "</b>" + top.map((id) => '<div class="topicrow uj-top"><span>' + esc(A().CARDS[id].title) + '<br><span class="small muted">' + bab(A().CARDS[id].chapter.id) + " · " + cnt[id] + L(" tersilap", " missed") + '</span></span><button class="btn ghost sm" data-rd="' + id + '">' + L("Baca", "Read") + "</button></div>").join("") + "</div>" : "") +
      (miss.length ? '<details class="card uj-rev"><summary><b>' + L("Semak ", "Review ") + miss.length + L(" soalan yang tersilap", " missed questions") + "</b></summary>" + d.keys.map((k, i) => { if (d.ans[i] === 0) return ""; const { q } = A().qOf(k); return '<div class="uj-m"><b>' + (i + 1) + ". " + esc(q.q) + "</b><p>" + (d.ans[i] == null ? '<span class="muted">' + L("Tidak dijawab", "Not answered") + "</span>" : L("Jawapan kamu: ", "Your answer: ") + "<s>" + esc(q.o[d.ans[i]]) + "</s>") + "<br>" + L("Jawapan betul: ", "Right answer: ") + "<b>" + esc(q.o[0]) + '</b></p><p class="small">' + esc(q.w || "") + "</p></div>"; }).join("") + '</details><p class="small muted">' + L("Semua soalan ini sudah masuk Buku Silap dan datang semula esok.", "All of these are now in Buku Silap and come back tomorrow.") + "</p>" : "") +
      '<div class="cta"><button class="btn wide" id="ujh">' + L("Selesai", "Done") + "</button></div></div>";
    A().bindBack(home); $("#ujh").addEventListener("click", home); window.scrollTo(0, 0);
    $$("[data-rd]").forEach((b) => b.addEventListener("click", () => A().viewBaca(b.dataset.rd, fin)));
  };
  fin();
}

/* ---------- Kertas 2 ---------- */
function newK2() {
  const sc = SC === "ok" ? "all" : SC, prev = logs().k2.slice(-1)[0], old = (prev && prev.keys) || [], sh = A().shuffle, packs = packsIn(sc);
  const b = A().JE.pickSpread([packs.map((p) => p.chapter.id)], K2.b, old, sh); // the essays first; Bahagian A then uses other chapters
  const a = A().JE.pickSpread(packs.filter((p) => !b.includes(p.chapter.id)).map((p) => p.cards.map((k) => k.id)), K2.a, old, sh);
  const order = (x) => x.sort((p, q) => (p < q ? -1 : 1)); // Bahagian A and B follow the textbook order
  A().draftSet("uji:k2", { scope: sc, a: order(a), b: order(b), endAt: Date.now() + K2.sec * 1000, left: null, pick: [], ticks: [], stage: "tulis", jeda: 0 });
  runK2();
}
/* the questions of the paper: { id, no, sec, stem, parts, m } */
const items2 = (d) => d.a.map((id, i) => { const it = A().CARDS[id].applyItems[0]; return { id, no: i + 1, sec: "A", stem: it.stem, parts: it.parts, m: it.marks }; }).concat(d.b.map((ch, i) => { const it = A().PACKS[ch].boss[0]; return { id: ch, no: K2.a + i + 1, sec: "B", stem: "", parts: it.parts, m: it.marks }; }));
const save2 = (d) => A().draftSet("uji:k2", d);
function runK2() {
  const d = A().draftGet("uji:k2"); if (!d) return view();
  const left = () => (d.left != null ? d.left : (d.endAt - Date.now()) / 1000);
  const paint = () => {
    const rest = d.left != null, its = items2(d);
    const card = (q) => '<div class="card uj-p"><b>' + L("Soalan ", "Question ") + q.no + ' <span class="chip">' + q.m + "</span></b>" + (q.stem ? "<p>" + esc(q.stem) + "</p>" : "") + q.parts.map((p) => '<p class="uj-part"><span>' + esc(p.q) + "</span><b>[" + p.m + "]</b></p>").join("") +
      (q.sec === "B" ? '<label class="check"><input type="checkbox" data-pk="' + q.id + '"' + (d.pick.includes(q.id) ? " checked" : "") + "><span>" + L("Saya jawab soalan ini", "I am answering this one") + "</span></label>" : "") + "</div>";
    A().view.innerHTML = '<div class="uj uj-q">' + A().head(L("Kertas 2", "Paper 2"), scopeName(d.scope)) +
      '<div class="uj-clock"><span class="timer" id="ujtm" role="timer"></span><button class="btn ghost sm" id="ujz">' + (rest ? L("Sambung masa", "Resume") : L("Jeda", "Pause")) + "</button></div>" +
      (rest ? '<div class="card"><p>' + L("Kertas dijeda. Soalan disembunyikan sehingga masa disambung.", "The paper is paused. Questions are hidden until you resume.") + "</p></div>"
        : '<p class="small muted">' + L("Tulis jawapan atas kertas. Masa terus berjalan walaupun skrin ditutup.", "Write your answers on paper. The clock keeps running even with the screen off.") + "</p><h2>" + L("Bahagian A · 40 markah · jawab semua", "Section A · 40 marks · answer all") + "</h2>" + its.filter((q) => q.sec === "A").map(card).join("") +
          "<h2>" + L("Bahagian B · 60 markah · pilih tiga", "Section B · 60 marks · choose three") + "</h2>" + its.filter((q) => q.sec === "B").map(card).join("") +
          '<button class="btn wide" id="ujs">' + L("Tamat dan semak skema", "Finish and mark") + "</button>") + "</div>";
    A().bindBack(home); showClock(left(), 900); $(".uj-clock").style.top = ($(".top") ? $(".top").offsetHeight : 0) + 6 + "px"; // stays below the sticky header
    $("#ujz").addEventListener("click", () => { if (rest) { d.endAt = Date.now() + d.left * 1000; d.left = null; } else { d.left = Math.max(0, left()); d.jeda++; } save2(d); paint(); window.scrollTo(0, 0); });
    $$("[data-pk]").forEach((x) => x.addEventListener("change", () => {
      if (x.checked && d.pick.length >= K2.pick) { x.checked = false; return A().toast(L("Tiga soalan sahaja. Buang satu pilihan dahulu.", "Three questions only. Untick one first.")); }
      d.pick = x.checked ? d.pick.concat([x.dataset.pk]) : d.pick.filter((y) => y !== x.dataset.pk); save2(d);
    }));
    if ($("#ujs")) $("#ujs").addEventListener("click", () => ask(L("Tamatkan Kertas 2?", "Finish Paper 2?") + "</h2><p>" + (d.pick.length < K2.pick ? L("Kamu baru tanda " + d.pick.length + " daripada 3 esei; yang tidak ditanda dikira sifar. ", "You ticked " + d.pick.length + " of 3 essays; the rest count as zero. ") : "") + L("Selepas skema dibuka, kertas ini tidak boleh disambung.", "Once the scheme opens you cannot go back to the paper.") + "</p><h2>", L("Buka skema", "Open the scheme"), () => { d.sec = Math.round(K2.sec - Math.max(0, left())); d.stage = "semak"; save2(d); markK2(); }));
  };
  let told = left() <= 0;
  paint(); window.scrollTo(0, 0); tick(() => { const s = left(); showClock(s, 900); if (s <= 0 && !told) { told = true; A().snd("ok"); A().toast(L("Masa tamat. Letak pen dan buka skema.", "Time is up. Put the pen down and open the scheme.")); } });
}
/* one tick is one mark, capped at the part's marks: a point in Bahagian A; a fact or its explanation in Bahagian B (as in the Finale) */
function score2(q, ticks) { return q.parts.map((p, j) => Math.min(p.m, ticks.filter((t) => t.indexOf(q.id + ":" + j + ":") === 0).length)); }
const sum = (a) => a.reduce((x, y) => x + y, 0);
function markK2() {
  stop();
  const d = A().draftGet("uji:k2"); if (!d) return view();
  const its = items2(d).filter((q) => q.sec === "A" || d.pick.includes(q.id)), box = (key, html, sub) => '<label class="check' + (sub ? " sub" : "") + '"><input type="checkbox" data-t="' + key + '"' + (d.ticks.includes(key) ? " checked" : "") + "><span>" + html + "</span></label>";
  A().view.innerHTML = '<div class="uj uj-q">' + A().head(L("Semak Kertas 2", "Mark Paper 2"), L("Tanda setiap isi yang ada dalam jawapan kamu", "Tick each point found in your answer")) +
    '<p class="small muted">' + L("Elok disemak bersama ibu atau ayah. Isi lain yang betul dan menjawab soalan juga boleh diterima; tanda isi yang paling hampir dengannya.", "Best marked with a parent. Other correct points that answer the question may be accepted too; tick the closest one.") + "</p>" +
    its.map((q) => '<div class="card uj-p"><b>' + (q.sec === "A" ? L("Bahagian A", "Section A") : L("Bahagian B", "Section B")) + " · " + L("Soalan ", "Question ") + q.no + ' <span class="chip" data-s="' + q.id + '"></span></b>' + q.parts.map((p, j) => '<p class="uj-part"><span>' + esc(p.q) + "</span><b>[" + p.m + "]</b></p>" +
      p.scheme.map((s, i) => { const k = q.id + ":" + j + ":" + i; return q.sec === "A" ? box(k, esc(s)) : box(k + "f", "<b>" + esc(s[0]) + "</b>") + box(k + "h", L("Huraian: ", "Explanation: ") + esc(s[1]) + (s[2] ? " <i>(" + esc(s[2]) + ")</i>" : ""), true); }).join("")).join("") + "</div>").join("") +
    '<div class="cta"><button class="btn wide" id="ujt"></button></div></div>';
  const tot = () => { let t = 0; its.forEach((q) => { const n = sum(score2(q, d.ticks)); t += n; $('[data-s="' + q.id + '"]').textContent = n + "/" + q.m; }); $("#ujt").textContent = L("Simpan markah · ", "Save marks · ") + t + "/100"; };
  tot(); A().bindBack(home); window.scrollTo(0, 0);
  $$("[data-t]").forEach((x) => x.addEventListener("change", () => { d.ticks = x.checked ? d.ticks.concat([x.dataset.t]) : d.ticks.filter((k) => k !== x.dataset.t); save2(d); tot(); }));
  $("#ujt").addEventListener("click", () => {
    const of = (sec) => sum(its.filter((q) => q.sec === sec).map((q) => sum(score2(q, d.ticks)))), a = of("A"), b = of("B");
    logs().k2.forEach((x) => delete x.keys);
    addLog("k2", { date: A().today(), scope: d.scope, a, b, total: a + b, sec: d.sec, jeda: d.jeda, q: its.map((q) => [q.id, sum(score2(q, d.ticks)), q.m]), keys: d.a.concat(d.b) });
    A().draftDel("uji:k2"); A().noteDay();
    A().view.innerHTML = '<div class="uj uj-q">' + A().head(L("Keputusan Kertas 2", "Paper 2 result"), scopeName(d.scope)) + '<div class="card result"><div class="big">' + (a + b) + ' / 100</div><p>' + L("Bahagian A ", "Section A ") + a + "/40 · " + L("Bahagian B ", "Section B ") + b + '/60</p><p class="small muted">' + L("Masa ", "Time ") + clock(d.sec) + (d.jeda ? " · " + L("jeda ", "paused ") + d.jeda + L(" kali", "×") : "") + "</p></div>" +
      '<div class="card"><b>' + L("Ikut soalan", "By question") + "</b>" + its.map((q) => { const n = sum(score2(q, d.ticks)); return '<div class="uj-bar"><span>' + bab(q.sec === "A" ? A().CARDS[q.id].chapter.id : q.id) + '</span><i><u style="width:' + Math.round((n / q.m) * 100) + '%"></u></i><b>' + n + "/" + q.m + "</b></div>"; }).join("") + '</div><div class="cta"><button class="btn wide" id="ujh">' + L("Selesai", "Done") + "</button></div></div>";
    A().bindBack(home); $("#ujh").addEventListener("click", home); window.scrollTo(0, 0);
  });
}

/* ---------- parent view ---------- */
function parentHtml() {
  const lg = logs(), sl = A().S.silap, rows = lg.k1.map((x) => [x, "K1", x.right + "/" + x.total]).concat(lg.k2.map((x) => [x, "K2", x.total + "/100"])).sort((p, q) => (p[0].date < q[0].date ? 1 : -1)).slice(0, 10);
  return "<h2 style='margin-top:20px'>" + L("Simulasi dan Buku Silap", "Mock papers and Buku Silap") + '</h2><p class="small muted">' + L("Kertas 1 ditanda oleh app. Kertas 2 ditanda dengan skema oleh dia sendiri atau bersama anda. Bukan ramalan gred.", "Paper 1 is marked by the app. Paper 2 is marked against the scheme by your child or with you. Not a grade forecast.") + "</p>" +
    (rows.length ? "<table><tr><th>" + L("Tarikh", "Date") + "</th><th>" + L("Kertas", "Paper") + "</th><th>" + L("Markah", "Marks") + "</th><th>" + L("Masa", "Time") + "</th></tr>" + rows.map(([x, k, m]) => "<tr><td>" + esc(x.date) + "</td><td>" + k + " · " + scopeName(x.scope) + "</td><td class='n'>" + m + "</td><td class='n'>" + clock(x.sec) + (x.jeda ? " (" + x.jeda + L(" jeda", " pauses") + ")" : "") + "</td></tr>").join("") + "</table>" : '<p class="small muted">' + L("Belum ada simulasi.", "No mock paper yet.") + "</p>") +
    (sl && sl.items ? '<p class="small">Buku Silap: <b>' + Object.keys(sl.items).length + "</b> " + L("soalan dalam buku, ", "in the book, ") + "<b>" + (sl.out || 0) + "</b> " + L("sudah keluar selepas betul tiga kali.", "left after three right answers.") + "</p>" : "");
}

window.UJI = { view, mission, parentHtml };
})();
