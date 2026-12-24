/* JEJAK engine: pure functions, no DOM. Follows the design proposal v1.0.
 *   Section 6.3 scheduler (Decided structure, Default parameters)
 *   Section 6.4 XP rules, Section 6.5 levels
 * Dates are ISO strings "YYYY-MM-DD" (local calendar date); arithmetic uses day numbers.
 * Runs in the browser (window.JE) and in Node (module.exports) for tests.
 */
(function (root) {
  "use strict";
  const CFG = {
    INTERVALS: [2, 7, 21, 45, 90],   // days; stage s uses INTERVALS[s-1]
    PASS: 0.8, HOLD: 0.6,            // fractions of facts recalled
    XP_PER_CARD: 120,                // round(120 * c / n) for a recall attempt
    BONUS_IMPROVE: 30, BONUS_RECLAIM: 20,
    XP_SUSUN: 20,                    // round(20 * a / (m - 1))
    XP_JAWAB_PER_MARK: 5, XP_BOSS_PER_MARK: 15,
    WEEKLY_GOAL: 4
  };

  /* ---- dates ---- */
  const dayOf = (iso) => Math.round(Date.parse(iso + "T00:00:00Z") / 864e5);
  const isoOf = (d) => new Date(d * 864e5).toISOString().slice(0, 10);
  function todayISO(offsetDays) {
    const now = new Date();
    const d = Math.floor((now.getTime() - now.getTimezoneOffset() * 6e4) / 864e5) + (offsetDays || 0);
    return isoOf(d);
  }

  /* ---- scheduler ---- */
  const grace = (stage) => Math.max(3, 0.5 * CFG.INTERVALS[stage - 1]);
  function status(card, today) {
    if (!card || !card.stage) return "new";
    const t = dayOf(today), due = dayOf(card.due);
    if (t < due) return card.mastered ? "gold" : "green";
    if (t < due + grace(card.stage)) return "amber";
    return "grey";
  }
  /* Fog is display only, not a memory model (Section 6.3) */
  function fog(card, today) {
    const s = status(card, today);
    if (s === "new") return 0.85;
    if (s === "green" || s === "gold") return 0;
    if (s === "grey") return 0.85;
    const t = dayOf(today), due = dayOf(card.due), g = grace(card.stage);
    return 0.15 + 0.45 * Math.min(1, (t - due) / g);
  }

  /* Apply one recall attempt (Ingat). Mutates card; returns {xp, parts, early, from, to}.
   * Rule added for the build: a review before the due date earns no XP and does not move the schedule (anti-gaming 6.9). */
  function attempt(card, c, n, today, extra) {
    const p = n ? c / n : 0, t = dayOf(today);
    const prev = card.attempts && card.attempts.length ? card.attempts[card.attempts.length - 1] : null;
    const st = status(card, today), wasGrey = st === "grey";
    const rec = Object.assign({ date: today, c: c, n: n, wasGrey: wasGrey, verified: false }, extra || {});
    card.attempts = card.attempts || [];
    const parts = [];
    let early = false;
    if (!card.stage) {                                   // first Ingat: card enters stage 1
      card.stage = 1; card.mastered = false;
      parts.push(["recall", Math.round(CFG.XP_PER_CARD * p)]);
    } else if (st === "green" || st === "gold") {        // early review: practice only
      early = true;
    } else {
      const fromStage = card.stage;
      if (p >= CFG.PASS && !wasGrey) { if (card.stage === 5) card.mastered = true; card.stage = Math.min(card.stage + 1, 5); }
      else if (p >= CFG.PASS && wasGrey) { /* keep stage, no advance */ }
      else if (wasGrey) card.stage = 1;
      else if (p < CFG.HOLD) card.stage = Math.max(1, card.stage - 1);
      rec.fromStage = fromStage;
      parts.push(["recall", Math.round(CFG.XP_PER_CARD * p)]);
      if (prev && p > prev.c / prev.n) parts.push(["improve", CFG.BONUS_IMPROVE]);
      if (wasGrey) parts.push(["reclaim", CFG.BONUS_RECLAIM]);
    }
    if (!early) card.due = isoOf(t + CFG.INTERVALS[card.stage - 1]);
    rec.stage = card.stage; rec.early = early;
    rec.xp = parts.reduce((s, x) => s + x[1], 0);
    card.attempts.push(rec);
    return { xp: rec.xp, parts: parts, early: early, prev: prev, rec: rec };
  }

  /* ---- XP rules for other events ---- */
  const xpSusun = (a, m) => (m > 1 ? Math.round(CFG.XP_SUSUN * a / (m - 1)) : 0);
  const xpJawab = (marks) => Math.min(50, CFG.XP_JAWAB_PER_MARK * marks);
  const xpBoss = (marks) => Math.min(300, CFG.XP_BOSS_PER_MARK * marks);
  /* adjacent correct pairs: how many consecutive placed pairs are in the right relative order */
  function adjacentPairs(placedKeys) {
    let a = 0; for (let i = 1; i < placedKeys.length; i++) if (placedKeys[i - 1] < placedKeys[i]) a++; return a;
  }

  /* ---- levels: cost from level n to n+1 is 500 + 350 n ---- */
  const RANKS = [[1, "Perantis"], [4, "Pencatat"], [7, "Penjejak"], [10, "Pemeta"], [13, "Penjaga Arkib"]];
  function levelOf(xp) {
    let lv = 1, base = 0;
    while (lv < 15 && xp >= base + 500 + 350 * lv) { base += 500 + 350 * lv; lv++; }
    const next = lv < 15 ? base + 500 + 350 * lv : null;
    let rank = RANKS[0][1]; RANKS.forEach((r) => { if (lv >= r[0]) rank = r[1]; });
    return { level: lv, base: base, next: next, rank: rank };
  }
  const totalXP = (ledger) => (ledger || []).reduce((s, e) => s + (e.xp || 0), 0);

  /* ---- retention R_k: share of stage-k reviews with >= PASS on the first attempt of that due window ---- */
  function retention(cards) {
    const R = [0, 0, 0, 0, 0].map(() => [0, 0]);
    Object.values(cards || {}).forEach((cd) => (cd.attempts || []).forEach((a) => {
      if (a.fromStage && !a.early) { const k = a.fromStage - 1; R[k][1]++; if (a.c / a.n >= CFG.PASS) R[k][0]++; }
    }));
    return R.map(([ok, n]) => (n ? ok / n : null));
  }

  /* ---- answer scaffold (perancah) by what a Kertas 2 question asks (owner's brief of 8 Dec 2026, Kelompok 3) ----
   *   "F"    state the points: Nyatakan, Namakan, Senaraikan, Apakah …
   *   "FHC"  point, explanation, example: Jelaskan, Huraikan, Mengapakah … about the past (the default)
   *   "FHCI" add the implication when the question asks for his own view, a lesson or a link to today.
   * A view or a lesson anywhere in the question wins over the opening task word ("Jelaskan iktibar …" is FHCI).
   * Returns { el, cue }: cue is the word that decided, so the app can say why. Checked by tools/test_detektif.js. */
  const KBAT_CUE = /\b(pendapat anda|pandangan anda|ulasan anda|iktibar|pengajaran|sejauh manakah|wajarkah|bincangkan|cadangkan|anda|hari ini|masa kini|masa depan|generasi muda|sebagai (?:pelajar|remaja|murid|rakyat|warganegara|belia))\b/;
  function perancah(q) {
    const s = String(q || "").toLowerCase().replace(/^\s*\(?[a-z]\)\s*/, "").replace(/\s+/g, " ").trim();
    let m = s.match(KBAT_CUE);
    if (m) return { el: "FHCI", cue: m[1] };
    if (/^mengapakah\b.*\bperlu\b/.test(s)) return { el: "FHCI", cue: "perlu" };     // "Mengapakah … perlu …?" asks him to justify a value
    if (/^bagaimanakah\b.*\bboleh\b/.test(s)) return { el: "FHCI", cue: "boleh" };   // "Bagaimanakah … boleh …?" asks what can be done
    if ((m = s.match(/^(nyatakan|namakan|senaraikan|sebutkan|apakah|siapakah|bilakah)\b/))) return { el: "F", cue: m[1] };
    m = s.match(/^([a-z-]+)/); return { el: "FHC", cue: m ? m[1] : "" };
  }

  /* ---- Buku Silap: missed objective questions come back (24 Dec 2026) ----
   * box = { items: { "<card>#<j>": { s, due, n } }, out }. A miss (re)enters the question, due tomorrow. A right FIRST try on a due
   * question moves it on (next gap 3, then 7 days); the third one in a row takes it out. A right answer before the due date changes
   * nothing, like an early review of a card. n counts the misses. Mutates box; returns "in", "up", "out" or null. */
  const SILAP_GAPS = [1, 3, 7];
  function silapMark(box, key, ok, today) {
    const t = dayOf(today), e = box.items[key];
    if (!ok) { box.items[key] = { s: 0, due: isoOf(t + SILAP_GAPS[0]), n: (e ? e.n : 0) + 1 }; return "in"; }
    if (!e || dayOf(e.due) > t) return null;
    if (e.s + 1 >= SILAP_GAPS.length) { delete box.items[key]; box.out = (box.out || 0) + 1; return "out"; }
    e.s++; e.due = isoOf(t + SILAP_GAPS[e.s]); return "up";
  }
  const silapDue = (box, today) => Object.keys(box.items).filter((k) => dayOf(box.items[k].due) <= dayOf(today)).sort((a, b) => dayOf(box.items[a].due) - dayOf(box.items[b].due) || box.items[b].n - box.items[a].n);
  /* first use: fill the book from the misses the practice and Kilat logs already hold ({ date, miss: [key] }) */
  function silapSeed(records, valid) {
    const box = { items: {}, out: 0 };
    (records || []).filter((r) => r && r.date && r.miss).sort((a, b) => dayOf(a.date) - dayOf(b.date)).forEach((r) => r.miss.forEach((k) => { if (valid(k)) silapMark(box, k, false, r.date); }));
    return box;
  }

  /* ---- mock papers: n keys spread evenly over the groups (chapters); keys in avoid (the last paper) are used only when nothing else is left ---- */
  function pickSpread(groups, n, avoid, shuffle) {
    const old = new Set(avoid || []), g = shuffle(groups).map((ks) => { const k = shuffle(ks); return k.filter((x) => !old.has(x)).concat(k.filter((x) => old.has(x))); }), out = [];
    while (out.length < n && g.some((k) => k.length)) for (const k of g) if (k.length && out.length < n) out.push(k.shift());
    return out;
  }

  const JE = { CFG, SILAP_GAPS, silapMark, silapDue, silapSeed, pickSpread, dayOf, isoOf, todayISO, grace, status, fog, attempt, xpSusun, xpJawab, xpBoss, adjacentPairs, levelOf, totalXP, retention, perancah, RANKS };
  if (typeof module !== "undefined" && module.exports) module.exports = JE; else root.JE = JE;
})(typeof window !== "undefined" ? window : globalThis);
