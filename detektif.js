/* JEJAK · Detektif Sejarah: a pilot of one case in T4 Bab 1 (Kelompok 3 of the owner's brief of 8 Dec 2026).
 * One labelled illustration (it says it is an illustration), one clue and one question: "Apa bukti kamu?".
 *   1 Siasat    read the case, look at the labels A–D, decide which letter is genuine
 *   2 Bukti     "Apa bukti kamu?": pick one or two labels, open the one clue if needed, write the reason
 *   3 Semak     what was right, a model reasoning (decision, evidence, reason) and a self-check. Marks, XP and records follow
 *               the first try; "Baiki jawapan saya" lets the pupil put it right (kept as `fixed`, shown as "Dibetulkan")
 *   4 Kertas 2  the same reasoning as an exam answer: choose the scaffold the question asks for (JE.perancah), then F, H, C and I
 * The colours carry over: decision = F (point), reason = H (explanation), evidence = C (example).
 * Cases: content/detektif-t4.json. Facts and model sentences come from the textbook (pages given); the story is invented and says so.
 * Records: S.detektif[caseId] = { best, log, k2, rasa }, created on first use; a case in progress is a draft in S.drafts["detektif:" + id].
 * Nothing leaves the device. Loaded after kbat.js (its sentence joiner is reused) and before app.js, which exposes window.JEJAK.
 */
(function () {
"use strict";
const FILES = ["content/detektif-t4.json"];
let CASES = null, loading = null;
const load = () => loading || (loading = Promise.all(FILES.map((f) => fetch(f).then((r) => r.json()))).then((a) => { CASES = a.flatMap((x) => x.cases); return CASES; }).catch(() => { loading = null; CASES = null; return null; }));
load();

const A = () => window.JEJAK;
const L = (ms, en) => A().L(ms, en);
const esc = (s) => A().esc(s);
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const recs = () => A().S.detektif || {}; // read only: the field is created on the first saved try, not by looking
const store = () => { const S = A().S; S.detektif = S.detektif || {}; return S.detektif; };
const DK = (id) => "detektif:" + id;
const draftOf = (id) => (A().S.drafts || {})[DK(id)] || null;
const draftPut = (id, v) => { const S = A().S; S.drafts = S.drafts || {}; S.drafts[DK(id)] = Object.assign(v, { at: A().today() }); A().save(); };
const draftDrop = (id) => { const S = A().S; if (S.drafts && S.drafts[DK(id)]) { delete S.drafts[DK(id)]; A().save(); } };

const STEPS = [["Siasat", "Investigate"], ["Bukti", "Evidence"], ["Semak", "Check"], ["Kertas 2", "Paper 2"]];
const EL = { F: ["Fakta / isi", "Point"], H: ["Huraian", "Explanation"], C: ["Contoh", "Example"], I: ["Implikasi", "Implication"] };
const CER = { F: ["Keputusan", "Decision"], C: ["Bukti", "Evidence"], H: ["Alasan", "Reason"] };
const RK = { F: ["Isi sahaja", "Points only"], FHC: ["Isi, huraian, contoh", "Point, explanation, example"], FHCI: ["Isi, huraian, contoh, implikasi", "Point, explanation, example, implication"] };
const tag = (e) => '<b class="kb-t kb-' + e + '">' + e + "</b>";
const tags = (el) => el.split("").map(tag).join("");
const seg = (e, html, name) => '<span class="kb-seg kb-' + e + '">' + (name ? '<b class="dt-cer">' + name + ":</b> " : tag(e) + " ") + html + "</span>";
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>';
const fixchip = () => '<span class="fixchip">✓ ' + L("Dibetulkan", "Put right") + "</span>";
const hlm = (p) => '<span class="small muted">(' + L("hlm. ", "p. ") + p + ")</span>";
const role = (cs, id) => (cs.labels.find((x) => x.id === id) || {}).role;
const label = (cs, id) => cs.labels.find((x) => x.id === id);

/* marks of one try: the right decision (1); with it, evidence that decides or supports it (1); the pupil's own tick that the reason says why (1) */
function score(cs, claim, bukti, tick) {
  const c = cs.dakwaan.opts[claim] && cs.dakwaan.opts[claim].ok ? 1 : 0;
  const e = c && (bukti || []).some((id) => ["kunci", "sokong"].includes(role(cs, id))) ? 1 : 0;
  const r = c && tick ? 1 : 0;
  return { c, e, r, total: c + e + r };
}

/* =====================================================================
   the case list  (#detektif)
   ===================================================================== */
async function view() {
  const a = A(); if (!a) return;
  if (!CASES) { a.view.innerHTML = '<p class="muted">' + L("Memuatkan…", "Loading…") + "</p>"; await load(); if (!CASES) { a.view.innerHTML = '<div class="card"><b>' + L("Kes detektif tidak dapat dimuatkan.", "The detective cases failed to load.") + "</b></div>"; return; } if ((location.hash || "").slice(1) !== "detektif") return; }
  const R = recs();
  a.view.innerHTML = '<div class="home">' + a.moodHead(L("Detektif Sejarah", "History Detective"), L("Siasat, pilih bukti, terangkan sebabnya", "Investigate, pick the evidence, explain why"), "m-jawab") +
    CASES.map((cs) => { const p = a.PACKS[cs.ch], r = R[cs.id], d = draftOf(cs.id);
      return '<div class="card dt-cover"><div class="dt-thumb"><img src="' + esc(cs.img) + '" alt="" width="800" height="560"></div><span class="small muted">T' + p.chapter.form + " Bab " + p.chapter.no + " · " + esc(p.chapter.title) + " · ~" + cs.min + " min</span><h2>" + L("Kes ", "Case ") + cs.no + " · " + esc(cs.title) + "</h2>" +
        '<p class="small muted" style="margin:0 0 10px">' + ([r ? L("Terbaik ", "Best ") + r.best + "/3" + (r.k2 ? L(" · jawapan Kertas 2 siap", " · Paper 2 answer done") : "") : "", d ? L("Kes ini belum selesai. Semua yang kamu buat masih ada.", "This case isn't finished. Everything you did is still there.") : ""].filter(Boolean).join("<br>") || L("Belum dicuba", "Not tried yet")) + "</p>" +
        '<button class="btn wide" data-dt="' + cs.id + '">' + (d ? L("Sambung kes", "Continue the case") : r ? L("Buka semula", "Open again") : L("Buka fail kes", "Open the case file")) + "</button></div>"; }).join("") +
    '<div class="card kb-how" style="margin-top:12px"><b>' + L("Cara bermain", "How it works") + '</b><ol class="kb-flow">' + STEPS.map((s) => "<li>" + L(s[0], s[1]) + "</li>").join("") + '</ol><p class="small muted" style="margin:8px 0 0">' +
    L("Lihat ilustrasi, pilih bukti dan terangkan sebabnya. Di hujung, alasan kamu dijadikan jawapan Kertas 2. Ini rintis: satu kes dahulu. Selepas mencuba, beritahu ibu atau ayah sama ada ia membantu.", "Look at the illustration, pick the evidence and explain why. At the end your reasoning becomes a Paper 2 answer. This is a pilot: one case for now. Afterwards, tell your parent whether it helped.") + "</p></div></div>";
  $$("[data-dt]").forEach((b) => b.addEventListener("click", () => { a.snd("tap"); run(b.dataset.dt); }));
}

/* the row on the Jawab screen: the chapter's own case, otherwise the pilot case (one case for now, so it is easy to find) */
function mission(ch) {
  const cs = CASES && (CASES.find((c) => c.ch === ch) || CASES[0]), r = cs && recs()[cs.id], p = cs && A().PACKS[cs.ch];
  return '<a class="mission" href="#detektif"><span class="ms-ic t-b">' + ICON + '</span><span class="ms-t"><span class="small">' + L("Detektif Sejarah · rintis", "History Detective · pilot") + (p && cs.ch !== ch ? " · T" + p.chapter.form + " Bab " + p.chapter.no : "") + "</span><b>" +
    (cs ? L("Kes ", "Case ") + cs.no + " · " + esc(cs.title) : L("Apa bukti kamu?", "What is your evidence?")) + '</b></span><span class="ms-go">' + (r ? L("Lagi", "Again") : L("Mula", "Start")) + "</span></a>";
}

/* one optional suggestion for Hari Ini: an untried case once its card is learned */
function bonus() {
  const a = A(); if (!a || !CASES) return [];
  const R = recs(), cs = CASES.find((c) => !R[c.id] && a.learned(c.card));
  return cs ? [{ id: cs.id, title: L("Detektif · Kes ", "Detective · Case ") + cs.no, sub: L("“" + cs.title + "”: apa bukti kamu?", "“" + cs.title + "”: what is your evidence?"), min: cs.min }] : [];
}

/* =====================================================================
   the case
   ===================================================================== */
function run(id, from) {
  const a = A(), cs = CASES && CASES.find((x) => x.id === id); if (!cs) return;
  const t = a.tier(), d0 = draftOf(id) || {}, K2 = cs.kertas2;
  const st = { step: d0.step || 0, claim: d0.claim != null ? d0.claim : null, bukti: (d0.bukti || []).slice(), alasan: d0.alasan || "", clue: !!d0.clue, look: null,
    sent: !!d0.sent, saved: d0.saved || null, fixing: !!d0.fixing, tick: false, sec: d0.sec || 0, t0: Date.now(), k2: Object.assign({ rk: [], f: "", h: "", c: "", i: "", para: "", phase: "build" }, d0.k2 || {}) };
  if (st.sent && !st.saved && st.step < 2) st.step = 2; // a sent report is waiting for its marks: never back to editing as a first try
  const keep = () => { // a case only opened and left is not a draft
    if (st.claim == null && !st.bukti.length && !st.alasan.trim() && !st.clue && !st.sent && !st.saved) return draftDrop(id);
    draftPut(id, { step: st.step, claim: st.claim, bukti: st.bukti.slice(), alasan: st.alasan, clue: st.clue, sent: st.sent, saved: st.saved, fixing: st.fixing, sec: st.sec, k2: Object.assign({}, st.k2) });
  };
  const exit = () => { if (from === "hari") { location.hash = "hari-ini"; a.route(); } else if (from === "jawab") location.hash = "jawab"; else if ((location.hash || "").slice(1) === "detektif") view(); else location.hash = "detektif"; };
  const shell = (body, cta) => {
    a.view.innerHTML = '<div class="kb dt" style="max-width:680px;margin:0 auto">' + a.head(L("Detektif · Kes ", "Detective · Case ") + cs.no, L("Langkah ", "Step ") + (st.step + 1) + "/4 · " + L(STEPS[st.step][0], STEPS[st.step][1])) +
      '<div class="steps">' + STEPS.map((_, i) => '<i class="' + (i <= st.step ? "on" : "") + '"></i>').join("") + "</div>" + body + (cta ? '<div class="cta">' + cta + "</div>" : "") + "</div>";
    a.bindBack(() => { if (st.step === 1) { st.step = 0; keep(); paint(); } else { keep(); exit(); } });
    window.scrollTo(0, 0);
  };
  const coach = (pose, html) => '<div class="why coachy kb-coach">' + a.cface(pose) + "<span>" + html + "</span></div>";
  const claimTxt = () => (st.claim != null ? esc(cs.dakwaan.opts[st.claim].t) : "");

  /* the illustration with its labels; mode "look" (inspect), "pick" (evidence) or "show" (after marking) */
  const fig = (mode) => '<figure class="dt-fig"><div class="dt-pic"><img src="' + esc(cs.img) + '" alt="' + esc(cs.alt) + '" width="800" height="560">' +
    cs.labels.map((lb) => !lb.at ? "" : '<button class="dt-pin' + pinCls(lb, mode) + '" style="left:' + lb.at[0] + "%;top:" + lb.at[1] + '%" data-pin="' + lb.id + '" aria-label="' + esc(L("Label ", "Label ") + lb.id + ": " + lb.t + ", " + lb.on) + '"' + (mode === "pick" ? ' aria-pressed="' + st.bukti.includes(lb.id) + '"' : "") + ">" + lb.id + "</button>").join("") +
    '</div><figcaption class="small muted">' + L("Ilustrasi kes rekaan untuk latihan, bukan gambar sebenar. ", "An illustration of an invented case, not a real picture. ") + esc(cs.sumber.replace(/^Kes rekaan untuk latihan\.\s*/, "")) + "</figcaption></figure>";
  const pinCls = (lb, mode) => mode === "show" ? (["kunci", "sokong"].includes(lb.role) ? " ok" : " dim") + (st.bukti.includes(lb.id) ? " on" : "") : mode === "pick" ? (st.bukti.includes(lb.id) ? " on" : "") : st.look === lb.id ? " on" : "";
  const legend = (mode) => '<div class="dt-legend">' + cs.labels.map((lb) => '<button class="dt-lg' + (mode === "pick" ? (st.bukti.includes(lb.id) ? " on" : "") : st.look === lb.id ? " on" : "") + '" data-pin="' + lb.id + '"' + (mode === "pick" ? ' aria-pressed="' + st.bukti.includes(lb.id) + '"' : "") + '><b class="dt-k">' + lb.id + "</b><span>" + esc(lb.t) + ' <span class="muted">· ' + esc(lb.on) + "</span></span></button>").join("") + "</div>";

  const paint = () => [sSiasat, sBukti, sSemak, sKertas][st.step]();

  /* ---- 1 Siasat: the case, the labelled illustration, the decision ---- */
  function sSiasat() {
    shell((st.fixing ? '<p class="small draftnote">' + L("Baiki jawapan kamu. Markah cubaan pertama kekal sebagai rekod.", "Improve your answer. The first-try mark stays on record.") + "</p>" : "") +
      '<div class="card dt-story"><span class="chip">T4 Bab 1 · ' + L("Kes ", "Case ") + cs.no + '</span><h2 class="dt-title">' + esc(cs.title) + "</h2>" + cs.cerita.map((p, i) => "<p>" + (i ? esc(p) : "<b>" + esc(p) + "</b>") + "</p>").join("") + "</div>" +
      fig("look") + legend("look") +
      (t < 2 ? '<p class="small muted" style="margin:6px 2px 0">' + L("Ketik label untuk melihat di mana ia pada ilustrasi.", "Tap a label to see where it is in the illustration.") + "</p>" : "") +
      '<h3 class="kb-h">' + esc(cs.dakwaan.q) + '</h3><div class="opts dt-claim">' + cs.dakwaan.opts.map((o, i) => '<button class="opt' + (st.claim === i ? " on" : "") + '" data-c="' + i + '" aria-pressed="' + (st.claim === i) + '">' + esc(o.t) + "</button>").join("") + "</div>",
      '<button class="btn wide" id="nx"' + (st.claim == null ? " disabled" : "") + ">" + L("Seterusnya: Apa bukti kamu?", "Next: what is your evidence?") + "</button>");
    $$("[data-pin]").forEach((b) => b.addEventListener("click", () => { st.look = st.look === b.dataset.pin ? null : b.dataset.pin; a.snd("tap"); $$("[data-pin]").forEach((x) => x.classList.toggle("on", x.dataset.pin === st.look)); }));
    $$("[data-c]").forEach((b) => b.addEventListener("click", () => { st.claim = +b.dataset.c; a.snd("tap"); keep(); $$("[data-c]").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); $("#nx").disabled = false; }));
    $("#nx").addEventListener("click", () => { if (st.claim == null) return; st.step = 1; keep(); paint(); });
  }

  /* ---- 2 Bukti: "Apa bukti kamu?" ---- */
  function sBukti() {
    const ot = (cs.dakwaan.opts[st.claim] || {}).t || "", ct = /\bsah\b/.test(ot) ? ot[0].toLowerCase() + ot.slice(1) : ot + " sah"; // "Surat 1 sah", "kedua-duanya sah"
    const clueHtml = () => st.clue ? '<div class="card dt-clue open"><b>🔍 ' + L("Petunjuk", "Clue") + "</b><p>" + esc(cs.petunjuk.t) + " " + hlm(cs.petunjuk.page) + "</p></div>" : '<div class="card dt-clue"><button class="skb" id="clue">🔍 ' + L("Buka petunjuk (ada satu sahaja)", "Open the clue (there is only one)") + "</button></div>";
    shell('<div class="card"><p class="kb-q">' + L("Keputusan kamu: ", "Your decision: ") + "<b>" + claimTxt() + '</b></p><p class="dt-ask">' + L("Apa bukti kamu?", "What is your evidence?") + "</p></div>" +
      fig("pick") + '<p class="small muted" style="margin:8px 2px 4px">' + L("Ketik 1 atau 2 label sebagai bukti.", "Tap 1 or 2 labels as evidence.") + "</p>" + legend("pick") +
      '<div id="cluebox">' + clueHtml() + "</div>" +
      '<h3 class="kb-h"><label for="al">' + L("Terangkan: mengapa bukti itu menunjukkan surat itu sah?", "Explain: why does that evidence show the letter is genuine?") + "</label></h3>" +
      '<textarea id="al" rows="3" placeholder="' + (t === 0 ? esc(L("Saya yakin " + ct + " kerana …", "I am sure because …")) : "") + '">' + esc(st.alasan) + "</textarea>" +
      '<p class="small muted" style="margin:6px 2px 0">' + L("Satu atau dua ayat. Boleh guna mikrofon pada papan kekunci.", "One or two sentences. The keyboard microphone works too.") + "</p>",
      '<button class="btn wide" id="nx">' + L("Hantar laporan detektif", "Send the detective report") + "</button>");
    const sync = () => $$("[data-pin]").forEach((x) => { const on = st.bukti.includes(x.dataset.pin); x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    $$("[data-pin]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.pin, at = st.bukti.indexOf(k);
      if (at >= 0) st.bukti.splice(at, 1); else { if (st.bukti.length >= 2) st.bukti.shift(); st.bukti.push(k); }
      a.snd("tap"); sync(); keep();
    }));
    const bindClue = () => { if ($("#clue")) $("#clue").addEventListener("click", () => { st.clue = true; a.snd("tap"); keep(); $("#cluebox").innerHTML = clueHtml(); }); };
    bindClue();
    $("#al").addEventListener("input", () => { st.alasan = $("#al").value; keep(); });
    $("#nx").addEventListener("click", () => {
      st.alasan = $("#al").value.trim();
      if (!st.bukti.length) { a.fx.shake($(".dt-legend")); a.toast(L("Pilih sekurang-kurangnya satu label sebagai bukti.", "Pick at least one label as evidence.")); return; }
      if (st.alasan.length < 6) { a.fx.shake($("#al")); a.toast(L("Tulis satu ayat alasan. Teka pun boleh.", "Write one sentence of reasoning. A guess is fine.")); return; }
      st.sec += Math.round((Date.now() - st.t0) / 1000); st.t0 = Date.now();
      st.sent = true; st.step = 2; keep(); a.snd("tap"); paint();
    });
  }

  /* ---- 3 Semak: feedback, a model reasoning, the self-check; then marks ---- */
  function sSemak() {
    const o = cs.dakwaan.opts[st.claim] || {}, sc = score(cs, st.claim, st.bukti, false), keyIds = cs.labels.filter((x) => ["kunci", "sokong"].includes(x.role)).map((x) => x.id);
    const hits = cs.kw.filter((k) => fold(st.alasan).includes(fold(k)));
    const fb = '<div class="card dt-fb">' +
      '<div class="dt-row ' + (sc.c ? "ok" : "no") + '"><span class="dt-mk">' + (sc.c ? "✓" : "✗") + "</span><span><b>" + L(CER.F[0], CER.F[1]) + ":</b> " + claimTxt() + '<br><span class="small">' + esc(o.ok ? o.why : o.why + " ") + (o.ok ? "" : L("Surat yang sah: ", "The genuine letter: ") + esc(cs.dakwaan.opts.find((x) => x.ok).t) + ".") + "</span></span></div>" +
      '<div class="dt-row ' + (sc.e ? "ok" : "no") + '"><span class="dt-mk">' + (sc.e ? "✓" : "✗") + "</span><span><b>" + L(CER.C[0], CER.C[1]) + ":</b> " + st.bukti.map((k) => '<b class="dt-k sm">' + k + "</b> " + esc(label(cs, k).t)).join(", ") +
        st.bukti.map((k) => '<br><span class="small"><b>' + k + ":</b> " + esc(label(cs, k).why) + (label(cs, k).page ? " " + hlm(label(cs, k).page) : "") + "</span>").join("") +
        (sc.e ? "" : '<br><span class="small"><b>' + L("Bukti yang membezakan: ", "The evidence that decides: ") + "</b>" + keyIds.map((k) => k + " (" + esc(label(cs, k).t.toLowerCase()) + ")").join(L(" dan ", " and ")) + ".</span>") + "</span></div></div>";
    const model = '<h3 class="kb-h">' + L("Contoh alasan detektif", "A model detective reasoning") + '</h3><div class="card kb-model">' + cs.contoh.map(([e, x]) => seg(e, esc(x), L(CER[e][0], CER[e][1]))).join(" ") +
      '<p class="small muted" style="margin:10px 0 0">' + L("Ayat alasan daripada buku teks, hlm. 7. Perkataan “titah” (A) ada pada kedua-dua surat, jadi ia tidak membezakan surat yang sah daripada yang palsu.", "The reason sentence is from the textbook, p. 7. The word “titah” (A) is on both letters, so it does not tell the genuine letter from the fake.") + "</p></div>";
    const mine = '<h3 class="kb-h">' + L("Alasan kamu", "Your reason") + '</h3><div class="card"><p class="kb-pre">' + esc(st.alasan) + "</p>" + (hits.length && t < 2 ? '<p class="small muted" style="margin:8px 0 0">' + L("Kata kunci dalam alasan kamu: ", "Key words in your reason: ") + hits.map((h) => "<b>" + esc(h) + "</b>").join(", ") + "</p>" : "") + "</div>";
    const tahu = '<details class="card dt-tahu"><summary>' + L("Tahukah kamu?", "Did you know?") + "</summary>" + cs.tahukah.map((x) => "<p>" + esc(x.t) + " " + hlm(x.page) + "</p>").join("") + "</details>";
    if (st.saved) { // marks are in: show them and the ways on
      const sv = st.saved, R = recs()[cs.id] || {}, first = (R.log || []).find((x) => !x.fixed), firstM = first ? first.marks : sv.marks;
      shell((sv.fixed ? "" : coach(sv.marks === 3 ? "tepuk" : "bagus", sv.marks === 3 ? L("Laporan lengkap: keputusan, bukti dan alasan.", "A complete report: decision, evidence and reason.") : L("Baca contoh alasan, kemudian baiki jawapan kamu jika mahu.", "Read the model reasoning, then improve your answer if you like."))) +
        '<div class="card result dt-res">' + (sv.fixed ? fixchip() : "") + '<div class="big">' + sv.marks + " / 3</div><p>" + (sv.fixed ? L("Cubaan pertama: " + firstM + " / 3. Rekod dan XP ikut cubaan pertama.", "First try: " + firstM + " / 3. Records and XP follow the first try.") : sv.xp ? "+" + sv.xp + " XP" : L("Tiada XP baharu: belum melepasi markah terbaik.", "No new XP: not above your best.")) + "</p></div>" +
        '<div class="stack dt-next"><button class="btn wide" id="k2">' + L("Seterusnya: jadikan jawapan Kertas 2", "Next: turn it into a Paper 2 answer") + "</button>" + (sv.marks < 3 ? '<button class="btn ghost wide" id="fix">' + L("Baiki jawapan saya", "Improve my answer") + "</button>" : "") + '<button class="btn ghost wide" id="fin">' + (R.k2 ? L("Selesai", "Done") : L("Sambung Kertas 2 kemudian", "Paper 2 later")) + "</button></div>" + fb + model + tahu, "");
      if ($("#fix")) $("#fix").addEventListener("click", () => { st.fixing = true; st.sent = false; st.saved = null; st.step = 0; st.t0 = Date.now(); keep(); paint(); });
      $("#k2").addEventListener("click", () => { st.step = 3; keep(); paint(); });
      $("#fin").addEventListener("click", () => { if (R.k2) draftDrop(id); else keep(); exit(); }); // without a Kertas 2 answer yet, the case stays open for another day
      return;
    }
    shell(coach(sc.c && sc.e ? "bagus" : "fikir", sc.c && sc.e ? L("Keputusan dan bukti kamu tepat. Sekarang semak alasan kamu.", "Your decision and evidence are right. Now check your reason.") : L("Ada yang belum tepat. Baca sebabnya; kamu boleh membaiki selepas markah disimpan.", "Something isn't right yet. Read why; you can improve it after the marks are saved.")) +
      fb + fig("show") + model + mine +
      '<label class="dt-tick"><input type="checkbox" id="tick"' + (sc.c ? "" : " disabled") + "><span>" + L("Alasan saya menerangkan <b>mengapa</b> bukti itu penting: cap mohor mengesahkan arahan sultan.", "My reason explains <b>why</b> the evidence matters: the cap mohor confirms the sultan's order.") + (sc.c ? "" : '<br><span class="small muted">' + L("Alasan dikira apabila keputusannya tepat.", "The reason counts when the decision is right.") + "</span>") + "</span></label>" + tahu,
      '<button class="btn wide" id="sv">' + (st.fixing ? L("Simpan jawapan yang dibaiki", "Save the improved answer") : L("Simpan markah", "Save the marks")) + "</button>");
    $("#sv").addEventListener("click", () => {
      const s = score(cs, st.claim, st.bukti, $("#tick").checked), R = store(), r = R[cs.id] = R[cs.id] || { best: 0, log: [] }, best = r.best || 0;
      const rec = { date: a.today(), marks: s.total, claim: st.claim, bukti: st.bukti.slice(), alasan: st.alasan.slice(0, 600) };
      if (st.fixing) { rec.fixed = 1; r.log = r.log.concat([rec]).slice(-5); a.save(); st.saved = { marks: s.total, fixed: 1 }; st.fixing = false; }
      else {
        const xp = s.total > best ? a.JE.xpJawab(s.total) - a.JE.xpJawab(best) : 0;
        Object.assign(rec, { parts: [s.c, s.e, s.r], clue: st.clue ? 1 : 0, sec: st.sec });
        r.best = Math.max(best, s.total); r.log = r.log.concat([rec]).slice(-5); a.save(); a.ledger("detektif", xp, cs.id);
        st.saved = { marks: s.total, xp };
      }
      if (s.total === 3) { a.snd("ok"); a.fx.confetti(); } else a.snd("tap");
      keep(); paint();
    });
  }

  /* ---- 4 Kertas 2: pick the scaffold the question asks for, build F-H-C-I, compare with a model ---- */
  function sKertas() {
    const need = a.JE.perancah(K2.q), k = st.k2, right = k.rk.includes(need.el), [bc, bm, bj] = K2.banding.ref.split(":"), bq = (((a.CARDS[bc] || {}).applyItems || []).find((x) => x.id === bm) || { parts: [] }).parts[+bj];
    const qCard = '<div class="card"><span class="chip">' + L("Soalan latihan gaya Kertas 2 · ", "Paper 2 style practice question · ") + K2.marks + L(" markah", " marks") + '</span><p class="kb-q" style="margin-top:8px"><b>' + esc(K2.q) + "</b></p></div>";
    const bridge = coach("tunjuk", L("Detektif menulis laporan, calon SPM menulis jawapan. Rangkanya serupa, warnanya pun sama: ", "A detective writes a report, an SPM candidate writes an answer. The frame is the same, and so are the colours: ") +
      '<span class="dt-map">' + seg("F", L("Keputusan → Fakta / isi", "Decision → Point")) + " " + seg("H", L("Alasan → Huraian", "Reason → Explanation")) + " " + seg("C", L("Bukti → Contoh", "Evidence → Example")) + "</span>");
    const pick = '<h3 class="kb-h">' + L("Rangka mana yang soalan ini minta?", "Which frame does this question ask for?") + '</h3><div class="opts dt-rk">' + ["F", "FHC", "FHCI"].map((el) => { const no = k.rk.includes(el) && el !== need.el, ok = right && el === need.el;
      return '<button class="opt' + (ok ? " ok" : no ? " no" : "") + '" data-rk="' + el + '"' + (right || no ? " disabled" : "") + '><span class="dt-tags">' + tags(el) + "</span> " + L(RK[el][0], RK[el][1]) + "</button>"; }).join("") + "</div>";
    if (!right) {
      shell(bridge + qCard + pick + (k.rk.length ? coach("fikir", L("Belum tepat. Baca soalan sekali lagi: adakah ia minta fakta sahaja, penerangan, atau pandangan kamu sendiri?", "Not quite. Read the question again: does it ask for facts only, an explanation, or your own view?")) : ""), "");
      $$("[data-rk]").forEach((b) => b.addEventListener("click", () => { k.rk.push(b.dataset.rk); a.snd(b.dataset.rk === need.el ? "ok" : "no"); keep(); paint(); }));
      return;
    }
    const why = (k.rk.length > 1 ? fixchip() + " " : "") + L("Betul. Kata kunci “" + esc(need.cue) + "”: soalan ini minta pandangan kamu, jadi selepas isi, huraian dan contoh, tambah <b>Implikasi</b>, iaitu kesannya.", "Right. The cue “" + esc(need.cue) + "”: the question asks for your view, so after the point, explanation and example, add an <b>Implication</b>, the effect.") +
      (bq ? '<span class="dt-vs">' + L("Bandingkan soalan Jawab kad ini: ", "Compare this card's Jawab question: ") + "“" + esc(bq.q.replace(/^\([a-z]\)\s*/, "")) + "” (" + bq.m + L(" markah", " marks") + ") " + tags(a.JE.perancah(bq.q).el) + " " + L("minta isi sahaja, contohnya: ", "asks for points only, for example: ") + K2.banding.contoh.map(esc).join(", ") + ".</span>" : "");
    if (k.phase === "para") {
      const seen = (window.KBAT && window.KBAT._t.seen) || (() => ({}));
      const chips = (txt) => { const s = seen(txt); return ["F", "H", "C", "I"].map((e) => '<span class="kb-seg kb-' + e + (s[e] ? "" : " off") + '">' + tag(e) + " " + L(EL[e][0], EL[e][1]) + (s[e] ? " ✓" : "") + "</span>").join(" "); };
      shell(qCard + '<h3 class="kb-h"><label for="pg">' + L("Perenggan kamu", "Your paragraph") + '</label></h3><textarea id="pg" rows="7">' + esc(k.para) + '</textarea><p class="kb-leg" id="segs">' + chips(k.para) + "</p>" +
        '<h3 class="kb-h">' + L("Satu contoh jawapan", "One sample answer") + '</h3><div class="card kb-model">' + K2.model.map(([e, x]) => seg(e, esc(x))).join(" ") +
        '<p class="small muted" style="margin:10px 0 0">' + L("Ayat F, H dan C daripada buku teks hlm. 7; I menggunakan Fasal 4 Hukum Kanun Melaka (hlm. 10). Ini satu contoh, bukan satu-satunya jawapan: isi lain yang munasabah tetap diterima.", "F, H and C are textbook sentences from p. 7; I uses Clause 4 of the Hukum Kanun Melaka (p. 10). This is one sample, not the only answer: other sensible points are accepted.") + "</p></div>",
        '<button class="btn wide" id="nx">' + L("Selesai kes", "Close the case") + "</button>");
      $("#pg").addEventListener("input", () => { k.para = $("#pg").value; $("#segs").innerHTML = chips(k.para); keep(); });
      $("#nx").addEventListener("click", () => {
        k.para = $("#pg").value.trim(); const R = store(), r = R[cs.id] = R[cs.id] || { best: 0, log: [] };
        r.k2 = { date: a.today(), rk: k.rk.slice(), text: k.para.slice(0, 1200) }; a.save(); draftDrop(id); done();
      });
      return;
    }
    const mula = (e) => t === 0 ? K2.mula[e.toLowerCase()] : "";
    shell(qCard + pick + coach("bagus", why) +
      '<details class="card dt-rep"><summary>' + L("Laporan detektif kamu (boleh guna semula)", "Your detective report (reuse it)") + "</summary><p>" + seg("F", claimTxt(), L(CER.F[0], CER.F[1])) + " " + seg("C", st.bukti.map((b) => esc(label(cs, b).t)).join(", "), L(CER.C[0], CER.C[1])) + " " + seg("H", esc(st.alasan), L(CER.H[0], CER.H[1])) + "</p></details>" +
      '<div class="card kb-build">' + ["F", "H", "C", "I"].map((E) => { const e = E.toLowerCase();
        return '<div class="kb-row">' + tag(E) + '<label for="b' + e + '">' + L(EL[E][0], EL[E][1]) + "</label></div>" + (t < 2 ? '<p class="kb-ask">' + esc(K2.tanya[e]) + "</p>" : '<details class="kb-ask"><summary>' + L("Soalan panduan", "Guiding question") + "</summary>" + esc(K2.tanya[e]) + "</details>") +
          '<textarea id="b' + e + '" data-e="' + e + '" rows="2" placeholder="' + esc(mula(E)) + '">' + esc(k[e]) + "</textarea>"; }).join("") + "</div>",
      '<button class="btn wide" id="nx">' + L("Cantum jadi perenggan", "Join into a paragraph") + "</button>");
    $$("textarea[data-e]").forEach((x) => x.addEventListener("input", () => { k[x.dataset.e] = x.value; keep(); }));
    $("#nx").addEventListener("click", () => {
      if (!["f", "h", "c", "i"].some((e) => k[e].trim())) { a.toast(L("Isi sekurang-kurangnya satu kotak.", "Fill in at least one box.")); return; }
      const join = (window.KBAT && window.KBAT._t.sentence) || ((e, s) => String(s || "").trim());
      k.para = ["F", "H", "C", "I"].map((E) => join(E, k[E.toLowerCase()])).filter(Boolean).join(" ");
      k.phase = "para"; keep(); paint();
    });
  }

  /* ---- the end: first-try marks, and how the case felt (for the pilot) ---- */
  function done() {
    const r = recs()[cs.id] || {}, first = (r.log || []).find((x) => !x.fixed), fixed = (r.log || []).some((x) => x.fixed);
    a.snd("ok");
    a.view.innerHTML = '<div class="kb dt" style="max-width:640px;margin:0 auto"><div class="card result">' + a.cikgu("tepuk", "end-av") + (fixed ? fixchip() : "") + "<h2>" + L("Kes selesai", "Case closed") + '</h2><div class="big">' + (first ? first.marks : r.best || 0) + ' / 3</div><p class="small muted">' + L("Markah cubaan pertama. Jawapan Kertas 2 kamu disimpan untuk dibaca bersama ibu atau ayah.", "First-try marks. Your Paper 2 answer is kept to read with your parent.") + "</p></div>" +
      '<h3 class="kb-h">' + L("Macam mana kes ini?", "How was this case?") + '</h3><div class="kb-pick dt-rate">' + [["seronok", "😀 Seronok", "😀 Fun"], ["biasa", "🙂 Biasa", "🙂 Okay"], ["susah", "😓 Susah", "😓 Hard"]].map(([v, m, e]) => '<button class="c2' + (r.rasa && r.rasa.v === v ? " on" : "") + '" data-rate="' + v + '">' + L(m, e) + "</button>").join("") + "</div>" +
      '<div class="stack" style="margin-top:16px"><button class="btn wide" id="fin">' + L("Selesai", "Done") + "</button></div></div>";
    window.scrollTo(0, 0);
    $$("[data-rate]").forEach((b) => b.addEventListener("click", () => { const R = store(); R[cs.id].rasa = { date: a.today(), v: b.dataset.rate }; a.save(); a.snd("tap"); $$("[data-rate]").forEach((x) => x.classList.toggle("on", x === b)); }));
    $("#fin").addEventListener("click", exit);
  }
  paint();
}

/* =====================================================================
   the parent view: what the pilot shows (Uji dengan satu kelas sebelum memperluaskan ke semua bab)
   ===================================================================== */
function parentHtml() {
  const a = A(), R = recs(), ids = Object.keys(R), q = (s) => "“" + esc(s) + "”";
  const rows = ids.map((id) => {
    const r = R[id], cs = CASES && CASES.find((c) => c.id === id), log = r.log || [], first = log.find((x) => !x.fixed), fix = log.filter((x) => x.fixed).slice(-1)[0];
    const lb = (k) => { const x = cs && cs.labels.find((y) => y.id === k); return k + (x ? " " + esc(x.t) : ""); }, opt = (i) => (cs && cs.dakwaan.opts[i] ? esc(cs.dakwaan.opts[i].t) : "–");
    const mark = (v) => (v ? "✓" : "✗"), rasa = { seronok: L("Seronok", "Fun"), biasa: L("Biasa", "Okay"), susah: L("Susah", "Hard") };
    return '<div class="card dt-par"><b>' + (cs ? L("Kes ", "Case ") + cs.no + " · " + esc(cs.title) : esc(id)) + "</b>" +
      (first ? '<p class="small">' + esc(first.date) + (first.sec ? " · " + Math.max(1, Math.round(first.sec / 60)) + " min" : "") + " · " + L("cubaan pertama ", "first try ") + "<b>" + first.marks + "/3</b> (" + L("keputusan ", "decision ") + mark(first.parts && first.parts[0]) + ", " + L("bukti ", "evidence ") + mark(first.parts && first.parts[1]) + ", " + L("alasan ", "reason ") + mark(first.parts && first.parts[2]) + ")" + (first.clue ? L(" · petunjuk dibuka", " · clue opened") : L(" · tanpa petunjuk", " · no clue")) + "</p>" +
        '<p class="small">' + L("Keputusan: ", "Decision: ") + opt(first.claim) + " · " + L("bukti: ", "evidence: ") + (first.bukti || []).map(lb).join(", ") + "<br>" + L("Alasan: ", "Reason: ") + q(first.alasan || "") + "</p>" : "") +
      (fix ? '<p class="small">' + fixchip() + " " + fix.marks + "/3 · " + L("keputusan: ", "decision: ") + opt(fix.claim) + " · " + L("bukti: ", "evidence: ") + (fix.bukti || []).map(lb).join(", ") + "<br>" + L("Alasan baharu: ", "New reason: ") + q(fix.alasan || "") + "</p>" : "") +
      (r.k2 ? '<p class="small">' + L("Rangka Kertas 2 dipilih: ", "Paper 2 frame chosen: ") + r.k2.rk.map((x) => x.split("").join("·")).join(" → ") + (r.k2.rk.length > 1 ? L(" (betul pada cubaan ke-" + r.k2.rk.length + ")", " (right on try " + r.k2.rk.length + ")") : L(" (betul terus)", " (right first time)")) + '</p><details><summary class="small">' + L("Perenggan Kertas 2 dia", "The Paper 2 paragraph") + '</summary><p class="kb-pre small">' + esc(r.k2.text || "") + "</p></details>" : '<p class="small muted">' + L("Jawapan Kertas 2 belum dibuat.", "No Paper 2 answer yet.") + "</p>") +
      (r.rasa ? '<p class="small">' + L("Pendapat dia: ", "The pupil's view: ") + "<b>" + (rasa[r.rasa.v] || esc(r.rasa.v)) + "</b></p>" : "") +
      '<p class="small muted" style="margin-bottom:0">' + L("Untuk berbual: “Bagaimana kamu tahu surat mana yang sah? Kalau kamu Syahbandar, apa yang kamu buat dengan surat yang satu lagi?”", "To talk about: “How did you know which letter was genuine? If you were the Syahbandar, what would you do with the other letter?”") + "</p></div>";
  }).join("");
  return "<h2 style='margin-top:20px'>" + L("Detektif Sejarah (rintis)", "History Detective (pilot)") + '</h2><p class="small muted">' +
    L("Satu kes dalam T4 Bab 1, dibuka dari Jawab atau terus di #detektif. Gunakan rekod ini untuk menilai sama ada aktiviti ini patut diluaskan ke bab lain: masa, petunjuk, bukti yang dipilih dan pendapat dia.", "One case in T4 Bab 1, opened from Jawab or directly at #detektif. Use this record to judge whether to extend the activity to other chapters: time, clue, the evidence chosen and the pupil's view.") + "</p>" +
    (rows || '<p class="small muted">' + L("Belum dicuba.", "Not tried yet.") + "</p>");
}

window.DETEKTIF = { view, run, bonus, mission, parentHtml, load, _t: { score } };
})();
