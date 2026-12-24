/* JEJAK · UI. Build of the design proposal v1.0 (MVP scope, Section 8.3).
 * Local-first: state and images in IndexedDB on this device only. No accounts, no analytics, no network calls
 * except fonts and the app's own files. Content packs are JSON files in content/, separate from code.
 */
{
"use strict";
const JE = window.JE;
const PACK_FILES = ["content/t4-b01.json", "content/t4-b02.json", "content/t4-b03.json", "content/t4-b04.json", "content/t4-b05.json", "content/t4-b06.json", "content/t4-b07.json", "content/t4-b08.json", "content/t4-b09.json", "content/t4-b10.json", "content/t5-b01.json", "content/t5-b02.json", "content/t5-b03.json", "content/t5-b04.json", "content/t5-b05.json", "content/t5-b06.json", "content/t5-b07.json", "content/t5-b08.json", "content/t5-b09.json", "content/t5-b10.json"];
const CATALOG = [
  [4, 1, "Warisan Negara Bangsa"], [4, 2, "Kebangkitan Nasionalisme"], [4, 3, "Konflik Dunia dan Pendudukan Jepun di Negara Kita"],
  [4, 4, "Era Peralihan Kuasa British di Negara Kita"], [4, 5, "Persekutuan Tanah Melayu 1948"], [4, 6, "Ancaman Komunis dan Perisytiharan Darurat"],
  [4, 7, "Usaha ke Arah Kemerdekaan"], [4, 8, "Pilihan Raya"], [4, 9, "Perlembagaan Persekutuan Tanah Melayu 1957"], [4, 10, "Pemasyhuran Kemerdekaan"],
  [5, 1, "Kedaulatan Negara"], [5, 2, "Perlembagaan Persekutuan"], [5, 3, "Raja Berperlembagaan dan Demokrasi Berparlimen"], [5, 4, "Sistem Persekutuan"],
  [5, 5, "Pembentukan Malaysia"], [5, 6, "Cabaran Selepas Pembentukan Malaysia"], [5, 7, "Membina Kesejahteraan Negara"], [5, 8, "Membina Kemakmuran Negara"],
  [5, 9, "Dasar Luar Malaysia"], [5, 10, "Kecemerlangan Malaysia di Persada Dunia"]
].map(([f, n, t]) => ({ id: "t" + f + "-b" + String(n).padStart(2, "0"), form: f, no: n, title: t }));
const MIN = { kilat: 5, review: 6, hl: 15, si: 10, jawab: 12, boss: 25 };
const MOD_MAX = 15; // a module is at most ~15 minutes (owner, 7 Dec 2026): he may stop after any module or carry on
const DRAW_MIN = { 4: 12, 5: 12 }; // drawing fits one module with the hook (was 14 / 18 before modules)

/* ---------------- helpers ---------------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const view = $("#view");
function toast(html) { const el = $("#toast"); el.innerHTML = html; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); }
function modal(html, noClose) { $("#sheet").innerHTML = html + (noClose ? "" : '<div class="row" style="margin-top:16px"><button class="btn ghost" data-close>' + L("Tutup", "Close") + "</button></div>"); $("#modal").hidden = false; const f = $("#sheet button, #sheet input"); if (f) f.focus(); }
let modalReturn = null; /* element to focus again when the sheet closes (the QR button) */
const closeModal = () => { const was = !$("#modal").hidden; $("#modal").hidden = true; if (was && modalReturn) { const r = modalReturn; modalReturn = null; try { r.focus(); } catch (e) {} } };
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal" || e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
/* ---------------- game feel: motion, particles, sound (all user-triggered; reduced motion respected) ---------------- */
const RM = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
let tapXY = null; document.addEventListener("pointerdown", (e) => { tapXY = [e.clientX, e.clientY]; }, true);
const snd = (() => { let ctx = null;
  const tone = (f, t0, d, type, g) => { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type || "sine"; o.frequency.value = f; a.gain.setValueAtTime(0, ctx.currentTime + t0); a.gain.linearRampToValueAtTime(g || 0.12, ctx.currentTime + t0 + 0.01); a.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t0 + d); o.connect(a).connect(ctx.destination); o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + d + 0.02); };
  return (kind) => { if (!S.profile.sound) return; try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (kind === "ok") { tone(660, 0, 0.12); tone(990, 0.08, 0.18); } else if (kind === "no") tone(220, 0, 0.18, "triangle", 0.08);
    else if (kind === "xp") { tone(880, 0, 0.08, "square", 0.05); tone(1320, 0.06, 0.1, "square", 0.05); }
    else if (kind === "level") [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.25, "triangle", 0.1));
    else if (kind === "tap") tone(520, 0, 0.05, "sine", 0.04);
    if (navigator.vibrate && (kind === "ok" || kind === "level")) navigator.vibrate(kind === "level" ? [20, 40, 20] : 12); } catch (e) {} };
})();
const fx = {
  xp(n) {
    refreshChip(); snd("xp"); const chip = $("#lvchip"); if (!chip || RM()) return;
    const [x0, y0] = tapXY || [innerWidth / 2, innerHeight / 2], t = chip.getBoundingClientRect(), el = document.createElement("div");
    el.className = "xpfly"; el.textContent = "+" + n + " XP"; el.style.left = x0 + "px"; el.style.top = y0 + "px"; document.body.appendChild(el);
    const dx = t.left + t.width / 2 - x0, dy = t.top + t.height / 2 - y0;
    el.animate([{ transform: "translate(-50%,-50%) scale(.5)", opacity: 0 }, { transform: "translate(-50%,-160%) scale(1.2)", opacity: 1, offset: 0.3 }, { transform: "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) scale(.35)", opacity: 0.3 }], { duration: 1150, easing: "cubic-bezier(.45,0,.25,1)" }).onfinish = () => { el.remove(); chip.animate([{ transform: "scale(1)" }, { transform: "scale(1.22)" }, { transform: "scale(1)" }], { duration: 320, easing: "ease-out" }); };
  },
  confetti() {
    if (RM()) return; const c = document.createElement("canvas"), ctx = c.getContext("2d"), dpr = devicePixelRatio || 1;
    c.className = "confetti"; c.width = innerWidth * dpr; c.height = innerHeight * dpr; document.body.appendChild(c); ctx.scale(dpr, dpr);
    const css = getComputedStyle(document.documentElement), cols = ["--primary", "--gold", "--green", "--coral", "--amber"].map((v) => css.getPropertyValue(v).trim());
    const P = Array.from({ length: 90 }, () => ({ x: innerWidth / 2 + (Math.random() - 0.5) * 120, y: innerHeight * 0.12, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 6 - 2, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, s: 5 + Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)] }));
    const t0 = performance.now();
    const step = (t) => { ctx.clearRect(0, 0, innerWidth, innerHeight); P.forEach((p) => { p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }); if (t - t0 < 1800) requestAnimationFrame(step); else c.remove(); };
    requestAnimationFrame(step);
  },
  count(el, to, ms) { if (!el) return; if (RM()) { el.textContent = to; return; } const t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); },
  pop(el) { if (el && !RM() && el.animate) el.animate([{ transform: "scale(.85)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 260, easing: "ease-out" }); },
  shake(el) { if (el && !RM() && el.animate) el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(5px)" }, { transform: "translateX(-3px)" }, { transform: "translateX(0)" }], { duration: 300 }); }
};
function ring(pct, size, stroke, inner) {
  const r = (size - stroke) / 2, C = 2 * Math.PI * r;
  return '<svg class="ring" viewBox="0 0 ' + size + " " + size + '" width="' + size + '" height="' + size + '" aria-hidden="true"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--surface2)" stroke-width="' + stroke + '"/><circle class="arc" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="url(#gArc)" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + (C * Math.max(0.001, Math.min(1, pct))).toFixed(1) + " " + C.toFixed(1) + '" transform="rotate(-90 ' + size / 2 + " " + size / 2 + ')"/>' + (inner || "") + "</svg>";
}
function refreshChip() {
  const lv = lvl(), xp = xpTotal(), pct = lv.next ? (xp - lv.base) / (lv.next - lv.base) : 1, el = $("#lvchip"); if (!el) return;
  el.innerHTML = ring(pct, 34, 4) + "<b>" + lv.level + "</b>"; el.title = "L" + lv.level + " · " + lv.rank + " · " + xp + " XP"; el.setAttribute("aria-label", el.title);
  /* performance strip under the header, on every screen: XP to next level, today's modules, cards opened, active days this week */
  const pf = $("#perf"); if (!pf) return;
  let mods = [], ids = [], wk = 0;
  try { mods = buildModules(); ids = Object.keys(CARDS); const act = activeDays(); wk = weekDays().filter((x) => act.has(x)).length; } catch (e) {}
  const dn = mods.filter((m) => m.done).length, nl = ids.filter(learned).length, goal = JE.CFG.WEEKLY_GOAL;
  const pi = (d) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>";
  const item = (href, cls, label, icon, val, frac) => '<a class="pf ' + cls + '" href="' + href + '" title="' + label + '" aria-label="' + label + '">' + ic3(icon) + "<b>" + val + '</b><i class="pfb"><i style="width:' + Math.round(Math.max(0, Math.min(1, frac)) * 100) + '%"></i></i></a>';
  const xpL = L("Level " + lv.level + ", " + (lv.next ? (xp - lv.base) + " daripada " + (lv.next - lv.base) + " XP ke level seterusnya" : xp + " XP"), "Level " + lv.level + ", " + (lv.next ? (xp - lv.base) + " of " + (lv.next - lv.base) + " XP to the next level" : xp + " XP"));
  pf.innerHTML = '<a class="pf pf-xp" href="#saya" title="' + xpL + '" aria-label="' + xpL + '">' + ic3("lvl") + "<b>L" + lv.level + '</b><i class="pfb"><i style="width:' + Math.round(pct * 100) + '%"></i></i><span>' + (lv.next ? (xp - lv.base) + "/" + (lv.next - lv.base) : xp) + " XP</span></a>" +
    item("#hari-ini", "pf-day", L("Modul hari ini: " + dn + " daripada " + mods.length + " selesai", "Today's modules: " + dn + " of " + mods.length + " done"), "hari", dn + "/" + mods.length, mods.length ? dn / mods.length : 0) +
    item("#galeri", "pf-card", L("Kad dibuka: " + nl + " daripada " + ids.length, "Cards opened: " + nl + " of " + ids.length), "kad", nl + "/" + ids.length, ids.length ? nl / ids.length : 0) +
    item("#utama", "pf-week", L("Hari aktif minggu ini: " + wk + " daripada sasaran " + goal, "Active days this week: " + wk + " of a goal of " + goal), "jejak", wk + "/" + goal, wk / goal);
}
const QI = {
  kilat: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>', review: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>', reclaim: '<path d="M6 17a4 4 0 0 1 .5-8A6 6 0 0 1 18 9a4 4 0 0 1 0 8z"/>',
  new: '<path d="M5 21V4h10l-1.5 3L15 10H7"/>', boss: '<path d="M4 8l4 3 4-6 4 6 4-3-2 11H6z"/>'
};
const qIcon = (k) => '<span class="qi qi-' + k + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + QI[k] + "</svg></span>";

/* ---------------- preferences (rz-settings-buttons) ---------------- */
const FONT_STEPS = [0.9, 1, 1.15, 1.3];
function fontStep(f) { let k = 0; FONT_STEPS.forEach((v, i) => { if (Math.abs(v - f) < Math.abs(FONT_STEPS[k] - f)) k = i; }); return k; }
function nextFont(f, dir) {
  if (dir > 0) { const up = FONT_STEPS.find((v) => v > f + 1e-6); return up !== undefined ? up : FONT_STEPS[0]; }
  const down = FONT_STEPS.filter((v) => v < f - 1e-6).pop(); return down !== undefined ? down : FONT_STEPS[FONT_STEPS.length - 1];
}
const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
const prefs = (() => { let p = {}; try { p = JSON.parse(localStorage.getItem("jejak.prefs") || "{}"); } catch (e) {}
  return { lang: p.lang || "ms", theme: p.theme || "light", font: +p.font || 1, pal: p.pal || "malam",
    save() { try { localStorage.setItem("jejak.prefs", JSON.stringify({ lang: this.lang, theme: this.theme, font: this.font, pal: this.pal })); } catch (e) {} } }; })();
const L = (ms, en) => (prefs.lang === "en" ? en : ms);
const I18N = { "nav.utama": ["Utama", "Home"], "nav.guru": ["GURU-AI", "GURU-AI"], "nav.peta": ["Peta", "Map"], "nav.hari": ["Hari Ini", "Today"], "nav.galeri": ["Galeri", "Gallery"], "nav.saya": ["Profil", "Profile"] };
function applyPrefs() {
  const h = document.documentElement;
  h.dataset.theme = prefs.theme; h.dataset.pal = prefs.pal; h.lang = prefs.lang === "ms" ? "ms" : "en";
  h.style.setProperty("--font-scale", String(prefs.font));
  const tb = $("#btn-theme"); tb.innerHTML = prefs.theme === "dark" ? SUN : MOON; tb.title = prefs.theme === "dark" ? L("Tema cerah", "Light theme") : L("Tema gelap", "Dark theme"); tb.setAttribute("aria-label", tb.title);
  const lb = $("#btn-lang"); lb.textContent = prefs.lang === "ms" ? "EN" : "BM"; lb.title = prefs.lang === "ms" ? "Language" : "Bahasa";
  const fb = $("#btn-font"), k = fontStep(prefs.font);
  fb.querySelectorAll(".lvl i").forEach((d, i) => d.classList.toggle("on", i <= k));
  const pct = Math.round(prefs.font * 100), nx = Math.round(nextFont(prefs.font, 1) * 100);
  fb.title = L("Saiz teks " + pct + "% (klik: " + nx + "%)", "Text size " + pct + "% (click: " + nx + "%)"); fb.setAttribute("aria-label", fb.title);
  { const t = L("Papar kod QR untuk halaman ini", "Show a QR code for this page"); $("#btn-qr").setAttribute("aria-label", t); $("#btn-qr").title = t; }
  $("#btn-info").setAttribute("aria-label", L("Panduan", "Guide")); $("#btn-info").title = L("Panduan", "Guide");
  $$("[data-i18n]").forEach((el) => { const v = I18N[el.dataset.i18n]; if (v) el.textContent = L(v[0], v[1]); });
}

/* ---------------- storage: IndexedDB, with localStorage / memory fallback ---------------- */
const store = (() => {
  let dbp = null; const mem = {};
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    try { const r = indexedDB.open("jejak", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); }
  }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction("kv", mode), s = t.objectStore("kv"), r = fn(s); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); };
  const lsKey = (k) => "jejak.kv." + k;
  return {
    async get(k) { try { return await tx("readonly", (s) => s.get(k)); } catch (e) { try { const v = localStorage.getItem(lsKey(k)); return v == null ? mem[k] : JSON.parse(v); } catch (x) { return mem[k]; } } },
    async set(k, v) { try { await tx("readwrite", (s) => s.put(v, k)); } catch (e) { mem[k] = v; try { localStorage.setItem(lsKey(k), JSON.stringify(v)); } catch (x) {} } },
    async del(k) { try { await tx("readwrite", (s) => s.delete(k)); } catch (e) { delete mem[k]; try { localStorage.removeItem(lsKey(k)); } catch (x) {} } },
    async keys() { try { return await tx("readonly", (s) => s.getAllKeys()); } catch (e) { const ks = Object.keys(mem); try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.indexOf("jejak.kv.") === 0) ks.push(k.slice(9)); } } catch (x) {} return [...new Set(ks)]; } }
  };
})();
const IMG = {}; // in-memory cache of images (data URLs) keyed by id
async function putImg(id, url) { IMG[id] = url; await store.set("img:" + id, url); }
async function getImg(id) { if (!id) return null; if (IMG[id]) return IMG[id]; const v = await store.get("img:" + id); if (v) IMG[id] = v; return v || null; }
function shrink(fileOrUrl, max, type, q) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL(type || "image/jpeg", q || 0.8)); if (typeof fileOrUrl !== "string") URL.revokeObjectURL(im.src); };
    im.onerror = rej; im.src = typeof fileOrUrl === "string" ? fileOrUrl : URL.createObjectURL(fileOrUrl);
  });
}

/* ---------------- state ---------------- */
const blank = () => ({ schema: "jejak-state/1", profile: { appName: "JEJAK", arkib: "", startChapter: null, start: null, pin: null, testOffset: 0, seenGuide: false, schoolMarks: [], gandaanWeek: null, guruOn: false, guruEndpoint: "", guruCode: "", guruNotice: false, guideTier: "auto", cikgu: "p" }, games: {}, cards: {}, boss: {}, xpLedger: [], kilat: [], pages: {}, today: { date: null, done: [] }, days: [], drafts: {}, practice: [] });
let S = blank();
let saveT = 0;
function save() { clearTimeout(saveT); saveT = setTimeout(() => store.set("state", S), 150); }
const today = () => JE.todayISO(S.profile.testOffset || 0);
const tday = () => JE.dayOf(today());
const xpTotal = () => JE.totalXP(S.xpLedger);
const lvl = () => JE.levelOf(xpTotal());
function ledger(event, xp, cardId) {
  if (!xp) return; const before = lvl().level;
  S.xpLedger.push({ date: today(), event: event, cardId: cardId || null, xp: xp }); save(); fx.xp(xp);
  const after = lvl().level; if (after > before) setTimeout(() => levelUp(after), 900);
}
/* a day counts as a study day once any activity is finished on it (objective practice, a game, Kilat, Lukis, Susun, Ingat, Jawab, Finale) */
function noteDay() { const t = today(); S.days = S.days || []; if (!S.days.includes(t)) { S.days.push(t); save(); refreshChip(); } }
/* drafts: half-finished answers live in S.drafts (small text); drawing strokes are large, so they live under their own "draft:" key */
const draftGet = (key) => (S.drafts || {})[key] || null;
function draftSet(key, v) { S.drafts = S.drafts || {}; S.drafts[key] = Object.assign(v, { at: today() }); save(); }
function draftDel(key) { if (S.drafts && S.drafts[key]) { delete S.drafts[key]; save(); } }
/* Buku Silap (engine: JE.silapMark): made on first use, from the misses the practice and Kilat logs already hold */
const qOf = (key) => { const [id, j] = String(key).split("#"), k = CARDS[id], q = k && k.mcq[+j]; return q ? { k, q, j: +j } : null; };
function silapBox() { if (!S.silap || !S.silap.items) S.silap = JE.silapSeed((S.practice || []).concat(S.kilat || []), (key) => !!qOf(key)); return S.silap; }
function silapMark(key, ok) { const r = JE.silapMark(silapBox(), key, ok, today()); if (r) save(); return r; }
const silapDue = () => JE.silapDue(silapBox(), today()).filter(qOf);
function runSilap() {
  const pool = silapDue().slice(0, 10).map(qOf); if (!pool.length) return route();
  runPractice(pool[0].k.chapter.id, pool, "Buku Silap", () => { const left = silapDue().length; return L("Soalan yang betul pada cubaan pertama datang semula selepas 3 hari, kemudian 7 hari, lalu keluar dari buku. Yang tersilap datang semula esok.", "Questions right on the first try come back after 3 days, then 7 days, then leave the book. Missed ones come back tomorrow.") + (left ? " " + L("Masih ada " + left + " soalan untuk hari ini.", left + " more for today.") : ""); });
}
let flushDraft = null; // set by the screen that owns an unsaved drawing; called before leaving and when the app is hidden
const cs = (id) => (S.cards[id] = S.cards[id] || { cardId: id, stage: 0, due: null, mastered: false, drawingId: null, attempts: [], flow: {}, jawabBest: null });

/* ---------------- content ---------------- */
const PACKS = {}, CARDS = {}, ORDER = [];
async function loadPacks() {
  for (const f of PACK_FILES) {
    const r = await fetch(f); const p = await r.json();
    PACKS[p.chapter.id] = p; p.cards.forEach((c, i) => { c.chapter = p.chapter; c.idx = i; CARDS[c.id] = c; });
  }
}
function cardOrder() { // his chosen start chapter first, then catalogue order
  const ids = CATALOG.map((c) => c.id).filter((id) => PACKS[id]);
  const s = S.profile.startChapter; if (s && ids.includes(s)) { ids.splice(ids.indexOf(s), 1); ids.unshift(s); }
  return ids.flatMap((id) => PACKS[id].cards.map((c) => c.id));
}
const learned = (id) => !!(S.cards[id] && S.cards[id].stage);
const status = (id) => JE.status(S.cards[id], today());
const STATUS = { green: ["●", "Segar", "Fresh"], amber: ["◐", "Perlu ulang", "Due"], grey: ["○", "Berkabus", "Fogged"], gold: ["★", "Dikuasai", "Mastered"], new: ["◌", "Belum dibuka", "Not started"] };
const ICO = { green: '<circle cx="7" cy="7" r="5.5" fill="currentColor"/>', amber: '<circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 2a5 5 0 0 1 0 10z" fill="currentColor"/>', grey: '<circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/>', gold: '<path d="M7 1.2l1.7 3.6 3.9.4-2.9 2.7.8 3.9L7 9.8l-3.5 2 .8-3.9L1.4 5.2l3.9-.4z" fill="currentColor"/>', new: '<circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/>' };
const ico = (s) => '<svg class="ico" viewBox="0 0 14 14" width="13" height="13" aria-hidden="true">' + ICO[s] + "</svg>";
const stLabel = (s) => '<span class="chip st-' + s + '">' + ico(s) + " " + L(STATUS[s][1], STATUS[s][2]) + "</span>";
function brightness() { const ids = Object.keys(CARDS); const ok = ids.filter((id) => ["green", "gold"].includes(status(id))).length; return { pct: ids.length ? Math.round((ok / ids.length) * 100) : 0, ok, n: ids.length }; }
const factPage = (cardId, f) => (S.pages[cardId + ":" + f.id] != null ? S.pages[cardId + ":" + f.id] : f.page);

/* ---------------- powers (proposal 6.6) ---------------- */
const POWERS = [
  [2, "palette", "Palet +6 warna; namakan Arkib", "Creative"], [3, "petunjuk", "Petunjuk: +1 klu percuma setiap sesi Ingat", "Strategi"],
  [4, "sticker", "Sticker dan bingkai; pilih wilayah seterusnya", "Kreatif, pilihan"], [5, "gandaan", "Gandaan: XP berganda untuk kad paling lemah, seminggu sekali", "Strategi"],
  [6, "brush2", "Set berus kedua; ikon wilayah sendiri", "Kreatif"], [7, "rantaian", "Pembina Rantaian sebab-akibat", "Kreatif, belajar"], [8, "cuti", "Cuti Arkib: satu freeze sebulan", "Strategi"],
  [9, "skin", "Kulit peta reka sendiri", "Kreatif"], [10, "kilat2", "Cabaran Kilat bermasa", "Mod"], [11, "zine", "Eksport galeri jadi zine / poster", "Kreatif"],
  [12, "soalan", "Soalan Saya: dia tulis soalan untuk ibu bapa", "Tukar peranan"], [13, "goldf", "Bingkai emas untuk wilayah dikuasai", "Kreatif"],
  [14, "pemeriksa", "Mod Pemeriksa: tanda jawapan contoh", "Belajar"], [15, "poster", "Poster garis masa lukisan sendiri + hadiah yang dipersetujui", "Milestone"]
];
const BUILT = ["palette", "petunjuk", "sticker", "gandaan"];
const has = (id) => POWERS.some((p) => p[1] === id && lvl().level >= p[0]);
function levelUp(n) {
  const p = POWERS.filter((x) => x[0] === n), rank = JE.levelOf(xpTotal()).rank;
  modal('<div class="lvup"><svg viewBox="-100 -100 200 200" class="rays" aria-hidden="true">' + Array.from({ length: 12 }, (_, i) => '<path d="M0 0 L-9 -95 L9 -95Z" transform="rotate(' + i * 30 + ')"/>').join("") + '</svg><div class="badge"><span>' + n + "</span></div></div>" +
    '<p class="lvtitle script">' + L("Tahniah!", "Congratulations!") + '</p><h2 style="text-align:center">' + L("Naik ke Level ", "Level ") + n + "</h2><p style='text-align:center' class='muted'>" + esc(rank) + "</p>" + (p.length ? '<div class="card" style="text-align:center"><span class="small muted">' + L("Kuasa baharu", "New power") + "</span><br><b>" + esc(p[0][2]) + "</b></div>" : "") + '<p class="muted small" style="text-align:center">' + L("XP datang hanya daripada mengingat. Ini hasil kerja sendiri.", "XP only comes from recalling. You earned this.") + "</p>");
  snd("level"); fx.confetti();
}

/* ---------------- week + seasons ---------------- */
/* study days: S.days (recorded since Dec 2026) plus every dated record older profiles already hold, each date counted once */
const activeDays = () => {
  const s = new Set(), add = (d) => { if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) s.add(JE.dayOf(d)); };
  (S.days || []).forEach(add);
  Object.values(S.cards || {}).forEach((c) => { (c.attempts || []).forEach((a) => add(a.date)); (c.jawabLog || []).forEach((a) => add(a.date)); });
  Object.values(S.boss || {}).forEach((b) => (b.log || []).forEach((a) => add(a.date)));
  Object.values(S.kbat || {}).forEach((r) => (r.log || []).forEach((a) => add(a.date))); // KBAT module (kbat.js) keeps its own dated log
  Object.values(S.detektif || {}).forEach((r) => { (r.log || []).forEach((a) => add(a.date)); if (r.k2) add(r.k2.date); }); // Detektif Sejarah (detektif.js)
  (S.kilat || []).forEach((k) => { if (k.total) add(k.date); });
  (S.xpLedger || []).forEach((e) => add(e.date));
  return s;
};
function weekDays() { const d = tday(), dow = (new Date(d * 864e5).getUTCDay() + 6) % 7; return Array.from({ length: 7 }, (_, i) => d - dow + i); }
function weekHTML() {
  const act = activeDays(), w = weekDays(), n = w.filter((x) => act.has(x)).length, nm = L(["Isn", "Sel", "Rab", "Kha", "Jum", "Sab", "Aha"], ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
  return '<div class="row" style="justify-content:space-between"><b class="small">' + L("Minggu ni", "This week") + '</b><span class="small muted">' + n + " / " + JE.CFG.WEEKLY_GOAL + " " + L("hari", "days") + "</span></div>" +
    '<div class="week" style="margin-top:6px">' + w.map((x, i) => '<span class="' + (act.has(x) ? "on " : "") + (x === tday() ? "today" : "") + '"><i></i>' + nm[i] + "</span>").join("") + "</div>";
}
function season() { if (!S.profile.start) return null; const k = Math.max(0, tday() - JE.dayOf(S.profile.start)); return { s: Math.floor(k / 28) + 1, w: Math.floor((k % 28) / 7) + 1 }; }

/* =====================================================================
   UTAMA (home): gradient hero with search, today's mission, featured cards, explore tiles
   ===================================================================== */
const CH_TONES = ["tone-a", "tone-b", "tone-c", "tone-d", "tone-e"];
const chTone = (chId) => CH_TONES[Math.max(0, Object.keys(PACKS).indexOf(chId)) % CH_TONES.length];
const TILE_IC = {
  hari: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>', kilat: QI.kilat, peta: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
  galeri: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="m3.5 16 5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="8.5" r="1.6"/>', boss: QI.boss,
  guru: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z"/><path d="M9 9.5h6M9 12.5h4"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>'
};
const svgI = (k, cls) => '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + TILE_IC[k] + "</svg>";
/* Cikgu, the face of GURU-AI: ten poses (img/cikgu-*.webp), chosen by context. Decorative, so alt="" */
const PASTEL = ["p-sage", "p-peach", "p-lilac", "p-blush", "p-blue", "p-butter"];
const pastel = (i) => PASTEL[((i % PASTEL.length) + PASTEL.length) % PASTEL.length];
/* Two sets with the same ten pose names: perempuan (img/cikgu-*.webp, the default) and lelaki (img/cikgu-l-*.webp). Chosen under Profil, kept in S.profile.cikgu */
const CIKGU_SET = { p: "cikgu-", l: "cikgu-l-" };
const cikguSet = () => (CIKGU_SET[S.profile.cikgu] ? S.profile.cikgu : "p");
const cikgu = (pose, cls, set) => '<img class="cikgu ' + (cls || "") + '" src="img/' + CIKGU_SET[set || cikguSet()] + pose + '.webp" alt="" decoding="async">';
const coach = (pose, html, cls) => '<div class="coach ' + (cls || "") + '">' + cikgu(pose) + '<div class="bubble">' + html + "</div></div>";
const ic3 = (name, cls) => '<img class="ic3 ' + (cls || "") + '" src="img/ic-' + name + '.webp" alt="" decoding="async">';
const cface = (pose) => '<span class="cface">' + cikgu(pose) + "</span>";
/* Try again until right (Dr Razin, 9 Dec 2026). A wrong pick is crossed out and the pupil picks again; only the first pick counts for the
   score and the records, and a question put right after a miss is marked "dibetulkan". btns: the option buttons; isOk(j) says which is right;
   on.wrong(tries) paints the "try again" box; on.done({ first, fixed, shown }) runs once. Returns reveal(), for a "show me the answer" button. */
function retryOpts(btns, isOk, on) {
  let tries = 0, over = false;
  const finish = (shown) => { over = true; btns.forEach((x, j) => { x.disabled = true; if (isOk(j)) x.classList.add("ok"); }); on.done({ first: tries === 0 && !shown, fixed: tries > 0 && !shown, shown }); };
  btns.forEach((b, j) => b.addEventListener("click", () => {
    if (over || b.disabled) return;
    if (isOk(j)) { fx.pop(b); snd("ok"); finish(false); }
    else { tries++; b.disabled = true; b.classList.add("no"); fx.shake(b); snd("no"); if (on.wrong) on.wrong(tries); }
  }));
  return () => { if (!over) finish(true); };
}
const fixChip = () => '<span class="fixchip">✓ ' + L("Dibetulkan", "Put right") + "</span>";
const tryBox = (extra) => '<div class="why coachy">' + cface("fikir") + "<div><b>" + L("Belum tepat. ", "Not quite. ") + "</b>" + L("Fikir sekali lagi dan cuba pilihan lain.", "Think again and try another option.") + (extra || "") + "</div></div>";
/* the explanation after a question: right first time, put right after a miss, or shown */
const afterBox = (r, text) => r.first ? whyBox(true, text) : '<div class="why coachy">' + cface(r.fixed ? "bagus" : "fikir") + "<div>" + (r.fixed ? fixChip() + " " : "<b>" + L("Ini jawapannya. ", "Here is the answer. ") + "</b>") + esc(text) + "</div></div>";
const whyBox = (ok, text) => '<div class="why coachy">' + cface(ok ? "bagus" : "fikir") + "<div>" + (ok ? "<b>" + L("Betul. ", "Right. ") + "</b>" : "<b>" + L("Hampir. ", "Close. ") + "</b>") + esc(text) + "</div></div>";
const MOOD_POSE = { "m-baca": "baca", "m-jawab": "tulis", "m-main": "kad" };
/* a small scene per chapter for the featured cards: hills, a flag and the chapter number (no photos of real people) */
function cardArt(k, i) {
  const n = k.chapter.no;
  return '<svg viewBox="0 0 160 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="' + (120 - i * 18) + '" cy="26" r="14" fill="rgba(255,255,255,.55)"/>' +
    '<path d="M0 70 C30 52 55 60 80 66 S130 50 160 60 V96 H0Z" fill="rgba(255,255,255,.28)"/><path d="M0 82 C40 66 70 76 100 80 S140 70 160 74 V96 H0Z" fill="rgba(255,255,255,.45)"/>' +
    '<path d="M' + (34 + i * 22) + ' 74V34" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M' + (34 + i * 22) + ' 35h22l-5 7 5 7h-22z" fill="#fff" opacity=".9"/>' +
    '<text x="148" y="88" text-anchor="end" class="fc-no">' + n + "</text></svg>";
}
function missionInfo() {
  const mods = buildModules(), next = mods.find((m) => !m.done), doneN = mods.filter((m) => m.done).length;
  return { todo: mods.filter((m) => !m.done), next, mins: next ? next.left : 0, all: mods.length, doneN };
}
/* Chapter progress as a radial chart (the owner's Kemajuan_AB design): one sector per chapter, ten rings from the centre out,
   one Viridis tone per 10% of progress, and the form's average in the middle. Each sector opens its chapter sheet. */
const VIRIDIS = ["#440154", "#482878", "#3e4989", "#31688e", "#26828e", "#1f9e89", "#35b779", "#6ece58", "#b5de2b", "#fde725"];
function radialCard(form) {
  const packs = Object.values(PACKS).filter((p) => p.chapter.form === form);
  const vals = packs.map((p) => Math.round((p.cards.filter((c) => learned(c.id)).length / p.cards.length) * 100));
  const mean = vals.length ? vals.reduce((a, v) => a + v, 0) / vals.length : 0, step = (2 * Math.PI) / Math.max(1, vals.length);
  const pt = (r, a) => [(210 + r * Math.sin(a)).toFixed(1), (210 - r * Math.cos(a)).toFixed(1)];
  const sec = (ri, ro, a, b) => "M" + pt(ro, a) + " A" + ro + " " + ro + " 0 0 1 " + pt(ro, b) + " L" + pt(ri, b) + " A" + ri + " " + ri + " 0 0 0 " + pt(ri, a) + " Z";
  const halfGap = (3.5 * Math.PI) / 360, inset = 0.4;
  const art = vals.map((v, i) => {
    const ang = i * step, a = ang - step / 2 + halfGap, b = ang + step / 2 - halfGap, ch = packs[i].chapter, [x, y] = pt(177, ang);
    let g = "";
    for (let k = 0; k < 10; k++) {
      const ri = 71 + 8 * k + inset, ro = 71 + 8 * (k + 1) - inset, fr = Math.max(0, Math.min(1, (v - 10 * k) / 10));
      g += '<path class="rd-bg" d="' + sec(ri, ro, a, b) + '"/>' + (fr > 0 ? '<path d="' + sec(ri, ri + (ro - ri) * fr, a, b) + '" fill="' + VIRIDIS[k] + '"/>' : "");
    }
    return '<g class="rd-sec" data-ch="' + ch.id + '" tabindex="0" role="button" aria-label="Bab ' + ch.no + ", " + esc(ch.title) + ": " + v + '%">' + g + '<path class="rd-hit" d="' + sec(66, 196, a, b) + '"/>' +
      '<text x="' + x + '" y="' + (+y - 1) + '" class="rd-n">B' + ch.no + '</text><text x="' + x + '" y="' + (+y + 14) + '" class="rd-v">' + v + "%</text></g>";
  }).join("");
  return '<div class="card radial"><div class="rd-h"><h3>' + L("Tingkatan ", "Form ") + form + '</h3><span class="small muted">' + L("Purata ", "Average ") + Math.round(mean) + '%</span></div>' +
    '<svg viewBox="0 0 420 420" role="group" aria-label="' + L("Kemajuan Tingkatan ", "Progress, Form ") + form + '">' + art +
    '<circle cx="210" cy="210" r="60" class="rd-ring"/>' + (mean > 0 ? '<circle cx="210" cy="210" r="60" class="rd-ring on" pathLength="100" stroke-dasharray="' + mean.toFixed(1) + " " + (100 - mean).toFixed(1) + '" transform="rotate(-90 210 210)"/>' : "") +
    '<text x="210" y="213" class="rd-m">' + Math.round(mean) + '%</text><text x="210" y="234" class="rd-v">' + L("Purata", "Average") + "</text></svg></div>";
}
/* First story (new profile): one suggested chapter, a "Tukar bab" choice, and the guess question already in that chapter's hook.
   Answering reveals the explanation and offers the full module with its time. A preview only: no card is marked, no XP, no study day. */
let FIRST = { ch: null, picked: null, pick: false };
function firstStory() {
  const ids = Object.keys(PACKS); if (!FIRST.ch || !PACKS[FIRST.ch]) FIRST.ch = ids[0];
  const p = PACKS[FIRST.ch], k = p.cards[0], sc = k.hook.scenes, ai = sc.findIndex((x) => x.ask), s = sc[ai], forms = [...new Set(Object.values(PACKS).map((x) => x.chapter.form))];
  if (!FIRST.opts || FIRST.opts.ch !== FIRST.ch) FIRST.opts = { ch: FIRST.ch, list: shuffle(s.ask.o.map((o, j) => ({ o, ok: j === 0 }))) };
  const done = FIRST.picked != null, okPick = done && FIRST.opts.list[FIRST.picked].ok;
  return '<div class="card first"><div class="first-h"><span class="chip">T' + p.chapter.form + " · Bab " + p.chapter.no + '</span><button class="skb" id="fs-change">' + L("Tukar bab", "Change chapter") + "</button></div>" +
    "<h2>" + esc(p.chapter.title) + '</h2><p class="scene">' + esc(s.t) + '</p><p style="margin:10px 0 0"><b>' + L("Teka dulu: ", "Take a guess: ") + esc(s.ask.q) + "</b></p>" +
    '<div class="opts">' + FIRST.opts.list.map((x, j) => '<button class="opt' + (done && x.ok ? " ok" : done && j === FIRST.picked ? " no" : "") + '" data-fs="' + j + '"' + (done ? " disabled" : "") + ">" + esc(x.o) + "</button>").join("") + "</div>" +
    (done ? whyBox(okPick, s.ask.w) + '<p class="small muted" style="margin:10px 0 0">' + L("Itu baru satu cerita. Modul penuh: cerita, lukis dan ingat, sedikit demi sedikit.", "That was one story. The full module: story, draw and recall, a little at a time.") + '</p><button class="btn wide big3d" id="fs-go" style="margin-top:10px">' + L("Mula modul penuh · ~", "Start the full module · ~") + MIN.hl + " min</button>"
      : '<p class="small muted" style="margin:10px 0 0">' + L("Teka saja. Salah pun tak apa: tiada markah di sini.", "Just guess. Wrong is fine: nothing is marked here.") + "</p>") +
    '<div id="fs-pick"' + (FIRST.pick ? "" : " hidden") + ">" + forms.map((f) => "<h3>" + L("Tingkatan ", "Form ") + f + '</h3><div class="chgrid">' + Object.values(PACKS).filter((x) => x.chapter.form === f).map((x, i) => '<button class="chb ' + pastel(i) + (x.chapter.id === FIRST.ch ? " cur" : "") + '" data-pv="' + x.chapter.id + '"><span class="chb-n">Bab ' + x.chapter.no + "</span><b>" + esc(x.chapter.title) + "</b></button>").join("") + "</div>").join("") + "</div></div>";
}
function bindFirstStory() {
  $("#fs-change").addEventListener("click", () => { FIRST.pick = !FIRST.pick; $("#fs-pick").hidden = !FIRST.pick; if (FIRST.pick) $("#fs-pick").scrollIntoView({ block: "nearest", behavior: RM() ? "auto" : "smooth" }); });
  $$("[data-pv]").forEach((b) => b.addEventListener("click", () => { FIRST = { ch: b.dataset.pv, picked: null, pick: false }; snd("tap"); viewUtama(); }));
  $$("[data-fs]").forEach((b) => b.addEventListener("click", () => { FIRST.picked = +b.dataset.fs; snd(FIRST.opts.list[FIRST.picked].ok ? "ok" : "no"); const y = scrollY; viewUtama().then(() => window.scrollTo(0, y)); }));
  if ($("#fs-go")) $("#fs-go").addEventListener("click", () => { S.profile.startChapter = FIRST.ch; save(); snd("ok"); location.hash = "hari-ini"; });
}
/* Returning learner: the one most useful next step, in this order: a half-finished piece of work, one card whose review is due
   (naming how many facts were missed last time and where they sit, never the facts themselves), then the next new card. */
function nextAction() {
  const D = S.drafts || {}, keys = Object.keys(D), mods = buildModules();
  const viaModule = (stepKey, fallback) => () => { const m = mods.find((x) => x.items.some((y) => y.key === stepKey && !y.done)); if (m) { MOD = { n: m.n }; if (location.hash === "#hari-ini") route(); else location.hash = "hari-ini"; } else fallback(); };
  const dk = keys.find((x) => x.indexOf("lukis:") === 0 && CARDS[x.slice(6)] && !(S.cards[x.slice(6)] || { flow: {} }).flow.lukis) || keys.find((x) => x.indexOf("jawab:") === 0 && CARDS[x.slice(6)]) || keys.find((x) => x.indexOf("boss:") === 0 && PACKS[x.slice(5)]);
  if (dk) {
    const kind = dk.split(":")[0], id = dk.slice(kind.length + 1);
    if (kind === "lukis") return { kind: "draft", label: L("Sambung lukisan", "Continue drawing"), say: L("Lukisan <b>" + esc(CARDS[id].title) + "</b> belum siap. Semua yang kamu lukis masih ada.", "Your drawing of <b>" + esc(CARDS[id].title) + "</b> isn't finished. Everything you drew is still there."), go: viaModule("new:" + id + ":hl", () => stepLukis(id)) };
    if (kind === "jawab") return { kind: "draft", label: L("Sambung jawapan", "Continue answer"), say: L("Jawapan kamu untuk <b>" + esc(CARDS[id].title) + "</b> masih disimpan sebagai draf.", "Your answer for <b>" + esc(CARDS[id].title) + "</b> is still saved as a draft."), go: viaModule("new:" + id + ":jawab", () => stepJawab(id, false)) };
    return { kind: "draft", label: L("Sambung Finale", "Continue Finale"), say: L("Esei Finale <b>Bab " + PACKS[id].chapter.no + "</b> masih disimpan sebagai draf.", "Your Finale essay for <b>Chapter " + PACKS[id].chapter.no + "</b> is still saved as a draft."), go: () => runBoss(id) };
  }
  const due = Object.keys(CARDS).filter((id) => learned(id) && ["amber", "grey"].includes(status(id)) && !doneToday("rev:" + id)).sort((a, b) => JE.dayOf(S.cards[a].due) - JE.dayOf(S.cards[b].due))[0];
  if (due) {
    const k = CARDS[due], at = S.cards[due].attempts || [], last = at[at.length - 1], miss = (last && last.missed) || [];
    const where = [...new Set(panelsOf(k).filter((pn) => pn.f.some((f) => miss.includes(f))).map((pn) => pn.t))].slice(0, 2);
    return { kind: "review", id: due, label: miss.length ? L("Ulang " + miss.length + " fakta yang terlepas", "Recover " + miss.length + " missed facts") : L("Ulang kaji sekarang", "Review now"),
      say: L("<b>" + esc(k.title) + "</b> tiba masa diulang." + (miss.length ? " Kali lepas " + miss.length + " fakta terlepas" + (where.length ? ", dalam bahagian " + where.map(esc).join(" dan ") : "") + "." : ""), "<b>" + esc(k.title) + "</b> is due for review." + (miss.length ? " Last time " + miss.length + " facts slipped" + (where.length ? ", in " + where.map(esc).join(" and ") : "") + "." : "")),
      go: viaModule("rev:" + due, () => runIngat(due, false)) };
  }
  const nw = mods.flatMap((m) => m.items).find((x) => x.kind === "new" && !x.done);
  if (nw) {
    const k = CARDS[nw.id], started = Object.keys((S.cards[nw.id] || { flow: {} }).flow || {}).length > 0;
    return { kind: "new", id: nw.id, label: (started ? L("Sambung kad ini", "Continue this card") : L("Mula kad baharu", "Start a new card")) + " · ~" + nw.min + " min", say: L((started ? "Seterusnya untuk <b>" : "Kad baharu: <b>") + esc(k.title) + "</b> (" + esc(nw.sub.split(" · ")[0]) + ").", (started ? "Next for <b>" : "New card: <b>") + esc(k.title) + "</b> (" + esc(nw.sub.split(" · ")[0]) + ")."), go: viaModule(nw.key, () => { location.hash = "hari-ini"; }) };
  }
  return null;
}
async function viewUtama() {
  const lv = lvl(), xp = xpTotal(), pct = lv.next ? (xp - lv.base) / (lv.next - lv.base) : 1, m = missionInfo(), ids = cardOrder(), b = brightness();
  const hasBoss = Object.values(PACKS).find((p) => p.cards.every((c) => learned(c.id)));
  const nextNew = ids.find((id) => !learned(id)), nLearned = ids.filter(learned).length;
  const dueN = ids.filter((id) => learned(id) && ["amber", "grey"].includes(status(id))).length;
  const say = !S.profile.startChapter ? L("Pilih bab di bawah untuk mula. Saya tunjuk jalan.", "Pick a chapter below to begin. I'll show the way.")
    : !m.next ? L("Cukup untuk hari ni. Esok kita sambung.", "That's enough for today. We continue tomorrow.")
    : dueN ? L(dueN + " kad perlu diulang. Modul " + m.next.n + " ambil ~" + m.mins + " min.", dueN + " cards need review. Module " + m.next.n + " takes ~" + m.mins + " min.")
    : L("Modul " + m.next.n + " ambil ~" + m.mins + " min. Lepas tu boleh rehat.", "Module " + m.next.n + " takes ~" + m.mins + " min. Then you can rest.");
  const forms = [...new Set(Object.values(PACKS).map((p) => p.chapter.form))];
  const act = S.profile.startChapter ? nextAction() : null, curCh = act && act.id ? CARDS[act.id].chapter.id : nextNew ? CARDS[nextNew].chapter.id : S.profile.startChapter;
  const chBars = (f) => Object.values(PACKS).filter((p) => p.chapter.form === f).map((p, i) => {
    const n = p.cards.length, d = p.cards.filter((c) => learned(c.id)).length, h = n ? d / n : 0;
    return '<button class="cbar ' + pastel(i) + '" data-ch="' + p.chapter.id + '" aria-label="T' + f + " Bab " + p.chapter.no + ": " + d + L(" daripada ", " of ") + n + L(" kad", " cards") + '" title="' + esc(p.chapter.title) + '"><span class="cb-t"><i style="height:' + Math.max(6, Math.round(h * 100)) + '%"></i></span><span class="cb-n">' + p.chapter.no + '</span><span class="cb-v">' + d + "/" + n + "</span></button>";
  }).join("");
  view.innerHTML = '<div class="home">' +
    '<section class="hhero2"><div class="hh-txt"><span class="hi script">' + L("Hai, ", "Hi, ") + esc(S.profile.arkib || L("Anak yang Berbakat", "Talented One")) + '</span><h1>' + L("Apa kita jejak hari ini?", "What shall we trace today?") + '</h1><p class="hh-say">' + (!S.profile.startChapter ? L("Teka satu cerita Sejarah di bawah. Saya tunjuk jalan.", "Guess one History story below. I'll show the way.") : act ? act.say : say) + "</p>" +
    (act ? '<button class="hh-cta" id="hh-go">' + act.label + '</button><a class="hh-alt" href="#hari-ini">' + L("Senarai Hari Ini", "Today's list") + (m.todo.length ? " · " + m.todo.length + L(" modul", " modules") : "") + "</a>" : "") + "</div>" + cikgu(m.next || !S.profile.startChapter ? "satu" : "tepuk", "hh-av") + "</section>" +
    (!S.profile.startChapter ? firstStory() : "") +
    '<label class="search">' + svgI("search") + '<input id="srch" type="search" autocomplete="off" placeholder="' + L("Cari fakta, tokoh atau tarikh…", "Search facts, people or dates…") + '"></label>' +
    '<div id="sres" class="sres" hidden></div>' +
    '<div class="stats">' +
      '<a class="stat p-lilac" href="#saya"><span class="st-h">' + ic3("lvl", "st-i3") + L("Level", "Level") + '</span><span class="st-row"><b class="num">' + lv.level + '</b>' + ring(pct, 34, 4, "") + '</span><span class="st-s">' + (lv.next ? (lv.next - xp) + L(" XP lagi", " XP to go") : L("Tahap tertinggi", "Top level")) + "</span></a>" +
      '<a class="stat p-sage" href="#galeri"><span class="st-h">' + ic3("kad", "st-i3") + L("Kad", "Cards") + '</span><span class="st-row"><b class="num">' + nLearned + '</b><small>/ ' + ids.length + '</small></span><span class="st-s">' + (dueN ? dueN + L(" perlu ulang", " to review") : L("kad dibuka", "cards opened")) + "</span></a>" +
      '<a class="stat p-butter" href="#peta"><span class="st-h">' + ic3("wilayah", "st-i3") + L("Peta", "Map") + '</span><span class="st-row"><b class="num">' + b.pct + '</b><small>%</small></span><span class="st-s">' + b.ok + L(" wilayah cerah", " bright") + "</span></a></div>" +
    (S.profile.startChapter && curCh && PACKS[curCh] ? (() => { const p = PACKS[curCh], n = p.cards.length, d = p.cards.filter((c) => learned(c.id)).length;
      return '<button class="card curch" data-ch="' + curCh + '"><span class="cc-t"><span class="small muted">' + L("Bab semasa", "Current chapter") + " · T" + p.chapter.form + " Bab " + p.chapter.no + "</span><b>" + esc(p.chapter.title) + '</b><span class="bar"><i style="width:' + Math.round((d / n) * 100) + '%"></i></span></span><span class="cc-n"><b>' + d + "/" + n + "</b><small>" + L("kad dipelajari", "cards learned") + "</small></span></button>" +
        '<a class="small cc-link" href="#carta" id="tocharts">' + L("Lihat carta kemajuan semua bab", "See the progress charts for every chapter") + " ›</a>"; })() : "") +
    '<div class="sec-h"><h2>' + L("Ikut mood kamu", "Pick your mood") + '</h2></div><div class="moods">' +
      '<a class="moodc2 p-blue" href="#baca"><b>' + L("Baca", "Read") + "</b><span>" + L("Infografik dan cerita", "Infographics and stories") + "</span>" + cikgu("baca") + "</a>" +
      '<a class="moodc2 p-peach" href="#jawab"><b>' + L("Jawab", "Answer") + "</b><span>" + L("Latihan soalan", "Practice questions") + "</span>" + cikgu("tulis") + "</a>" +
      '<a class="moodc2 p-sage" href="#main"><b>' + L("Main", "Play") + "</b><span>" + L("Game Sejarah", "History games") + "</span>" + cikgu("kad") + "</a></div>" +
    '<div class="sec-h"><h2>' + L("Kad wilayah", "Territory cards") + '</h2><a href="#galeri">' + L("Lihat semua", "See all") + "</a></div>" +
    '<div class="carousel" id="car"></div>' +
    '<div class="sec-h" id="charts"><h2>' + L("Kemajuan bab", "Chapter progress") + '</h2></div><p class="small muted chartnote">' + L("Peratus kad yang sudah dipelajari dalam setiap bab. Ini bukan status ingatan: kad yang perlu diulang ditunjuk oleh kabus di Peta.", "The share of cards already learned in each chapter. This is not memory status: cards that need review show as fog on the Map.") + "</p>" +
    '<div class="radials">' + forms.map((f) => radialCard(f)).join("") + "</div>" +
    '<div class="sec-h"><h2>' + L("Teroka", "Explore") + "</h2><span class='small muted'>" + b.pct + L("% peta cerah", "% of map bright") + "</span></div>" +
    '<div class="tiles">' + [
      ["hari", "#hari-ini", L("Hari Ini", "Today"), "t-y"], ["kilat", "kilat", "Kilat", "t-g"], ["peta", "#peta", L("Peta Masa", "Time Map"), "t-b"],
      ["galeri", "#galeri", L("Galeri", "Gallery"), "t-p"], ["boss", "boss", "Finale", "t-r"], ["guru", "#guru", "GURU-AI", "t-t"]
    ].map(([k, href, lab, tc]) => (href[0] === "#" ? '<a class="tile2" href="' + href + '">' : '<button class="tile2" data-go="' + href + '">') + (k === "guru" ? '<span class="tic3 tg">' + cikgu("phone") + "</span>" : '<span class="tic3">' + ic3(k) + "</span>") + "<span>" + lab + "</span>" + (href[0] === "#" ? "</a>" : "</button>")).join("") + "</div>" +
    '<div class="card">' + weekHTML() + "</div></div>";
  let car = "";
  for (const [i, id] of ids.entries()) {
    const k = CARDS[id], s = status(id), c = S.cards[id], im = c && c.drawingId ? await getImg(c.drawingId) : null;
    const act = !learned(id) ? (id === nextNew ? L("Seterusnya", "Up next") : L("Belum dibuka", "Locked")) : ["amber", "grey"].includes(s) ? L("Ulang", "Review") : L("Lihat", "View");
    car += '<button class="fcard ' + chTone(k.chapter.id) + '" data-id="' + id + '"><span class="fc-art">' + (im ? '<img src="' + im + '" alt="">' : cardArt(k, i % 3)) + '<span class="fc-st">' + stLabel(s) + "</span></span>" +
      '<span class="fc-b"><b>' + esc(k.title) + '</b><span class="small muted">T' + k.chapter.form + " Bab " + k.chapter.no + " · " + esc(k.sub) + '</span><span class="fc-go' + (["amber", "grey"].includes(s) || id === nextNew ? " hot" : "") + '">' + act + "</span></span></button>";
  }
  $("#car").innerHTML = car;
  $$(".fcard").forEach((x) => x.addEventListener("click", () => {
    const id = x.dataset.id, s = status(id); snd("tap");
    if (learned(id) && ["amber", "grey"].includes(s)) runIngat(id, false);
    else if (!learned(id) && id === nextNew && S.profile.startChapter) location.hash = "hari-ini";
    else cardSheet(id);
  }));
  if (!S.profile.startChapter) bindFirstStory();
  if ($("#hh-go")) $("#hh-go").addEventListener("click", () => { snd("tap"); act.go(); });
  if ($("#tocharts")) $("#tocharts").addEventListener("click", (e) => { e.preventDefault(); $("#charts").scrollIntoView({ behavior: RM() ? "auto" : "smooth" }); });
  $$("[data-ch]").forEach((x) => { x.addEventListener("click", () => chapterSheet(x.dataset.ch)); x.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); chapterSheet(x.dataset.ch); } }); });
  $$("[data-go]").forEach((x) => x.addEventListener("click", () => {
    if (x.dataset.go === "kilat") { if (Object.keys(CARDS).some((id) => learned(id) && CARDS[id].mcq.length)) runKilat(); else toast(L("Kilat dibuka selepas kad pertama.", "Kilat opens after your first card.")); }
    else if (hasBoss) chapterSheet(hasBoss.chapter.id); else toast(L("Finale dibuka selepas semua kad dalam satu bab dipelajari.", "The Finale opens once every card of a chapter is learned."));
  }));
  const sr = $("#srch"), box = $("#sres");
  sr.addEventListener("input", () => {
    const hits = searchFacts(sr.value, 6); box.hidden = !sr.value.trim();
    box.innerHTML = hits.length ? hits.map((h) => '<button class="sr" data-id="' + h.id + '"><b>' + esc(h.text) + '</b><span class="small muted">' + esc(CARDS[h.id].title) + " · T" + CARDS[h.id].chapter.form + " Bab " + CARDS[h.id].chapter.no + "</span></button>").join("") : '<p class="small muted" style="margin:6px 4px">' + L("Tiada padanan. Cuba tanya GURU-AI.", "No match. Try asking GURU-AI.") + "</p>";
    $$(".sr", box).forEach((x) => x.addEventListener("click", () => cardSheet(x.dataset.id)));
  });
}
/* local search over the packs (also GURU-AI's offline answer): token overlap, accents and case folded */
const fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const STOP = new Set("apa apakah siapa bila bilakah kenapa mengapa bagaimana yang dan di ke dari pada untuk dengan ini itu ialah adalah the of a an is was what who when why how in on to and".split(" "));
function searchFacts(q, max, prefCh) {
  const toks = fold(q).split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !STOP.has(t)); if (!toks.length) return [];
  const rows = [];
  Object.values(CARDS).forEach((k) => {
    k.facts.forEach((f) => rows.push({ id: k.id, fid: f.id, page: factPage(k.id, f), text: f.text, hay: fold(f.text), t: fold(k.title) }));
    k.sequence.forEach((e) => rows.push({ id: k.id, text: e.show + ": " + e.label, hay: fold(e.show + " " + e.label + " " + e.date), t: fold(k.title) }));
  });
  return rows.map((r) => ({ ...r, sc: toks.reduce((s, t) => s + (r.hay.includes(t) ? (t.length > 4 ? 2 : 1) : r.t.includes(t) ? 0.3 : 0), 0) })).filter((r) => r.sc >= 1).map((r) => (prefCh && CARDS[r.id].chapter.id === prefCh ? { ...r, sc: r.sc + 1.5 } : r)).sort((a, b) => b.sc - a.sc).slice(0, max || 5);
}

/* =====================================================================
   GUIDANCE LEVEL (7 Dec 2026): more help at low levels, less as he levels up.
   Clues beyond the free ones are a lifeline that costs marks (a clued fact counts half in Ingat;
   a clued Jawab part loses one mark). A parent can fix the level under Ibu bapa.
   ===================================================================== */
const TIERS = [["Panduan penuh", "Full guidance"], ["Panduan separa", "Partial guidance"], ["Panduan ringan", "Light guidance"]];
const tier = () => { const o = S.profile.guideTier; if (o != null && o !== "auto") return +o; const l = lvl().level; return l <= 3 ? 0 : l <= 6 ? 1 : 2; };
const tierName = (t) => L(TIERS[t][0], TIERS[t][1]);
const FREE_CLUES = { ingat: [3, 1, 0], jawab: [2, 1, 0] };
const freeIngat = () => FREE_CLUES.ingat[tier()] + (has("petunjuk") ? 1 : 0);
const panelsOf = (k) => (k.guide && k.guide.panels) || [{ t: k.title, f: k.facts.map((f) => f.id) }];
const sketchOf = (k, fid) => (k.guide && k.guide.sketch && k.guide.sketch[fid]) || "";
/* faint layout on the drawing pad: one box per panel, a time line along the bottom */
function guideDraw(k, t) {
  if (t >= 2) return null;
  const P = panelsOf(k), seq = k.sequence || [];
  return (c, W, H) => {
    const g = W * 0.025, top = H * 0.04, bottom = H * 0.76, n = P.length, cols = n === 4 ? 2 : n, rows = n === 4 ? 2 : 1;
    const bw = (W - g * (cols + 1)) / cols, bh = (bottom - top - g * (rows - 1)) / rows;
    c.save(); c.setLineDash([W * 0.012, W * 0.01]); c.lineWidth = Math.max(1, W / 420); c.strokeStyle = "#C3CCDA"; c.fillStyle = "#A3AEC0"; c.font = "600 " + Math.round(W * 0.026) + "px sans-serif"; c.textBaseline = "top";
    P.forEach((p, i) => { const x = g + (i % cols) * (bw + g), y = top + Math.floor(i / cols) * (bh + g); c.beginPath(); if (c.roundRect) c.roundRect(x, y, bw, bh, W * 0.02); else c.rect(x, y, bw, bh); c.stroke(); c.fillText(p.t, x + W * 0.015, y + W * 0.012, bw - W * 0.03); });
    const ly = H * 0.86; c.setLineDash([]); c.beginPath(); c.moveTo(g, ly); c.lineTo(W - g, ly); c.stroke();
    c.font = "600 " + Math.round(W * 0.022) + "px sans-serif"; c.textAlign = "center";
    seq.forEach((e, i) => { const x = g + ((i + 0.5) / seq.length) * (W - 2 * g); c.beginPath(); c.moveTo(x, ly - H * 0.02); c.lineTo(x, ly + H * 0.02); c.stroke(); if (t === 0) c.fillText(e.show, x, ly + H * 0.035); });
    c.restore();
  };
}

/* =====================================================================
   IKUT MOOD: Baca (reading + infographic) · Jawab (practice) · Main (games). No XP here, except a
   structured answer above his best (the usual Jawab rule).
   ===================================================================== */
let MOOD_CH = null;
const moodCh = () => { if (!MOOD_CH || !PACKS[MOOD_CH]) { const nx = cardOrder().find((id) => !learned(id)); MOOD_CH = nx ? CARDS[nx].chapter.id : S.profile.startChapter || Object.keys(PACKS)[0]; } return MOOD_CH; };
function chChips(onPick) {
  return '<div class="chips2" role="group" aria-label="Bab">' + Object.values(PACKS).map((p) => '<button class="c2' + (p.chapter.id === moodCh() ? " on" : "") + '" data-mch="' + p.chapter.id + '">T' + p.chapter.form + " Bab " + p.chapter.no + "</button>").join("") + "</div>";
}
function bindChips(again) { $$("[data-mch]").forEach((b) => b.addEventListener("click", () => { MOOD_CH = b.dataset.mch; again(); })); }
const moodHead = (title, sub, ic) => '<div class="moodhead ' + ic + '"><a class="back2" href="#utama" aria-label="' + L("Kembali", "Back") + '">‹</a><div><h1>' + title + '</h1><span>' + sub + "</span></div>" + (MOOD_POSE[ic] ? cikgu(MOOD_POSE[ic], "mh-av") : "") + "</div>";

/* ---------- Baca ---------- */
function viewBaca(cardId, onBack) {
  const p = PACKS[moodCh()];
  if (!cardId) {
    view.innerHTML = '<div class="home">' + moodHead(L("Baca", "Read"), L("Infografik dan cerita ringkas, ikut bab.", "Infographics and short stories, by chapter."), "m-baca") + chChips() +
      '<div class="rlist">' + p.cards.map((k, i) => '<button class="rcard ' + chTone(p.chapter.id) + '" data-rc="' + k.id + '"><span class="rc-art">' + cardArt(k, i) + '</span><span class="rc-b"><b>' + esc(k.title) + '</b><span class="small muted">' + L("Subtopik ", "Subtopic ") + esc(k.sub) + " · " + panelsOf(k).length + L(" bahagian · ", " parts · ") + k.facts.length + L(" fakta", " facts") + "</span></span></button>").join("") + "</div></div>";
    bindChips(() => viewBaca()); $$("[data-rc]").forEach((b) => b.addEventListener("click", () => viewBaca(b.dataset.rc))); return;
  }
  const k = CARDS[cardId], seq = k.sequence || [], P = panelsOf(k), fx2 = Object.fromEntries(k.facts.map((f) => [f.id, f]));
  const W = 640, gap = W / (seq.length + 1);
  view.innerHTML = '<div class="home infog">' +
    '<div class="ig-hero p-lilac"><button class="back2 lt" id="rb" aria-label="' + L("Kembali", "Back") + '">‹</button><span class="small">T' + k.chapter.form + " Bab " + k.chapter.no + " · " + esc(k.chapter.era) + "</span><h1>" + esc(k.title) + '</h1><span class="small">' + L("Subtopik ", "Subtopic ") + esc(k.sub) + "</span>" + cikgu("baca", "ig-av") + "</div>" +
    (k.hook && k.hook.scenes ? '<div class="card story p-butter"><h2>' + L("Cerita ringkas", "The story") + "</h2>" + k.hook.scenes.map((s) => "<p>" + esc(s.t) + "</p>").join("") + "</div>" : "") +
    '<div class="card tlcard p-blue"><h2>' + L("Garis masa", "Time line") + '</h2><div class="tlwrap"><svg viewBox="0 0 ' + W + ' 150" role="img" aria-label="' + L("Garis masa", "Time line") + '"><line x1="20" y1="60" x2="' + (W - 20) + '" y2="60" class="tl-line"/>' +
      seq.map((e, i) => { const x = gap * (i + 1); return '<circle cx="' + x + '" cy="60" r="9" class="tl-dot"/><text x="' + x + '" y="38" text-anchor="middle" class="tl-d">' + esc(e.show) + "</text>" + wrapSvg(e.label, x, 86, 18, Math.max(12, Math.floor(gap / 7.2))); }).join("") + "</svg></div></div>" +
    P.map((pn, i) => '<div class="card ig-panel ' + pastel(i) + '"><div class="ig-ph"><span class="ig-no">' + (i + 1) + "</span><h2>" + esc(pn.t) + "</h2></div><ul>" + pn.f.map((fid) => "<li><b>" + esc(fx2[fid].text) + "</b>" + (sketchOf(k, fid) ? '<span class="small muted">' + L("Idea lukisan: ", "Sketch idea: ") + esc(sketchOf(k, fid)) + "</span>" : "") + "</li>").join("") + "</ul></div>").join("") +
    coach("satu", "<b>" + L("Cuba sekarang", "Try now") + "</b><br>" + L("Tutup skrin, kemudian sebut 3 fakta yang kamu ingat. Bila sedia, lukis kad ini dalam Hari Ini.", "Close the screen and say 3 facts you remember. When ready, draw this card in Today."), "card") +
    (() => { // what to do with this card now: review if due, free practice if learned or out of turn, the day's module if it is next
      const st = status(cardId), isNext = buildModules().some((m) => m.items.some((x) => x.kind === "new" && x.id === cardId && !x.done));
      const b = learned(cardId) ? (["amber", "grey"].includes(st) ? ["rev", L("Ulang kad ini sekarang", "Review this card now"), L("Tiba masa ulang kaji: XP dan jadual dikira.", "The review is due: XP and schedule count.")] : ["free", L("Latihan bebas: ingat semula kad ini", "Free practice: recall this card"), L("Latihan awal: tiada XP, jadual tidak berubah.", "Early practice: no XP, schedule unchanged.")])
        : isNext && S.profile.startChapter ? ["day", L("Lukis kad ini dalam Hari Ini", "Draw this card in Today"), L("Kad ini giliran kamu hari ini.", "This card is your turn today.")]
        : k.mcq.length ? ["mcq", L("Latihan bebas: " + Math.min(5, k.mcq.length) + " soalan kad ini", "Free practice: " + Math.min(5, k.mcq.length) + " questions on this card"), L("Kad ini belum giliran. Latihan bebas tidak menanda kad sebagai dipelajari.", "This card is not next yet. Free practice does not mark it as learned.")] : null;
      return '<div class="cta stack">' + (b ? '<button class="btn wide" id="rd-act" data-act="' + b[0] + '">' + b[1] + '</button><span class="small muted" style="text-align:center">' + b[2] + "</span>" : "") +
        (onBack ? '<button class="btn ghost wide" id="rb2">' + L("Kembali ke keputusan", "Back to the result") + "</button>" : "") + "</div>"; })() + "</div>";
  $("#rb").addEventListener("click", () => (onBack ? onBack() : viewBaca())); if (onBack) $("#rb2").addEventListener("click", onBack); window.scrollTo(0, 0);
  if ($("#rd-act")) $("#rd-act").addEventListener("click", (e) => {
    const a = e.currentTarget.dataset.act; snd("tap");
    if (a === "rev" || a === "free") runIngat(cardId, false); else if (a === "day") location.hash = "hari-ini";
    else runPractice(k.chapter.id, shuffle(k.mcq.map((q, j) => ({ k, q, j }))).slice(0, 5), L("Latihan bebas", "Free practice"));
  });
}
function wrapSvg(text, x, y, lh, max) {
  const words = String(text).split(" "), lines = []; let cur = "";
  words.forEach((w) => { if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }); if (cur) lines.push(cur);
  return '<text x="' + x + '" y="' + y + '" text-anchor="middle" class="tl-l">' + lines.slice(0, 3).map((l, i) => '<tspan x="' + x + '" dy="' + (i ? lh : 0) + '">' + esc(l) + "</tspan>").join("") + "</text>";
}

/* ---------- Jawab (practice) ---------- */
function viewJawab() {
  const p = PACKS[moodCh()], n = p.cards.reduce((a, k) => a + k.mcq.length, 0), sd = silapDue().length, sn = Object.keys(silapBox().items).length;
  view.innerHTML = '<div class="home">' + moodHead(L("Jawab", "Answer"), L("Latihan soalan ikut bab. Tiada XP untuk latihan objektif.", "Practice by chapter. Objective practice gives no XP."), "m-jawab") + chChips() +
    '<button class="mission" id="mcq"><span class="ms-ic t-g">' + svgI("kilat") + '</span><span class="ms-t"><span class="small">' + L("Kertas 1 · tanpa had masa", "Paper 1 · untimed") + "</span><b>" + L("Latihan objektif", "Objective practice") + " · " + Math.min(10, n) + L(" soalan", " questions") + '</b></span><span class="ms-go">' + L("Mula", "Start") + "</span></button>" +
    (sn ? '<button class="mission" id="silap"' + (sd ? "" : " disabled") + '><span class="ms-ic t-r">' + svgI("hari") + '</span><span class="ms-t"><span class="small">' + L("Semua bab · ", "All chapters · ") + sn + L(" soalan dalam buku", " in the book") + "</span><b>Buku Silap · " + (sd ? sd + L(" untuk hari ini", " for today") : L("tiada untuk hari ini", "none today")) + "</b></span>" + (sd ? '<span class="ms-go">' + L("Mula", "Start") + "</span>" : "") + "</button>" : "") +
    (window.UJI ? window.UJI.mission() : "") + // Simulasi Kertas 1 dan 2 (uji.js)
    '<a class="mission" href="#kbat"><span class="ms-ic t-p">' + svgI("guru") + '</span><span class="ms-t"><span class="small">' + L("Kertas 2 · langkah demi langkah", "Paper 2 · step by step") + "</span><b>" + L("KBAT · bina hujah", "KBAT · build an argument") + '</b></span><span class="ms-go">' + L("Mula", "Start") + "</span></a>" +
    (window.DETEKTIF ? window.DETEKTIF.mission(moodCh()) : "") + // Detektif Sejarah (detektif.js): the chapter's case, else the pilot case
    '<div class="sec-h"><h2>' + L("Soalan struktur (Kertas 2)", "Structured items (Paper 2)") + "</h2></div>" +
    '<div class="stack">' + p.cards.map((k) => { const c = S.cards[k.id], ok = learned(k.id); return '<div class="card row" style="justify-content:space-between"><span><b>' + esc(k.title) + '</b><br><span class="small muted">' + (ok ? (c.jawabBest != null ? L("Terbaik ", "Best ") + c.jawabBest + "/10" : L("Belum dijawab", "Not answered yet")) : L("Dibuka selepas kad ini dipelajari", "Opens after this card is learned")) + "</span></span>" + (ok ? '<button class="btn ghost" data-jw="' + k.id + '">' + L("Jawab", "Answer") + "</button>" : '<span class="chip">' + ico("new") + "</span>") + "</div>"; }).join("") + "</div></div>";
  bindChips(viewJawab);
  $("#mcq").addEventListener("click", () => runPractice(moodCh()));
  if ($("#silap")) $("#silap").addEventListener("click", () => { snd("tap"); runSilap(); });
  $$("[data-jw]").forEach((b) => b.addEventListener("click", () => stepJawab(b.dataset.jw, false)));
}
/* Objective practice. The result names what to do next: at most two cards to read again (straight to the card, and back to this result)
   and a retry of only the missed questions. A retry never adds a second "done" record; only the first run is logged in S.practice. */
function runPractice(chId, redo, title, note) {
  const pool = redo ? redo.slice() : shuffle(PACKS[chId].cards.flatMap((k) => k.mcq.map((q, j) => ({ k, q, j })))).slice(0, 10); let i = 0, right = 0, fixed = 0, logged = false; const wrong = [];
  const fin = () => {
    if (!logged) {
      logged = true; noteDay();
      if (!redo) { S.practice = S.practice || []; S.practice.push({ date: today(), ch: chId, right, total: pool.length, fixed, miss: wrong.map((w) => w.k.id + "#" + w.j) }); if (S.practice.length > 200) S.practice = S.practice.slice(-200); save(); }
    }
    const by = {}; wrong.forEach((w) => (by[w.k.id] = (by[w.k.id] || 0) + 1));
    const topics = Object.keys(by).sort((a, b) => by[b] - by[a]).slice(0, 2);
    view.innerHTML = '<div class="endcard brk">' + ring(right / pool.length, 120, 10, '<text x="60" y="68" text-anchor="middle" class="lvn" style="font-size:28px">' + right + "/" + pool.length + "</text>") + "<h1>" + (title ? esc(title) + L(" selesai", " done") : redo ? L("Ulangan selesai", "Retry done") : L("Latihan selesai", "Practice done")) + "</h1>" +
      '<p class="small muted" style="margin:-4px 0 6px">' + L("Skor ikut cubaan pertama", "Score from first tries") + (fixed ? " · " + fixChip().replace("</span>", " " + fixed + "</span>") : "") + "</p>" + (note ? '<p class="small muted">' + note() + "</p>" : "") +
      (wrong.length
        ? '<p class="muted">' + L("Baca semula kad ini dulu, kemudian cuba soalan yang tersilap.", "Read this card again first, then retry the questions you missed.") + '</p><div class="stack" style="width:100%;max-width:400px">' +
          topics.map((cid) => '<div class="card topicrow"><span><b>' + esc(CARDS[cid].title) + '</b><br><span class="small muted">' + by[cid] + L(" soalan tersilap", by[cid] > 1 ? " questions missed" : " question missed") + '</span></span><button class="btn ghost sm" data-read="' + cid + '">' + L("Baca kad ini", "Read this card") + "</button></div>").join("") +
          '<button class="btn wide" id="redo">' + L("Cuba " + wrong.length + " soalan yang tersilap", "Retry the " + wrong.length + " missed question" + (wrong.length > 1 ? "s" : "")) + '</button><button class="btn ghost wide" id="again">' + L("Latihan baharu", "New practice") + "</button></div>"
        : '<p class="muted">' + (title ? L("Semua betul. Bagus!", "All correct. Well done!") : redo ? L("Semua yang tersilap tadi dah betul. Bagus!", "Everything you missed is right now. Well done!") : L("Semua betul! Cuba cabaran seterusnya.", "All correct! Try the next challenge.")) + '</p><div class="stack" style="width:100%;max-width:400px"><button class="btn wide" id="nxg">' + L("Main Susun Masa bab ini", "Play Time Line Rush for this chapter") + '</button><button class="btn ghost wide" id="again">' + L("Latihan baharu", "New practice") + '</button><a class="btn ghost wide" href="#hari-ini">' + L("Pergi ke Hari Ini", "Go to Today") + "</a></div>") + "</div>";
    window.scrollTo(0, 0);
    $("#again").addEventListener("click", () => runPractice(chId));
    if ($("#redo")) $("#redo").addEventListener("click", () => runPractice(chId, wrong));
    if ($("#nxg")) $("#nxg").addEventListener("click", () => gameSusun(chId));
    $$("[data-read]").forEach((b) => b.addEventListener("click", () => viewBaca(b.dataset.read, fin)));
  };
  const ask = () => {
    if (i >= pool.length) return fin();
    const { k, q } = pool[i], opts = shuffle(q.o.map((t, j) => ({ t, ok: j === 0 })));
    view.innerHTML = '<div style="max-width:640px;margin:0 auto">' + head(title || (redo ? L("Soalan yang tersilap", "Missed questions") : L("Latihan objektif", "Objective practice")), (i + 1) + "/" + pool.length + " · " + esc(k.title)) + '<div class="card"><h2 style="margin-top:0">' + esc(q.q) + '</h2><div class="opts">' + opts.map((o, j) => '<button class="opt" data-o="' + j + '">' + "ABCD"[j] + ". " + esc(o.t) + "</button>").join("") + '</div><div id="why"><button class="skb" id="ghint">' + L("Tersekat? Minta satu petunjuk daripada GURU-AI", "Stuck? Ask GURU-AI for one hint") + "</button></div></div></div>";
    bindBack(() => { location.hash = "jawab"; route(); });
    $("#ghint").addEventListener("click", () => openGuru({ card: k.id, kind: "hint", q: q.q, key: q.o[0], from: "jawab", task: L("soalan latihan", "the practice question"), back: ask }));
    const reveal = retryOpts($$(".opt"), (j) => opts[j].ok, {
      wrong: (n) => { if (n === 1) { wrong.push(pool[i]); silapMark(k.id + "#" + pool[i].j, false); } $("#why").innerHTML = tryBox() + '<button class="skb" id="shw" style="margin-top:8px">' + L("Tunjuk jawapan", "Show the answer") + "</button>"; $("#shw").addEventListener("click", () => reveal()); },
      done: (r) => {
        if (r.first) { right++; silapMark(k.id + "#" + pool[i].j, true); } else if (r.fixed) fixed++;
        $("#why").innerHTML = afterBox(r, q.w || "") + '<button class="btn wide" id="nq" style="margin-top:10px">' + (i + 1 < pool.length ? L("Seterusnya", "Next") : L("Lihat skor", "See score")) + "</button>" + (r.first ? "" : '<button class="btn ghost wide" id="gwhy" style="margin-top:8px">' + L("Tanya GURU-AI kenapa", "Ask GURU-AI why") + "</button>");
        $("#nq").addEventListener("click", () => { i++; ask(); });
        if ($("#gwhy")) $("#gwhy").addEventListener("click", () => openGuru({ card: k.id, kind: "why", q: q.q, key: q.o[0], from: "jawab", task: L("latihan", "the practice"), back: () => { i++; ask(); } }));
      }
    });
  };
  ask();
}

/* ---------- Main (games) ---------- */
function viewMain() {
  const g = S.games || {};
  view.innerHTML = '<div class="home">' + moodHead(L("Main", "Play"), L("Game Sejarah ringkas. Tiada XP, cuma rekod terbaik kamu.", "Short History games. No XP, just your best record."), "m-main") + chChips() +
    '<div class="games"><button class="game g1" data-g="susun"><span class="tic t-b">' + svgI("hari") + '</span><b>' + L("Susun Masa", "Time Line Rush") + '</b><span class="small">' + L("Susun 5 peristiwa ikut masa", "Put 5 events in order") + "</span>" + (g.susun ? '<span class="chip">' + L("Terbaik ", "Best ") + g.susun + "/4</span>" : "") + '</button>' +
    '<button class="game g2" data-g="padan"><span class="tic t-p">' + svgI("galeri") + '</span><b>' + L("Padan Tarikh", "Date Match") + '</b><span class="small">' + L("Padankan tarikh dengan peristiwa", "Match dates to events") + "</span>" + (g.padan != null ? '<span class="chip">' + L("Terbaik ", "Best ") + g.padan + L(" silap", " misses") + "</span>" : "") + "</button></div></div>";
  bindChips(viewMain);
  $$("[data-g]").forEach((b) => b.addEventListener("click", () => (b.dataset.g === "susun" ? gameSusun(moodCh()) : gamePadan(moodCh()))));
}
const chEvents = (chId) => { const seen = new Set(); return PACKS[chId].cards.flatMap((k) => k.sequence).filter((e) => { const key = e.date + e.label; if (seen.has(key)) return false; seen.add(key); return true; }); };
/* Fair dates. An event's date is only as precise as what the pupil is shown: "1946" covers the whole year, "Apr 1946" the month,
   "abad ke-15" the century. Two events can be ordered only when those spans do not overlap; otherwise either order is accepted. */
function span(e) {
  const d = String(e.date), sh = String(e.show).trim(), y = d.slice(0, 4), m = d.slice(5, 7);
  if (/^\d{1,4}( M)?$/.test(sh)) return [y + "-00", y + "-99"];
  if (/^[A-Za-z]+ \d{4}$/.test(sh)) return m ? [y + "-" + m + "-00", y + "-" + m + "-99"] : [y + "-00", y + "-99"];
  if (/^abad/i.test(sh)) return [y.slice(0, 2) + "00-00", y.slice(0, 2) + "99-99"];
  return [d, d];
}
const clearlyBefore = (a, b) => span(a)[1] < span(b)[0];
const sameTime = (a, b) => !clearlyBefore(a, b) && !clearlyBefore(b, a);
const byTime = (a, b) => (clearlyBefore(a, b) ? -1 : clearlyBefore(b, a) ? 1 : 0);
/* adjacent pairs that are not clearly out of order (a tie counts as right) */
const fairPairs = (list) => { let n = 0; for (let i = 1; i < list.length; i++) if (!clearlyBefore(list[i], list[i - 1])) n++; return n; };
/* up to n events of a chapter that can all be told apart by the date shown (for the games) */
function distinctEvents(chId, n) {
  const out = [];
  for (const e of shuffle(chEvents(chId))) { if (out.length >= n) break; if (out.every((x) => !sameTime(x, e) && x.show !== e.show)) out.push(e); }
  return out;
}
function gameSusun(chId) {
  const evs = distinctEvents(chId, 5), right = evs.slice().sort(byTime); let pick = [], first = null;
  const draw = () => {
    view.innerHTML = '<div style="max-width:640px;margin:0 auto">' + head(L("Susun Masa", "Time Line Rush"), L("Ketik peristiwa paling awal dahulu", "Tap the earliest event first")) +
      '<ol class="tl">' + right.map((_, i) => '<li class="' + (pick[i] ? "filled" : "") + '"><div class="slot">' + (pick[i] ? esc(pick[i].label) : L("Kosong", "Empty")) + "</div></li>").join("") + "</ol>" +
      '<div class="pool">' + evs.filter((e) => !pick.includes(e)).map((e) => '<button class="ev" data-e="' + evs.indexOf(e) + '">' + esc(e.label) + "</button>").join("") + "</div>" +
      '<div class="cta row"><button class="btn ghost" id="undo">' + L("Undur", "Undo") + '</button><button class="btn" style="flex:1" id="chk"' + (pick.length < evs.length ? " disabled" : "") + ">" + L("Semak", "Check") + "</button></div></div>";
    bindBack(() => { location.hash = "main"; route(); });
    $$(".ev").forEach((b) => b.addEventListener("click", () => { pick.push(evs[+b.dataset.e]); snd("tap"); draw(); }));
    $("#undo").addEventListener("click", () => { pick.pop(); draw(); });
    $("#chk").addEventListener("click", () => {
      const pairs = fairPairs(pick), all = pairs === evs.length - 1, isFirst = first == null;
      if (isFirst) { first = pairs; S.games = S.games || {}; S.games.susun = Math.max(S.games.susun || 0, pairs); save(); noteDay(); } // the best record counts first tries only
      view.innerHTML = '<div style="max-width:640px;margin:0 auto">' + head(L("Susun Masa", "Time Line Rush"), first + "/" + (evs.length - 1) + L(" pasangan betul", " pairs right") + (isFirst ? "" : " · " + L("cubaan pertama", "first try"))) +
        (!isFirst && all ? '<p style="text-align:center">' + fixChip() + "</p>" : "") +
        '<ol class="tl">' + right.map((e, i) => '<li class="filled' + (sameTime(pick[i], e) ? "" : " bad") + '"><div class="slot"><span class="dt">' + esc(e.show) + "</span>" + esc(e.label) + "</div></li>").join("") + "</ol>" +
        (all ? "" : '<button class="btn wide" id="fix" style="margin-top:12px">' + L("Betulkan susunan", "Put the order right") + "</button>") +
        '<div class="cta row"><button class="btn ghost" id="bk2">' + L("Tukar game", "Other games") + '</button><button class="btn" style="flex:1" id="ag">' + L("Main lagi", "Play again") + "</button></div></div>";
      if (all) fx.confetti(); snd(all ? "level" : "ok");
      $("#ag").addEventListener("click", () => gameSusun(chId)); $("#bk2").addEventListener("click", () => viewMain());
      // keep the events already in the right place from the top; the rest go back to be tapped again
      if ($("#fix")) $("#fix").addEventListener("click", () => { let n = 0; while (n < pick.length && sameTime(pick[n], right[n])) n++; pick = pick.slice(0, n); draw(); });
    });
  };
  draw();
}
function gamePadan(chId) {
  const evs = distinctEvents(chId, 4), dates = shuffle(evs.slice()); let sel = null, miss = 0; const done = new Set();
  const draw = () => {
    view.innerHTML = '<div style="max-width:640px;margin:0 auto">' + head(L("Padan Tarikh", "Date Match"), L("Ketik tarikh, kemudian peristiwanya · silap: ", "Tap a date, then its event · misses: ") + miss) +
      '<div class="match"><div class="mcol">' + dates.map((e, i) => '<button class="mt d' + (done.has(e) ? " ok" : "") + (sel === e ? " on" : "") + '" data-d="' + i + '"' + (done.has(e) ? " disabled" : "") + ">" + esc(e.show) + "</button>").join("") + '</div><div class="mcol">' + evs.map((e, i) => '<button class="mt e' + (done.has(e) ? " ok" : "") + '" data-v="' + i + '"' + (done.has(e) ? " disabled" : "") + ">" + esc(e.label) + "</button>").join("") + "</div></div>" +
      (done.size === evs.length ? '<div class="card result" style="margin-top:14px"><b>' + L("Selesai! Silap: ", "Done! Misses: ") + miss + '</b></div><div class="cta row"><button class="btn ghost" id="bk2">' + L("Tukar game", "Other games") + '</button><button class="btn" style="flex:1" id="ag">' + L("Main lagi", "Play again") + "</button></div>" : "") + "</div>";
    bindBack(() => { location.hash = "main"; route(); });
    $$("[data-d]").forEach((b) => b.addEventListener("click", () => { sel = dates[+b.dataset.d]; snd("tap"); draw(); }));
    $$("[data-v]").forEach((b) => b.addEventListener("click", () => { if (!sel) return toast(L("Pilih tarikh dulu", "Pick a date first")); const e = evs[+b.dataset.v]; if (e === sel || (e.show === sel.show && !done.has(e))) { done.add(e); if (e !== sel) { const j = dates.indexOf(sel), j2 = dates.indexOf(e); dates[j] = e; dates[j2] = sel; } snd("ok"); } else { miss++; snd("no"); fx.shake(b); } sel = null; if (done.size === evs.length) { S.games = S.games || {}; S.games.padan = S.games.padan == null ? miss : Math.min(S.games.padan, miss); save(); noteDay(); if (!miss) fx.confetti(); } draw(); }));
    if ($("#ag")) { $("#ag").addEventListener("click", () => gamePadan(chId)); $("#bk2").addEventListener("click", () => viewMain()); }
  };
  draw();
}

/* =====================================================================
   GURU-AI · chat. Questions leave the device only when a parent has switched it on (PIN) and
   the Worker answers that the AI is on; otherwise it answers locally from the cards.
   ===================================================================== */
const GURU_DEFAULT_ENDPOINT = "https://rz-tutor.arazin.workers.dev"; // rz-tutor-worker; nothing is sent until a parent ticks GURU-AI on (PIN) and the Worker says the AI is on
const G = { hist: [], part: null, health: null, busy: false, ctx: null };
/* Chat log for parents (owner's decision E2, 21 Dec 2026). Every question that went to the Worker, from the chat or as a KBAT
   comment, is kept on this device with the reply the child saw: newest last, at most GURU_LOG_MAX rows, read under Ibu bapa
   (PIN). It never leaves the device: no request carries it and the backup file leaves it out. A restore keeps it; "Padam semua"
   and "Padam sejarah chat" remove it. Offline searches of the cards are not kept, because nothing was sent. */
const GURU_LOG_KEY = "guru:log", GURU_LOG_MAX = 300;
async function guruLogGet() { const v = await store.get(GURU_LOG_KEY); return Array.isArray(v) ? v : []; }
let guruLogQ = Promise.resolve(); // one write at a time, so two replies close together cannot overwrite each other
const guruLogRun = (fn) => (guruLogQ = guruLogQ.then(fn).catch(() => {}));
function guruLog(e) {
  const row = { at: Date.now(), ch: e.ch || "", view: e.view || "guru", card: e.card || "", src: e.src === "ai" ? "ai" : "app", q: String(e.q || "").slice(0, 2000), a: String(e.a || "").slice(0, 2000) };
  return guruLogRun(async () => { const log = await guruLogGet(); log.push(row); await store.set(GURU_LOG_KEY, log.slice(-GURU_LOG_MAX)); });
}
const guruLogClear = () => guruLogRun(() => store.del(GURU_LOG_KEY));
/* The notice before the first question has a version, so a child who agreed to an earlier text sees the new one once.
   2 = what is sent, and its reply, is also kept on this device for a parent (E2). */
const GURU_NOTICE = 2, guruNoticeOk = () => S.profile.guruNotice === GURU_NOTICE;
/* Open GURU-AI from a task. ctx = { card, kind: "hint" | "why", q, key?, from, task, back }. The chapter and card travel with the question,
   and "Kembali" returns to the task exactly where it was (drafts are kept by the task itself). */
function openGuru(ctx) { G.ctx = ctx; G.part = CARDS[ctx.card].chapter.id; G.hist = []; if (location.hash === "#guru") route(); else location.hash = "guru"; }
function leaveGuru() {
  const c = G.ctx; G.ctx = null; if (!c) return;
  history.replaceState(null, "", "#" + c.from); document.body.classList.remove("in-chat");
  $$("#tabs a").forEach((a) => a.classList.toggle("on", a.dataset.r === "utama")); c.back(); window.scrollTo(0, 0);
}
const guruEndpoint = () => (S.profile.guruEndpoint || GURU_DEFAULT_ENDPOINT || "").replace(/\/+$/, "");
const guruSession = () => { let s = null; try { s = localStorage.getItem("jejak.guru.sess"); } catch (e) {} if (!s) { s = "j" + Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join(""); try { localStorage.setItem("jejak.guru.sess", s); } catch (e) {} } return s; };
async function guruHealth() {
  if (!S.profile.guruOn || !guruEndpoint()) return (G.health = { ai: false, why: "off" });
  if (G.health && G.health.at > Date.now() - 300000) return G.health;
  try { const r = await fetch(guruEndpoint() + "/v1/health?app=jejak", { cache: "no-store" }); const j = await r.json(); G.health = { ai: !!j.ai, why: j.ai ? "on" : "paused", at: Date.now() }; }
  catch (e) { G.health = { ai: false, why: "error", at: Date.now() }; }
  return G.health;
}
const GURU_FACE = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="url(#gGuru)"/><path d="M12 30c3-9 21-9 24 0v4H12z" fill="#fff" opacity=".95"/><circle cx="24" cy="19" r="8" fill="#FCE3C8"/><path d="M15.5 16.5c1-6 16-6 17 0z" fill="#1F2A44"/><rect x="18.5" y="18" width="4.5" height="3.2" rx="1.4" fill="none" stroke="#1F2A44" stroke-width="1.1"/><rect x="25" y="18" width="4.5" height="3.2" rx="1.4" fill="none" stroke="#1F2A44" stroke-width="1.1"/><path d="M23 19.5h2" stroke="#1F2A44" stroke-width="1.1"/><path d="M21.5 24c1.5 1.1 3.5 1.1 5 0" stroke="#B4553B" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M34 9l1.2 2.6L38 12.8l-2.8 1.2L34 16.6l-1.2-2.6L30 12.8l2.8-1.2z" fill="#FDE68A"/></svg>';
async function viewGuru() {
  const parts = Object.values(PACKS).map((p) => p.chapter);
  if (!G.part) { const nxt = cardOrder().find((id) => !learned(id)); G.part = (nxt ? CARDS[nxt].chapter.id : (S.profile.startChapter || parts[0].id)); }
  view.innerHTML = '<div class="chat"><div class="chat-h"><span class="gface" id="gface">' + cikgu("phone") + '</span><div class="chat-t"><b>GURU-AI</b><span class="small" id="gst">…</span></div></div>' +
    '<div class="chips2" role="group" aria-label="Bab">' + parts.map((c) => '<button class="c2' + (c.id === G.part ? " on" : "") + '" data-part="' + c.id + '">T' + c.form + " Bab " + c.no + "</button>").join("") + "</div>" +
    (G.ctx ? '<div class="gctx"><button class="btn ghost sm" id="gback">‹ ' + L("Kembali ke ", "Back to ") + esc(G.ctx.task) + '</button><span class="small muted">' + L("Tentang kad: ", "About card: ") + esc(CARDS[G.ctx.card].title) + "</span></div>" : "") +
    '<div class="msgs" id="msgs" aria-live="polite"></div><div class="sugg" id="sugg"></div>' +
    '<form class="composer" id="gform"><input id="gq" maxlength="1000" autocomplete="off" placeholder="' + L("Tanya soalan Sejarah…", "Ask a History question…") + '"><button class="send" aria-label="' + L("Hantar", "Send") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-4 16-4-7z"/><path d="m12 13 8-9"/></svg></button></form></div>';
  $$("[data-part]").forEach((x) => x.addEventListener("click", () => { G.part = x.dataset.part; $$("[data-part]").forEach((y) => y.classList.toggle("on", y === x)); renderSugg(); }));
  $("#gform").addEventListener("submit", (e) => { e.preventDefault(); const v = $("#gq").value.trim(); if (v) { $("#gq").value = ""; askGuru(v); } });
  if ($("#gback")) $("#gback").addEventListener("click", leaveGuru);
  renderMsgs(); renderSugg();
  const h = await guruHealth(), st = $("#gst"); if (!st) return;
  st.innerHTML = h.ai ? '<i class="dot on"></i>' + L("Dalam talian · jawapan dari kad JEJAK", "Online · answers from the JEJAK cards") : '<i class="dot"></i>' + (h.why === "off" ? L("Mod luar talian · cari dalam kad kamu", "Offline mode · searches your cards") : h.why === "paused" ? L("Belum dihidupkan di pelayan · cari dalam kad kamu", "Not switched on at the server · searches your cards") : L("Tak dapat dihubungi · cari dalam kad kamu", "Unreachable · searches your cards"));
}
function renderSugg() {
  const box = $("#sugg"); if (!box || G.hist.length) { if (box) box.innerHTML = ""; return; }
  if (G.ctx) {
    const c = G.ctx, lab = c.kind === "why" ? L("Terangkan kenapa", "Explain why") : L("Beri satu petunjuk", "Give me one hint");
    box.innerHTML = '<button class="sg sg-ctx">' + lab + "</button>";
    $(".sg-ctx", box).addEventListener("click", () => askGuru(c.kind === "why" ? L("Terangkan kenapa jawapannya \"" + c.key + "\" bagi soalan ini: " + c.q, "Explain why the answer is \"" + c.key + "\" for this question: " + c.q) : L("Beri satu petunjuk sahaja, jangan beri jawapan, untuk soalan ini: " + c.q, "Give me one hint only, not the answer, for this question: " + c.q)));
    return;
  }
  const p = PACKS[G.part], s = p ? [L("Kenapa " + p.cards[0].title.split(" dan ")[0] + " penting?", "Why was " + p.cards[0].title.split(" dan ")[0] + " important?"), ...(p.teach || []).slice(0, 2)] : [];
  box.innerHTML = s.map((x) => '<button class="sg">' + esc(x) + "</button>").join("");
  $$(".sg", box).forEach((b) => b.addEventListener("click", () => askGuru(b.textContent)));
}
function renderMsgs() {
  const box = $("#msgs"); if (!box) return;
  const intro = { role: "assistant", content: L("Assalamualaikum! Saya GURU-AI. Tanya apa-apa tentang bab yang kamu pilih. Saya akan bantu kamu faham dan tunjuk kad mana untuk diulang, bukan bagi jawapan untuk disalin.", "Hi! I'm GURU-AI. Ask anything about the chapter you picked. I'll help you understand and point you to the right card, not hand you answers to copy.") };
  box.innerHTML = [intro, ...G.hist].map((m) => '<div class="bub ' + (m.role === "user" ? "me" : "ai") + (m.local ? " local" : "") + '">' + (m.role === "user" ? "" : cface(m.nc ? "fikir" : "satu")) + '<div class="bt">' + esc(m.content).replace(/\n/g, "<br>") +
    (m.targets && m.targets.length ? '<div class="tg">' + m.targets.map((t) => '<button class="tgb" data-card="' + esc(t.id) + '">' + L("Buka kad: ", "Open card: ") + esc(t.label) + "</button>").join("") + "</div>" : "") + "</div></div>").join("") +
    (G.busy ? '<div class="bub ai">' + cface("fikir") + '<div class="bt typing"><i></i><i></i><i></i></div></div>' : "");
  $$("[data-card]", box).forEach((b) => b.addEventListener("click", () => { if (CARDS[b.dataset.card]) cardSheet(b.dataset.card); }));
  const gf = $("#gface"); if (gf) gf.innerHTML = cikgu(G.busy ? "fikir" : "phone");
  box.scrollTop = box.scrollHeight; const last = box.lastElementChild; if (last && last.scrollIntoView) last.scrollIntoView({ block: "end", behavior: RM() ? "auto" : "smooth" });
}
/* Why GURU-AI answered from the cards on the device: off (a parent has not switched it on), paused (the Worker's switch is off),
   capped (today's limit), unsure (the Worker could not check an answer against the cards, or the model declined), incomplete
   (the answer was cut off), error (anything else: no network, Worker down, no key). */
function guruLead(why) {
  return why === "off" ? L("GURU-AI belum disambung ke internet, jadi saya cari dalam kad kamu.", "GURU-AI isn't connected yet, so I searched your cards.")
    : why === "paused" ? L("GURU-AI belum dihidupkan di pelayan, jadi saya cari dalam kad kamu.", "GURU-AI isn't switched on at the server yet, so I searched your cards.")
    : why === "capped" ? L("GURU-AI dah capai had hari ini. Ini yang saya jumpa dalam kad kamu.", "GURU-AI has reached today's limit. Here is what your cards say.")
    : why === "unsure" ? L("GURU-AI tak dapat menyemak jawapannya dengan kad untuk soalan ini. Ini yang saya jumpa dalam kad kamu.", "GURU-AI couldn't check its answer against the cards for this question. Here is what your cards say.")
    : why === "incomplete" ? L("GURU-AI tak sempat menyiapkan jawapan. Cuba soalan yang lebih pendek. Ini yang saya jumpa dalam kad kamu.", "GURU-AI couldn't finish its answer. Try a shorter question. Here is what your cards say.")
    : L("GURU-AI tak dapat dihubungi sekarang. Ini yang saya jumpa dalam kad kamu.", "GURU-AI can't be reached right now. Here is what your cards say.");
}
const GURU_MODE_WHY = { off: "paused", capped: "capped", fallback: "unsure", refused: "unsure", incomplete: "incomplete" };
function localAnswer(q, why) {
  const lead = guruLead(why);
  const c = G.ctx, pg = (h) => (h.page != null ? L(" (hlm. ", " (p. ") + h.page + ")" : "");
  if (c && c.kind === "hint") { // a hint, not the answer: say where to look (card, part, page)
    const k = CARDS[c.card], hit = searchFacts(c.q + " " + (c.key || ""), 12, k.chapter.id).find((h) => h.id === c.card && h.fid), pn = hit && panelsOf(k).find((x) => x.f.includes(hit.fid));
    return { role: "assistant", local: true, content: lead + "\n\n" + (hit ? L("Petunjuk: jawapannya ada dalam kad \"" + k.title + "\"" + (pn ? ", bahagian \"" + pn.t + "\"" : "") + pg(hit) + ". Baca bahagian itu, tutup, kemudian cuba jawab semula.", "Hint: the answer is in the card \"" + k.title + "\"" + (pn ? ", part \"" + pn.t + "\"" : "") + pg(hit) + ". Read that part, close it, then try again.") : L("Petunjuk: baca semula kad \"" + k.title + "\", kemudian cuba jawab semula.", "Hint: read the card \"" + k.title + "\" again, then retry.")), targets: [{ id: k.id, label: k.title }] };
  }
  const hits = searchFacts(q + (c && c.key ? " " + c.key : ""), 4, G.part), ids = [...new Set(hits.map((h) => h.id))].slice(0, 3);
  const tag = (h) => (CARDS[h.id].chapter.id === G.part ? "" : L(" [bab lain: T", " [other chapter: F") + CARDS[h.id].chapter.form + " Bab " + CARDS[h.id].chapter.no + "]");
  return { role: "assistant", local: true, content: lead + "\n\n" + (hits.length ? hits.map((h) => "• " + h.text + pg(h) + tag(h)).join("\n") + "\n\n" + L("Cuba terangkan semula dengan ayat sendiri, kemudian buka kad untuk semak.", "Try to explain it in your own words, then open the card to check.") : L("Tiada fakta yang sepadan dalam kad yang ada. Semak buku teks atau tanya cikgu.", "No matching fact in the cards yet. Check the textbook or ask your teacher.")), targets: ids.map((id) => ({ id, label: CARDS[id].title })) };
}
async function askGuru(text) {
  if (G.busy) return;
  const h = await guruHealth();
  if (h.ai && !guruNoticeOk()) return guruNotice(() => askGuru(text));
  G.hist.push({ role: "user", content: text.slice(0, 1000) }); G.busy = true; renderMsgs(); renderSugg();
  let msg;
  // the card of the task goes along only while its chapter is the one chosen (a chapter chip can change G.part, even while waiting)
  const ch = G.part, where = { view: G.ctx ? G.ctx.from : "guru", anchor: G.ctx && CARDS[G.ctx.card].chapter.id === ch ? G.ctx.card : "" };
  if (!h.ai) { await new Promise((r) => setTimeout(r, RM() ? 0 : 450)); msg = localAnswer(text, h.why === "off" || h.why === "paused" ? h.why : "error"); }
  else {
    const part = ch.startsWith("t4-") ? ch.split("-")[1] : ch.replace("-", ""), hist = G.hist.filter((m) => !m.local || m.role === "user").slice(-12).map((m) => ({ role: m.role, content: m.content }));
    try {
      const r = await fetch(guruEndpoint() + "/v1/chat?app=jejak", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ app: "jejak", part, lang: prefs.lang === "en" ? "en" : "ms", session: guruSession(), code: S.profile.guruCode || "", where, messages: hist }) });
      if (r.status === 401 || r.status === 429) { msg = { role: "assistant", local: true, content: r.status === 401 ? L("Kod GURU-AI belum betul. Minta ibu atau ayah semak di Ibu bapa → GURU-AI.", "The GURU-AI code isn't right. Ask a parent to check it under Parents → GURU-AI.") : L("Terlalu banyak cubaan kod yang salah. Tunggu 10 minit, kemudian minta ibu atau ayah semak kod di Ibu bapa → GURU-AI.", "Too many wrong codes. Wait 10 minutes, then ask a parent to check the code under Parents → GURU-AI.") }; }
      else {
        const j = await r.json();
        if (!r.ok || !j.answer) throw new Error(j.error || r.status);
        const ok = /^claude/.test(j.mode || "");
        if (j.mode === "off") G.health = null;   // switched off at the Worker since the last check: the status line asks again
        msg = ok ? { role: "assistant", content: j.answer, nc: j.grounding === "not-covered", targets: (j.targets || []).filter((t) => CARDS[t.anchor || t.id]).map((t) => ({ id: t.anchor || t.id, label: CARDS[t.anchor || t.id].title })) } : localAnswer(text, GURU_MODE_WHY[j.mode] || "error");
      }
    } catch (e) { msg = localAnswer(text, "error"); }
  }
  G.busy = false; G.hist.push(msg); if (G.hist.length > 40) G.hist = G.hist.slice(-40); renderMsgs();
  if (h.ai) guruLog({ ch, view: where.view, card: where.anchor, src: msg.local ? "app" : "ai", q: text.slice(0, 1000), a: msg.content }); // sent to the Worker: kept for a parent (E2)
}
function guruNotice(then) {
  modal("<h2>" + L("Sebelum mula", "Before you start") + "</h2><p>" + L("Soalan yang kamu taip atau pilih di sini dihantar ke perkhidmatan AI (Anthropic) melalui pelayan ayah. Jangan tulis nama, nama sekolah atau butiran peribadi. GURU-AI boleh tersilap: semak dengan buku teks. Guna GURU-AI untuk faham, bukan untuk menyalin jawapan kerja sekolah.", "Questions you type or pick here go to an AI service (Anthropic) through your parent's server. Don't type names, your school or personal details. GURU-AI can be wrong: check with the textbook. Use it to understand, not to copy homework answers.") + "</p>" +
    "<p>" + L("Apa yang kamu hantar ke GURU-AI, dan balasannya, juga disimpan di device ini. Ibu atau ayah boleh membacanya di Ibu bapa.", "What you send to GURU-AI, and its replies, are also kept on this device. A parent can read them under Parents.") + "</p>" +
    '<p class="small muted">' + L("Lukisan, markah dan rekod kamu tidak dihantar. Hanya soalan kamu, dan Draf 2 bila kamu minta komen KBAT.", "Your drawings, marks and records are not sent. Only your questions, and your Draft 2 when you ask for a KBAT comment.") + '</p><button class="btn wide" id="gok">' + L("Faham", "I understand") + "</button>", true);
  $("#gok").addEventListener("click", () => { S.profile.guruNotice = GURU_NOTICE; save(); closeModal(); then(); });
}

/* =====================================================================
   S1 · PETA (map)
   ===================================================================== */
async function viewPeta() {
  const lv = lvl(), xp = xpTotal(), b = brightness(), q = buildQueue().filter((x) => !(S.today.date === today() && S.today.done.includes(x.key)));
  const mins = q.reduce((s, x) => s + x.min, 0), fogged = Object.keys(CARDS).filter((id) => status(id) === "grey").length;
  const pct = lv.next ? (xp - lv.base) / (lv.next - lv.base) : 1, ids = cardOrder();
  view.innerHTML = '<div class="split"><section>' +
    '<div class="hero"><div class="lvring">' + ring(pct, 96, 9, '<text x="48" y="46" text-anchor="middle" class="lvn">' + lv.level + '</text><text x="48" y="64" text-anchor="middle" class="lvt">Level</text>') + "</div>" +
    '<div class="herot"><span class="rank">' + esc(S.profile.arkib || lv.rank) + '</span><div class="brightline"><span class="big" id="bp">' + b.pct + '</span><span class="pc">%</span><span class="bl">' + L("peta cerah", "of the map bright") + "</span></div>" +
    '<div class="gems" aria-label="' + b.ok + " / " + b.n + '">' + ids.map((id) => '<span class="gem g-' + status(id) + '" title="' + esc(CARDS[id].title + " · " + L(STATUS[status(id)][1], STATUS[status(id)][2])) + '">' + ico(status(id)) + "</span>").join("") + "</div>" +
    '<span class="small muted">' + xp.toLocaleString() + (lv.next ? " / " + lv.next.toLocaleString() + " XP · " + esc(lv.rank) : " XP") + "</span></div></div>" +
    '<div class="mapwrap"><div class="legend">' + ["green", "amber", "grey", "gold", "new"].map((s) => "<span class='st-" + s + "'>" + ico(s) + " " + L(STATUS[s][1], STATUS[s][2]) + "</span>").join("") + '</div><div id="map"></div></div></section>' +
    '<aside class="side stack">' +
    '<a class="quest-cta" href="#hari-ini"><span class="qc-k">' + (q.length ? L("Misi hari ini", "Today's quest") : L("Selesai", "Done")) + '</span><b>' + (q.length ? q.length + L(" perkara · ~", " items · ~") + mins + " min" : L("Cukup untuk hari ni.", "Enough for today.")) + '</b><span class="qc-l">' + (q.length ? q.slice(0, 3).map((x) => qIcon(x.kind === "review" && status(x.id) === "grey" ? "reclaim" : x.kind) + esc(x.title)).join("") : "") + '</span><span class="qc-go">' + (q.length ? L("Main", "Play") : L("Tengok peta", "Map")) + "</span></a>" +
    (fogged ? '<div class="card fogcard">' + qIcon("reclaim") + "<b>" + L("Kabus dah naik di " + fogged + " kad. Nak tawan yang mana dulu?", "Fog has returned over " + fogged + " cards. Which one first?") + "</b></div>" : "") +
    '<div class="card">' + weekHTML() + "</div>" +
    (!S.profile.startChapter ? '<div class="card"><b>' + L("Mula dari bab mana?", "Start from which chapter?") + '</b><p class="small muted">' + L("Kamu yang pilih. Boleh tukar di Profil.", "Your choice. Change it under Profile.") + '</p><div class="row">' + Object.values(PACKS).map((p) => '<button class="btn ghost" data-start="' + p.chapter.id + '">T' + p.chapter.form + " Bab " + p.chapter.no + "</button>").join("") + "</div></div>" : "") +
    "</aside></div>";
  $$("[data-start]").forEach((x) => x.addEventListener("click", () => { S.profile.startChapter = x.dataset.start; save(); route(); }));
  await drawMap();
}
/* deterministic island outline for each territory */
function blob(seed, r) {
  let s = seed * 9301 + 49297; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const n = 9, pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 0.82 + rnd() * 0.24; return [Math.cos(a) * r * k * 1.18, Math.sin(a) * r * k * 0.92]; });
  let d = ""; for (let i = 0; i < n; i++) { const p = pts[i], q2 = pts[(i + 1) % n], m = [(p[0] + q2[0]) / 2, (p[1] + q2[1]) / 2]; d += (i ? " Q" : "M" + ((pts[n - 1][0] + p[0]) / 2).toFixed(1) + " " + ((pts[n - 1][1] + p[1]) / 2).toFixed(1) + " Q") + p[0].toFixed(1) + " " + p[1].toFixed(1) + " " + m[0].toFixed(1) + " " + m[1].toFixed(1); }
  return d + "Z";
}
const AVATAR = '<g class="avatar"><ellipse cx="0" cy="30" rx="13" ry="4" fill="rgba(0,0,0,.35)"/><path d="M-9 28c0-12 3-18 9-18s9 6 9 18z" fill="var(--primary)"/><path d="M-9 16c4 3 14 3 18 0" stroke="var(--gold)" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="0" cy="2" r="8" fill="#F6D2B0"/><path d="M-8 0c0-7 4-10 8-10s9 3 8 10c-3-3-10-4-16 0z" fill="#1B2040"/><circle cx="-3" cy="3" r="1.2" fill="#1B2040"/><circle cx="3" cy="3" r="1.2" fill="#1B2040"/><path d="M10 26 20 6" stroke="#8B5E34" stroke-width="2.5" stroke-linecap="round"/><path d="M20 6l2-4" stroke="var(--coral)" stroke-width="3.5" stroke-linecap="round"/></g>';
/* a chapter title on the map, in at most two lines of n characters, so it never runs off a phone screen */
function mapTitle(t, n) {
  if (t.length <= n) return [t];
  const cut = (x) => (x.length > n ? x.slice(0, n - 1).trimEnd() + "…" : x); let a = "", w = t.split(" ");
  while (w.length && (a + " " + w[0]).trim().length <= n) a = (a + " " + w.shift()).trim();
  return a ? (w.length ? [a, cut(w.join(" "))] : [a]) : [cut(t)];
}
async function drawMap() {
  const box = $("#map"); if (!box) return;
  const W = Math.max(300, box.clientWidth), cx = W / 2, amp = Math.min(118, W * 0.25), gap = 128, R0 = 38;
  const order = cardOrder(), nextCard = order.find((id) => !learned(id)), here = nextCard ? CARDS[nextCard].chapter.id : order.length ? CARDS[order[order.length - 1]].chapter.id : null;
  let y = 36; const pts = [];
  let defs = "<defs>" +
    "<radialGradient id='glow'><stop offset='0' stop-color='var(--primary)' stop-opacity='.55'/><stop offset='1' stop-color='var(--primary)' stop-opacity='0'/></radialGradient>" +
    ["green", "amber", "grey", "gold", "new"].map((s) => "<linearGradient id='top-" + s + "' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='var(--isl-" + s + "-hi)'/><stop offset='1' stop-color='var(--isl-" + s + ")'/></linearGradient>").join("") + "</defs>";
  let svg = "";
  CATALOG.forEach((c, i) => {
    if (i === 0 || i === 10) { svg += '<text x="' + cx + '" y="' + (y + 4) + '" text-anchor="middle" class="realm">' + (c.form === 4 ? L("Jalan ke Merdeka", "Road to Merdeka") : L("Membina Negara", "Building the Nation")) + '</text><text x="' + cx + '" y="' + (y + 24) + '" text-anchor="middle" class="realm2">' + L("Tingkatan ", "Form ") + c.form + "</text>"; y += 74; }
    pts.push([cx + Math.sin((i % 10) * 1.1) * amp, y, c]); y += PACKS[c.id] || (CATALOG[i + 1] && PACKS[CATALOG[i + 1].id]) ? gap : 84;
  });
  // path: lit up to the current territory
    const seg = (a, b2) => { const [x0, y0] = pts[a], [x1, y1] = pts[b2], h = (y1 - y0) / 2; return "M" + x0 + " " + y0 + " C" + x0 + " " + (y0 + h) + " " + x1 + " " + (y1 - h) + " " + x1 + " " + y1; };
  const warm = (c) => PACKS[c.id] && PACKS[c.id].cards.some((k) => learned(k.id));
  for (let i = 1; i < pts.length; i++) { if (i === 10) continue; const lit = warm(pts[i - 1][2]) && (warm(pts[i][2]) || pts[i][2].id === here); svg += '<path d="' + seg(i - 1, i) + '" class="trail' + (lit ? " lit" : "") + '"/>'; }
  for (const [x, y0, c] of pts) {
    const p = PACKS[c.id], cards = p ? p.cards : [], left = x > cx, r = p ? R0 : 22;
    const lx = left ? x - r * 1.25 - 12 : x + r * 1.25 + 12, anc = left ? "end" : "start";
    const sts = cards.map((k) => status(k.id)), fogs = cards.map((k) => JE.fog(S.cards[k.id], today()));
    const fogAvg = cards.length ? fogs.reduce((a, b) => a + b, 0) / cards.length : 1;
    const top = !p ? "new" : sts.every((s) => s === "gold") ? "gold" : sts.includes("grey") ? "grey" : sts.includes("amber") ? "amber" : sts.some((s) => s === "green" || s === "gold") ? "green" : "new";
    let img = null; for (const k of cards) { const id = S.cards[k.id] && S.cards[k.id].drawingId; if (id) { img = await getImg(id); if (img) break; } }
    const shape = blob(c.form * 10 + c.no, r), room = Math.max(9, Math.floor((left ? lx - 6 : W - lx - 6) / 7.8)), lines = mapTitle(c.title, room), up = lines.length > 1 ? 8 : 0;
    svg += '<g class="terr' + (p ? "" : " locked") + (c.id === here ? " here" : "") + '" ' + (p ? 'tabindex="0" role="link" data-ch="' + c.id + '" aria-label="' + esc("Tingkatan " + c.form + " Bab " + c.no + ": " + c.title) + '"' : 'aria-hidden="true"') + ' transform="translate(' + x + "," + y0 + ')">' +
      (c.id === here ? '<circle r="' + r * 2 + '" fill="url(#glow)" class="halo"/>' : "") +
      '<ellipse cx="0" cy="' + (r * 0.95) + '" rx="' + r * 1.15 + '" ry="' + r * 0.28 + '" fill="rgba(0,0,0,.35)"/>' +
      '<path d="' + shape + '" transform="translate(0,' + (p ? 9 : 6) + ')" fill="var(--isl-cliff)"/>' +
      '<path d="' + shape + '" fill="url(#top-' + top + ')" class="isl"/>' +
      (img ? '<clipPath id="ic-' + c.id + '"><circle r="' + (r * 0.72) + '"/></clipPath><circle r="' + (r * 0.76) + '" fill="#fff"/><image href="' + img + '" x="' + -r + '" y="' + -r * 0.75 + '" width="' + 2 * r + '" height="' + 1.5 * r + '" clip-path="url(#ic-' + c.id + ')" preserveAspectRatio="xMidYMid slice"/>' : '<text y="' + (p ? 9 : 6) + '" text-anchor="middle" class="tno' + (p ? "" : " sm") + '">' + c.no + "</text>") +
      '<path d="' + shape + '" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5" transform="translate(0,-1)"/>' +
      (p && fogAvg > 0.05 ? '<g class="fogc" opacity="' + fogAvg.toFixed(2) + '"><ellipse cx="' + -r * 0.45 + '" cy="' + -r * 0.15 + '" rx="' + r * 0.7 + '" ry="' + r * 0.38 + '"/><ellipse cx="' + r * 0.4 + '" cy="' + -r * 0.35 + '" rx="' + r * 0.6 + '" ry="' + r * 0.34 + '"/><ellipse cx="' + r * 0.1 + '" cy="' + r * 0.22 + '" rx="' + r * 0.85 + '" ry="' + r * 0.36 + '"/></g>' : "") +
      (!p ? '<path d="M-5 -3v-3a5 5 0 0 1 10 0v3M-7 -3h14v9h-14z" transform="translate(' + (r * 0.95) + ',' + (r * 0.35) + ') scale(.7)" class="lock"/>' : "") +
      sts.map((s, j) => '<g transform="translate(' + ((j - (sts.length - 1) / 2) * 17) + "," + (r + 18) + ')" class="gemm g-' + s + '"><path d="M0 -7 6 0 0 7 -6 0z"/></g>').join("") +
      (c.id === here ? '<g transform="translate(' + (left ? r * 1.05 : -r * 1.05) + "," + (-r * 0.85) + ')">' + AVATAR + "</g>" : "") +
      '<text x="' + (lx - x) + '" y="' + (-2 - up) + '" text-anchor="' + anc + '" class="tl1">' + lines.map((t, n) => '<tspan x="' + (lx - x) + '" dy="' + (n ? 16 : 0) + '">' + esc(t) + "</tspan>").join("") + "</text>" +
      '<text x="' + (lx - x) + '" y="' + (16 + up) + '" text-anchor="' + anc + '" class="tl2">' + (p ? "Bab " + c.no + " · " + sts.filter((s) => s === "green" || s === "gold").length + "/" + sts.length + " " + L("cerah", "bright") : "Bab " + c.no + " · " + L("akan datang", "coming soon")) + "</text></g>";
  }
  box.innerHTML = '<svg viewBox="0 0 ' + W + " " + (y - 40) + '" width="' + W + '" height="' + (y - 40) + '" role="img" aria-label="Peta Masa">' + defs + svg + "</svg>";
  $$(".terr[data-ch]", box).forEach((g) => { const go = () => { snd("tap"); chapterSheet(g.dataset.ch); }; g.addEventListener("click", go); g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }); });
  const h = $(".terr.here", box); if (h && !drawMap.scrolled && S.profile.startChapter) { drawMap.scrolled = true; const r = h.getBoundingClientRect(); if (r.top > innerHeight - 120) window.scrollTo({ top: scrollY + r.top - innerHeight / 2, behavior: RM() ? "auto" : "smooth" }); }
}
function chapterSheet(chId) {
  const p = PACKS[chId], allLearned = p.cards.every((c) => learned(c.id)), canChoose = has("sticker");
  modal('<span class="chip">T' + p.chapter.form + " · Bab " + p.chapter.no + " · " + esc(p.chapter.era) + "</span><h2 style='margin-top:8px'>" + esc(p.chapter.title) + "</h2>" +
    '<div class="stack">' + p.cards.map((c) => '<div class="row" style="justify-content:space-between"><span><b>' + esc(c.title) + '</b><br><span class="small muted">' + L("Subtopik ", "Subtopic ") + esc(c.sub) + "</span></span>" + stLabel(status(c.id)) + "</div>" +
      (learned(c.id) ? ["amber", "grey"].includes(status(c.id)) ? '<button class="btn ghost wide" data-rev="' + c.id + '">' + L("Ulang sekarang", "Review now") + "</button>" : "" : canChoose ? '<button class="btn ghost wide" data-new="' + c.id + '">' + L("Pilih kad ini seterusnya", "Make this my next card") + "</button>" : "")).join("") + "</div>" +
    (allLearned ? '<button class="btn boss wide" style="margin-top:14px" data-boss="' + chId + '">Finale · 20 ' + L("markah", "marks") + "</button>" : '<p class="small muted" style="margin-top:12px">' + L("Finale dibuka selepas semua " + p.cards.length + " kad dipelajari.", "The Finale unlocks after all " + p.cards.length + " cards.") + "</p>") +
    (canChoose ? "" : '<p class="small muted">' + L("Urutan kad ikut pilihan bab mula. Pilih sendiri kad seterusnya dibuka pada Level 4.", "Cards follow your start chapter. Choosing the next card unlocks at Level 4.") + "</p>"));
  $$("[data-rev]", $("#sheet")).forEach((x) => x.addEventListener("click", () => { closeModal(); runIngat(x.dataset.rev, false); }));
  $$("[data-new]", $("#sheet")).forEach((x) => x.addEventListener("click", () => { S.profile.nextCard = x.dataset.new; save(); closeModal(); location.hash = "hari-ini"; }));
  $$("[data-boss]", $("#sheet")).forEach((x) => x.addEventListener("click", () => { closeModal(); runBoss(x.dataset.boss); }));
}
let mapW = 0; const mapRO = new ResizeObserver(() => { const w = view.clientWidth; if (w !== mapW && $("#map")) { mapW = w; drawMap(); } }); mapRO.observe(view);

/* =====================================================================
   S2 · HARI INI (today's queue)
   ===================================================================== */
/* Today's work as steps, packed into modules of at most MOD_MAX minutes, in a fixed order for the day:
   warm-up (Kilat + reviews), then the new card in three modules (Hook + Lukis, Susun + Ingat, Jawab).
   Steps finished earlier today stay in the list as done, so the modules do not reshuffle during the day.
   The Finale is an optional bonus outside the modules. Stopping after any module costs nothing. */
const doneToday = (key) => S.today.date === today() && S.today.done.includes(key);
function stepDone(st) {
  if (st.kind === "kilat") return doneToday("kilat");
  if (st.kind === "review") return doneToday("rev:" + st.id);
  if (st.kind === "boss") return doneToday(st.key);
  const c = S.cards[st.id] || { flow: {} }, f = c.flow || {};
  return st.part === "hl" ? !!f.lukis : st.part === "si" ? !!c.stage : c.jawabBest != null || !!f.jawabSkip;
}
function buildSteps() {
  const st = [], t = today(), lrn = Object.keys(CARDS).filter(learned);
  // Kilat only from cards learned before today, so the day's modules do not change once he starts
  const before = (id) => { const a = (S.cards[id].attempts || [])[0]; return a && JE.dayOf(a.date) < tday(); };
  if (lrn.some((id) => before(id) && CARDS[id].mcq.length) || doneToday("kilat")) st.push({ key: "kilat", kind: "kilat", title: "Kilat", sub: L("Pemanasan Kertas 1, tiada XP", "Paper 1 warm-up, no XP"), min: MIN.kilat });
  const due = lrn.filter((id) => ["amber", "grey"].includes(status(id))).sort((a, b) => (status(a) === "grey" ? -1 : 0) - (status(b) === "grey" ? -1 : 0) || JE.dayOf(S.cards[a].due) - JE.dayOf(S.cards[b].due));
  const revDone = S.today.date === t ? S.today.done.filter((k) => k.indexOf("rev:") === 0).map((k) => k.slice(4)).filter((id) => CARDS[id]) : [];
  [...revDone, ...due.filter((id) => !revDone.includes(id))].forEach((id) => st.push({ key: "rev:" + id, kind: "review", id, title: CARDS[id].title, sub: status(id) === "grey" ? L("Tawan semula", "Reclaim") : L("Ulang", "Review"), min: MIN.review }));
  const order = cardOrder(), inProg = order.find((id) => !learned(id) && S.cards[id] && Object.keys(S.cards[id].flow || {}).length);
  const doneNewToday = S.today.date === t ? S.today.done.find((k) => /^new:[^:]+$/.test(k)) : null;
  const flowToday = S.today.date === t ? (S.today.done.find((k) => /^new:.+:(hl|si|jawab)$/.test(k)) || "").split(":")[1] : null;
  const nw = flowToday || inProg || (doneNewToday ? null : S.profile.nextCard && !learned(S.profile.nextCard) ? S.profile.nextCard : order.find((id) => !learned(id)));
  if (nw && CARDS[nw]) {
    const k = CARDS[nw], ch = " · T" + k.chapter.form + " Bab " + k.chapter.no;
    [["hl", L("Hook + Lukis", "Hook + Draw"), MIN.hl], ["si", L("Susun + Ingat", "Order + Recall"), MIN.si], ["jawab", L("Jawab soalan struktur", "Structured answer"), MIN.jawab]].forEach(([part, nm, min]) => {
      const s2 = { key: "new:" + nw + ":" + part, kind: "new", part, id: nw, title: k.title, sub: nm + ch, min };
      if (!stepDone(s2) || doneToday(s2.key)) st.push(s2);
    });
  }
  st.forEach((x) => (x.done = stepDone(x)));
  return st;
}
function buildModules() {
  const mods = []; let cur = null;
  for (const x of buildSteps()) {
    const solo = x.kind === "new"; // each part of a new card is its own module
    if (!cur || solo || cur.solo || cur.min + x.min > MOD_MAX) { cur = { items: [], min: 0, solo }; mods.push(cur); }
    cur.items.push(x); cur.min += x.min;
  }
  mods.forEach((m, i) => { m.n = i + 1; m.done = m.items.every((x) => x.done); m.left = m.items.filter((x) => !x.done).reduce((a, x) => a + x.min, 0);
    m.name = m.items[0].kind === "new" ? m.items[0].sub.split(" · ")[0] : m.items.some((x) => x.kind === "review") ? L("Pemanasan + ulang kaji", "Warm-up + reviews") : L("Pemanasan", "Warm-up"); });
  return mods;
}
function bossBonus() {
  return Object.values(PACKS).filter((p) => p.cards.every((c) => learned(c.id)) && !(S.boss[p.chapter.id] && S.boss[p.chapter.id].best != null)).map((p) => ({ key: "boss:" + p.chapter.id, kind: "boss", id: p.chapter.id, title: "Finale · Bab " + p.chapter.no, sub: L("Esei 20 markah, semak bersama ibu atau ayah", "20-mark essay, mark with a parent"), min: MIN.boss }));
}
/* remaining steps (badge, map card): the modules' unfinished steps */
function buildQueue() { return buildModules().flatMap((m) => m.items.filter((x) => !x.done)); }
let MOD = null; // the module being played: { n, cur } (memory only)
function runStep(x) {
  snd("tap"); if (MOD) MOD.cur = x;
  if (x.kind === "kilat") runKilat(); else if (x.kind === "review") runIngat(x.id, false, true); else if (x.kind === "boss") { MOD = null; runBoss(x.id); } else runNew(x.id);
}
function startModule(n) { const m = buildModules()[n - 1]; if (!m) return route(); MOD = { n }; const x = m.items.find((y) => !y.done); if (x) runStep(x); else viewHari(); }
const backToDay = () => { location.hash = "hari-ini"; route(); };
function markDone(key) { const t = today(); if (S.today.date !== t) S.today = { date: t, done: [] }; if (!S.today.done.includes(key)) S.today.done.push(key); save(); refreshChip(); }
function viewHari() {
  const t = today(); if (S.today.date !== t) S.today = { date: t, done: [] };
  const mods = buildModules(), bonus = bossBonus(), kb = window.KBAT ? window.KBAT.bonus() : [], dt = window.DETEKTIF ? window.DETEKTIF.bonus() : [], sd = silapDue().length;
  if (MOD) { // playing a module: next step, or the break screen when it is finished
    const m = mods[MOD.n - 1], x = m && m.items.find((y) => !y.done);
    if (x) return runStep(x);
    const n = MOD.n; MOD = null; if (m) return breakScreen(m, mods);
  }
  const next = mods.find((m) => !m.done);
  if (!next && mods.length && !bonus.length) return endScreen();
  const doneN = mods.filter((m) => m.done).length;
  view.innerHTML = '<div style="max-width:640px;margin:0 auto"><div class="dayhead"><div><h1 style="margin:0">' + L("Hari Ini", "Today") + "</h1></div>" +
    (mods.length ? '<div class="dayring">' + ring(doneN / mods.length, 64, 7, '<text x="32" y="38" text-anchor="middle" class="lvn" style="font-size:17px">' + doneN + "/" + mods.length + "</text>") + "</div>" : "") + "</div>" +
    coach(doneN ? "bagus" : "doa", mods.length ? (doneN ? L("Bagus, " + doneN + " modul selesai. Berhenti selepas mana-mana modul pun okay.", "Nice, " + doneN + " done. Stopping after any module is fine.") : L('<span class="script">Bismillah</span>' + mods.length + " modul pendek hari ini. Berhenti selepas mana-mana modul pun okay.", mods.length + " short modules today. Stopping after any of them is fine.")) : L("Tiada apa-apa lagi untuk hari ini.", "Nothing more for today."), "daycoach") +
    '<ol class="mods">' + mods.map((m, mi) => '<li class="mod ' + pastel(mi) + (m.done ? " done" : m === next ? " next" : "") + '"><div class="mod-h"><span class="mod-n">' + (m.done ? "✓" : m.n) + '</span><span class="mod-t"><b>' + L("Modul ", "Module ") + m.n + " · " + esc(m.name) + '</b><span class="small muted">' + (m.done ? L("Selesai", "Done") : "~" + m.left + " min") + "</span></span>" +
      (m === next ? '<button class="btn" data-mod="' + m.n + '">' + L("Mula", "Start") + "</button>" : !m.done ? '<button class="btn ghost sm" data-mod="' + m.n + '">' + L("Mula", "Start") + "</button>" : "") + "</div>" +
      '<ul class="mod-i">' + m.items.map((x) => '<li class="' + (x.done ? "ok" : "") + '">' + qIcon(x.kind === "review" && status(x.id) === "grey" ? "reclaim" : x.kind) + '<span><b>' + esc(x.title) + '</b><span class="small muted">' + esc(x.sub) + '</span></span><span class="small muted">' + (x.done ? "✓" : x.min + " min") + "</span></li>").join("") + "</ul></li>").join("") + "</ol>" +
    (bonus.length || kb.length || dt.length || sd ? '<h3 style="margin-top:18px">' + L("Bonus (pilihan)", "Bonus (optional)") + '</h3><ol class="quests">' + (sd ? '<li><button class="q" id="qsilap">' + qIcon("reclaim") + '<span class="t"><b>Buku Silap</b><span class="small muted">' + sd + L(" soalan yang pernah tersilap", " questions missed before") + '</span></span><span class="m">~' + Math.max(2, Math.ceil(Math.min(10, sd) * 0.6)) + " min</span></button></li>" : "") + dt.map((x) => '<li><button class="q" data-dtk="' + x.id + '">' + qIcon("new") + '<span class="t"><b>' + esc(x.title) + '</b><span class="small muted">' + esc(x.sub) + '</span></span><span class="m">~' + x.min + " min</span></button></li>").join("") + kb.map((x) => '<li><button class="q" data-kbat="' + x.id + '">' + qIcon("new") + '<span class="t"><b>' + esc(x.title) + '</b><span class="small muted">' + esc(x.sub) + '</span></span><span class="m">~' + x.min + " min</span></button></li>").join("") + bonus.map((x) => '<li><button class="q boss" data-boss="' + x.id + '">' + qIcon("boss") + '<span class="t"><b>' + esc(x.title) + '</b><span class="small muted">' + esc(x.sub) + '</span></span><span class="m">~' + x.min + " min</span></button></li>").join("") + "</ol>" : "") +
    (next ? '<div class="cta"><button class="btn wide big3d" id="go">' + L("Mula Modul ", "Start Module ") + next.n + " · ~" + next.left + " min</button></div>" : "") + "</div>";
  $$("[data-mod]").forEach((b) => b.addEventListener("click", () => startModule(+b.dataset.mod)));
  $$("[data-boss]").forEach((b) => b.addEventListener("click", () => { snd("tap"); runBoss(b.dataset.boss); }));
  $$("[data-kbat]").forEach((b) => b.addEventListener("click", () => { snd("tap"); window.KBAT.run(b.dataset.kbat, "hari"); }));
  $$("[data-dtk]").forEach((b) => b.addEventListener("click", () => { snd("tap"); window.DETEKTIF.run(b.dataset.dtk, "hari"); }));
  if ($("#go")) $("#go").addEventListener("click", () => startModule(next.n));
  if ($("#qsilap")) $("#qsilap").addEventListener("click", () => { snd("tap"); runSilap(); });
}
/* between modules: calm, no guilt, progress already saved */
function breakScreen(m, mods) {
  const next = mods.find((y) => !y.done), doneN = mods.filter((y) => y.done).length;
  if (!next && !bossBonus().length) return endScreen();
  view.innerHTML = '<div class="endcard brk">' + ring(doneN / mods.length, 120, 10, '<text x="60" y="68" text-anchor="middle" class="lvn" style="font-size:28px">' + doneN + "/" + mods.length + "</text>") +
    cikgu("tepuk", "end-av") + '<h1 class="script">' + L("Syabas!", "Well done!") + "</h1><h2>" + L("Modul " + m.n + " selesai.", "Module " + m.n + " done.") + "</h2>" +
    '<p class="muted">' + (next ? L("Kerja kamu dah disimpan. Nak rehat dulu pun okay; Modul " + next.n + " (" + esc(next.name) + ", ~" + next.left + " min) tunggu bila-bila masa hari ni.", "Your work is saved. Taking a break is fine; Module " + next.n + " (" + esc(next.name) + ", ~" + next.left + " min) waits for you any time today.") : L("Semua modul selesai. Finale ialah bonus pilihan.", "All modules done. The Finale is an optional bonus.")) + "</p>" +
    '<div class="stack" style="width:100%;max-width:360px">' + (next ? '<button class="btn wide big3d" id="cont">' + L("Sambung Modul ", "Continue to Module ") + next.n + "</button>" : '<a class="btn wide" href="#hari-ini" id="cont">' + L("Lihat bonus", "See the bonus") + "</a>") +
    '<a class="btn ghost wide" href="#utama" id="rest">' + L("Rehat dulu", "Take a break") + "</a></div></div>";
  fx.pop($(".brk .ring")); snd("ok");
  if (next) $("#cont").addEventListener("click", () => startModule(next.n));
}
function endScreen() {
  const b = brightness(), dues = Object.keys(CARDS).filter(learned).map((id) => S.cards[id].due).sort();
  view.innerHTML = '<div class="endcard"><svg viewBox="0 0 200 120" class="moon" aria-hidden="true"><circle cx="150" cy="38" r="22" fill="var(--gold)"/><circle cx="160" cy="32" r="20" fill="var(--night)"/><g fill="var(--text)" opacity=".7"><circle cx="30" cy="20" r="1.5"/><circle cx="70" cy="44" r="1"/><circle cx="110" cy="14" r="1.2"/><circle cx="18" cy="70" r="1"/><circle cx="186" cy="88" r="1.3"/></g><path d="M0 120 C40 86 80 96 110 100 S170 84 200 96 V120Z" fill="var(--surface)"/></svg>' +
    cikgu("doa", "end-av") + '<h1 class="script">' + L("Alhamdulillah", "All done") + "</h1><h2>" + L("Cukup untuk hari ni.", "That's enough for today.") + '</h2><p class="bigline"><span class="big">' + b.pct + "%</span> " + L("peta cerah", "of the map bright") + "</p>" +
    (dues.length ? '<p class="muted">' + L("Ulang kaji seterusnya: ", "Next review: ") + esc(dues[0]) + "</p>" : "") + '<a class="btn ghost" href="#utama">' + L("Kembali ke Utama", "Back to Home") + "</a></div>";
}

/* =====================================================================
   Flows: new card (Hook → Lukis → Susun → Ingat → Jawab)
   ===================================================================== */
const FLOW = ["hook", "lukis", "susun", "ingat", "jawab"];
const FLOWN = { hook: ["Hook", "Hook"], lukis: ["Lukis", "Draw"], susun: ["Susun", "Order"], ingat: ["Ingat", "Recall"], jawab: ["Jawab", "Answer"] };
function head(title, sub, stepIdx, onBack, right) {
  return '<div class="flowhead"><button class="back" id="bk" aria-label="' + L("Kembali", "Back") + '">‹</button><div class="t"><b>' + esc(title) + '</b><span class="small muted">' + esc(sub) + "</span></div>" + (right || "") + "</div>" +
    (stepIdx != null ? '<div class="steps">' + FLOW.map((_, i) => '<i class="' + (i <= stepIdx ? "on" : "") + '"></i>').join("") + "</div>" : "");
}
function bindBack(fn) { $("#bk").addEventListener("click", () => { MOD = null; (fn || route)(); }); }
function runNew(id) {
  const c = cs(id); if (!S.profile.start) { S.profile.start = today(); save(); }
  const f = c.flow, allDone = () => c.stage && (c.jawabBest != null || f.jawabSkip);
  const finishAll = () => { markDone("new:" + id); if (S.profile.nextCard === id) S.profile.nextCard = null; save(); };
  // inside a module: stop at the module's end (the step that was started is now done)
  if (MOD && MOD.cur && MOD.cur.kind === "new" && MOD.cur.id === id && stepDone(MOD.cur)) { markDone(MOD.cur.key); MOD.cur = null; if (allDone()) finishAll(); return backToDay(); }
  if (!f.hook) return stepHook(id);
  if (!f.lukis) return stepLukis(id);
  if (!f.susun) return stepSusun(id);
  if (!c.stage) return runIngat(id, true);
  if (c.jawabBest == null && !f.jawabSkip) return stepJawab(id, true);
  finishAll(); backToDay();
}
const advance = (id, key) => { cs(id).flow[key] = 1; save(); runNew(id); };

/* Hook: short story framed as cause → event → consequence; Form 4 hook is optional (taught in 2026) */
function stepHook(id) {
  const k = CARDS[id], sc = k.hook.scenes; let i = 0;
  const show = () => {
    const s = sc[i], last = i === sc.length - 1;
    view.innerHTML = '<div style="max-width:680px;margin:0 auto">' + head(k.title, FLOWN.hook[0] + " · " + (i + 1) + "/" + sc.length, 0) +
      '<div class="card hookcard">' + cikgu(s.ask ? "fikir" : "tunjuk", "hook-av") + '<p class="scene">' + esc(s.t) + "</p>" +
      (s.ask ? '<div class="why" style="background:transparent;padding:0"><b>' + L("Teka dulu: ", "Predict: ") + "</b>" + esc(s.ask.q) + '<div class="opts">' + shuffle(s.ask.o.map((o, j) => ({ o, ok: j === 0 }))).map((x) => '<button class="opt" data-ok="' + (x.ok ? 1 : 0) + '">' + esc(x.o) + "</button>").join("") + '</div><div id="why"></div></div>' : "") + "</div>" +
      '<div class="cta row"><button class="btn ghost" id="skip">' + L("Langkau cerita", "Skip story") + '</button><button class="btn" style="flex:1" id="nx"' + (s.ask ? " disabled" : "") + ">" + (last ? L("Mula lukis", "Start drawing") : L("Seterusnya", "Next")) + "</button></div></div>";
    bindBack();
    if (s.ask) { const bs = $$(".opt"), reveal = retryOpts(bs, (j) => bs[j].dataset.ok === "1", { wrong: () => { $("#why").innerHTML = tryBox() + '<button class="skb" id="shw" style="margin-top:8px">' + L("Tunjuk jawapan", "Show the answer") + "</button>"; $("#shw").addEventListener("click", () => reveal()); }, done: (r) => { $("#why").innerHTML = afterBox(r, s.ask.w); $("#nx").disabled = false; } }); }
    $("#nx").addEventListener("click", () => { if (last) advance(id, "hook"); else { i++; show(); } });
    $("#skip").addEventListener("click", () => advance(id, "hook"));
  };
  show();
}

/* Lukis: one page per card; each of the 12 facts must appear as a mark; hard timer; drawing gives no XP */
const COLS = ["#0F1226", "#E11D48", "#2563EB", "#059669", "#F59E0B", "#7C3AED"];
const COLS2 = ["#0D9488", "#DB2777", "#EA580C", "#65A30D", "#0EA5E9", "#8B5E34"];
const STK = { crown: "M-1 .6H1L.8-.4.4 0 0-.8-.4 0-.8-.4z", star: "M0-1 .24-.33.95-.31.38.12.59.81 0 .4-.59.81-.38.12-.95-.31-.24-.33z", arrow: "M-1-.18H.3V-.5L1 0 .3.5V.18H-1z", flag: "M-.9-.9H-.75V.9H-.9zM-.75-.9H.9L.55-.5.9-.1H-.75z" };
function lukisPlan(k, t) {
  const P = panelsOf(k), steps = [L("Tulis tajuk setiap kotak (" + P.map((p) => p.t).join(", ") + ").", "Write each box's title (" + P.map((p) => p.t).join(", ") + ")."),
    L("Untuk setiap fakta, lukis satu ikon kecil dan 1–3 kata kunci dalam kotaknya.", "For each fact, draw one small icon and 1–3 key words in its box."),
    L("Tulis tarikh pada garis masa di bawah.", "Write the dates on the time line below.")];
  const plan = '<ol class="small" style="margin:6px 0 0;padding-left:1.2em">' + steps.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ol>";
  return '<div class="plan card"><div class="row" style="justify-content:space-between"><b>' + L("Pelan lukisan", "Drawing plan") + '</b><span class="chip tierchip">' + esc(tierName(t)) + "</span></div>" +
    (t < 2 ? plan + (t === 0 ? '<p class="small muted" style="margin:6px 0 0">' + L("Idea ikon ada di bawah setiap fakta. Tak perlu cantik: yang penting kamu faham.", "Icon ideas are under each fact. It needn't be pretty: what matters is that you understand.") + "</p>" : "")
      : '<p class="small muted" style="margin:6px 0">' + L("Lukis bebas. Perlukan struktur?", "Draw freely. Need a structure?") + '</p><button class="btn ghost" id="showplan">' + L("Tunjuk pelan", "Show plan") + '</button><div id="plan" hidden>' + plan + "</div>") + "</div>";
}
/* Lukis has two ways in (Dr Razin, 9 Dec 2026): draw on the device, or draw on paper and photograph it. The choice is kept per card
   (c.flow.lukisMode) and can be switched at any time. On the device: full screen and back, a Text tool and three highlighters. */
const HLC = ["#FDE047", "#86EFAC", "#F9A8D4"];
function stepLukis(id) {
  const k = CARDS[id], c = cs(id), secs = DRAW_MIN[k.chapter.form] * 60, t = tier();
  c.flow.ticks = c.flow.ticks || []; c.flow.drawLeft = c.flow.drawLeft != null ? c.flow.drawLeft : secs;
  const cols = has("palette") ? COLS.concat(COLS2) : COLS;
  const dk = "lukis:" + id, dkey = "draft:" + dk;
  let mode = c.flow.lukisMode || (draftGet(dk) ? "device" : "choose");
  const photoIn = (idn, cam) => '<input type="file" accept="image/*"' + (cam ? ' capture="environment"' : "") + ' id="' + idn + '">';
  view.innerHTML = '<div class="split">' + '<section class="lk" id="lk" data-mode="' + mode + '">' + head(k.title, FLOWN.lukis[0] + " · T" + k.chapter.form + " Bab " + k.chapter.no + " · " + L("Kad ", "Card ") + (k.idx + 1) + "/" + PACKS[k.chapter.id].cards.length, 1, null, '<span class="timer" id="tm"></span>') +
    '<div class="lkchoose card"><b>' + L("Macam mana kamu nak lukis kad ini?", "How do you want to draw this card?") + '</b><div class="lkopts">' +
      '<button class="lkopt" data-lm="device"><span class="lkic">✍️</span><b>' + L("Lukis di phone / tablet", "Draw on the phone / tablet") + '</b><span class="small muted">' + L("Pen, highlighter, teks dan skrin penuh.", "Pen, highlighter, text and full screen.") + "</span></button>" +
      '<button class="lkopt" data-lm="paper"><span class="lkic">📄</span><b>' + L("Lukis di kertas, ambil gambar", "Draw on paper, take a photo") + '</b><span class="small muted">' + L("Guna pensel warna sendiri. Bila siap, snap gambar.", "Use your own colour pencils. Snap a photo when done.") + "</span></button></div></div>" +
    '<div class="lkmode" role="group" aria-label="' + L("Cara melukis", "How to draw") + '"><button class="c2" data-lm="device">✍️ ' + L("Di device", "On device") + '</button><button class="c2" data-lm="paper">📄 ' + L("Di kertas", "On paper") + "</button></div>" +
    '<div class="lkboard" id="board"><div class="fsbar"><b class="small">' + esc(k.title) + '</b><span class="timer" id="tm2"></span><button class="tool" id="fsx">' + L("↙ Skrin biasa", "↙ Normal screen") + "</button></div>" +
    '<div class="pad" id="pad"><canvas id="cv"></canvas></div><div class="tools" id="tools">' + cols.map((x, j) => '<button class="sw' + (j ? "" : " on") + '" style="background:' + x + '" data-c="' + x + '" aria-label="' + L("Warna ", "Colour ") + (j + 1) + '"></button>').join("") +
    '<span class="tsep"></span>' + HLC.map((x, j) => '<button class="tool hlb" data-h="' + x + '" aria-label="Highlighter ' + (j + 1) + '"><i style="background:' + x + '"></i></button>').join("") +
    '<button class="tool" id="tx" aria-label="' + L("Teks", "Text") + '"><b>T</b></button><span class="tsep"></span>' +
    '<button class="tool" data-w="3">S</button><button class="tool on" data-w="6">M</button><button class="tool" data-w="14">L</button>' +
    (has("sticker") ? Object.keys(STK).map((s) => '<button class="tool" data-st="' + s + '" aria-label="' + s + '"><svg viewBox="-1.1 -1.1 2.2 2.2"><path d="' + STK[s] + '"/></svg></button>').join("") : "") +
    '<button class="tool" id="er">' + L("Padam", "Erase") + '</button><button class="tool" id="un" aria-label="Undo">↶</button><button class="tool" id="cl">' + L("Kosong", "Clear") + '</button><button class="tool" id="fs" aria-label="' + L("Skrin penuh", "Full screen") + '">⛶ ' + L("Skrin penuh", "Full screen") + "</button></div>" +
    '<p class="small muted fsrot">' + L("Pusing phone melintang untuk kertas yang lebih besar.", "Turn the phone sideways for a bigger page.") + "</p>" +
    '<p class="small muted lkhint" id="txh" hidden>' + L("Mod teks: ketik di mana-mana atas kertas, taip, kemudian tekan Enter.", "Text mode: tap anywhere on the page, type, then press Enter.") + "</p></div>" +
    '<div class="paperbox card"><p class="small" style="margin:0 0 8px">' + L("Lukis atas kertas (melintang). Susun atur di atas boleh jadi panduan. Bila siap, ambil gambar yang terang dan penuh satu muka.", "Draw on paper (landscape). The layout above can guide you. When done, take a bright photo of the whole page.") + '</p><div class="row"><label class="btn file">📷 ' + L("Ambil gambar", "Take a photo") + photoIn("pp", true) + '</label><label class="btn ghost file">🖼️ ' + L("Pilih dari galeri", "Choose from gallery") + photoIn("pp2", false) + "</label></div></div></section>" +
    '<aside class="side">' + lukisPlan(k, t) + '<div class="row" style="justify-content:space-between;margin:4px 0 8px"><b>' + L("Fakta di atas kertas", "Facts on the page") + ': <span id="fc"></span></b><span class="small muted">' + L("ketik bila dah dilukis", "tap when drawn") + '</span></div><div class="bar" style="margin-bottom:10px"><i id="fbar"></i></div>' +
    '<div class="facts">' + panelsOf(k).map((pn) => (t < 2 ? '<span class="fgrp">' + esc(pn.t) + "</span>" : "") + pn.f.map((fid) => { const f = k.facts.find((x) => x.id === fid), sk = sketchOf(k, fid); return '<div class="fchip' + (c.flow.ticks.includes(f.id) ? " on" : "") + '" data-f="' + f.id + '" role="button" tabindex="0"><span class="id">' + f.id + "</span><span>" + esc(f.text) + (sk ? t === 0 ? '<span class="sk">✏️ ' + esc(sk) + "</span>" : '<button class="skb" data-sk="' + f.id + '">' + L("Idea lukisan", "Sketch idea") + "</button>" : "") + "</span></div>"; }).join("")).join("") + "</div>" +
    '<div class="cta"><button class="btn wide" id="done">' + L("Siap lukis", "Done drawing") + "</button></div></aside></div>";
  const lk = $("#lk"), board = $("#board");
  const setMode = (m) => { mode = m; lk.dataset.mode = m; if (m !== "choose") { c.flow.lukisMode = m; save(); } $$(".lkmode [data-lm]", lk).forEach((b) => b.classList.toggle("on", b.dataset.lm === m)); if (m !== "device") fsOff(); };
  /* full screen: the board becomes a fixed layer (works on every phone); where the browser allows it, the real Fullscreen API too */
  const fsOn = () => { board.classList.add("fs"); document.documentElement.classList.add("lkfs"); if (board.requestFullscreen && !document.fullscreenElement) board.requestFullscreen().catch(() => {}); };
  const fsOff = () => { if (!board.classList.contains("fs")) return; board.classList.remove("fs"); document.documentElement.classList.remove("lkfs"); if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); };
  const onFsc = () => { if (!document.fullscreenElement && board.isConnected) fsOff(); if (!board.isConnected) document.removeEventListener("fullscreenchange", onFsc); };
  document.addEventListener("fullscreenchange", onFsc);
  bindBack(() => { fsOff(); stopTimer(); route(); });
  const pad = makePad($("#cv")); pad.setGuide(guideDraw(k, t));
  /* draft: strokes (and a paper photo) are saved shortly after every change, with the fact ticks and the time left already in the state,
     so leaving half-way and coming back shows the same drawing, the same ticks and the same clock */
  let dT = 0, dDirty = false;
  const saveDraft = async () => {
    clearTimeout(dT); if (!dDirty) return; dDirty = false; const st = pad.state();
    if (!st.ops.length && !st.bg) { await store.del(dkey); draftDel(dk); } else { await store.set(dkey, st); draftSet(dk, { n: st.ops.length }); }
  };
  pad.onChange = () => { dDirty = true; clearTimeout(dT); dT = setTimeout(saveDraft, 600); };
  flushDraft = () => { save(); return saveDraft(); };
  (async () => {
    const d = await store.get(dkey);
    if (d && ((d.ops && d.ops.length) || d.bg)) { pad.load(d); toast(L("Lukisan separuh siap dipulihkan. Sambung dari sini.", "Your half-finished drawing is back. Carry on from here.")); }
    else { const im = await getImg(c.drawingId); if (im) pad.setBg(im); }
  })();
  setMode(mode);
  $$("[data-lm]", lk).forEach((b) => b.addEventListener("click", () => setMode(b.dataset.lm)));
  $$("[data-sk]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); const sp = document.createElement("span"); sp.className = "sk"; sp.textContent = "✏️ " + sketchOf(k, b.dataset.sk); b.replaceWith(sp); }));
  if ($("#showplan")) $("#showplan").addEventListener("click", () => { $("#plan").hidden = false; $("#showplan").hidden = true; });
  const fc = () => { $("#fc").textContent = c.flow.ticks.length + " / " + k.facts.length; const pb = $("#fbar"); if (pb) pb.style.width = (c.flow.ticks.length / k.facts.length) * 100 + "%"; };
  fc();
  $$(".fchip").forEach((b) => b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } }));
  $$(".fchip").forEach((b) => b.addEventListener("click", () => { const f = b.dataset.f, i = c.flow.ticks.indexOf(f); if (i >= 0) c.flow.ticks.splice(i, 1); else { c.flow.ticks.push(f); snd("tap"); fx.pop(b); } b.classList.toggle("on"); fc(); save(); }));
  /* one active tool: pen (the colour swatch), highlighter, text, eraser or a sticker */
  const tools = $("#tools");
  const tool = (m, el) => { pad.commitText(); pad.mode = m; $$(".hlb,#tx,#er,[data-st]", tools).forEach((x) => x.classList.toggle("on", x === el)); $("#txh").hidden = m !== "text"; };
  $$(".sw", tools).forEach((b) => b.addEventListener("click", () => { $$(".sw", tools).forEach((x) => x.classList.remove("on")); b.classList.add("on"); pad.color = b.dataset.c; if (pad.mode !== "text") tool("pen"); }));
  $$(".hlb", tools).forEach((b) => b.addEventListener("click", () => { if (pad.mode === "hl" && pad.hl === b.dataset.h) return tool("pen"); pad.hl = b.dataset.h; tool("hl", b); }));
  $("#tx").addEventListener("click", (e) => tool(pad.mode === "text" ? "pen" : "text", pad.mode === "text" ? null : e.currentTarget));
  $$("[data-w]", tools).forEach((b) => b.addEventListener("click", () => { $$("[data-w]", tools).forEach((x) => x.classList.remove("on")); b.classList.add("on"); pad.width = +b.dataset.w; }));
  $$("[data-st]", tools).forEach((b) => b.addEventListener("click", () => { pad.stamp = b.dataset.st; tool("stamp", b); }));
  $("#er").addEventListener("click", (e) => tool(pad.mode === "erase" ? "pen" : "erase", pad.mode === "erase" ? null : e.currentTarget));
  $("#un").addEventListener("click", () => pad.undo()); $("#cl").addEventListener("click", () => pad.clear());
  $("#fs").addEventListener("click", fsOn); $("#fsx").addEventListener("click", fsOff);
  const usePhoto = async (f) => { const u = await shrink(f, 1200, "image/jpeg", 0.82); pad.setBg(u, true); toast(L("Gambar lukisan dimuat naik. Tekan Siap lukis bila semua fakta ada.", "Drawing photo added. Press Done drawing when every fact is there.")); };
  ["#pp", "#pp2"].forEach((s) => $(s).addEventListener("change", (e) => {
    const f = e.target.files[0]; e.target.value = ""; if (!f) return;
    if (!pad.hasInk()) return usePhoto(f);
    modal("<h2>" + L("Ganti lukisan di device?", "Replace the device drawing?") + "</h2><p>" + L("Gambar kertas akan menggantikan lukisan yang kamu buat di device untuk kad ini.", "The paper photo will replace what you drew on the device for this card.") + '</p><div class="row"><button class="btn" id="rp">' + L("Ya, guna gambar", "Yes, use the photo") + '</button><button class="btn ghost" data-close>' + L("Batal", "Cancel") + "</button></div>", true);
    $("#rp").addEventListener("click", () => { closeModal(); usePhoto(f); });
  }));
  // hard timer (proposal 5.2): drawing stops when time runs out; a paper photo can still be added
  const start = Date.now(), left0 = c.flow.drawLeft;
  const tick = () => {
    const left = Math.max(0, left0 - Math.floor((Date.now() - start) / 1000)); c.flow.drawLeft = left;
    const el = $("#tm"); if (!el) return stopTimer();
    const txt = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); [el, $("#tm2")].forEach((x) => { if (x) { x.textContent = txt; x.classList.toggle("low", left < 120); } });
    if (left <= 0) { stopTimer(); pad.lock(); $("#pad").classList.add("stop"); $("#pad").dataset.msg = L("Masa lukis tamat. Yang penting, semua fakta ada.", "Drawing time is up. What matters is that every fact is there."); }
  };
  stopTimer(); timerId = setInterval(tick, 500); tick();
  $("#done").addEventListener("click", async () => {
    pad.commitText();
    if (!pad.dirty()) { toast(mode === "paper" ? L("Ambil gambar lukisan kertas dahulu.", "Take a photo of your paper drawing first.") : mode === "choose" ? L("Pilih dulu: lukis di device atau di kertas.", "Choose first: draw on the device or on paper.") : L("Lukis sesuatu dahulu, atau ambil gambar lukisan kertas.", "Draw something first, or add a photo.")); return; }
    if (c.flow.ticks.length < k.facts.length && !$("#done").dataset.sure) { $("#done").dataset.sure = 1; $("#done").textContent = L("Belum semua fakta. Teruskan juga?", "Not every fact yet. Continue anyway?"); return; }
    stopTimer(); fsOff();
    const did = "draw-" + id; await putImg(did, pad.export());
    clearTimeout(dT); dDirty = false; flushDraft = null; await store.del(dkey); draftDel(dk); noteDay();
    c.drawingId = did; c.flow.drawSec = secs - c.flow.drawLeft + (c.flow.drawSec || 0) * 0; save();
    advance(id, "lukis");
  });
}
let timerId = 0; const stopTimer = () => { clearInterval(timerId); timerId = 0; };
/* Text sizes follow S/M/L; a text mark is stored as a fraction of the page width so it scales with the canvas and the 800×600 export */
const TXZ = { 3: 0.035, 6: 0.05, 14: 0.075 };
function makePad(cv) {
  const ops = [], ctx = cv.getContext("2d"); let curOp = null, bg = null, bgUrl = null, locked = false, guide = null, txIn = null;
  const pad = { color: COLS[0], hl: HLC[0], width: 6, mode: "pen", stamp: "star", onChange: null };
  const changed = () => { if (pad.onChange) pad.onChange(); };
  const size = () => { const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; cv.width = Math.max(1, Math.round(r.width * dpr)); cv.height = Math.max(1, Math.round(r.height * dpr)); redraw(); };
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  function paint(c, W, H) {
    c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); if (bg) { const k = Math.min(W / bg.width, H / bg.height), w = bg.width * k, h = bg.height * k; c.drawImage(bg, (W - w) / 2, (H - h) / 2, w, h); }
    if (guide && !bg) guide(c, W, H);
    c.lineCap = "round"; c.lineJoin = "round";
    ops.forEach((o) => {
      if (o.t === "st") { c.save(); c.translate(o.x * W, o.y * H); const s = W * 0.05; c.scale(s, s); c.fillStyle = o.c; c.fill(new Path2D(STK[o.s])); c.restore(); return; }
      if (o.t === "tx") { c.save(); c.fillStyle = o.c; c.textBaseline = "top"; c.font = "600 " + o.z * W + "px Poppins, Inter, sans-serif"; c.fillText(o.s, o.x * W, o.y * H); c.restore(); return; }
      c.save();
      if (o.t === "hl") { c.globalAlpha = 0.45; c.globalCompositeOperation = "multiply"; c.lineCap = "butt"; }
      c.strokeStyle = o.t === "er" ? "#fff" : o.c; c.lineWidth = (o.w * W) / 600 * (o.t === "er" ? 3 : o.t === "hl" ? 3.5 : 1);
      c.beginPath(); o.p.forEach(([x, y], j) => (j ? c.lineTo(x * W, y * H) : c.moveTo(x * W, y * H))); if (o.p.length === 1) c.lineTo(o.p[0][0] * W + 0.5, o.p[0][1] * H); c.stroke();
      c.restore();
    });
  }
  function redraw() { paint(ctx, cv.width, cv.height); }
  /* Text tool: a small input appears where the pupil tapped; Enter (or tapping elsewhere) turns it into a mark on the page */
  pad.commitText = () => {
    if (!txIn) return; const el = txIn; txIn = null; const s = el.value.trim();
    if (s) { ops.push({ t: "tx", s: s.slice(0, 120), c: el.dataset.c, x: +el.dataset.x, y: +el.dataset.y, z: +el.dataset.z }); redraw(); changed(); }
    el.remove();
  };
  const openText = (x, y) => {
    const z = TXZ[pad.width] || TXZ[6], r = cv.getBoundingClientRect(), el = document.createElement("input");
    el.type = "text"; el.className = "txin"; el.maxLength = 120; el.enterKeyHint = "done"; el.setAttribute("aria-label", L("Teks", "Text"));
    Object.assign(el.dataset, { x, y, z, c: pad.color });
    el.style.left = x * 100 + "%"; el.style.top = y * 100 + "%"; el.style.fontSize = z * r.width + "px"; el.style.color = pad.color;
    cv.parentNode.appendChild(el); txIn = el; setTimeout(() => el.focus(), 0);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); pad.commitText(); } else if (e.key === "Escape") { el.value = ""; pad.commitText(); } });
    el.addEventListener("blur", () => setTimeout(() => { if (txIn === el) pad.commitText(); }, 0));
  };
  cv.addEventListener("pointerdown", (e) => { if (locked) return; e.preventDefault();
    if (txIn) { pad.commitText(); return; }
    const [x, y] = pos(e);
    if (pad.mode === "text") { openText(x, y); return; }
    cv.setPointerCapture(e.pointerId);
    if (pad.mode === "stamp") { ops.push({ t: "st", s: pad.stamp, c: pad.color, x, y }); redraw(); changed(); return; }
    curOp = { t: pad.mode === "erase" ? "er" : pad.mode === "hl" ? "hl" : "pen", c: pad.mode === "hl" ? pad.hl : pad.color, w: pad.width, p: [[x, y]] }; ops.push(curOp); redraw(); });
  cv.addEventListener("pointermove", (e) => { if (!curOp || locked) return; curOp.p.push(pos(e)); redraw(); });
  const end = () => { if (curOp) { curOp = null; changed(); } }; cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  pad.undo = () => { if (!locked) { if (txIn) { txIn.value = ""; pad.commitText(); return; } ops.pop(); redraw(); changed(); } };
  pad.clear = () => { if (!locked) { if (txIn) { txIn.value = ""; pad.commitText(); } ops.length = 0; bg = null; bgUrl = null; redraw(); changed(); } };
  pad.lock = () => { pad.commitText(); locked = true; curOp = null; };
  pad.setGuide = (fn) => { guide = fn; redraw(); };
  pad.dirty = () => ops.length > 0 || !!bg;
  pad.hasInk = () => ops.length > 0;
  pad.setBg = (url, replace) => { const im = new Image(); im.onload = () => { bg = im; bgUrl = url; if (replace) { ops.length = 0; changed(); } redraw(); }; im.src = url; };
  pad.state = () => ({ ops: ops.slice(), bg: bgUrl });
  pad.load = (st) => { ops.length = 0; (st.ops || []).forEach((o) => ops.push(o)); if (st.bg) pad.setBg(st.bg); else redraw(); };
  pad.export = () => { const o = document.createElement("canvas"); o.width = 800; o.height = 600; paint(o.getContext("2d"), 800, 600); return o.toDataURL("image/jpeg", 0.82); };
  new ResizeObserver(size).observe(cv);
  return pad;
}

/* Susun: order event chips; dates hidden until checked; score = adjacent correct pairs */
function stepSusun(id) {
  const k = CARDS[id], ev = k.sequence, m = ev.length; let pool = shuffle(ev), placed = [], first = null, bad = new Set();
  const show = () => {
    view.innerHTML = '<div style="max-width:640px;margin:0 auto">' + head(k.title, FLOWN.susun[0] + " · " + L("ikut masa, paling awal di atas", "earliest at the top"), 2) +
      '<ol class="tl">' + Array.from({ length: m }, (_, i) => '<li class="' + (placed[i] ? (bad.has(placed[i]) ? "filled bad" : "filled") : "") + '"><button class="slot' + (placed[i] ? " full" : "") + '" data-i="' + i + '">' + (placed[i] ? esc(placed[i].label) : L("(letak di sini)", "(place here)")) + "</button></li>").join("") + "</ol>" +
      (first != null ? '<p class="small" style="margin-top:10px">' + L("Yang bertanda merah belum di tempatnya. Ketik untuk keluarkan, kemudian letak semula.", "The ones marked red are not in place yet. Tap to take them out, then place them again.") + "</p>" : "") +
      '<p class="small muted" style="margin-top:14px">' + L("Belum disusun: ketik untuk letak di slot kosong seterusnya. Ketik slot untuk keluarkan.", "Not placed: tap to put in the next empty slot. Tap a slot to remove.") + '</p><div class="pool">' + pool.map((e, j) => '<button class="ev" data-j="' + j + '">' + esc(e.label) + "</button>").join("") + "</div>" +
      '<div class="cta"><button class="btn wide" id="chk"' + (placed.filter(Boolean).length < m ? " disabled" : "") + ">" + L("Semak urutan", "Check order") + "</button></div></div>";
    bindBack();
    $$(".ev").forEach((b) => b.addEventListener("click", () => { const e = pool.splice(+b.dataset.j, 1)[0]; const i = Array.from({ length: m }, (_, x) => x).find((x) => !placed[x]); placed[i] = e; snd("tap"); show(); fx.pop($('.slot[data-i="' + i + '"]')); }));
    $$(".slot.full").forEach((b) => b.addEventListener("click", () => { const i = +b.dataset.i; pool.push(placed[i]); placed[i] = null; show(); }));
    $("#chk").addEventListener("click", () => check());
  };
  /* the first check gives the XP and the record; after that the pupil may put the wrong ones right (no XP, marked "dibetulkan") */
  const check = () => {
    const a = fairPairs(placed), right = ev.slice().sort(byTime), c = cs(id), all = a === m - 1, isFirst = first == null; let xp = 0;
    if (isFirst) { first = a; xp = JE.xpSusun(a, m); ledger("susun", xp, id); noteDay(); c.flow.susunScore = [a, m - 1]; } else if (all) { c.flow.susunFixed = 1; save(); }
    snd(all ? "ok" : "tap"); if (all) setTimeout(() => fx.confetti(), 200);
    bad = new Set(placed.filter((e, i) => !sameTime(e, right[i])));
    view.innerHTML = '<div style="max-width:640px;margin:0 auto">' + head(k.title, FLOWN.susun[0], 2) + '<div class="card result"><div class="big">' + first + "/" + (m - 1) + '</div><p class="muted">' + L("pasangan bersebelahan betul", "adjacent pairs correct") + (isFirst ? "" : " · " + L("cubaan pertama", "first try")) + "</p>" + (isFirst ? "<p><b>+" + xp + " XP</b></p>" : all ? "<p>" + fixChip() + "</p>" : "") + '</div><h3 style="margin-top:16px">' + L("Urutan kamu, dengan tarikh", "Your order, with dates") + '</h3><ol class="tl">' +
      placed.map((e, i) => '<li class="' + (sameTime(e, right[i]) ? "filled" : "bad") + '"><div class="slot full"><span class="dt">' + esc(e.show) + "</span>" + esc(e.label) + "</div></li>").join("") + "</ol>" +
      (all ? "" : '<p class="small muted">' + L("Tarikh sudah ditunjuk. Cuba susun semula sampai semuanya betul.", "The dates are shown now. Try ordering again until all are right.") + "</p>") +
      '<div class="cta">' + (all ? "" : '<button class="btn wide" id="fix" style="margin-bottom:8px">' + L("Betulkan susunan", "Put the order right") + "</button>") + '<button class="btn ' + (all ? "" : "ghost ") + 'wide" id="nx">' + L("Teruskan ke Ingat", "Continue to Recall") + "</button></div></div>";
    bindBack(); $("#nx").addEventListener("click", () => advance(id, "susun"));
    if ($("#fix")) $("#fix").addEventListener("click", () => { placed.forEach((e, i) => { if (bad.has(e)) { pool.push(e); placed[i] = null; } }); show(); });
  };
  show();
}

/* Ingat: paper recall, photo gate, tick checklist → scheduler + XP (also used for spaced reviews) */
function runIngat(id, isNew, fromQueue) {
  const k = CARDS[id], c = cs(id), t = tier(), free = freeIngat(); let photo = null; const clued = {}; let showFrame = t < 2;
  /* one attempt = one clock and one set of ticks: opening a clue or changing the photo redraws the screen but must not reset either */
  const t0 = Date.now(), ticked = new Set(); let typed = "", typing = false, typedOK = false, useG = false;
  const weakest = () => { const l = Object.keys(CARDS).filter((x) => learned(x) && ["amber", "grey"].includes(status(x))); return l.sort((a, b) => lastP(a) - lastP(b))[0]; };
  const lastP = (x) => { const at = S.cards[x].attempts; const a = at[at.length - 1]; return a ? a.c / a.n : 1; };
  const wk = Math.floor(tday() / 7), canG = has("gandaan") && S.profile.gandaanWeek !== wk && weakest() === id;
  const recallFrame = () => {
    const used = Object.keys(clued).length, left = Math.max(0, free - used);
    if (!showFrame) return '<div class="frame card"><b>' + L("Rangka ingatan", "Recall frame") + '</b> <span class="chip tierchip">' + esc(tierName(t)) + '</span><p class="small muted" style="margin:6px 0">' + L("Cuba tanpa bantuan dulu. Tersekat?", "Try without help first. Stuck?") + '</p><button class="btn ghost" id="frm">' + L("Tunjuk rangka", "Show frame") + "</button></div>";
    return '<div class="frame card"><div class="row" style="justify-content:space-between"><b>' + L("Rangka ingatan", "Recall frame") + '</b><span class="chip tierchip">' + esc(tierName(t)) + "</span></div>" +
      '<p class="small muted" style="margin:6px 0 8px">' + (left ? L("Ketik nombor fakta untuk klu (idea lukisan). Klu percuma: " + left + " lagi.", "Tap a fact number for a clue (its sketch idea). Free clues left: " + left + ".") : L("Klu percuma dah habis. Talian hayat: setiap klu lagi menjadikan fakta itu dikira separuh.", "Free clues are used up. Lifeline: each further clue makes that fact count half.")) + "</p>" +
      panelsOf(k).map((pn) => '<div class="fr-p"><span class="fr-t">' + esc(pn.t) + " · " + pn.f.length + L(" fakta", " facts") + '</span><div class="fr-s">' + pn.f.map((fid) => clued[fid] ? '<span class="fr-c' + (clued[fid] === "paid" ? " paid" : "") + '"><b>' + fid + "</b> ✏️ " + esc(sketchOf(k, fid) || "…") + "</span>" : '<button class="fr-b" data-clue="' + fid + '">' + fid + "</button>").join("") + "</div></div>").join("") + "</div>";
  };
  const show = () => {
    view.innerHTML = '<div style="max-width:640px;margin:0 auto">' + head(k.title, FLOWN.ingat[0] + (isNew ? "" : " · " + L("ulang kaji", "review") + " · " + STATUS[status(id)][1]), isNew ? 3 : null, null, '<span class="timer" id="tm">8:00</span>') +
      '<div class="card"><p class="scene" style="margin-top:0">' + L("Tutup semua. Ambil kertas kosong. Lukis atau tulis semula apa yang diingat tentang <b>" + esc(k.title) + "</b>.", "Close everything. Take a blank sheet. Redraw or rewrite what you remember about <b>" + esc(k.title) + "</b>.") + "</p>" +
      recallFrame() +
      '<label class="btn wide file" style="margin-top:10px">' + (photo ? L("Tukar gambar", "Replace photo") : L("Ambil gambar kertas", "Photograph your sheet")) + '<input type="file" accept="image/*" capture="environment" id="ph"></label>' +
      (photo ? '<img class="photo" style="margin-top:10px" src="' + photo + '" alt="' + L("gambar jawapan", "answer photo") + '">'
        : typing ? '<label class="small" style="display:block;margin-top:12px"><b>' + L("Tiada kamera: taip apa yang kamu ingat", "No camera: type what you remember") + '</b><textarea id="ty" style="margin-top:6px" placeholder="' + L("Tulis fakta yang kamu ingat, satu baris satu fakta…", "Write the facts you remember, one per line…") + '"></textarea></label>' + (typedOK ? "" : '<button class="btn ghost wide" id="tyok" style="margin-top:8px">' + L("Buka senarai semak", "Open the checklist") + "</button>") + '<p class="small muted">' + L("Tulisan ini disimpan sebagai bukti ganti gambar, dan ditanda “tanpa foto” untuk ibu bapa.", "This text is kept as evidence instead of a photo, and marked “no photo” for parents.") + "</p>"
        : '<p class="small muted">' + L("Senarai semak dibuka selepas ada gambar.", "The checklist opens once there is a photo.") + ' <button class="skb" id="nocam">' + L("Tiada kamera?", "No camera?") + "</button></p>") + "</div>" +
      (photo || typedOK ? '<h3 style="margin-top:16px">' + L("Tanda yang berjaya diingat", "Tick what you recalled") + "</h3>" + k.facts.map((f) => '<label class="check"><input type="checkbox" data-f="' + f.id + '"' + (ticked.has(f.id) ? " checked" : "") + '><span><b class="small muted">' + f.id + "</b> " + esc(f.text) + (clued[f.id] === "paid" ? ' <span class="chip st-amber">' + L("klu · ½", "clue · ½") + "</span>" : clued[f.id] ? ' <span class="chip">' + L("klu percuma", "free clue") + "</span>" : "") + "</span></label>").join("") +
        (canG ? '<label class="check"><input type="checkbox" id="gd"' + (useG ? " checked" : "") + "><span>" + L("Guna Gandaan minggu ini (XP × 2, kad paling lemah)", "Use this week's Gandaan (XP × 2, weakest card)") + "</span></label>" : "") +
        '<div class="cta"><button class="btn wide" id="sv">' + L("Simpan · ", "Save · ") + '<span id="cnt">' + ticked.size + "</span> / " + k.facts.length + "</button></div>" : "") + "</div>";
    bindBack(() => { stopTimer(); route(); });
    const tk = () => { const el = $("#tm"); if (!el) return stopTimer(); const l = Math.max(0, 480 - Math.floor((Date.now() - t0) / 1000)); el.textContent = Math.floor(l / 60) + ":" + String(l % 60).padStart(2, "0"); el.classList.toggle("low", l < 60); };
    stopTimer(); timerId = setInterval(tk, 1000); tk();
    if ($("#nocam")) $("#nocam").addEventListener("click", () => { typing = true; show(); $("#ty").focus(); });
    if ($("#ty")) { $("#ty").value = typed; $("#ty").addEventListener("input", (e) => { typed = e.target.value; }); }
    if ($("#tyok")) $("#tyok").addEventListener("click", () => { if (typed.trim().length < 30) return toast(L("Tulis dulu apa yang kamu ingat (sekurang-kurangnya satu atau dua fakta).", "Write what you remember first (at least a fact or two).")); typedOK = true; show(); });
    if ($("#frm")) $("#frm").addEventListener("click", () => { showFrame = true; show(); });
    $$("[data-clue]").forEach((b) => b.addEventListener("click", () => {
      const fid = b.dataset.clue, used = Object.keys(clued).length;
      if (used >= free && !b.dataset.sure) { b.dataset.sure = 1; b.classList.add("warn"); toast(cface("fikir") + L("Talian hayat: klu ini menjadikan fakta " + fid + " dikira separuh. Ketik sekali lagi untuk guna.", "Lifeline: this clue makes " + fid + " count as half. Tap again to use it.")); return; }
      clued[fid] = used >= free ? "paid" : "free"; snd("tap"); show();
    }));
    $("#ph").addEventListener("change", async (e) => { const f = e.target.files[0]; if (!f) return; photo = await shrink(f, 1100, "image/jpeg", 0.75); show(); });
    if (photo || typedOK) {
      $$("input[data-f]").forEach((x) => x.addEventListener("change", () => { if (x.checked) ticked.add(x.dataset.f); else ticked.delete(x.dataset.f); $("#cnt").textContent = ticked.size; }));
      if ($("#gd")) $("#gd").addEventListener("change", (e) => { useG = e.target.checked; });
      $("#sv").addEventListener("click", async () => {
        stopTimer();
        const got = $$("input[data-f]:checked").map((x) => x.dataset.f), n = k.facts.length;
        const cnum = got.reduce((a, f) => a + (clued[f] === "paid" ? 0.5 : 1), 0);
        const proof = {}; if (photo) { proof.photoId = "photo-" + id + "-" + Date.now(); await putImg(proof.photoId, photo); } else proof.typed = typed.trim().slice(0, 4000);
        const prevStatus = status(id), res = JE.attempt(c, cnum, n, today(), { ...proof, missed: k.facts.map((f) => f.id).filter((x) => !got.includes(x)), clues: Object.keys(clued).length ? Object.assign({}, clued) : undefined, tier: t });
        let mult = 1; if ($("#gd") && $("#gd").checked) { mult = 2; S.profile.gandaanWeek = wk; }
        res.parts.forEach(([ev, xp]) => ledger(ev, xp * mult, id));
        if (!isNew) markDone("rev:" + id);
        noteDay(); save(); result(id, res, mult, prevStatus, isNew);
      });
    }
  };
  show();
}
async function result(id, res, mult, prevStatus, isNew) {
  const k = CARDS[id], c = S.cards[id], a = res.rec, p = a.c / a.n, prev = res.prev, improved = prev && p > prev.c / prev.n;
  const days = JE.dayOf(c.due) - tday();
  const msg = res.early ? L("Latihan awal: tiada XP, jadual tidak berubah. Ulang kaji sebenar pada " + c.due + ".", "Early practice: no XP, schedule unchanged. Real review on " + c.due + ".")
    : improved ? L("Naik dari " + prev.c + " ke " + a.c + ". Itu hasil kerja sendiri.", "Up from " + prev.c + " to " + a.c + ". Your own work.")
    : !prev ? L("Wilayah ditawan. Jumpa lagi dalam " + days + " hari untuk pertahankannya.", "Territory taken. Back in " + days + " days to defend it.")
    : p >= JE.CFG.PASS ? L("Kabus hilang. Jumpa lagi dalam " + days + " hari.", "Fog cleared. See you in " + days + " days.")
    : L(a.c + "/" + a.n + ". " + (a.n - a.c) + " lagi belum lekat. Jumpa lagi dalam " + days + " hari.", a.c + "/" + a.n + ". " + (a.n - a.c) + " not stuck yet. Back in " + days + " days.");
  const names = { recall: L("ingat", "recall"), improve: L("naik", "improved"), reclaim: L("tawan semula", "reclaimed") };
  const im = await getImg(c.drawingId), fogFrom = ["grey", "new"].includes(prevStatus) ? 0.85 : prevStatus === "amber" ? 0.45 : 0, fogTo = JE.fog(c, today());
  view.innerHTML = '<div style="max-width:560px;margin:0 auto"><div class="card result">' +
    (im ? '<div class="resimg"><img src="' + im + '" alt=""><div class="fogl" id="rf" style="opacity:' + fogFrom + '"></div></div>' : "") +
    '<div class="scorering">' + ring(p, 150, 12, '<text x="75" y="80" text-anchor="middle" class="lvn" style="font-size:44px"><tspan id="sc">0</tspan></text><text x="75" y="104" text-anchor="middle" class="lvt">' + L("daripada ", "of ") + a.n + "</text>") + "</div>" +
    (prev ? '<div class="delta"><span>' + prev.c + "<small>" + esc(prev.date) + '</small></span><span class="arrow">→</span><span>' + a.c + "<small>" + L("hari ni", "today") + "</small></span></div>" : "") +
    '<p class="row chips" style="justify-content:center">' + (res.parts.length ? res.parts.map(([ev, xp]) => '<span class="chip xpchip">+' + xp * mult + " " + esc(names[ev] || ev) + "</span>").join("") : '<span class="chip">0 XP</span>') + (mult > 1 ? '<span class="chip st-gold">× 2 Gandaan</span>' : "") + "</p>" +
    coach(res.early ? "satu" : improved || p >= 0.9 ? "tepuk" : p >= JE.CFG.PASS ? "bagus" : "fikir", esc(msg), "rescoach") + (a.missed && a.missed.length ? '<p class="muted small">' + L("Belum lekat: ", "Not yet: ") + a.missed.join(", ") + "</p>" : "") + stLabel(status(id)) + "</div>" +
    '<div class="cta">' + (a.missed && a.missed.length ? '<button class="btn ghost wide" id="fixm" style="margin-bottom:8px">' + L("Betulkan " + a.missed.length + " fakta yang terlepas", "Put right the " + a.missed.length + " missed fact" + (a.missed.length > 1 ? "s" : "")) + "</button>" : "") + '<button class="btn wide big3d" id="nx">' + L("Teruskan", "Continue") + "</button></div></div>";
  fx.count($("#sc"), a.c, 800);
  const arc = $(".scorering .arc"); if (arc && !RM()) arc.animate([{ strokeDasharray: "0 999" }, { strokeDasharray: arc.getAttribute("stroke-dasharray") }], { duration: 900, easing: "cubic-bezier(.3,0,.2,1)" });
  setTimeout(() => { const rf = $("#rf"); if (rf) rf.style.opacity = fogTo; }, 350);
  $$(".xpchip").forEach((x, i) => setTimeout(() => fx.pop(x), 600 + i * 160));
  if (improved && !res.early) setTimeout(() => fx.confetti(), 500);
  snd(p >= JE.CFG.PASS || improved ? "ok" : "tap");
  const next = () => { if (isNew) runNew(id); else { location.hash = "hari-ini"; route(); } };
  $("#nx").addEventListener("click", next);
  if ($("#fixm")) $("#fixm").addEventListener("click", () => fixMissed(id, a, next));
}
/* Put right the facts missed in Ingat (Dr Razin, 9 Dec 2026): each missed fact shows only its box and sketch idea; the pupil says it aloud
   or writes it, then opens it and confirms. The score, the schedule and the XP stay with the first try; the facts put right are
   kept on the attempt (a.fixed) for the parent view. */
function fixMissed(id, a, next) {
  const k = CARDS[id], P = panelsOf(k), got = new Set(a.fixed || []), seen = new Set();
  const paint = () => {
    view.innerHTML = '<div style="max-width:640px;margin:0 auto">' + head(k.title, L("Betulkan yang terlepas", "Put right what was missed")) +
      coach("fikir", L("Untuk setiap fakta, cuba sebut atau tulis dulu. Kemudian buka dan semak. Markah tadi tak berubah: ini untuk kamu kuasai fakta itu.", "For each fact, say or write it first. Then open it and check. Your score stays: this is for mastering the fact.")) +
      '<div class="stack" style="margin-top:12px">' + a.missed.map((fid) => { const f = k.facts.find((x) => x.id === fid), pn = P.find((p) => p.f.includes(fid)), sk = sketchOf(k, fid), ok = got.has(fid), op = ok || seen.has(fid);
        return '<div class="card fixrow' + (op ? " open" : "") + (ok ? " ok" : "") + '"><span class="small muted"><b>' + fid + "</b>" + (pn ? " · " + esc(pn.t) : "") + (sk ? " · ✏️ " + esc(sk) : "") + "</span>" +
          '<p class="fx-t" style="margin:0"><b>' + esc(f ? f.text : fid) + "</b></p>" +
          (ok ? "<div>" + fixChip() + "</div>" : op ? '<div class="row"><button class="btn sm" data-ok="' + fid + '">' + L("Betul, saya ingat", "Yes, I had it") + '</button><span class="small muted">' + L("Belum? Baca sekali lagi, tutup, dan cuba nanti.", "Not yet? Read it again, close it, and try later.") + "</span></div>" : '<div class="row"><button class="btn sm" data-see="' + fid + '">' + L("Buka dan semak", "Open and check") + "</button></div>") + "</div>"; }).join("") + "</div>" +
      '<div class="cta"><button class="btn wide" id="nx2">' + (got.size === a.missed.length ? L("Semua dibetulkan · Teruskan", "All put right · Continue") : L("Teruskan", "Continue")) + "</button></div></div>";
    bindBack(next);
    $$("[data-see]").forEach((b) => b.addEventListener("click", () => { seen.add(b.dataset.see); snd("tap"); paint(); }));
    $$("[data-ok]").forEach((b) => b.addEventListener("click", () => {
      got.add(b.dataset.ok); a.fixed = [...got]; save(); snd("ok"); paint();
      if (got.size === a.missed.length) setTimeout(() => fx.confetti(), 150);
    }));
    $("#nx2").addEventListener("click", next);
  };
  paint();
}

/* Jawab: one structured item (10 marks) against the scheme checklist; XP 5 per mark, only for improvement on best */
function stepJawab(id, inFlow) {
  const k = CARDS[id], c = cs(id), it = k.applyItems[0], t = tier(), freeJ = FREE_CLUES.jawab[t], dk = "jawab:" + id, d0 = draftGet(dk) || {};
  /* the answer, the clues used and the scheme ticks live here, not in the DOM, so they survive every redraw; the text and clues are also
     kept as a draft until a valid submission ("Kira markah"), so leaving half-way loses nothing and does not hand back spent clues */
  const vals = it.parts.map((_, j) => (d0.vals && d0.vals[j]) || ""), hints = it.parts.map((_, j) => (d0.hints && d0.hints[j]) || []), ticks = new Set(); let usedJ = d0.usedJ || 0;
  const resumed = vals.some((v) => v.trim()); let fixing = null; // after "Kira markah": { first } while the pupil puts the answer right
  const keep = () => { if (fixing) return; if (vals.some((v) => v.trim()) || usedJ) draftSet(dk, { vals: vals.slice(), hints, usedJ }); else draftDel(dk); };
  const mine = (v) => '<div class="mine"><span class="small muted">' + L("Jawapan saya", "My answer") + "</span><p>" + (v.trim() ? esc(v.trim()).replace(/\n/g, "<br>") : '<i class="muted">' + L("Tiada jawapan ditaip. Semak jawapan atas kertas kamu.", "Nothing typed. Check your answer on paper.") + "</i>") + "</p></div>";
  const starter = (q) => /^\(?.\)?\s*Nyatakan/i.test(q) ? L("Antara … ialah …", "One … was …") : /Jelaskan|Huraikan/i.test(q) ? L("Pertama, … Hal ini kerana …", "First, … This is because …") : /pendapat/i.test(q) ? L("Pada pendapat saya, … kerana …", "In my view, … because …") : /Mengapa/i.test(q) ? L("… kerana …", "… because …") : "";
  const partHelp = (q, j) => '<div class="jhelp">' + (t < 2 ? '<span class="small muted">' + L("Perlu ", "Needs ") + q.m + L(" isi", " points") + (t === 0 && starter(q.q) ? " · " + L("Mula dengan: ", "Start with: ") + "<i>" + esc(starter(q.q)) + "</i>" : "") + "</span>" : "") +
    hints[j].map((h) => '<span class="jh' + (h.paid ? " paid" : "") + '">💡 ' + esc(h.text) + (h.paid ? " (−1)" : "") + "</span>").join("") +
    (hints[j].length < q.scheme.length ? '<button class="skb" data-jk="' + j + '">' + (usedJ < freeJ ? L("Klu (percuma " + (freeJ - usedJ) + ")", "Clue (" + (freeJ - usedJ) + " free)") : L("Talian hayat: klu (−1 markah)", "Lifeline: clue (−1 mark)")) + "</button>" : "") + "</div>";
  const paint = () => {
    view.innerHTML = '<div style="max-width:680px;margin:0 auto">' + head(k.title, FLOWN.jawab[0] + " · " + it.marks + " " + L("markah", "marks") + " · ~12 min", inFlow ? 4 : null) +
      (fixing ? '<p class="small draftnote">' + L("Baiki jawapan kamu guna apa yang kamu nampak dalam skema. Markah cubaan pertama (" + fixing.first + ") kekal sebagai rekod.", "Improve your answer using what you saw in the scheme. Your first-try mark (" + fixing.first + ") stays on record.") + "</p>" : resumed ? '<p class="small draftnote">' + L("Draf kamu dipulihkan. Sambung dari sini.", "Your draft is back. Carry on from here.") + "</p>" : "") +
      '<div class="card"><p><b>' + esc(it.stem) + "</b></p>" + it.parts.map((q, j) => '<p style="margin:12px 0 4px"><b>' + esc(q.q) + '</b> <span class="chip">' + q.m + "</span></p>" + partHelp(q, j) + "<textarea data-j='" + j + "' placeholder='" + L("Tulis di sini atau atas kertas…", "Write here or on paper…") + "'></textarea>").join("") +
      '<p class="small muted" style="margin:10px 0 0">' + L("Disimpan sendiri sebagai draf. Boleh keluar dan sambung kemudian.", "Saved as a draft by itself. You can leave and carry on later.") + ' <button class="skb" id="ghint">' + L("Minta satu petunjuk daripada GURU-AI", "Ask GURU-AI for one hint") + "</button></p></div>" +
      '<div class="cta row">' + (inFlow && !fixing ? '<button class="btn ghost" id="later">' + L("Nanti", "Later") + "</button>" : "") + '<button class="btn" style="flex:1" id="sch">' + L("Semak dengan skema", "Check against scheme") + "</button></div></div>";
    bindBack(() => { keep(); route(); });
    $$("textarea[data-j]").forEach((x, i) => { x.value = vals[i]; x.addEventListener("input", () => { vals[i] = x.value; keep(); }); });
    $$("[data-jk]").forEach((b) => b.addEventListener("click", () => {
      const j = +b.dataset.jk, q = it.parts[j], paid = usedJ >= freeJ;
      if (paid && !b.dataset.sure) { b.dataset.sure = 1; b.classList.add("warn"); toast(cface("fikir") + L("Talian hayat: klu ini menolak 1 markah untuk bahagian ini. Ketik sekali lagi untuk guna.", "Lifeline: this clue takes 1 mark off this part. Tap again to use it.")); return; }
      const sc = q.scheme[hints[j].length], words = String(sc).split(" "); hints[j].push({ text: words.slice(0, Math.min(4, Math.max(2, Math.ceil(words.length / 3)))).join(" ") + " …", paid }); usedJ++; snd("tap"); keep(); paint();
    }));
    if ($("#later")) $("#later").addEventListener("click", () => { keep(); c.flow.jawabSkip = 1; save(); runNew(id); });
    $("#sch").addEventListener("click", scheme);
    $("#ghint").addEventListener("click", () => { keep(); openGuru({ card: id, kind: "hint", q: it.stem + " " + it.parts.map((q) => q.q).join(" "), from: inFlow ? "hari-ini" : "jawab", task: L("jawapan kamu", "your answer"), back: () => stepJawab(id, inFlow) }); });
  };
  const scheme = () => {
    keep();
    view.innerHTML = '<div style="max-width:680px;margin:0 auto">' + head(k.title, L("Skema", "Scheme"), inFlow ? 4 : null) + '<p class="small muted">' + L("Banding jawapan kamu dengan skema. Satu markah setiap isi yang betul, had ikut markah bahagian.", "Compare your answer with the scheme. One mark per correct point, capped per part.") + "</p>" +
      it.parts.map((q, j) => '<div class="card" style="margin-bottom:10px"><b>' + esc(q.q) + ' <span class="chip">' + q.m + "</span></b>" + mine(vals[j]) + '<span class="small muted">' + L("Skema", "Scheme") + "</span>" + q.scheme.map((s, i) => '<label class="check"><input type="checkbox" data-j="' + j + '" data-i="' + i + '"' + (ticks.has(j + ":" + i) ? " checked" : "") + "><span>" + esc(s) + "</span></label>").join("") + "</div>").join("") +
      '<div class="cta row"><button class="btn ghost" id="edit">' + L("Sunting jawapan", "Edit answer") + '</button><button class="btn" style="flex:1" id="tot">' + L("Kira markah", "Total") + "</button></div></div>";
    $("#bk").addEventListener("click", paint); $("#edit").addEventListener("click", paint); window.scrollTo(0, 0);
    $$("input[data-i]").forEach((x) => x.addEventListener("change", () => { const key = x.dataset.j + ":" + x.dataset.i; if (x.checked) ticks.add(key); else ticks.delete(key); }));
    $("#tot").addEventListener("click", () => {
      let tot = 0; it.parts.forEach((q, j) => { const cost = hints[j].filter((h) => h.paid).length; tot += Math.max(0, Math.min(q.m, $$('input[data-j="' + j + '"]:checked').length) - cost); });
      const best = c.jawabBest || 0, rec = { date: today(), marks: tot };
      if (vals.some((v) => v.trim())) rec.ans = vals.map((v) => v.trim());
      if (fixing) {
        // a corrected answer after seeing the scheme: kept in the log as "fixed", but no XP and no new best mark
        rec.fixed = 1; c.jawabLog = (c.jawabLog || []).concat([rec]); save();
        view.innerHTML = '<div style="max-width:560px;margin:0 auto"><div class="card result">' + fixChip() + '<div class="big">' + tot + " / " + it.marks + '</div><p class="small muted">' + L("Cubaan pertama: " + fixing.first + " / " + it.marks + ". Rekod dan XP ikut cubaan pertama; versi yang dibaiki disimpan untuk ibu bapa.", "First try: " + fixing.first + " / " + it.marks + ". Records and XP follow the first try; the improved version is kept for parents.") + "</p></div>" +
          '<div class="cta">' + (tot < it.marks ? '<button class="btn ghost wide" id="fix" style="margin-bottom:8px">' + L("Baiki lagi", "Improve again") + "</button>" : "") + '<button class="btn wide" id="nx">' + L("Teruskan", "Continue") + "</button></div></div>";
      } else {
        const xp = tot > best ? JE.xpJawab(tot) - JE.xpJawab(best) : 0;
        // a valid submission: only now do the best mark, the XP and the study day change, and the draft is cleared
        c.jawabBest = Math.max(best, tot); c.jawabLog = (c.jawabLog || []).concat([rec]); ledger("jawab", xp, id); draftDel(dk); noteDay(); save();
        view.innerHTML = '<div style="max-width:560px;margin:0 auto"><div class="card result"><div class="big">' + tot + " / " + it.marks + "</div><p>" + (xp ? "+" + xp + " XP" : L("Tiada XP: belum melepasi markah terbaik (" + best + ").", "No XP: not above your best (" + best + ").")) + '</p></div><div class="cta">' +
          (tot < it.marks ? '<button class="btn ghost wide" id="fix" style="margin-bottom:8px">' + L("Baiki jawapan saya", "Improve my answer") + "</button>" : "") + '<button class="btn wide" id="nx">' + L("Teruskan", "Continue") + "</button></div></div>";
        fixing = { first: tot };
      }
      $("#nx").addEventListener("click", () => { if (inFlow) runNew(id); else route(); });
      if ($("#fix")) $("#fix").addEventListener("click", () => { ticks.clear(); paint(); window.scrollTo(0, 0); });
    });
  };
  paint();
}

/* Kilat: 5 minutes of Kertas 1 items from learned cards; no XP; feeds diagnostics */
function runKilat() {
  // questions due in Buku Silap come first, at most 8 of the 15, so the warm-up also puts old misses right
  const all = shuffle(Object.keys(CARDS).filter(learned).flatMap((id) => CARDS[id].mcq.map((q, j) => ({ id, j, q })))), dueS = new Set(silapDue()), back = all.filter((x) => dueS.has(x.id + "#" + x.j)).slice(0, 8);
  const pool = shuffle(back.concat(all.filter((x) => !back.includes(x)).slice(0, 15 - back.length)));
  let n = 0, right = 0, fixed = 0, combo = 0; const end = Date.now() + MIN.kilat * 60000, miss = [];
  const one = () => {
    if (n >= pool.length || Date.now() > end) return fin();
    const it = pool[n], o = shuffle(it.q.o.map((x, j) => ({ x, ok: j === 0 })));
    view.innerHTML = '<div style="max-width:640px;margin:0 auto">' + head("Kilat", (n + 1) + "/" + pool.length + " · " + esc(CARDS[it.id].title), null, null, (combo > 1 ? '<span class="combo">×' + combo + "</span>" : "") + '<span class="timer" id="tm"></span>') + '<div class="card"><h2 style="font-size:1.15em">' + esc(it.q.q) + '</h2><div class="opts">' + o.map((x, j) => '<button class="opt" data-j="' + j + '">' + "ABCD"[j] + ". " + esc(x.x) + "</button>").join("") + '</div><div id="why"></div></div></div>';
    bindBack(() => { stopTimer(); fin(); });
    stopTimer(); const tk = () => { const el = $("#tm"); if (!el) return stopTimer(); const l = Math.max(0, Math.round((end - Date.now()) / 1000)); el.textContent = Math.floor(l / 60) + ":" + String(l % 60).padStart(2, "0"); }; tk(); timerId = setInterval(tk, 1000);
    const reveal = retryOpts($$(".opt"), (j) => o[j].ok, {
      wrong: (t) => { if (t === 1) { combo = 0; miss.push(it.id + "#" + it.j); silapMark(it.id + "#" + it.j, false); } $("#why").innerHTML = tryBox() + '<button class="skb" id="shw" style="margin-top:8px">' + L("Tunjuk jawapan", "Show the answer") + "</button>"; $("#shw").addEventListener("click", () => reveal()); },
      done: (r) => {
        if (r.first) { right++; combo++; silapMark(it.id + "#" + it.j, true); } else if (r.fixed) fixed++;
        $("#why").innerHTML = afterBox(r, it.q.w) + '<div class="row" style="margin-top:10px"><button class="btn" id="nq">' + L("Seterusnya", "Next") + "</button></div>";
        $("#nq").focus(); $("#nq").addEventListener("click", () => { n++; one(); });
      }
    });
  };
  const fin = () => {
    stopTimer(); S.kilat.push({ date: today(), right, total: n, fixed, miss }); markDone("kilat"); if (n) noteDay(); save();
    view.innerHTML = '<div style="max-width:560px;margin:0 auto"><div class="card result">' + cikgu(n && right / n >= 0.8 ? "tepuk" : "kad", "end-av") + '<h2>Kilat</h2><div class="big">' + right + " / " + n + '</div>' + (fixed ? "<p>" + fixChip().replace("</span>", " " + fixed + "</span>") + "</p>" : "") + '<p class="muted">' + L("Skor ikut cubaan pertama. Pemanasan sahaja; tiada XP.", "Score from first tries. Warm-up only; no XP.") + '</p></div><div class="cta"><button class="btn wide" id="nx">' + L("Teruskan", "Continue") + "</button></div></div>";
    $("#nx").addEventListener("click", () => { location.hash = "hari-ini"; route(); });
  };
  one();
}

/* Finale: one 20-mark essay per chapter, Fakta–Huraian–Contoh scaffold, marked with a parent (PIN confirms) */
function runBoss(chId) {
  const p = PACKS[chId], B = p.boss[0], dk = "boss:" + chId, d0 = draftGet(dk) || {};
  /* the scaffold follows what each part asks (JE.perancah; owner's brief, Kelompok 3): Fakta, Huraian, Contoh, plus Implikasi when the part
     asks for a view or a lesson. Marking is unchanged (fact + explanation per scheme point); a sound implication can count as the explanation. */
  const FHC = [["f", "Fakta"], ["h", "Huraian"], ["c", "Contoh"], ["i", "Implikasi"]], RK = B.parts.map((q) => JE.perancah(q.q)), els = (j) => FHC.slice(0, RK[j].el === "FHCI" ? 4 : 3);
  const row = (j) => Object.fromEntries(els(j).map(([key]) => [key, ""]));
  /* the essay points and the photo are kept as a draft until a parent confirms the marks, so nothing is lost by leaving or by opening the scheme */
  const parts = B.parts.map((_, j) => (d0.parts && d0.parts[j] && d0.parts[j].length ? d0.parts[j].map((r) => Object.assign(row(j), r)) : [row(j)])), ticks = new Set(); let photoId = d0.photoId || null;
  const filled = (r) => (r.f + r.h + r.c + (r.i || "")).trim(), any = () => parts.some((rs) => rs.some(filled)), resumed = any() || !!photoId;
  const keep = () => { if (any() || photoId) draftSet(dk, { parts: parts.map((rs) => rs.map((r) => Object.assign({}, r))), photoId }); else draftDel(dk); };
  const RKSAY = { F: L("Isi sahaja: satu isi, satu markah.", "Points only: one point, one mark."), FHC: L("Setiap isi: fakta, huraian dan contoh. Contoh menguatkan huraian.", "Each point: fact, explanation and example. The example backs the explanation."),
    FHCI: L("Bahagian ini minta pandangan atau iktibar: selepas fakta, huraian dan contoh, tambah implikasi, iaitu kesannya kepada masyarakat, negara atau diri sendiri.", "This part asks for a view or a lesson: after the fact, explanation and example, add the implication, the effect on society, the country or yourself.") };
  const rangka = (j) => '<p class="rk small muted"><span class="rk-t">' + RK[j].el.split("").map((e) => '<b class="kb-t kb-' + e + '">' + e + "</b>").join("") + "</span>" + (tier() < 2 ? "<span>" + RKSAY[RK[j].el] + (RK[j].cue ? " " + L("Kata kunci: ", "Cue: ") + "“" + esc(RK[j].cue) + "”." : "") + "</span>" : "") + "</p>";
  const paint = () => {
    view.innerHTML = '<div style="max-width:720px;margin:0 auto">' + head("Finale · Bab " + p.chapter.no, B.marks + " " + L("markah · ~30 min", "marks · ~30 min")) +
      (resumed ? '<p class="small draftnote">' + L("Draf kamu dipulihkan. Sambung dari sini.", "Your draft is back. Carry on from here.") + "</p>" : "") +
      '<div class="card" style="border-color:var(--coral)">' + B.parts.map((q, j) => '<p style="margin:14px 0 6px"><b>' + esc(q.q) + '</b> <span class="chip">' + q.m + "</span></p>" + rangka(j) +
        parts[j].map((r, i) => '<div class="fhc">' + els(j).map(([key, lab]) => "<label>" + lab + '</label><textarea data-p="' + j + '" data-r="' + i + '" data-k="' + key + '"' + (key === "i" && tier() === 0 ? ' placeholder="' + L("Kesannya, …", "As a result, …") + '"' : "") + "></textarea>").join("") + "</div>").join("") +
        '<button class="btn ghost" data-add="' + j + '">+ ' + L("tambah isi", "add point") + "</button>").join("") +
      '<p class="small muted" style="margin-top:14px">' + L("Tulis di sini atau atas kertas (ambil gambar), kemudian semak dengan skema bersama ibu atau ayah. Draf disimpan sendiri.", "Write here or on paper (photograph it), then mark it against the scheme with a parent. The draft saves itself.") + '</p><label class="btn ghost file">' + L("Ambil gambar", "Photo") + '<input type="file" accept="image/*" id="bph"></label> <span id="bphs" class="small muted">' + (photoId ? L("Gambar disimpan", "Photo saved") : "") + "</span></div>" +
      '<div class="cta"><button class="btn boss wide" id="sch">' + L("Semak skema", "Check scheme") + "</button></div></div>";
    bindBack(() => { keep(); route(); });
    $$("textarea[data-p]").forEach((x) => { const r = parts[+x.dataset.p][+x.dataset.r]; x.value = r[x.dataset.k]; x.addEventListener("input", () => { r[x.dataset.k] = x.value; keep(); }); });
    $$("[data-add]").forEach((b) => b.addEventListener("click", () => { parts[+b.dataset.add].push(row(+b.dataset.add)); const y = scrollY; paint(); window.scrollTo(0, y); }));
    $("#bph").addEventListener("change", async (e) => { const f = e.target.files[0]; if (!f) return; photoId = "boss-" + chId + "-" + Date.now(); await putImg(photoId, await shrink(f, 1400, "image/jpeg", 0.75)); keep(); $("#bphs").textContent = L("Gambar disimpan", "Photo saved"); });
    $("#sch").addEventListener("click", scheme);
  };
  const mine = (rs) => { const got = rs.filter(filled); return '<div class="mine"><span class="small muted">' + L("Jawapan saya", "My answer") + "</span>" + (got.length ? got.map((r) => "<p>" + FHC.filter(([key]) => (r[key] || "").trim()).map(([key, lab]) => "<b>" + lab + ":</b> " + esc(r[key].trim()).replace(/\n/g, "<br>")).join("<br>") + "</p>").join("") : '<p><i class="muted">' + L("Tiada jawapan ditaip. Semak jawapan atas kertas atau gambar.", "Nothing typed. Check the answer on paper or in the photo.") + "</i></p>") + "</div>"; };
  const scheme = async () => {
    keep(); const im = await getImg(photoId);
    view.innerHTML = '<div style="max-width:720px;margin:0 auto">' + head("Finale · " + L("Skema", "Scheme"), L("Fakta 1 markah, huraian 1 markah; contoh menguatkan huraian", "Fact 1 mark, explanation 1 mark; examples support")) +
      (im ? '<img class="photo" style="margin-bottom:10px" src="' + im + '" alt="' + L("gambar jawapan", "answer photo") + '">' : "") +
      B.parts.map((q, j) => '<div class="card" style="margin-bottom:10px"><b>' + esc(q.q) + ' <span class="chip">' + q.m + "</span></b>" + mine(parts[j]) + '<span class="small muted">' + L("Skema", "Scheme") + (RK[j].el === "FHCI" ? " · " + L("implikasi yang munasabah boleh dikira sebagai huraian", "a sound implication can count as the explanation") : "") + "</span>" +
        q.scheme.map((s, i) => '<label class="check"><input type="checkbox" data-j="' + j + '" data-i="' + i + 'f"' + (ticks.has(j + ":" + i + "f") ? " checked" : "") + "><span><b>" + esc(s[0]) + "</b></span></label>" + '<label class="check sub"><input type="checkbox" data-j="' + j + '" data-i="' + i + 'h"' + (ticks.has(j + ":" + i + "h") ? " checked" : "") + "><span>" + L("Huraian: ", "Explanation: ") + esc(s[1]) + (s[2] ? " <i>(" + esc(s[2]) + ")</i>" : "") + "</span></label>").join("") + "</div>").join("") +
      '<div class="cta row"><button class="btn ghost" id="edit">' + L("Sunting jawapan", "Edit answer") + '</button><button class="btn boss" style="flex:1" id="tot">' + L("Ibu/ayah sahkan markah", "Parent confirms marks") + "</button></div></div>";
    $("#bk").addEventListener("click", paint); $("#edit").addEventListener("click", paint); window.scrollTo(0, 0);
    $$("input[data-i]").forEach((x) => x.addEventListener("change", () => { const key = x.dataset.j + ":" + x.dataset.i; if (x.checked) ticks.add(key); else ticks.delete(key); }));
    $("#tot").addEventListener("click", () => {
      let tot = 0; B.parts.forEach((q, j) => { tot += Math.min(q.m, $$('input[data-j="' + j + '"]:checked').length); });
      askPin(() => {
        const b = S.boss[chId] = S.boss[chId] || { best: null, log: [] }, best = b.best || 0, xp = tot > best ? JE.xpBoss(tot) - JE.xpBoss(best) : 0, rec = { date: today(), marks: tot, photoId, verified: true };
        if (any()) rec.ans = parts.map((rs) => rs.filter(filled).map((r) => Object.assign({}, r)));
        // a valid submission: only now do the best mark, the XP and the study day change, and the draft is cleared
        b.best = Math.max(best, tot); b.log.push(rec); ledger("boss", xp, chId); markDone("boss:" + chId); draftDel(dk); noteDay(); save();
        view.innerHTML = '<div style="max-width:560px;margin:0 auto"><div class="card result"><h2>Finale · Bab ' + p.chapter.no + '</h2><div class="big">' + tot + " / " + B.marks + "</div><p>" + (xp ? "+" + xp + " XP" : L("Tiada XP baharu (terbaik: " + best + ").", "No new XP (best: " + best + ").")) + '</p></div><div class="cta"><button class="btn wide" id="nx">' + L("Teruskan", "Continue") + "</button></div></div>";
        $("#nx").addEventListener("click", () => { location.hash = "hari-ini"; route(); });
      }, L("Ibu atau ayah: masukkan PIN untuk mengesahkan markah Finale.", "Parent: enter the PIN to confirm the Finale marks."));
    });
  };
  paint();
}

/* =====================================================================
   GALERI
   ===================================================================== */
async function viewGaleri() {
  const ids = cardOrder(), has2 = (id) => !!(S.cards[id] && S.cards[id].drawingId), mine = ids.filter(has2), rest = ids.filter((id) => !has2(id));
  view.innerHTML = '<div class="row" style="justify-content:space-between;align-items:end"><div><h1 style="margin:0">' + L("Galeri", "Gallery") + '</h1><span class="muted">' + L("Lukisan kamu ialah seni permainan ini.", "Your drawings are the game's art.") + '</span></div><span class="chip">' + mine.length + " / " + ids.length + L(" dikumpul", " collected") + "</span></div>" +
    (mine.length ? '<h2 class="galh">' + L("Lukisan saya", "My drawings") + '</h2><div class="gal" id="gal1"></div>' : '<div class="card" style="margin-top:14px">' + coach("tulis", L("Belum ada lukisan. Lukisan pertama kamu akan muncul di sini.", "No drawings yet. Your first drawing will appear here.")) + "</div>") +
    (rest.length ? '<h2 class="galh">' + L("Belum dilukis", "Not drawn yet") + ' <span class="small muted">' + rest.length + '</span></h2><div class="gal" id="gal2"></div>' : "");
  const tile = async (id) => {
    const k = CARDS[id], c = S.cards[id], s2 = status(id), im = c && c.drawingId ? await getImg(c.drawingId) : null, fogv = JE.fog(c, today()), st = c ? c.stage || 0 : 0;
    return '<button class="tile t-' + s2 + '" data-id="' + id + '"><div class="img">' + (im ? '<img src="' + im + '" alt="">' + (fogv ? '<div class="fogl" style="opacity:' + (fogv * 0.85).toFixed(2) + '"></div>' : "") : '<div class="empty"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' + L("belum dilukis", "not drawn yet") + "</div>") +
      '</div><div class="cap"><b>' + esc(k.title) + '</b><span class="small muted">T' + k.chapter.form + " Bab " + k.chapter.no + '</span><div class="pips" title="Stage ' + st + '/5">' + [1, 2, 3, 4, 5].map((i2) => "<i class='" + (i2 <= st ? "on" : "") + "'></i>").join("") + "</div>" + stLabel(s2) + "</div></button>";
  };
  for (const [sel, list] of [["#gal1", mine], ["#gal2", rest]]) { if (!$(sel)) continue; let html = ""; for (const id of list) html += await tile(id); if ($(sel)) $(sel).innerHTML = html; }
  $$(".tile").forEach((b) => b.addEventListener("click", () => { fx.pop(b); cardSheet(b.dataset.id); }));
}

async function cardSheet(id) {
  const k = CARDS[id], c = S.cards[id] || {}, im = await getImg(c.drawingId);
  modal("<h2>" + esc(k.title) + "</h2>" + stLabel(status(id)) + (c.due ? ' <span class="chip">' + L("Ulang: ", "Due: ") + esc(c.due) + "</span>" : "") +
    (im ? '<img class="photo" style="margin-top:10px;max-height:none;width:100%" src="' + im + '" alt="">' : "") +
    '<h3 style="margin-top:14px">' + k.facts.length + L(" fakta", " facts") + '</h3><ol class="small" style="padding-left:1.4em">' + k.facts.map((f) => "<li>" + esc(f.text) + "</li>").join("") + "</ol>" +
    ((c.attempts || []).length ? "<h3>" + L("Rekod Ingat", "Recall log") + "</h3><p class='small'>" + c.attempts.map((a) => esc(a.date) + ": " + a.c + "/" + a.n + (a.early ? " (" + L("awal", "early") + ")" : "")).join(" · ") + "</p>" : "") +
    (learned(id) && c.jawabBest == null ? '<button class="btn ghost wide" id="jw">' + L("Jawab soalan struktur", "Answer the structured item") + "</button>" : learned(id) ? '<button class="btn ghost wide" id="jw">' + L("Jawab semula (terbaik ", "Answer again (best ") + c.jawabBest + "/10)</button>" : ""));
  if ($("#jw")) $("#jw").addEventListener("click", () => { closeModal(); stepJawab(id, false); });
}

/* =====================================================================
   SAYA (profile, powers, co-design settings)
   ===================================================================== */
function viewSaya() {
  const lv = lvl(), xp = xpTotal(), se = season();
  view.innerHTML = '<div class="split"><section class="stack"><div class="card"><div class="row"><div style="flex:1"><h1 style="margin:0">' + esc(S.profile.arkib || L("Arkib tanpa nama", "Unnamed archive")) + '</h1><span class="muted">L' + lv.level + " · " + esc(lv.rank) + " · " + xp.toLocaleString() + " XP</span></div></div>" +
    (lv.next ? '<div class="bar" style="margin-top:10px"><i style="width:' + ((xp - lv.base) / (lv.next - lv.base)) * 100 + '%"></i></div><p class="small muted">' + (lv.next - xp).toLocaleString() + L(" XP lagi ke Level ", " XP to Level ") + (lv.level + 1) + "</p>" : "") +
    weekHTML() + (se ? '<p class="small muted" style="margin-top:10px">' + L("Musim " + se.s + " · minggu " + se.w + " daripada 4", "Season " + se.s + " · week " + se.w + " of 4") + "</p>" : "") + "</div>" +
    "<h2>" + L("Kuasa", "Powers") + '</h2><p class="small muted">' + L("Kuasa menambah pilihan atau ekspresi. Ia tidak pernah membuang kerja mengingat.", "Powers add choice or expression, never remove recall work.") + '</p><div class="pw">' +
    POWERS.map((p) => '<div class="card' + (lv.level >= p[0] ? "" : " lock") + '"><span class="chip">L' + p[0] + "</span> " + (lv.level >= p[0] ? "✓" : "🔒").replace("🔒", "") + '<p style="margin:6px 0 0" class="small"><b>' + esc(p[2]) + "</b></p>" + (BUILT.includes(p[1]) ? "" : '<p class="small muted" style="margin:4px 0 0">' + L("Dibina dalam musim akan datang", "Arrives in a later season") + "</p>") + "</div>").join("") + "</div></section>" +
    '<aside class="side stack"><div class="card stack"><h2 style="margin:0">' + L("Reka bersama", "Co-design") + '</h2><p class="small muted" style="margin:0">' + L("Kamu yang tentukan.", "You decide.") + "</p>" +
    '<label class="small"><b>' + L("Nama app", "App name") + '</b><input type="text" id="an" maxlength="24" value="' + esc(S.profile.appName) + '"></label>' +
    '<label class="small"><b>' + L("Nama Arkib", "Archive name") + "</b>" + (has("palette") ? "" : " <span class='muted'>(" + L("dibuka Level 2", "unlocks at Level 2") + ")</span>") + '<input type="text" id="ar" maxlength="30" value="' + esc(S.profile.arkib) + '"' + (has("palette") ? "" : " disabled") + "></label>" +
    '<div class="small"><b>' + L("Palet", "Palette") + '</b><div class="pals" style="margin-top:6px">' + [["malam", "#2DD4BF"], ["gemilang", "#FFCC00"], ["senja", "#A78BFA"]].map(([k2, c2]) => '<button class="pal' + (prefs.pal === k2 ? " on" : "") + '" data-pal="' + k2 + '" style="background:linear-gradient(135deg,#0F1226 50%,' + c2 + ' 50%)" aria-label="' + k2 + '"></button>').join("") + "</div></div>" +
    '<div class="small"><b>' + L("Cikgu", "Teacher") + '</b><div class="cpick" role="radiogroup" aria-label="' + L("Pilih Cikgu", "Choose your teacher") + '">' + [["p", L("Cikgu perempuan", "Female teacher")], ["l", L("Cikgu lelaki", "Male teacher")]].map(([k2, lab]) => '<button type="button" role="radio" aria-checked="' + (cikguSet() === k2) + '" class="cpk' + (cikguSet() === k2 ? " on" : "") + '" data-cikgu="' + k2 + '"><span class="cface">' + cikgu("satu", "", k2) + "</span><span>" + lab + "</span></button>").join("") + "</div></div>" +
    '<label class="small"><b>' + L("Bab mula", "Start chapter") + '</b><select id="sc" style="width:100%;padding:10px;border-radius:12px;background:var(--surface);border:1px solid var(--line)">' + Object.values(PACKS).map((p) => '<option value="' + p.chapter.id + '"' + (S.profile.startChapter === p.chapter.id ? " selected" : "") + ">T" + p.chapter.form + " Bab " + p.chapter.no + ": " + esc(p.chapter.title) + "</option>").join("") + "</select></label></div>" +
    '<label class="check card" style="border:1px solid var(--line);padding:12px 14px"><input type="checkbox" id="snd"' + (S.profile.sound ? " checked" : "") + "><span><b>" + L("Bunyi dan getaran", "Sound and vibration") + '</b><br><span class="small muted">' + L("Tutup secara lalai.", "Off by default.") + "</span></span></label>" + '<button class="btn ghost wide" id="par">' + L("Ibu bapa (PIN)", "Parents (PIN)") + "</button></aside></div>";
  $("#snd").addEventListener("change", (e) => { S.profile.sound = e.target.checked; save(); snd("ok"); });
  $("#an").addEventListener("change", (e) => { S.profile.appName = e.target.value.trim() || "JEJAK"; save(); $("#appname").textContent = S.profile.appName; });
  $("#ar").addEventListener("change", (e) => { S.profile.arkib = e.target.value.trim(); save(); });
  /* scoped to the palette buttons in the view: <html data-pal> (the palette preference) also matches [data-pal], so a document-wide
     query put a click listener on <html> on every visit; each click anywhere then re-ran viewSaya, which added one more, doubling until the page froze */
  $$("button[data-pal]", view).forEach((b) => b.addEventListener("click", () => { prefs.pal = b.dataset.pal; prefs.save(); applyPrefs(); viewSaya(); }));
  $("#sc").addEventListener("change", (e) => { S.profile.startChapter = e.target.value; save(); });
  $$("button[data-cikgu]", view).forEach((b) => b.addEventListener("click", () => { S.profile.cikgu = b.dataset.cikgu; save(); snd("ok"); viewSaya(); }));
  $("#par").addEventListener("click", () => askPin(() => { location.hash = "ibu-bapa"; }, L("Masukkan PIN ibu bapa.", "Enter the parent PIN.")));
}
/* change the parent PIN from inside the parent view (already unlocked), typed twice */
function changePin() {
  modal("<h2>" + L("Tukar PIN ibu bapa", "Change the parent PIN") + "</h2><p class='small muted'>" + L("4 hingga 8 digit. Taip dua kali.", "4 to 8 digits. Type it twice.") + '</p><input type="password" inputmode="numeric" maxlength="8" id="np1" autocomplete="off" placeholder="' + L("PIN baharu", "New PIN") + '"><input type="password" inputmode="numeric" maxlength="8" id="np2" autocomplete="off" style="margin-top:8px" placeholder="' + L("Ulang PIN baharu", "Repeat the new PIN") + '"><div class="row" style="margin-top:12px"><button class="btn" id="npok">' + L("Simpan", "Save") + '</button><button class="btn ghost" data-close>' + L("Batal", "Cancel") + "</button></div>", true);
  const go = () => { const v = $("#np1").value.trim(); if (!/^\d{4,8}$/.test(v)) return toast(L("Guna 4 hingga 8 digit", "Use 4 to 8 digits")); if (v !== $("#np2").value.trim()) return toast(L("Dua PIN tidak sama", "The two PINs differ")); S.profile.pin = v; save(); closeModal(); toast(L("PIN baharu disimpan", "New PIN saved")); };
  $("#npok").addEventListener("click", go); $("#np2").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
}
function askPin(ok, prompt) {
  const setting = !S.profile.pin;
  modal("<h2>" + (setting ? L("Tetapkan PIN ibu bapa", "Set a parent PIN") : "PIN") + "</h2><p class='small muted'>" + esc(setting ? L("4 digit. PIN ini cuma halangan kecil, bukan keselamatan.", "4 digits. This PIN is friction, not security.") : prompt) + '</p><input type="password" inputmode="numeric" maxlength="8" id="pin" autocomplete="off"><div class="row" style="margin-top:12px"><button class="btn" id="pok">OK</button><button class="btn ghost" data-close>' + L("Batal", "Cancel") + "</button></div>", true);
  const go = () => { const v = $("#pin").value.trim(); if (setting) { if (!/^\d{4,8}$/.test(v)) return toast(L("Guna 4 hingga 8 digit", "Use 4 to 8 digits")); S.profile.pin = v; save(); closeModal(); ok(); } else if (v === S.profile.pin) { closeModal(); ok(); } else toast(L("PIN salah", "Wrong PIN")); };
  $("#pok").addEventListener("click", go); $("#pin").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
}

/* =====================================================================
   IBU BAPA (parent view, behind PIN) · trends, verification, audit, backup
   ===================================================================== */
let parentOK = false;
async function viewParent() {
  if (!parentOK) { view.innerHTML = '<p class="muted">' + L("Perlu PIN.", "PIN required.") + "</p>"; askPin(() => { parentOK = true; viewParent(); }, L("Masukkan PIN ibu bapa.", "Enter the parent PIN.")); return; }
  const act = activeDays(), w = weekDays(), n = w.filter((x) => act.has(x)).length, R = JE.retention(S.cards), b = brightness();
  const unver = []; Object.values(S.cards).forEach((c) => (c.attempts || []).forEach((a, i) => { if ((a.photoId || a.typed) && !a.verified) unver.push([c.cardId, i, a]); }));
  const drawT = Object.values(S.cards).map((c) => c.flow && c.flow.drawSec).filter((x) => x != null).sort((a, b2) => a - b2), med = drawT.length ? drawT[Math.floor(drawT.length / 2)] / 60 : null;
  /* answers put right after a miss this week (objective practice, Kilat, Ingat facts); scores stay with the first try */
  const inWk = (d) => d && w.includes(JE.dayOf(d)), fixedN = (S.practice || []).concat(S.kilat || []).filter((x) => inWk(x.date)).reduce((s, x) => s + (x.fixed || 0), 0) +
    Object.values(S.cards).reduce((s, c) => s + (c.attempts || []).filter((x) => inWk(x.date)).reduce((t, x) => t + ((x.fixed || []).length), 0), 0);
  const sug = [];
  if ((R[0] != null && R[0] < 0.6) || (R[1] != null && R[1] < 0.6)) sug.push(L("R1 atau R2 bawah 60%: kecilkan kad ke 8–10 fakta, atau kuatkan Lukis.", "R1 or R2 below 60%: cut cards to 8–10 facts."));
  if (R.slice(2).some((x) => x != null && x < 0.6)) sug.push(L("R3+ bawah 60%: pendekkan interval ke 2, 5, 14, 30, 60 hari.", "R3+ below 60%: shorten intervals to 2, 5, 14, 30, 60."));
  if (R.every((x) => x == null || x > 0.9) && R.some((x) => x != null)) sug.push(L("Semua R melebihi 90%: panjangkan interval atau tambah fakta.", "All R above 90%: lengthen intervals or add facts."));
  if (med != null && med > 20) sug.push(L("Median masa lukis melebihi 20 minit: kuatkuasakan timer.", "Median drawing time over 20 min: enforce the timer."));
  const lastWk = w.map((x) => x - 7).filter((x) => act.has(x)).length; if (S.profile.start && n < 3 && lastWk < 3 && tday() - JE.dayOf(S.profile.start) >= 14) sug.push(L("Hari aktif bawah 3 dua minggu berturut-turut: berbincang dengan dia dan ubah satu mekanik. Jangan tambah hukuman.", "Active days below 3 for two weeks: talk with him and change one mechanic. No penalties."));
  const allFacts = Object.values(CARDS).flatMap((k) => k.facts.map((f) => [k, f])), withPage = allFacts.filter(([k, f]) => factPage(k.id, f) != null).length;
  const glog = await guruLogGet();
  view.innerHTML = '<div class="row" style="justify-content:space-between"><h1 style="margin:0">' + L("Ringkasan mingguan", "Weekly summary") + '</h1><span class="row"><button class="btn ghost" id="cpin">' + L("Tukar PIN", "Change PIN") + '</button><button class="btn ghost" id="lock">' + L("Kunci", "Lock") + "</button></span></div>" +
    '<p class="small muted">' + L("Buka bersama dia seminggu sekali. Tunjuk trend, bukan untuk pemantauan harian.", "Open together once a week. Trends, not daily monitoring.") + "</p>" +
    '<div class="pw" style="margin-top:10px"><div class="card"><span class="small muted">' + L("Hari aktif", "Active days") + '</span><div class="big" style="font-size:36px">' + n + ' / 4</div></div><div class="card"><span class="small muted">' + L("Peta cerah", "Map bright") + '</span><div class="big" style="font-size:36px">' + b.pct + '%</div></div><div class="card"><span class="small muted">Retention R1–R5</span><div style="font:600 1.1em \'Space Grotesk\'">' + R.map((x, i) => "R" + (i + 1) + " " + (x == null ? "–" : Math.round(x * 100) + "%")).join("  ") + "</div></div>" +
    '<div class="card"><span class="small muted">' + L("Median masa lukis", "Median drawing time") + '</span><div class="big" style="font-size:36px">' + (med == null ? "–" : med.toFixed(1) + "m") + "</div></div></div>" +
    '<p class="small muted" style="margin:10px 0 0">' + L("Dibetulkan sendiri minggu ini (selepas silap): ", "Put right after a miss this week: ") + "<b>" + fixedN + "</b>. " + L("Markah dan rekod di atas ikut cubaan pertama.", "Scores and records above follow the first try.") + "</p>" +
    (sug.length ? '<div class="card" style="margin-top:12px"><b>' + L("Cadangan", "Suggestions") + "</b><ul>" + sug.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" : "") +
    "<h2 style='margin-top:20px'>" + L("Markah sekolah (ukuran utama)", "School marks (primary outcome)") + '</h2><div class="row"><input type="text" id="smd" placeholder="' + L("Ujian / tarikh", "Test / date") + '" style="max-width:200px"><input type="number" id="sk1" placeholder="K1 /40" style="max-width:110px"><input type="number" id="sk2" placeholder="K2 /100" style="max-width:120px"><button class="btn ghost" id="sma">' + L("Tambah", "Add") + "</button></div>" +
    (S.profile.schoolMarks.length ? "<table style='margin-top:8px'><tr><th>" + L("Ujian", "Test") + "</th><th>K1</th><th>K2</th></tr>" + S.profile.schoolMarks.map((m) => "<tr><td>" + esc(m.label) + "</td><td class='n'>" + esc(m.k1) + "</td><td class='n'>" + esc(m.k2) + "</td></tr>").join("") + "</table>" : "") +
    (window.UJI ? window.UJI.parentHtml() : "") + // mock papers and Buku Silap (uji.js)
    "<h2 style='margin-top:20px'>" + L("Untuk disahkan: ", "To verify: ") + unver.length + " " + L("percubaan", "attempts") + (unver.some((u) => !u[2].photoId) ? " · " + unver.filter((u) => !u[2].photoId).length + L(" tanpa foto", " without a photo") : "") + '</h2><p class="small muted">' + L("Sasaran: semak lebih kurang 1 daripada 5.", "Aim to check about 1 in 5.") + '</p><div id="ver" class="stack"></div>' +
    "<h2 style='margin-top:20px'>" + L("Semakan fakta (halaman buku teks)", "Fact audit (textbook pages)") + '</h2><p class="small muted">' + withPage + " / " + allFacts.length + L(" fakta ada halaman. Tiada fakta patut digunakan tanpa disemak dengan buku teks.", " facts have a page. No fact should be used unchecked.") + '</p><details><summary class="btn ghost">' + L("Buka senarai", "Open list") + "</summary><table style='margin-top:8px'><tr><th>Kad</th><th>Fakta</th><th>" + L("Hlm", "Page") + "</th></tr>" + allFacts.map(([k, f]) => "<tr><td class='small'>" + esc(k.id.replace(/^t(\d)-/, "T$1 ")) + " " + f.id + "</td><td class='small'>" + esc(f.text) + "</td><td><input type='number' data-pg='" + k.id + ":" + f.id + "' value='" + (factPage(k.id, f) != null ? factPage(k.id, f) : "") + "'></td></tr>").join("") + "</table></details>" +
    "<h2 style='margin-top:20px'>" + L("Teach-back (Malam Arkib)", "Teach-back night") + '</h2><p class="small muted">' + L("10 minit seminggu. Dia terangkan satu kad dari lukisannya. Tanya \"kenapa?\" dan \"lepas tu?\" sahaja.", "10 minutes weekly. He explains one card from his drawing. Ask only \"why?\" and \"then what?\".") + "</p>" + '<div id="arkib"></div><details style="margin-top:10px"><summary class="btn ghost">' + L("Soalan teach-back lain", "Other teach-back prompts") + "</summary><ul>" + (Object.values(PACKS).filter((p) => p.cards.some((c) => learned(c.id))).length ? Object.values(PACKS).filter((p) => p.cards.some((c) => learned(c.id))) : Object.values(PACKS).slice(0, 1)).flatMap((p) => p.teach.map((x) => "<li><span class='small muted'>T" + p.chapter.form + " Bab " + p.chapter.no + ":</span> " + esc(x) + "</li>")).join("") + "</ul></details>" +
    (window.DETEKTIF ? window.DETEKTIF.parentHtml() : "") + // Detektif Sejarah pilot record (detektif.js)
    "<h2 style='margin-top:20px'>" + L("Tahap panduan", "Guidance level") + "</h2><p class='small muted'>" + L("Ikut level: Level 1–3 panduan penuh (pelan lukisan, idea ikon, 3 klu percuma), Level 4–6 separa (1 klu percuma), Level 7+ ringan (tiada klu percuma). Klu tambahan ialah talian hayat: fakta dikira separuh, atau −1 markah dalam Jawab. Sekarang: ", "By level: 1–3 full (drawing plan, icon ideas, 3 free clues), 4–6 partial (1 free clue), 7+ light (no free clues). Extra clues are a lifeline: the fact counts half, or −1 mark in Jawab. Now: ") + esc(tierName(tier())) + '</p><select id="gt" style="max-width:280px;padding:10px;border-radius:12px;background:var(--surface);border:1px solid var(--line)">' + [["auto", L("Ikut level (cadangan)", "By level (recommended)")], ["0", tierName(0)], ["1", tierName(1)], ["2", tierName(2)]].map(([v, n]) => '<option value="' + v + '"' + (String(S.profile.guideTier || "auto") === v ? " selected" : "") + ">" + esc(n) + "</option>").join("") + "</select>" +
    "<h2 style='margin-top:20px'>GURU-AI</h2><p class=\"small muted\">" + L("Chat AI untuk bertanya soalan Sejarah. Bila dihidupkan, hanya soalan yang ditaip atau dipilih, dan Draf 2 KBAT bila diminta komen, dihantar ke Anthropic melalui Worker ayah (kunci API kekal di Worker, tidak dalam app). Lukisan, markah dan rekod tidak dihantar. Bila dimatikan, GURU-AI cuma mencari dalam kad di device ini.", "AI chat for History questions. When on, only typed or picked questions, and the KBAT Draft 2 when a comment is asked for, go to Anthropic through your Worker (the API key stays in the Worker, never in the app). Drawings, marks and records are not sent. When off, GURU-AI only searches the cards on this device.") + '</p><div class="card stack"><label class="check"><input type="checkbox" id="gon"' + (S.profile.guruOn ? " checked" : "") + "><span><b>" + L("Hidupkan GURU-AI dalam talian", "Turn on online GURU-AI") + '</b></span></label><label class="small" style="display:block"><b>' + L("Alamat Worker", "Worker address") + '</b><input type="url" id="gep" placeholder="https://rz-tutor.<akaun>.workers.dev" value="' + esc(S.profile.guruEndpoint || GURU_DEFAULT_ENDPOINT) + '"></label><label class="small" style="display:block"><b>' + L("Kod keluarga GURU-AI", "GURU-AI family code") + '</b><input type="text" id="gcd" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" value="' + esc(S.profile.guruCode || "") + '"></label><div class="row"><button class="btn ghost" id="gsv">' + L("Simpan dan uji", "Save and test") + '</button><span class="small muted" id="gtest"></span></div></div>' +
    "<h3 style='margin-top:16px'>" + L("Chat GURU-AI di device ini", "GURU-AI chat on this device") + '</h3><p class="small muted">' + L("Setiap soalan yang dihantar ke GURU-AI dalam talian, dan balasan yang dia lihat, disimpan di device ini sahaja (" + GURU_LOG_MAX + " yang terakhir). Ia tidak dihantar ke mana-mana dan tidak masuk dalam fail sandaran. Dia diberitahu tentang ini sebelum soalan pertama. Carian dalam kad semasa luar talian tidak disimpan kerana tiada apa yang dihantar.", "Every question sent to online GURU-AI, and the reply your child saw, is kept on this device only (the last " + GURU_LOG_MAX + "). It is not sent anywhere and is not in the backup file. Your child is told about this before the first question. Offline searches of the cards are not kept, because nothing was sent.") + "</p>" +
    (glog.length ? '<details id="glogd"><summary class="btn ghost">' + L("Buka chat", "Open chat") + " (" + glog.length + ')</summary><div id="glog" class="stack" style="margin-top:8px"></div></details><div class="row" style="margin-top:8px"><button class="btn ghost" id="glogx">' + L("Padam sejarah chat", "Erase chat history") + "</button></div>"
      : '<p class="small muted" id="glog0">' + L("Belum ada soalan yang dihantar ke GURU-AI dalam talian.", "No question has been sent to online GURU-AI yet.") + "</p>") +
    "<h2 style='margin-top:20px'>" + L("Sandaran", "Backup") + '</h2><p class="small muted">' + L("Satu fail JSON (keadaan + gambar). Data tidak keluar dari device kecuali melalui fail ini.", "One JSON file (state + images). Data leaves the device only through this file.") + '</p><div class="row"><button class="btn ghost" id="exp">' + L("Eksport", "Export") + '</button><label class="btn ghost file">' + L("Import", "Import") + '<input type="file" accept="application/json,.json" id="imp"></label><button class="btn ghost" id="wipe" style="color:var(--coral)">' + L("Padam semua", "Erase all") + "</button></div>" +
    "<h2 style='margin-top:20px'>" + L("Mod ujian tarikh", "Date test mode") + '</h2><p class="small muted">' + L("Untuk menguji jadual (hijau → kuning → kelabu). Kembalikan ke 0 selepas menguji.", "For testing the schedule. Set back to 0 afterwards.") + '</p><div class="row"><input type="number" id="off" value="' + (S.profile.testOffset || 0) + '" style="max-width:120px"><button class="btn ghost" id="offs">' + L("Guna", "Apply") + "</button></div>";
  { // this week's pick: one of his own drawings (it changes weekly), with an opening question and one follow-up from that chapter
    const drawn = Object.keys(CARDS).filter((id) => S.cards[id] && S.cards[id].drawingId), box = $("#arkib"), wkNo = Math.floor(tday() / 7);
    if (!drawn.length) box.innerHTML = '<p class="small muted">' + L("Selepas lukisan pertama siap, satu lukisan dan satu soalan susulan akan dicadangkan di sini setiap minggu.", "After the first drawing, one drawing and one follow-up question will be suggested here each week.") + "</p>";
    else {
      const id = drawn[wkNo % drawn.length], k = CARDS[id], p = PACKS[k.chapter.id], im = await getImg(S.cards[id].drawingId), at = S.cards[id].attempts || [], last = at[at.length - 1], P = panelsOf(k);
      const weakPn = last && last.missed && last.missed.length ? P.find((pn) => pn.f.some((f) => last.missed.includes(f))) : null, pn = weakPn || P[wkNo % P.length], teach = p.teach.length ? p.teach[wkNo % p.teach.length] : "";
      box.innerHTML = '<div class="card arkib"><span class="small muted">' + L("Pilihan minggu ini", "This week's pick") + " · T" + k.chapter.form + " Bab " + k.chapter.no + "</span><b>" + esc(k.title) + "</b>" + (im ? '<img class="photo" src="' + im + '" alt="' + L("lukisan anak", "the child's drawing") + '">' : "") +
        "<ol><li><b>" + L("Pembuka: ", "Opening: ") + "</b>" + L("Ceritakan apa yang berlaku dalam lukisan ini.", "Tell me what is happening in this drawing.") + "</li>" +
        "<li><b>" + L("Susulan: ", "Follow-up: ") + "</b>" + L("Bahagian mana dalam lukisan kamu menunjukkan \"" + esc(pn.t) + "\"? Kenapa ia penting?", "Which part of your drawing shows \"" + esc(pn.t) + "\"? Why does it matter?") + (weakPn ? ' <span class="small muted">' + L("(bahagian ini ada fakta yang terlepas dalam Ingat terakhir)", "(this part had facts missed in the last recall)") + "</span>" : "") + "</li>" +
        (teach ? "<li><b>" + L("Kalau ada masa: ", "If there is time: ") + "</b>" + esc(teach) + "</li>" : "") + "</ol></div>";
    }
  }
  $("#lock").addEventListener("click", () => { parentOK = false; location.hash = "saya"; });
  $("#cpin").addEventListener("click", changePin);
  $("#sma").addEventListener("click", () => { const l = $("#smd").value.trim(); if (!l) return; S.profile.schoolMarks.push({ label: l, k1: $("#sk1").value, k2: $("#sk2").value }); save(); viewParent(); });
  $$("[data-pg]").forEach((x) => x.addEventListener("change", () => { const v = x.value.trim(); if (v === "") delete S.pages[x.dataset.pg]; else S.pages[x.dataset.pg] = +v; save(); }));
  const ver = $("#ver");
  for (const [cid, i, a] of unver.slice(-6).reverse()) {
    const im = await getImg(a.photoId);
    ver.insertAdjacentHTML("beforeend", '<div class="card"><b>' + esc(CARDS[cid] ? CARDS[cid].title : cid) + "</b> · " + esc(a.date) + " · " + a.c + "/" + a.n + (im ? '<img class="photo" style="margin-top:8px" src="' + im + '" alt="">' : a.typed ? ' <span class="chip st-amber">' + L("tanpa foto", "no photo") + '</span><p class="small typedproof">' + esc(a.typed).replace(/\n/g, "<br>") + "</p>" : "") + '<div class="row" style="margin-top:8px"><button class="btn ghost" data-v="' + cid + "|" + i + '">' + L("Sah", "Verified") + "</button></div></div>");
  }
  $$("[data-v]").forEach((x) => x.addEventListener("click", () => { const [cid, i] = x.dataset.v.split("|"); S.cards[cid].attempts[+i].verified = true; save(); viewParent(); }));
  $("#gsv").addEventListener("click", async () => {
    S.profile.guruOn = $("#gon").checked; S.profile.guruEndpoint = $("#gep").value.trim(); S.profile.guruCode = $("#gcd").value.trim(); save(); G.health = null;
    const out = $("#gtest"); out.textContent = "…"; const h = await guruHealth();
    if (!S.profile.guruOn) return (out.textContent = L("Mod luar talian.", "Offline mode."));
    if (h.why === "error") return (out.textContent = L("Worker tidak dapat dihubungi.", "Worker unreachable."));
    // the code is checked without a question to the model (/v1/code); an older Worker without that route says nothing about it
    let code = "?";
    try { const r = await fetch(guruEndpoint() + "/v1/code?app=jejak", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: S.profile.guruCode }) }); code = r.ok ? (await r.json()).code || "?" : r.status === 401 ? "wrong" : r.status === 429 ? "locked" : "?"; } catch (e) {}
    out.textContent = code === "wrong" ? L("Kod salah. Semak kod keluarga dan cuba lagi.", "Wrong code. Check the family code and try again.")
      : code === "locked" ? L("Terlalu banyak cubaan kod salah. Tunggu 10 minit.", "Too many wrong codes. Wait 10 minutes.")
      : h.ai ? (code === "right" ? L("Bersambung: AI hidup dan kod betul.", "Connected: the AI is on and the code is right.") : L("Bersambung: AI hidup.", "Connected: the AI is on."))
      : code === "right" ? L("Kod betul, tetapi AI belum dihidupkan untuk JEJAK di Worker.", "The code is right, but the AI is not switched on for JEJAK in the Worker yet.")
      : L("Worker dijumpai, tetapi AI belum dihidupkan untuk JEJAK.", "Worker found, but the AI is not switched on for JEJAK.");
  });
  { // GURU-AI chat log (E2): newest first, 30 at a time
    const box = $("#glog"), rev = glog.slice().reverse(), VIEWN = { guru: L("Chat", "Chat"), jawab: L("Dari Jawab", "From Jawab"), "hari-ini": L("Dari Hari Ini", "From Today"), kbat: L("Komen KBAT", "KBAT comment") };
    const when = (t) => { try { return new Date(t).toLocaleString(prefs.lang === "en" ? "en-GB" : "ms-MY", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); } catch (e) { return new Date(t).toISOString().slice(0, 16).replace("T", " "); } };
    const row = (r) => { const p = PACKS[r.ch], k = CARDS[r.card];
      return '<div class="card glog"><span class="small muted">' + esc(when(r.at)) + (p ? " · T" + p.chapter.form + " Bab " + p.chapter.no : "") + " · " + esc(VIEWN[r.view] || r.view) + (k ? " · " + esc(k.title) : "") + "</span>" +
        "<p><b>" + L("Soalan: ", "Question: ") + "</b>" + esc(r.q).replace(/\n/g, "<br>") + "</p><p><b>" + (r.src === "ai" ? L("Jawapan GURU-AI: ", "GURU-AI's answer: ") : L("Balasan app (bukan AI): ", "App reply (not AI): ")) + "</b>" + esc(r.a).replace(/\n/g, "<br>") + "</p></div>"; };
    let shown = 0;
    const more = () => {
      const b = $("#glogm"); if (b) b.remove();
      box.insertAdjacentHTML("beforeend", rev.slice(shown, shown + 30).map(row).join("")); shown = Math.min(rev.length, shown + 30);
      if (shown < rev.length) { box.insertAdjacentHTML("beforeend", '<button class="btn ghost" id="glogm">' + L("Tunjuk lagi", "Show more") + " (" + (rev.length - shown) + ")</button>"); $("#glogm").addEventListener("click", more); }
    };
    if (box) more();
    if ($("#glogx")) $("#glogx").addEventListener("click", () => {
      modal("<h2>" + L("Padam sejarah chat GURU-AI?", "Erase the GURU-AI chat history?") + "</h2><p>" + L("Semua soalan dan balasan yang disimpan di device ini dipadam. Tidak boleh dibatalkan.", "Every question and reply kept on this device is erased. This cannot be undone.") + '</p><button class="btn boss" id="glogy">' + L("Ya, padam", "Yes, erase") + "</button>");
      $("#glogy").addEventListener("click", async () => { await guruLogClear(); closeModal(); toast(L("Sejarah chat dipadam", "Chat history erased")); viewParent(); });
    });
  }
  $("#gt").addEventListener("change", (e) => { S.profile.guideTier = e.target.value; save(); toast(L("Tahap panduan: ", "Guidance: ") + tierName(tier())); });
  $("#exp").addEventListener("click", exportBackup);
  $("#imp").addEventListener("change", (e) => { const f = e.target.files[0]; if (f) importBackup(f); });
  $("#wipe").addEventListener("click", () => {
    modal("<h2>" + L("Padam semua data?", "Erase all data?") + "</h2><p>" + L("XP, jadual, lukisan, gambar dan sejarah chat GURU-AI dipadam dari device ini. Tidak boleh dibatalkan. Eksport sandaran dulu.", "XP, schedule, drawings, photos and the GURU-AI chat history are erased from this device. Export a backup first.") + '</p><button class="btn boss" id="sure">' + L("Ya, padam", "Yes, erase") + "</button>");
    $("#sure").addEventListener("click", async () => { for (const k of await store.keys()) await store.del(k); for (const k in IMG) delete IMG[k]; S = blank(); await store.set("state", S); parentOK = false; closeModal(); location.hash = "utama"; route(); });
  });
  $("#offs").addEventListener("click", () => { S.profile.testOffset = +$("#off").value || 0; save(); testbar(); toast(L("Tarikh app: ", "App date: ") + today()); });
}
function testbar() { const o = S.profile.testOffset || 0, el = $("#testbar"); el.hidden = !o; el.textContent = L("Mod ujian: tarikh app ", "Test mode: app date ") + today() + " (" + (o > 0 ? "+" : "") + o + L(" hari)", " days)"); }

/* backup: deterministic JSON so an export → import → export round trip is byte-identical. It carries the state, images and
   drafts only: the GURU-AI chat log (guru:log) stays on the device on purpose, and a restore leaves it as it is. */
async function backupText() {
  const keys = (await store.keys()).filter((k) => String(k).indexOf("img:") === 0).sort(), images = {};
  for (const k of keys) images[k.slice(4)] = await store.get(k);
  const out = { schema: "jejak-backup/1", state: S, images }, dkeys = (await store.keys()).filter((k) => String(k).indexOf("draft:") === 0).sort();
  if (dkeys.length) { out.drafts = {}; for (const k of dkeys) out.drafts[k] = await store.get(k); }
  return JSON.stringify(out);
}
async function exportBackup() {
  clearTimeout(saveT); await store.set("state", S);
  const txt = await backupText(), name = "jejak-sandaran-" + today() + ".json";
  try {
    if (window.claude && window.claude.use) { const dl = await Promise.race([window.claude.use("downloads"), new Promise((r) => setTimeout(() => r(null), 3000))]); if (dl) { await dl.save({ filename: name, data: new Blob([txt], { type: "application/json" }) }); toast(L("Sandaran disimpan", "Backup saved")); return; } }
  } catch (e) { /* fall through */ }
  try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "application/json" })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast(L("Sandaran dimuat turun", "Backup downloaded")); }
  catch (e) { toast(L("Muat turun disekat di sini", "Download blocked here")); }
}
async function importBackup(file) {
  try {
    const o = JSON.parse(await file.text());
    if (o.schema !== "jejak-backup/1" || !o.state || !o.state.profile) throw new Error("schema");
    for (const k of await store.keys()) if (k !== GURU_LOG_KEY) await store.del(k); for (const k in IMG) delete IMG[k];
    for (const id of Object.keys(o.images || {})) await putImg(id, o.images[id]);
    for (const k of Object.keys(o.drafts || {})) await store.set(k, o.drafts[k]);
    S = o.state; ["days", "practice"].forEach((key) => { if (!Array.isArray(S[key])) S[key] = []; }); if (!S.drafts) S.drafts = {}; await store.set("state", S); toast(L("Sandaran dipulihkan", "Backup restored")); testbar(); route();
  } catch (e) { toast(L("Fail sandaran tidak sah", "Invalid backup file")); }
}
window.__jejak = { backupText, importBackup, get S() { return S; }, async setOffset(n) { S.profile.testOffset = n; await store.set("state", S); testbar(); route(); } }; // test hook (no network, no data leaves)

function splash() {
  const el = document.createElement("div"); el.className = "splash"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  el.innerHTML = '<svg viewBox="0 0 360 260" class="splart" aria-hidden="true"><defs><radialGradient id="sg"><stop offset="0" stop-color="var(--primary)" stop-opacity=".5"/><stop offset="1" stop-color="var(--primary)" stop-opacity="0"/></radialGradient></defs>' +
    '<g fill="var(--text)" opacity=".6"><circle cx="40" cy="30" r="1.4"/><circle cx="120" cy="18" r="1"/><circle cx="300" cy="40" r="1.6"/><circle cx="250" cy="14" r="1"/><circle cx="330" cy="100" r="1.1"/><circle cx="20" cy="110" r="1"/></g>' +
    '<circle cx="180" cy="150" r="120" fill="url(#sg)"/>' +
    [[90, 170, 30, 4], [180, 120, 40, 4], [270, 175, 32, 6]].map(([x, y2, r, n]) => '<g transform="translate(' + x + "," + y2 + ')"><ellipse cy="' + r * 0.9 + '" rx="' + r * 1.1 + '" ry="' + r * 0.25 + '" fill="rgba(0,0,0,.35)"/><path d="' + blob(n * 7 + x, r) + '" transform="translate(0,8)" fill="var(--isl-cliff)"/><path d="' + blob(n * 7 + x, r) + '" fill="url(#top-green-s)"/></g>').join("") +
    '<linearGradient id="top-green-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--isl-green-hi)"/><stop offset="1" stop-color="var(--isl-green)"/></linearGradient>' +
    '<g class="sfog"><ellipse cx="90" cy="160" rx="60" ry="24"/><ellipse cx="190" cy="112" rx="70" ry="26"/><ellipse cx="270" cy="168" rx="58" ry="22"/><ellipse cx="150" cy="190" rx="90" ry="22"/></g>' +
    '<path d="M90 170 C120 130 150 130 180 120 S240 150 270 175" fill="none" stroke="var(--gold)" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" class="spath"/></svg>' +
    "<h1>" + L("Peta Masa sudah pudar.", "The Time Map has faded.") + '</h1><p class="muted">' + L("Kamu anak yang berbakat. Lukis setiap wilayah sejarah negara, buktikan kamu ingat, dan halau kabus yang cuba kembali.", "You are a talented one. Draw each territory of the nation's history, prove you remember, and keep the fog away.") + '</p><button class="btn wide big3d" id="spgo">' + L("Jom mula", "Let's start") + "</button>";
  document.body.appendChild(el); $("#spgo").focus();
  $("#spgo").addEventListener("click", () => { snd("ok"); S.profile.seenSplash = true; save(); el.classList.add("out"); setTimeout(() => el.remove(), RM() ? 0 : 450); });
}

/* ---------------- guide ---------------- */
function guide() {
  modal("<h2>" + L("Cara main", "How it works") + "</h2>" + L(
    "<p>Peta Masa sudah pudar. Kamu anak yang berbakat: pulihkan setiap wilayah dengan melukisnya dan buktikan kamu ingat. Kabus kembali ke wilayah yang tidak diulang.</p><ol><li><b>Hook</b>: cerita pendek, teka apa jadi.</li><li><b>Lukis</b>: satu muka untuk 12 fakta, ada timer.</li><li><b>Susun</b>: susun peristiwa ikut masa.</li><li><b>Ingat</b>: tutup semua, tulis atau lukis semula atas kertas, ambil gambar, tanda yang berjaya.</li><li><b>Jawab</b>: satu soalan struktur 10 markah.</li></ol><p>Ulang kaji pada hari ke-2, 7, 21, 45 dan 90. XP dan level tidak pernah turun; yang pudar cuma kad. XP datang hanya daripada mengingat dan menjawab.</p><p class='small muted'>Butang atas: kod QR (buka JEJAK di telefon lain dengan mengimbasnya), bahasa (BM / EN), tema cerah atau gelap, saiz teks (AA: empat saiz bergilir), dan panduan ini (ⓘ). Semua data kekal dalam device ini.</p>",
    "<p>The Time Map has faded. You are a talented one: restore each territory by drawing it and proving you remember. Fog returns to territories you don't revisit.</p><ol><li><b>Hook</b>: short story, predict.</li><li><b>Draw</b>: one page for 12 facts, timed.</li><li><b>Order</b>: put events in sequence.</li><li><b>Recall</b>: close everything, rewrite on paper, photograph it, tick what you got.</li><li><b>Answer</b>: one 10-mark structured item.</li></ol><p>Reviews on days 2, 7, 21, 45 and 90. XP and levels never fall; only cards fade.</p><p class='small muted'>Top buttons: QR code (scan it to open JEJAK on another phone), language (BM / EN), light or dark theme, text size (AA: four sizes in turn), and this guide (ⓘ). All data stays on this device.</p>"));
}

/* ---------------- QR code of this page (header button, rz-tnl-app-template spec of 30 Nov 2026) ----------------
   Drawn in the browser by the vendored Project Nayuki encoder (vendor/qrcodegen.js, MIT): no network, works offline.
   Encodes the published address plus the current screen (#peta, #galeri …) or the start of the app; the query string is dropped.
   Over https the address comes from location; on file://, loopback or a preview host it comes from <link rel="canonical">. */
function qrBase() {
  const local = location.protocol !== "https:" || /^(localhost|127\.|\[::1\]|0\.0\.0\.0)/.test(location.hostname) || /claude|anthropic|usercontent/.test(location.hostname);
  if (!local) return { url: location.origin + location.pathname, canon: false };
  const c = document.querySelector('link[rel="canonical"]');
  return c && /^https:/.test(c.href || "") ? { url: c.href.split("#")[0], canon: true } : null;
}
function qrSvg(text) {
  const q = qrcodegen.QrCode.encodeText(text, qrcodegen.QrCode.Ecc.MEDIUM), n = q.size, b = 4, w = n + 2 * b; let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.getModule(x, y)) d += "M" + (x + b) + "," + (y + b) + "h1v1h-1z";
  /* never themed: scanners need dark modules on a light ground, with a 4-module quiet zone */
  return '<svg class="qrcode" viewBox="0 0 ' + w + " " + w + '" role="img" aria-label="QR" shape-rendering="crispEdges"><rect width="' + w + '" height="' + w + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
}
function showQr() {
  const base = qrBase(), hash = location.hash && location.hash !== "#utama" ? location.hash : "";
  modalReturn = $("#btn-qr");
  if (!base) { modal("<h2>" + L("Kod QR", "QR code") + "</h2><p>" + L("Terbitkan halaman ini dahulu.", "Publish the page first.") + "</p>"); return; }
  let mode = hash ? "here" : "start";
  const link = () => base.url + (mode === "here" ? hash : "");
  const draw = () => {
    $("#qrbox").innerHTML = qrSvg(link());
    $("#qrurl").textContent = link().replace(/^https:\/\//, "");
    $$("#qrseg button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.m === mode)));
  };
  modal('<div class="qrsheet"><h2>' + L("Imbas untuk buka JEJAK", "Scan to open JEJAK") + "</h2>" +
    '<div class="qrbox" id="qrbox"></div><p class="qrurl" id="qrurl"></p>' +
    (hash ? '<div class="qrseg" id="qrseg" role="group" aria-label="' + L("Pautan ke", "Link to") + '"><button type="button" data-m="here">' + L("Skrin ini", "This screen") + '</button><button type="button" data-m="start">' + L("Awal aplikasi", "Start of the app") + "</button></div>" : "") +
    (base.canon ? '<p class="small muted">' + L("Alamat ini ialah alamat terbitan JEJAK (razinutm.github.io).", "This is JEJAK's published address (razinutm.github.io).") + "</p>" : "") +
    '<div class="row qrrow"><button type="button" class="btn" id="qrcopy">' + L("Salin pautan", "Copy link") + '</button><button type="button" class="btn ghost" data-close>' + L("Tutup", "Close") + "</button></div></div>", true);
  draw();
  $$("#qrseg button").forEach((x) => x.addEventListener("click", () => { mode = x.dataset.m; draw(); }));
  $("#qrcopy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(link()); toast(L("Pautan disalin", "Link copied")); } catch (e) { toast(link()); }
  });
}

/* helpers for kbat.js (the KBAT module lives in its own file; it reads these at call time) */
window.JEJAK = { L, esc, view, head, bindBack, save, ledger, today, tier, FREE_CLUES, cface, cikgu, toast, snd, fx, moodHead, chChips, bindChips, moodCh, PACKS, CARDS, learned, guruHealth, guruEndpoint, guruSession, guruNotice, guruNoticeOk, guruLog, guruLead, JE, shuffle, draftGet, draftSet, draftDel, noteDay, qOf, silapMark, svgI, viewBaca, modal, closeModal, setFlush: (fn) => { flushDraft = fn; }, route: () => route(), get S() { return S; } };

/* A new version took over (new service worker): the screen still shows the old files. Offer a reload at once, and apply it
   by itself the next time the app comes back from the background, so an update never needs two or three openings. */
function swUpdates() {
  if (!navigator.serviceWorker.controller) return; // first install: this page already has the current files
  let pending = false;
  const apply = () => { if (flushDraft) flushDraft(); clearTimeout(saveT); Promise.resolve().then(() => store.set("state", S)).catch(() => {}).then(() => location.reload()); };
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (pending) return; pending = true;
    const bar = document.createElement("div"); bar.className = "swnew"; bar.setAttribute("role", "status");
    bar.innerHTML = "<span>" + L("Versi baharu JEJAK sudah sedia.", "A new version of JEJAK is ready.") + '</span><button type="button" class="btn">' + L("Muat semula", "Reload") + "</button>";
    bar.querySelector("button").addEventListener("click", apply);
    document.body.appendChild(bar);
    document.addEventListener("visibilitychange", () => { if (!document.hidden && pending) apply(); });
  });
}

/* ---------------- router + boot ---------------- */
function route() {
  stopTimer();
  if (flushDraft) { const f = flushDraft; flushDraft = null; f(); }
  if ((location.hash || "#utama").slice(1) !== "guru") G.ctx = null;
  if (MOD && (location.hash || "#utama").slice(1) !== "hari-ini") MOD = null;
  const h = (location.hash || "#utama").slice(1);
  $$("#tabs a").forEach((a) => a.classList.toggle("on", a.dataset.r === h || (h === "ibu-bapa" && a.dataset.r === "saya") || (["hari-ini", "baca", "jawab", "main", "kbat", "detektif", "uji"].includes(h) && a.dataset.r === "utama")));
  const q = buildModules().filter((m) => !m.done), bd = $("#badge"); bd.hidden = !q.length; bd.textContent = q.length;
  $("#appname").textContent = S.profile.appName || "JEJAK"; refreshChip();
  document.body.classList.toggle("in-chat", h === "guru");
  if (h === "hari-ini") viewHari(); else if (h === "galeri") viewGaleri(); else if (h === "saya") viewSaya(); else if (h === "ibu-bapa") viewParent(); else if (h === "peta") viewPeta(); else if (h === "guru") viewGuru(); else if (h === "baca") viewBaca(); else if (h === "jawab") viewJawab(); else if (h === "main") viewMain(); else if (h === "kbat" && window.KBAT) window.KBAT.view(); else if (h === "detektif" && window.DETEKTIF) window.DETEKTIF.view(); else if (h === "uji" && window.UJI) window.UJI.view(); else viewUtama();
}
window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
/* the app going to the background (home button, another tab, screen off) must not lose work: write the drawing draft and the state now */
document.addEventListener("visibilitychange", () => { if (document.hidden) { if (flushDraft) flushDraft(); clearTimeout(saveT); store.set("state", S); } });
applyPrefs();
$("#btn-theme").addEventListener("click", () => { prefs.theme = prefs.theme === "dark" ? "light" : "dark"; prefs.save(); applyPrefs(); if ($("#map")) drawMap(); });
$("#btn-lang").addEventListener("click", () => { prefs.lang = prefs.lang === "ms" ? "en" : "ms"; prefs.save(); applyPrefs(); route(); });
$("#btn-font").addEventListener("click", (e) => { prefs.font = nextFont(prefs.font, e.shiftKey ? -1 : 1); prefs.save(); applyPrefs(); if ($("#map")) drawMap(); });
$("#btn-qr").addEventListener("click", showQr);
$("#btn-info").addEventListener("click", () => { guide(); $("#btn-info").classList.remove("hint"); if (!S.profile.seenGuide) { S.profile.seenGuide = true; save(); } });
(async () => {
  try { const st = await store.get("state"); if (st && st.schema) S = Object.assign(blank(), st, { profile: Object.assign(blank().profile, st.profile) }); } catch (e) {}
  try { await loadPacks(); } catch (e) { view.innerHTML = '<div class="card"><b>' + L("Kandungan tidak dapat dimuatkan.", "Content failed to load.") + "</b></div>"; return; }
  if (!S.profile.seenGuide) $("#btn-info").classList.add("hint");
  testbar(); route(); if (!S.profile.seenSplash && !S.xpLedger.length) splash();
  // installable, offline PWA where the host allows a service worker (not inside a sandboxed artifact frame)
  try { if ("serviceWorker" in navigator && window.top === window) { navigator.serviceWorker.register("sw.js").catch(() => {}); swUpdates(); } } catch (e) {}
})();
}
