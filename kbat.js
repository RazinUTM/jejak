/* JEJAK · KBAT: guided practice for higher-order (KBAT) questions of Kertas 2.
 * One question, two drafts, with the F-H-C-I scaffold (Fakta/isi, Huraian, Contoh, Implikasi):
 *   1 Baca    pick the task word, see what the question targets
 *   2 Point   the learner writes the points he remembers (Draf 1)
 *   3 Hint    points are matched to the guide; staged hints for what is missing; own points are accepted
 *   4 Bina    one follow-up question per element turns a point into sentences
 *   5 Draf 2  the app joins the pieces into a paragraph; the learner edits it
 *   6 Skema   sample answer with the elements highlighted, self-check, Draf 1 against Draf 2
 * Works fully offline. A comment from GURU-AI is offered only when a parent has switched GURU-AI on;
 * it goes through the same Worker proxy and sends only the question and the draft.
 * Loaded before app.js; app.js exposes its helpers as window.JEJAK. Items: content/kbat-t4.json, kbat-t5.json.
 */
(function () {
"use strict";
const FILES = ["content/kbat-t4.json", "content/kbat-t5.json"];
let ITEMS = null, loading = null;
const load = () => loading || (loading = Promise.all(FILES.map((f) => fetch(f).then((r) => r.json()))).then((a) => { ITEMS = a.flatMap((x) => x.items); return ITEMS; }).catch(() => { loading = null; ITEMS = null; return null; }));
load();

const A = () => window.JEJAK;
const L = (ms, en) => A().L(ms, en);
const esc = (s) => A().esc(s);
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const store = () => { const S = A().S; S.kbat = S.kbat || {}; return S.kbat; };

/* task words: how to build the answer (after the owner's teaching note, 8 Dec 2026) */
const KATA = {
  mengapakah: { w: "Mengapakah", how: ["Beri sebab, kemudian terangkan mengapa sebab itu penting dalam situasi yang ditanya.", "Give a reason, then explain why it matters in the situation asked."] },
  bagaimanakah: { w: "Bagaimanakah", how: ["Tunjukkan tindakan, cara tindakan itu dilaksanakan, dan hasilnya kepada sasaran soalan.", "Show the action, how it is carried out, and its result for the target of the question."] },
  sejauh: { w: "Sejauh manakah", how: ["Nyatakan tahap persetujuan, sokong dengan alasan dan contoh, kemudian timbang faktor lain sebelum membuat kesimpulan.", "State how far you agree, support it with reasons and examples, then weigh other factors before concluding."] },
  nyatakan: { w: "Nyatakan" }, jelaskan: { w: "Jelaskan" }, namakan: { w: "Namakan" }
};
const EL = {
  F: { n: ["Fakta / isi", "Point"], s: ["", ""] },
  H: { n: ["Huraian", "Explanation"], s: ["Hal ini kerana …", "This is because …"] },
  C: { n: ["Contoh", "Example"], s: ["Contohnya, …", "For example, …"] },
  I: { n: ["Implikasi / kesan", "Implication"], s: ["Kesannya, …", "As a result, …"] }
};
const elName = (e, item) => item && item.kata === "sejauh" && e === "F" ? L("Pendirian / alasan", "Stand / reason") : item && item.kata === "sejauh" && e === "I" ? L("Timbang / kesimpulan", "Weigh / conclude") : L(EL[e].n[0], EL[e].n[1]);
const FSTART = { mengapakah: "… penting kerana …", bagaimanakah: "Saya akan …", sejauh: "Saya bersetuju pada tahap yang … kerana …" };
const tag = (e) => '<b class="kb-t kb-' + e + '">' + e + "</b>";
const STEPS = [["Baca", "Read"], ["Point", "Points"], ["Hint", "Hints"], ["Bina ayat", "Build"], ["Draf 2", "Draft 2"], ["Skema", "Scheme"]];

/* ---- matching the learner's points to the guide (keyword stems, accents and case folded) ---- */
function matchPoint(item, text) {
  const t = fold(text); let best = -1, bestN = 0;
  item.isi.forEach((s, i) => { const n = s.kw.filter((k) => t.includes(fold(k))).length; if (n > bestN) { bestN = n; best = i; } });
  return best;
}
/* which elements a paragraph seems to contain, from discourse markers (a nudge, never a mark) */
const SEEN = {
  H: /\b(kerana|sebab|supaya|agar|hal ini|ini kerana|oleh sebab)\b/i,
  C: /\b(contoh|contohnya|misalnya|seperti|buktinya|sebagai contoh)\b/i,
  I: /\b(kesan|kesannya|akibatnya|hasilnya|oleh itu|maka|dengan itu|justeru|kesimpulannya|natijahnya)\b/i
};
const seen = (text) => ({ F: text.trim().length > 8, H: SEEN.H.test(text), C: SEEN.C.test(text), I: SEEN.I.test(text) });

/* ---- joining F, H, C, I into proper sentences ---- */
const LOWER = new Set("saya kami kita ahli setiap satu jika apabila rakyat mereka ia hal ini itu semua pihak kerajaan negara masyarakat orang dengan untuk dapat akan boleh tidak tiada lebih supaya kedua dua murid pelajar rakan kumpulan pemimpin keputusan tindakan perkara masalah".split(" "));
const tidy = (s) => String(s || "").replace(/\s+/g, " ").trim().replace(/[.;,]+$/, "");
const cap = (s) => s ? s[0].toUpperCase() + s.slice(1) : s;
const soft = (s) => { const w = s.split(/[\s,]/)[0]; return LOWER.has(w.toLowerCase()) ? s[0].toLowerCase() + s.slice(1) : s; };
const starts = (s, re) => re.test(s.toLowerCase());
function sentence(e, raw, second) {
  let s = tidy(raw); if (!s) return "";
  if (e === "F") { if (second && !starts(s, /^(selain|namun|di samping|saya juga|kedua|seterusnya|tambahan)/)) s = "Selain itu, " + soft(s); }
  else if (e === "H") { if (!starts(s, /^(hal ini|ini kerana|kerana|sebab|supaya|agar|oleh sebab)/)) s = "Hal ini kerana " + soft(s); }
  else if (e === "C") { if (!starts(s, /^(contoh|misalnya|sebagai contoh|seperti|buktinya)/)) s = "Contohnya, " + soft(s); }
  else if (e === "I") { if (!starts(s, /^(kesan|akibat|hasil|oleh itu|maka|dengan itu|justeru|kesimpulan|natijah|namun|jadi)/)) s = "Kesannya, " + soft(s); }
  return cap(s) + ".";
}
const assemble = (st) => st.pick.map((p, i) => ["F", "H", "C", "I"].map((e) => sentence(e, e === "F" ? p.f : st.hci[i][e.toLowerCase()], i > 0)).filter(Boolean).join(" ")).join("\n\n");

/* =====================================================================
   list view  (#kbat)
   ===================================================================== */
async function view() {
  const a = A(); if (!a) return;
  if (!ITEMS) { a.view.innerHTML = '<p class="muted">' + L("Memuatkan…", "Loading…") + "</p>"; await load(); if (!ITEMS) { a.view.innerHTML = '<div class="card"><b>' + L("Soalan KBAT tidak dapat dimuatkan.", "KBAT items failed to load.") + "</b></div>"; return; } if ((location.hash || "").slice(1) !== "kbat") return; }
  const ch = a.moodCh(), p = a.PACKS[ch], list = ITEMS.filter((x) => x.ch === ch), K = store(), tried = ITEMS.filter((x) => K[x.id]).length;
  const known = p.cards.some((c) => a.learned(c.id));
  a.view.innerHTML = '<div class="home">' + a.moodHead("KBAT", L("Kertas 2 · dari point kepada perenggan penuh", "Paper 2 · from points to a full paragraph"), "m-jawab") + a.chChips() +
    '<div class="card kb-how"><b>' + L("Satu soalan, dua draf", "One question, two drafts") + '</b><ol class="kb-flow">' + STEPS.map((s) => "<li>" + L(s[0], s[1]) + "</li>").join("") + '</ol><p class="kb-leg">' + ["F", "H", "C", "I"].map((e) => '<span class="kb-seg kb-' + e + '">' + tag(e) + " " + L(EL[e].n[0], EL[e].n[1]) + "</span>").join(" ") + '</p><p class="small muted" style="margin:6px 0 0">' + L("Kamu tulis point dulu. App beri hint, bantu susun ayat, dan akhir sekali tunjuk elemen skema. Skema ialah panduan, bukan untuk dihafal.", "You write your points first. The app gives hints, helps build sentences, and shows the scheme elements last. The scheme is a guide, not a script.") + "</p></div>" +
    '<div class="sec-h"><h2>T' + p.chapter.form + " Bab " + p.chapter.no + " · " + esc(p.chapter.title) + '</h2><span class="small muted">' + tried + "/" + ITEMS.length + L(" dicuba", " tried") + "</span></div>" +
    (known ? "" : '<p class="small muted" style="margin:0 0 8px">' + L("Kamu belum buka kad bab ini. Boleh cuba, tapi lebih mudah selepas belajar kadnya.", "You haven't opened this chapter's cards yet. You can try, but it is easier after learning them.") + "</p>") +
    '<div class="stack">' + (list.length ? list.map((x) => { const r = K[x.id]; return '<button class="kb-item" data-kb="' + x.id + '"><span class="kb-item-t">' + (x.konteks ? '<span class="small muted">' + esc(x.konteks) + "</span>" : "") + "<b>" + esc(x.q) + '</b><span class="small muted">' + KATA[x.kata].w + " · " + x.marks + L(" markah", " marks") + " · ~" + (x.marks > 4 ? 15 : 10) + " min" + (r ? " · " + L("terbaik ", "best ") + r.best + "/" + x.marks : "") + '</span></span><span class="ms-go">' + (r ? L("Lagi", "Again") : L("Mula", "Start")) + "</span></button>"; }).join("") : '<p class="muted">' + L("Belum ada soalan KBAT untuk bab ini.", "No KBAT item for this chapter yet.") + "</p>") + "</div></div>";
  a.bindChips(view);
  $$("[data-kb]").forEach((b) => b.addEventListener("click", () => { a.snd("tap"); run(b.dataset.kb); }));
}

/* one optional KBAT suggestion for Hari Ini: the first untried item of a chapter he has started */
function bonus() {
  const a = A(); if (!a || !ITEMS) return [];
  const K = store(), x = ITEMS.find((it) => !K[it.id] && a.PACKS[it.ch] && a.PACKS[it.ch].cards.some((c) => a.learned(c.id)));
  return x ? [{ id: x.id, title: "KBAT · T" + a.PACKS[x.ch].chapter.form + " Bab " + a.PACKS[x.ch].chapter.no, sub: L("Bina hujah " + x.marks + " markah, langkah demi langkah", "Build a " + x.marks + "-mark argument, step by step"), min: x.marks > 4 ? 15 : 10 }] : [];
}

/* =====================================================================
   the guided run
   ===================================================================== */
function run(id, from) {
  const a = A(), item = ITEMS && ITEMS.find((x) => x.id === id); if (!item) return;
  const t = a.tier(), need = item.marks > 4 ? 2 : 1, free = a.FREE_CLUES.jawab[t];
  const st = { step: 0, kata: null, d1: "", points: [], lvl: item.isi.map(() => 0), used: 0, paid: 0, pick: [], hci: [], d2: "", d2auto: "", ai: 0, aiHtml: "", baiki: "" };
  const exit = () => { if (from === "hari") { location.hash = "hari-ini"; a.route(); } else if ((location.hash || "").slice(1) === "kbat") view(); else location.hash = "kbat"; };
  const facts = () => item.asas.map((ref) => { const [cid, fid] = ref.split(":"), c = a.CARDS[cid], f = c && c.facts.find((x) => x.id === fid); return f ? { text: f.text, page: f.page } : null; }).filter(Boolean);
  const qHtml = (mark) => { const hl = (s) => mark && item.sasaran && s.includes(item.sasaran) ? esc(s).replace(esc(item.sasaran), '<u class="kb-u">' + esc(item.sasaran) + "</u>") : esc(s); return (item.konteks ? '<p class="kb-kx">' + hl(item.konteks) + "</p>" : "") + '<p class="kb-q"><b>' + hl(item.q) + '</b> <span class="chip">' + item.marks + L(" markah", " marks") + "</span></p>"; };
  const shell = (body, cta) => {
    a.view.innerHTML = '<div class="kb" style="max-width:680px;margin:0 auto">' + a.head("KBAT · T" + a.PACKS[item.ch].chapter.form + " Bab " + a.PACKS[item.ch].chapter.no, L("Langkah ", "Step ") + (st.step + 1) + "/6 · " + L(STEPS[st.step][0], STEPS[st.step][1])) +
      '<div class="steps">' + STEPS.map((_, i) => '<i class="' + (i <= st.step ? "on" : "") + '"></i>').join("") + "</div>" + body + (cta ? '<div class="cta">' + cta + "</div>" : "") + "</div>";
    a.bindBack(() => { if (st.step > 0) { st.step--; paint(); } else exit(); });
    window.scrollTo(0, 0);
  };
  const coach = (pose, html) => '<div class="why coachy kb-coach">' + a.cface(pose) + "<span>" + html + "</span></div>";
  /* a clue beyond the free allowance is a lifeline: it costs one mark (same rule as Jawab) */
  const spend = (btn, then) => {
    if (st.used >= free && !btn.dataset.sure) { btn.dataset.sure = 1; btn.classList.add("warn"); a.toast(a.cface("fikir") + L("Talian hayat: klu ini menolak 1 markah. Ketik sekali lagi untuk guna.", "Lifeline: this clue takes 1 mark off. Tap again to use it.")); return; }
    if (st.used >= free) st.paid++; st.used++; a.snd("tap"); then();
  };
  const clueLabel = (what) => st.used < free ? what + L(" (percuma " + (free - st.used) + ")", " (" + (free - st.used) + " free)") : L("Talian hayat: ", "Lifeline: ") + what.toLowerCase() + L(" (−1 markah)", " (−1 mark)");

  const paint = () => [sBaca, sPoint, sHint, sBina, sDraf, sSkema][st.step]();

  /* ---- 1 Baca ---- */
  function sBaca() {
    const opts = st.opts || (st.opts = [item.kata].concat(["nyatakan", "jelaskan", "namakan", "mengapakah", "bagaimanakah", "sejauh"].filter((k) => k !== item.kata && !fold(item.q).includes(fold(KATA[k].w))).slice(0, 3)).sort(() => Math.random() - 0.5));
    const fs = facts();
    shell('<div class="card">' + qHtml(!!st.kata) + "</div>" +
      '<div class="card" style="margin-top:10px"><b>' + L("Apakah kata tugas soalan ini?", "What is the task word of this question?") + '</b><div class="opts">' + opts.map((k) => { const no = (st.kataNo || []).includes(k); return '<button class="opt' + (st.kata && k === item.kata ? " ok" : no ? " no" : "") + '" data-k="' + k + '"' + (st.kata || no ? " disabled" : "") + ">" + KATA[k].w + "</button>"; }).join("") + "</div>" +
      (!st.kata && (st.kataNo || []).length ? coach("fikir", "<b>" + L("Belum tepat. ", "Not quite. ") + "</b>" + L("Baca soalan sekali lagi: perkataan tanya yang mana menentukan cara menjawab? Cuba pilihan lain.", "Read the question again: which question word decides how to answer? Try another option.")) : "") +
      (st.kata ? coach(st.kata === item.kata ? "bagus" : "fikir", ((st.kataNo || []).length ? '<span class="fixchip">✓ ' + L("Dibetulkan", "Put right") + "</span> " : "") + (st.kata === item.kata ? L("Betul. ", "Right. ") : L("Kata tugasnya ialah ", "The task word is ")) + "<b>" + KATA[item.kata].w + "</b>. " + L(KATA[item.kata].how[0], KATA[item.kata].how[1]) + (item.sasaran ? "<br>" + L("Sasaran soalan sudah digariskan di atas. Jawapan kamu mesti sampai ke situ.", "The target of the question is underlined above. Your answer has to reach it.") : "")) : "") + "</div>" +
      (st.kata && fs.length ? '<details class="card kb-asas" style="margin-top:10px"><summary>' + L("Ingat semula fakta sejarah", "Recall the history facts") + "</summary><ul>" + fs.map((f) => "<li>" + esc(f.text) + ' <span class="small muted">(' + L("hlm. ", "p. ") + f.page + ")</span></li>").join("") + "</ul></details>" : ""),
      st.kata ? '<button class="btn wide" id="nx">' + L("Seterusnya: tulis point saya", "Next: write my points") + "</button>" : "");
    $$("[data-k]").forEach((b) => b.addEventListener("click", () => { const k = b.dataset.k; if (k === item.kata) { st.kata = k; a.snd("ok"); } else { st.kataNo = (st.kataNo || []).concat([k]); a.snd("no"); } paint(); }));
    if ($("#nx")) $("#nx").addEventListener("click", () => { st.step = 1; paint(); });
  }

  /* ---- 2 Point (Draf 1) ---- */
  function sPoint() {
    shell('<div class="card">' + qHtml(true) + "</div>" +
      coach("tulis", L("Tulis apa sahaja point yang kamu ingat. <b>Satu baris, satu point.</b> Pendek pun tak apa; ayat penuh kita bina kemudian.", "Write whatever points you remember. <b>One line, one point.</b> Short is fine; we build full sentences later.")) +
      '<textarea id="pts" rows="5" placeholder="' + L("Contoh:\nbahagi tugas\nada ketua", "Example:\nshare out tasks\nhave a leader") + '">' + esc(st.d1) + "</textarea>" +
      '<p class="small muted" style="margin:6px 2px 0">' + L("Lebih suka bercakap? Ketik mikrofon pada papan kekunci dan sebut point kamu. Ini Draf 1, tiada markah ditolak.", "Prefer talking? Tap the microphone on your keyboard and say your points. This is Draft 1; nothing is marked down.") + "</p>",
      '<button class="btn wide" id="nx">' + L("Semak point saya", "Check my points") + "</button>");
    $("#nx").addEventListener("click", () => {
      const v = $("#pts").value, pts = v.split(/\n|;/).map((x) => x.replace(/^[\s\-•*\d.)]+/, "").trim()).filter((x) => x.length > 1);
      if (!pts.length) { a.fx.shake($("#pts")); a.toast(L("Tulis sekurang-kurangnya satu point. Teka pun boleh.", "Write at least one point. A guess is fine.")); return; }
      if (v !== st.d1) { st.d1 = v; st.points = pts.slice(0, 8); st.pick = []; }
      st.step = 2; paint();
    });
  }

  /* ---- 3 Hint: what is already there, what is missing, choose what to develop ---- */
  function sHint() {
    const m = st.points.map((p) => matchPoint(item, p)), got = new Set(m.filter((i) => i >= 0));
    const cands = st.points.map((p, i) => ({ f: p, isi: m[i] })).concat(item.isi.map((s, i) => (!got.has(i) && st.lvl[i] >= 3 ? { f: s.f, isi: i, shown: true } : null)).filter(Boolean));
    st.pick = st.pick.filter((p) => cands.some((c) => c.f === p.f));
    if (!st.pick.length) { const order = cands.filter((c) => c.isi >= 0 && !c.shown).concat(cands.filter((c) => c.isi < 0), cands.filter((c) => c.shown)), seenIsi = new Set(); order.forEach((c) => { if (st.pick.length < need && !(c.isi >= 0 && seenIsi.has(c.isi))) { st.pick.push(c); if (c.isi >= 0) seenIsi.add(c.isi); } }); }
    const missing = item.isi.map((s, i) => i).filter((i) => !got.has(i));
    const first = (s) => { const w = s.split(" "); return w.slice(0, Math.max(2, Math.ceil(w.length / 3))).join(" ") + " …"; };
    shell('<div class="card">' + qHtml(true) + "</div>" +
      coach(got.size ? "bagus" : "fikir", got.size ? L("Kamu dah sebut <b>" + got.size + " daripada " + item.isi.length + "</b> isi dalam panduan. ", "You already have <b>" + got.size + " of " + item.isi.length + "</b> points in the guide. ") + L("Soalan " + item.marks + " markah perlukan " + need + " isi yang dikembangkan.", "A " + item.marks + "-mark question needs " + need + " developed point" + (need > 1 ? "s" : "") + ".") : L("Belum ada point yang kena dengan panduan. Tak apa: guna hint di bawah, atau kekalkan isi sendiri jika ia menjawab soalan.", "No point matches the guide yet. That's fine: use the hints below, or keep your own point if it answers the question.")) +
      '<h3 class="kb-h">' + L("Point kamu", "Your points") + '</h3><ul class="kb-pts">' + st.points.map((p, i) => '<li class="' + (m[i] >= 0 ? "ok" : "own") + '"><span>' + esc(p) + '</span><span class="kb-b">' + (m[i] >= 0 ? "✓ " + esc(item.isi[m[i]].f) : L("Isi sendiri · diterima jika menjawab soalan", "Your own point · accepted if it answers the question")) + "</span></li>").join("") + "</ul>" +
      '<div class="kb-add"><input id="addp" type="text" maxlength="160" placeholder="' + L("Teringat point lain? Tambah di sini", "Remembered another point? Add it here") + '"><button class="btn ghost sm" id="addb">+</button></div>' +
      (missing.length ? '<h3 class="kb-h">' + L("Isi yang belum kamu sebut", "Points you haven't mentioned") + " (" + missing.length + ')</h3><div class="stack">' + missing.map((i) => { const s = item.isi[i], lv = st.lvl[i];
        return '<div class="card kb-miss">' + (lv === 0 ? '<span class="muted">' + L("Satu isi tersembunyi", "A hidden point") + "</span>" : '<span class="jh">💡 ' + esc(s.tanya) + "</span>") + (lv === 2 ? '<span class="jh paid">' + esc(first(s.f)) + "</span>" : "") + (lv >= 3 ? '<span class="kb-rev">' + esc(s.f) + "</span>" : "") +
          (lv < 3 ? '<button class="skb" data-h="' + i + '">' + (lv === 0 ? L("Hint: soalan panduan (percuma)", "Hint: guiding question (free)") : clueLabel(lv === 1 ? L("Klu perkataan awal", "First words") : L("Tunjuk isi", "Show the point"))) + "</button>" : "") + "</div>"; }).join("") + "</div>" : coach("tepuk", L("Hebat, semua isi panduan kamu dah sebut.", "Great, you named every point in the guide."))) +
      '<h3 class="kb-h">' + L("Pilih " + need + " isi untuk dikembangkan", "Pick " + need + " point" + (need > 1 ? "s" : "") + " to develop") + '</h3><div class="kb-pick">' + cands.map((c, i) => '<button class="c2' + (st.pick.some((p) => p.f === c.f) ? " on" : "") + '" data-c="' + i + '">' + esc(c.f) + "</button>").join("") + "</div>",
      '<button class="btn wide" id="nx"' + (st.pick.length ? "" : " disabled") + ">" + L("Seterusnya: bina ayat", "Next: build sentences") + "</button>");
    const add = () => { const v = $("#addp").value.trim(); if (v.length > 1 && st.points.length < 8) { st.points.push(v); paint(); } };
    $("#addb").addEventListener("click", add); $("#addp").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); add(); } });
    $$("[data-h]").forEach((b) => b.addEventListener("click", () => { const i = +b.dataset.h; if (st.lvl[i] === 0) { st.lvl[i] = 1; a.snd("tap"); paint(); } else spend(b, () => { st.lvl[i]++; paint(); }); }));
    $$("[data-c]").forEach((b) => b.addEventListener("click", () => { const c = cands[+b.dataset.c], at = st.pick.findIndex((p) => p.f === c.f); if (at >= 0) st.pick.splice(at, 1); else { if (st.pick.length >= need) st.pick.shift(); st.pick.push(c); } paint(); }));
    $("#nx").addEventListener("click", () => { st.hci = st.pick.map((p, i) => (st.hci[i] && st.hci[i].f === p.f ? st.hci[i] : { f: p.f, h: "", c: "", i: "", clue: false })); st.step = 3; paint(); });
  }

  /* ---- 4 Bina ayat: one follow-up question per element ---- */
  function sBina() {
    const ask = (e, p, i) => e === "h" && st.hci[i].clue && p.isi >= 0 ? item.isi[p.isi].h.split(" ").slice(0, 5).join(" ") + " …" : "";
    shell('<div class="card">' + qHtml(true) + "</div>" +
      coach("tunjuk", L("Sekarang kembangkan setiap isi. Jawab soalan pendek di bawah dengan frasa kamu sendiri; app akan cantumkan jadi ayat.", "Now develop each point. Answer the short questions below in your own words; the app will join them into sentences.")) +
      st.pick.map((p, i) => '<div class="card kb-build"><div class="kb-row">' + tag("F") + '<label for="f' + i + '">' + elName("F", item) + '</label></div><p class="kb-ask">' + L("Jadikan isi ini ayat penuh yang menjawab kata tugas. ", "Turn this point into a full sentence that answers the task word. ") + (t < 2 ? L("Mula dengan: ", "Start with: ") + "<i>" + FSTART[item.kata] + "</i>" : "") + '</p><input type="text" id="f' + i + '" data-f="' + i + '" value="' + esc(p.f) + '" maxlength="200">' +
        ["H", "C", "I"].map((E) => { const e = E.toLowerCase(), q = item.tanya[e], clue = ask(e, p, i);
          return '<div class="kb-row">' + tag(E) + '<label for="' + e + i + '">' + elName(E, item) + "</label></div>" + (t < 2 ? '<p class="kb-ask">' + esc(q) + "</p>" : '<details class="kb-ask"><summary>' + L("Soalan panduan", "Guiding question") + "</summary>" + esc(q) + "</details>") +
            (clue ? '<span class="jh paid">💡 ' + esc(clue) + "</span>" : "") +
            '<textarea id="' + e + i + '" data-e="' + e + '" data-i="' + i + '" rows="2" placeholder="' + (t === 0 ? L(EL[E].s[0], EL[E].s[1]) : "") + '">' + esc(st.hci[i][e]) + "</textarea>" +
            (E === "H" && p.isi >= 0 && !st.hci[i].clue ? '<button class="skb" data-hc="' + i + '">' + clueLabel(L("Klu huraian", "Explanation clue")) + "</button>" : ""); }).join("") + "</div>").join(""),
      '<button class="btn wide" id="nx">' + L("Cantum jadi perenggan", "Join into a paragraph") + "</button>");
    const keep = () => { $$("[data-f]").forEach((x) => { st.pick[+x.dataset.f].f = st.hci[+x.dataset.f].f = x.value.trim() || st.pick[+x.dataset.f].f; }); $$("textarea[data-e]").forEach((x) => { st.hci[+x.dataset.i][x.dataset.e] = x.value; }); };
    $$("[data-hc]").forEach((b) => b.addEventListener("click", () => { keep(); spend(b, () => { st.hci[+b.dataset.hc].clue = true; paint(); }); }));
    $("#nx").addEventListener("click", () => {
      keep(); if (!st.hci.some((x) => (x.h + x.c + x.i).trim())) { a.toast(L("Isi sekurang-kurangnya satu kotak H, C atau I.", "Fill in at least one H, C or I box.")); return; }
      const auto = assemble(st); if (!st.d2 || st.d2 === st.d2auto) st.d2 = auto; st.d2auto = auto; st.step = 4; paint();
    });
  }

  /* ---- 5 Draf 2 ---- */
  function sDraf() {
    const chips = () => { const s = seen($("#d2") ? $("#d2").value : st.d2); return ["F", "H", "C", "I"].map((e) => '<span class="kb-seg kb-' + e + (s[e] ? "" : " off") + '">' + tag(e) + " " + elName(e, item) + (s[e] ? " ✓" : "") + "</span>").join(" "); };
    const guruOn = !!A().S.profile.guruOn;
    shell('<div class="card">' + qHtml(true) + "</div>" +
      '<details class="card kb-d1" style="margin-top:10px"><summary>' + L("Draf 1 kamu", "Your Draft 1") + '</summary><p class="kb-pre">' + esc(st.d1) + "</p></details>" +
      coach("tulis", L("Ini cantuman idea kamu. <b>Baiki</b> supaya lancar dan bunyi macam ayat kamu sendiri. Semak: setiap ayat menjawab <i>" + esc(KATA[item.kata].w.toLowerCase()) + "</i> dan sampai ke sasaran soalan?", "This joins your ideas. <b>Edit</b> it so it flows and sounds like you. Check: does each sentence answer the task word and reach the target of the question?")) +
      '<textarea id="d2" rows="9">' + esc(st.d2) + '</textarea><p class="kb-leg" id="segs">' + chips() + '</p><p class="small muted" style="margin:2px 2px 0">' + L("Tanda ✓ muncul apabila app nampak penanda seperti <i>kerana</i>, <i>contohnya</i>, <i>kesannya</i>. Ia petunjuk sahaja.", "A ✓ appears when the app sees markers such as <i>kerana</i>, <i>contohnya</i>, <i>kesannya</i>. It is only a pointer.") + "</p>" +
      (guruOn ? '<div class="card kb-ai" style="margin-top:12px"><button class="btn ghost wide" id="aib"' + (st.ai >= 2 ? " disabled" : "") + ">" + L("Minta komen GURU-AI", "Ask GURU-AI for a comment") + '</button><p class="small muted" style="margin:6px 0 0">' + L("Soalan dan Draf 2 kamu dihantar ke GURU-AI melalui pelayan ayah. Jangan tulis nama atau butiran peribadi. Had: 2 komen bagi setiap soalan.", "The question and your Draft 2 go to GURU-AI through your parent's server. Don't write names or personal details. Limit: 2 comments per question.") + '</p><div id="aiout">' + st.aiHtml + "</div></div>" : ""),
      '<button class="btn wide" id="nx">' + L("Semak dengan skema", "Check against the scheme") + "</button>");
    $("#d2").addEventListener("input", () => { st.d2 = $("#d2").value; $("#segs").innerHTML = chips(); });
    if ($("#aib")) $("#aib").addEventListener("click", () => aiKomen());
    $("#nx").addEventListener("click", () => { st.d2 = $("#d2").value.trim(); if (st.d2.length < 15) { a.fx.shake($("#d2")); return; } st.step = 5; paint(); });
  }
  async function aiKomen() {
    const out = (html) => { st.aiHtml = html; const el = $("#aiout"); if (el) el.innerHTML = html; };
    const S = A().S, h = await a.guruHealth();
    if (!h.ai) return out('<p class="why">' + (h.why === "paused" ? L("GURU-AI belum dihidupkan di pelayan. Teruskan dengan semakan skema.", "GURU-AI isn't switched on at the server yet. Carry on with the scheme check.") : L("GURU-AI tak dapat dihubungi sekarang. Teruskan dengan semakan skema.", "GURU-AI can't be reached right now. Carry on with the scheme check.")) + "</p>");
    if (!a.guruNoticeOk()) return a.guruNotice(() => aiKomen());
    const d2 = ($("#d2") ? $("#d2").value : st.d2).trim().slice(0, 1500); if (d2.length < 15) return;
    st.ai++; if ($("#aib")) $("#aib").disabled = true; out('<div class="bt typing" style="margin-top:10px"><i></i><i></i><i></i></div>');
    const part = item.ch.startsWith("t4-") ? item.ch.split("-")[1] : item.ch.replace("-", "");
    // the question and the draft only: how to comment (F-H-C-I, four parts, no full answer) is in the Worker's rules (KBAT COMMENTS),
    // so the message stays short and a long draft can no longer push those instructions past the Worker's length cap.
    // The first card the item builds on goes as where.anchor, so the comment starts from that card.
    const ask = "[KBAT] Soalan (" + item.marks + " markah): " + (item.konteks ? item.konteks + " " : "") + item.q + "\nDraf 2 saya: " + d2;
    const anchor = String((item.asas || [])[0] || "").split(":")[0];
    // what was sent and the reply shown are kept on this device for a parent (E2), as in the chat
    const log = (reply, src) => a.guruLog({ ch: item.ch, view: "kbat", card: anchor, src, q: ask, a: reply });
    const fail = (text) => { st.ai--; out('<p class="why">' + text + "</p>"); log(text, "app"); };   // a comment that did not come does not count
    try {
      const r = await fetch(a.guruEndpoint() + "/v1/chat?app=jejak", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ app: "jejak", part, lang: "ms", session: a.guruSession(), code: S.profile.guruCode || "", where: { view: "kbat", anchor }, messages: [{ role: "user", content: ask }] }) });
      if (r.status === 401) fail(L("Kod GURU-AI belum betul. Minta ibu atau ayah semak di Ibu bapa → GURU-AI.", "The GURU-AI code isn't right. Ask a parent to check it under Parents → GURU-AI."));
      else if (r.status === 429) fail(L("Terlalu banyak cubaan kod yang salah. Tunggu 10 minit.", "Too many wrong codes. Wait 10 minutes."));
      else {
        const j = await r.json();
        if (j.mode === "capped") fail(L("GURU-AI dah capai had hari ini. Teruskan dengan semakan skema.", "GURU-AI has reached today's limit. Carry on with the scheme check."));
        else if (!r.ok || !j.answer || !/^claude/.test(j.mode || "")) throw new Error(j.error || j.mode || r.status);
        else { out('<div class="why coachy" style="margin-top:10px">' + a.cface("phone") + "<span>" + esc(j.answer).replace(/\n/g, "<br>") + '<br><span class="small muted">' + L("GURU-AI boleh tersilap. Kamu yang putuskan apa yang mahu dibaiki.", "GURU-AI can be wrong. You decide what to change.") + "</span></span></div>"); log(j.answer, "ai"); }
      }
    } catch (e) { fail(L("GURU-AI tak dapat memberi komen sekarang. Teruskan dengan semakan skema.", "GURU-AI couldn't comment right now. Carry on with the scheme check.")); }
    if ($("#aib")) $("#aib").disabled = st.ai >= 2;
  }

  /* ---- 6 Skema: highlighted sample, self-check, marks ---- */
  function sSkema() {
    const m = st.points.map((p) => matchPoint(item, p)), got = new Set(m.filter((i) => i >= 0).concat(st.pick.map((p) => p.isi).filter((i) => i >= 0)));    shell('<div class="card">' + qHtml(true) + "</div>" +
      '<h3 class="kb-h">' + L("Contoh jawapan, dengan elemen skema", "Sample answer, with the scheme elements") + '</h3><div class="card kb-model">' + item.model.map(([e, x], i) => (i === 4 ? "<br><br>" : "") + '<span class="kb-seg kb-' + e + '">' + tag(e) + " " + esc(x) + "</span>").join(" ") +
      '<p class="kb-leg" style="margin-top:12px">' + ["F", "H", "C", "I"].map((e) => '<span class="kb-seg kb-' + e + '">' + tag(e) + " " + elName(e, item) + "</span>").join(" ") + "</p></div>" +
      coach("satu", L("Ini <b>satu</b> contoh, bukan satu-satunya jawapan. Pemeriksa mencari elemennya: isi yang menjawab soalan, huraian, contoh dan kesan. Isi lain yang munasabah tetap diterima.", "This is <b>one</b> sample, not the only answer. Examiners look for the elements: a point that answers the question, an explanation, an example and an effect. Other reasonable points are accepted.")) +
      '<details class="card kb-asas" style="margin-top:10px"><summary>' + L("Isi lain yang boleh diterima", "Other acceptable points") + "</summary><ul>" + item.isi.map((s, i) => "<li>" + (got.has(i) ? "✓ " : "") + "<b>" + esc(s.f) + "</b>: " + esc(s.h) + "</li>").join("") + "</ul></details>" +
      '<h3 class="kb-h">' + L("Jawapan kamu (Draf 2)", "Your answer (Draft 2)") + '</h3><div class="card"><p class="kb-pre">' + esc(st.d2) + "</p></div>" +
      '<h3 class="kb-h">' + L("Tanda elemen yang ada dalam jawapan kamu", "Tick the elements your answer has") + '</h3><p class="small muted" style="margin:0 0 6px">' + L("Satu markah setiap elemen, had " + item.marks + ". Bandingkan dengan contoh di atas dan tanda dengan jujur: elemen itu mesti menjawab soalan.","One mark per element, capped at " + item.marks + ". Tick honestly: the element has to answer the question.") + "</p>" +
      st.pick.map((p, i) => '<div class="card kb-tick"><b>' + L("Isi ", "Point ") + (i + 1) + ":</b> " + esc(p.f) + '<div class="kb-ticks">' + ["F", "H", "C", "I"].map((e) => '<label class="kb-ck kb-' + e + '"><input type="checkbox" data-t="' + e + '">' + tag(e) + " " + elName(e, item) + "</label>").join("") + "</div></div>").join("") +
      '<h3 class="kb-h">' + L("Bahagian mana paling banyak kamu baiki selepas Draf 1?", "Which part did you improve most after Draft 1?") + '</h3><div class="kb-pick" id="bk2">' + [["H", L("Huraian", "Explanation")], ["C", L("Contoh", "Example")], ["I", L("Kesan", "Effect")], ["S", L("Susunan ayat", "Sentence flow")]].map(([k, n]) => '<button class="c2' + (st.baiki === k ? " on" : "") + '" data-b="' + k + '">' + n + "</button>").join("") + "</div>",
      '<button class="btn wide" id="nx">' + L("Kira markah", "Total") + "</button>");
    $$("[data-b]").forEach((b) => b.addEventListener("click", () => { st.baiki = b.dataset.b; $$("[data-b]").forEach((x) => x.classList.toggle("on", x === b)); }));
    $("#nx").addEventListener("click", () => {
      const ticks = $$("input[data-t]:checked").map((x) => x.dataset.t), miss = ["H", "C", "I"].filter((e) => $$('input[data-t="' + e + '"]:not(:checked)').length);
      const marks = Math.max(0, Math.min(item.marks, ticks.length) - st.paid), K = store(), r = K[item.id] = K[item.id] || { best: 0, log: [] }, best = r.best || 0;
      if (st.first != null) { r.log = r.log.concat([{ date: a.today(), marks, d2: st.d2.slice(0, 1200), fixed: 1 }]).slice(-4); a.save(); return done(marks, 0, best, miss); }
      st.first = marks;
      const xp = marks > best ? a.JE.xpJawab(marks) - a.JE.xpJawab(best) : 0;
      r.best = Math.max(best, marks); r.log = r.log.concat([{ date: a.today(), marks, d1: st.d1.slice(0, 600), d2: st.d2.slice(0, 1200), paid: st.paid, baiki: st.baiki, miss }]).slice(-3);
      a.save(); a.ledger("kbat", xp, item.id); done(marks, xp, best, miss);
    });
  }
  function done(marks, xp, best, miss) {
    const good = marks >= item.marks * 0.75; if (good) { a.snd("ok"); a.fx.confetti(); }
    const fixed = st.first != null && st.fixN;
    a.view.innerHTML = '<div class="kb" style="max-width:640px;margin:0 auto"><div class="card result">' + a.cikgu(good ? "tepuk" : "bagus", "end-av") + (fixed ? '<span class="fixchip">✓ ' + L("Dibetulkan", "Put right") + "</span>" : "") + '<div class="big">' + marks + " / " + item.marks + "</div><p>" + (fixed ? L("Cubaan pertama: " + st.first + " / " + item.marks + ". Rekod dan XP ikut cubaan pertama.", "First try: " + st.first + " / " + item.marks + ". Records and XP follow the first try.") : xp ? "+" + xp + " XP" : L("Tiada XP baharu: belum melepasi markah terbaik (" + best + ").", "No new XP: not above your best (" + best + ").")) + (st.paid ? '<br><span class="small muted">' + L("Talian hayat: −" + st.paid + " markah", "Lifelines: −" + st.paid + " mark" + (st.paid > 1 ? "s" : "")) + "</span>" : "") + "</p></div>" +
      '<div class="why coachy kb-coach">' + a.cface(miss.length ? "fikir" : "bagus") + "<span>" + (miss.length ? L("Lain kali, beri perhatian kepada <b>" + miss.map((e) => EL[e].n[0]).join(", ") + "</b>. Itu yang membezakan jawapan sederhana dengan jawapan cemerlang.", "Next time, watch your <b>" + miss.map((e) => EL[e].n[1]).join(", ") + "</b>. That is what separates a fair answer from an excellent one.") : L("Semua elemen ada. Cuba soalan seterusnya dengan kurang hint.", "Every element is there. Try the next question with fewer hints.")) + "</span></div>" +
      '<h3 class="kb-h">' + L("Draf 1 dan Draf 2", "Draft 1 and Draft 2") + '</h3><div class="kb-cmp"><div class="card"><span class="chip">Draf 1</span><p class="kb-pre">' + esc(st.d1) + '</p></div><div class="card"><span class="chip">Draf 2</span><p class="kb-pre">' + esc(st.d2) + "</p></div></div>" +
      '<div class="stack" style="margin-top:16px">' + (marks < item.marks ? '<button class="btn ghost wide" id="fixd">' + L("Baiki Draf 2 sekali lagi", "Improve Draft 2 once more") + "</button>" : "") + '<button class="btn wide" id="more">' + L("Soalan KBAT lain", "Another KBAT question") + '</button><button class="btn ghost wide" id="fin">' + L("Selesai", "Done") + "</button></div></div>";
    window.scrollTo(0, 0);
    if ($("#fixd")) $("#fixd").addEventListener("click", () => { st.fixN = (st.fixN || 0) + 1; st.step = 4; paint(); window.scrollTo(0, 0); });
    $("#more").addEventListener("click", () => { if ((location.hash || "").slice(1) === "kbat") view(); else location.hash = "kbat"; });
    $("#fin").addEventListener("click", () => { if (from === "hari") { location.hash = "hari-ini"; a.route(); } else location.hash = "utama"; });
  }
  paint();
}

window.KBAT = { view, run, bonus, load, _t: { matchPoint, sentence, assemble, seen } };
})();
