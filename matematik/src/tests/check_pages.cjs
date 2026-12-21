/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   JEJAK Matematik — browser checks of the built pages (Playwright, Chromium).
     node src/tests/check_pages.cjs          (from matematik/; build first with src/tools/build.sh)
   The script serves the folder itself on a free local port, so it needs no other server.
   1. Every chapter page and its Explorer at 1440 px and 390 px, light and dark, Malay and English, and the home page:
      no page error, no request to another site, no sideways overflow in any tab, settings buttons 30 x 30.
   2. One walk through each chapter page: progress and its survival of a reload, examples, the set code (the numbers
      on the page must equal the numbers Node computes from the same code), every Part B exercise answered from the
      generator's own key, the worksheet, the Explorer's six tasks, the scripted guide, text size, search, routes.
      Chapter 2 also: numerals typed as digits (a wrong numeral, and one with a digit too big for its base, are marked
      wrong), the six tasks done through the Explorer's own controls inside the chapter page, a "Try it yourself" box
      that opens the right tab of the Explorer and the bar that leads back, and the guide walked to its closing message.
   3. Each chapter page with localStorage blocked, and opened from a file (no server). */
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, "..", "..");
const core = require(path.join(ROOT, "shared/generators/core.js"));
/* one row per chapter: its page, its generators (file and browser global), its Explorer (id, page, task ids), the
   number of slides and of guide steps, the class set code of the walk and the right answer of Recall 1 */
const CHAPTERS = [
  { id: "t4b01", page: "t4/bab-01/index.html", gen: "shared/generators/t4b01.js", global: "JMGEN_T4B01", lab: "quad", labPage: "labs/quad.html",
    tasks: ["flip", "width", "yint", "axis", "roots", "touch"], slides: 12, steps: 14, code: "4A1", r1: "a" },
  { id: "t4b02", page: "t4/bab-02/index.html", gen: "shared/generators/t4b02.js", global: "JMGEN_T4B02", lab: "bases", labPage: "labs/bases.html",
    tasks: ["group", "place", "ladder", "octal", "add", "sub"], slides: 12, steps: 14, code: "4A1", r1: "c" },
];
for (const c of CHAPTERS) c.mod = require(path.join(ROOT, c.gen));
const [C1, C2] = CHAPTERS;
const VIEWS = ["start", "notes", "slides", "examples", "exercises", "lab", "glossary", "feedback"];
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain" };

let checks = 0; const fails = [];
function ok(cond, msg) { checks++; if (!cond) { fails.push(msg); console.log("  FAIL " + msg); } }
function serve() {
  return new Promise((res) => { const s = http.createServer((q, r) => {
    let u = decodeURIComponent(q.url.split("?")[0]); if (!u.startsWith("/matematik/")) { r.writeHead(404); return r.end(); }
    let f = path.join(ROOT, u.slice("/matematik/".length)); if (f.endsWith(path.sep) || u.endsWith("/")) f = path.join(f, "index.html");
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end("not found"); }
    r.writeHead(200, { "content-type": MIME[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
    s.listen(0, "127.0.0.1", () => res(s)); });
}
function watch(page, base, tag) {
  page.on("pageerror", (e) => ok(false, tag + ": page error: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") ok(false, tag + ": console error: " + m.text()); });
  page.on("requestfailed", (r) => ok(false, tag + ": request failed: " + r.url()));
  page.on("request", (r) => { const u = r.url(); if (!u.startsWith(base) && !/^(data|about|blob|file):/.test(u)) ok(false, tag + ": request to another site: " + u); });
}
/* a chapter page is ready when the engine, the guide and every generator of the chapter are in */
const ready = (p, c) => p.waitForFunction((n) => window.RZ && window.EX && Object.keys(window.EX.specs).length === n, c.mod.order.length);
const overflow = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const box = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }, sel);
/* the guide panel: nothing below the bubble's edge, and no line of text under the avatar */
const spill = () => { const b = document.getElementById("rjbubble").getBoundingClientRect(), t = document.getElementById("rjtask").getBoundingClientRect(), a = document.getElementById("rjav").getBoundingClientRect();
  if (t.bottom > b.bottom + 1) return false;
  return [...document.querySelectorAll("#rjtask .ttext, #rjtask .thint:not([hidden]), #rjtask .tb")].every((e) => { const r = document.createRange(); r.selectNodeContents(e);
    return [...r.getClientRects()].filter((q) => q.width > 1).every((q) => q.right <= a.left + 14 || q.bottom <= a.top + 6); }); };
/* a reference value as a pupil would type it: an integer, or a fraction with a small denominator */
function typed(v) { if (Number.isInteger(v)) return String(v); for (let d = 2; d <= 12; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return Math.round(v * d) + "/" + d; return String(Math.round(v * 1000) / 1000); }
/* numerals of Chapter 2: the value of a string of digits in base b (any digit allowed, as a pupil might write it), a
   different valid numeral of the same base (the digits reversed, as when the remainders are read from the top down),
   and the same value written with one digit too big for the base (one group of b moved back into the next place) */
const valueIn = (s, bb) => [...s].reduce((v, d) => v * bb + +d, 0);
function otherNumeral(s, bb) { const r = [...s].reverse().join(""); if (r !== s && r[0] !== "0") return r; const t = s.slice(0, -1) + ((+s.slice(-1) + 1) % bb); return t !== s ? t : s + "0"; }
function ungrouped(s, bb) { for (let i = 0; i + 1 < s.length; i++) { const d = +s[i], e = +s[i + 1]; if (d >= 1 && e + bb <= 9 && !(i === 0 && d === 1)) return s.slice(0, i) + (d - 1) + (e + bb) + s.slice(i + 2); } return null; }

(async () => {
  const srv = await serve(), base = "http://127.0.0.1:" + srv.address().port + "/matematik/";
  const b = await chromium.launch();

  /* ---------- 1. every page, every setting ---------- */
  for (const [W, H] of [[1440, 900], [390, 844]]) for (const theme of ["light", "dark"]) for (const lang of ["ms", "en"]) {
    const set = `${W}px ${theme} ${lang}`;
    const ctx = await b.newContext({ viewport: { width: W, height: H }, colorScheme: theme });
    await ctx.addInitScript(([l, t]) => { try { if (!localStorage.getItem("jejakmat-prefs")) localStorage.setItem("jejakmat-prefs", JSON.stringify({ lang: l, theme: t })); } catch (e) {} }, [lang, theme]);
    const p = await ctx.newPage(); watch(p, base, set);
    for (const c of CHAPTERS) {
      const tag = `${set} ${c.id}`;
      await p.goto(base + c.page); await ready(p, c);
      ok(await p.evaluate(() => document.documentElement.getAttribute("data-lang")) === lang, tag + ": language attribute");
      ok(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === theme, tag + ": theme attribute");
      ok(await p.evaluate((l) => { const e = document.querySelector("#hsub ." + (l === "ms" ? "en" : "ms")); return getComputedStyle(e).display === "none"; }, lang), tag + ": the other language is hidden");
      ok(await p.evaluate(([id, g]) => window.COURSE.chapter === id && !!window[g] && window[g].chapter === id, [c.id, c.global]), tag + ": the page carries its own chapter's generators (" + c.global + ")");
      for (const id of ["#btn-lang", "#btn-theme", "#btn-font", "#btn-qr", "#btn-info"]) { const s = await box(p, id); if (id === "#btn-qr" && W < 600) continue; ok(s && s[0] === 30 && s[1] === 30, `${tag}: ${id} is ${s} (want 30 x 30)`); }
      for (const v of VIEWS) { await p.evaluate((v) => window.RZ.show(v), v); await p.waitForTimeout(v === "lab" ? 500 : 120); const o = await overflow(p); ok(o <= 1, `${tag}: tab ${v} overflows sideways by ${o}px`); }
      ok(await p.evaluate(() => document.querySelectorAll("#svcv .sl").length) === c.slides, `${tag}: ${c.slides} slides in the viewer`);
      ok(new RegExp("1/" + c.steps).test(await p.textContent("#rjtask .tstep")), `${tag}: the guide is at step 1 of ${c.steps}`);
      ok(await p.evaluate(spill), tag + ": the guide's text stays inside its bubble and clear of Dr RJ");
      ok((await p.evaluate(() => [...document.querySelectorAll("#v-notes aside.try li[data-ms]")].map((li) => li.getAttribute("data-ms")).sort().join())) === c.tasks.slice().sort().join(), `${tag}: the six Explorer tasks placed in the notes`);
      ok(await p.evaluate((f) => document.getElementById("labframe").getAttribute("src") === "../../" + f, c.labPage), `${tag}: the Explorer frame shows ${c.labPage}`);
    }
    await p.goto(base + "index.html"); await p.waitForFunction(() => window.RZ);
    ok((await overflow(p)) <= 1, set + ": home overflows sideways");
    ok(await p.evaluate(() => document.querySelectorAll(".chcard").length) === 18, set + ": 18 chapter cards on the home page");
    for (const c of CHAPTERS) {
      const tag = `${set} ${c.labPage}`;
      await p.goto(base + c.labPage); await p.waitForSelector("#tasks li");
      ok((await overflow(p)) <= 1, tag + ": Explorer overflows sideways");
      ok((await p.evaluate(() => [...document.querySelectorAll("#tasks li")].map((li) => li.getAttribute("data-ms")).join())) === c.tasks.join(), tag + ": six tasks in the Explorer, in order");
      for (const id of ["#btn-lang", "#btn-theme", "#btn-font"]) { const s = await box(p, id); ok(s && s[0] === 30 && s[1] === 30, `${tag}: Explorer ${id} is ${s}`); }
      ok(await p.evaluate(() => document.documentElement.getAttribute("data-lang")) === lang, tag + ": Explorer follows the course language");
    }
    await ctx.close();
  }
  console.log("matrix done:", checks, "checks,", fails.length, "failed");

  /* ---------- 2. one walk through the Chapter 1 page ---------- */
  {
    const CH = C1.page, gen = C1.mod;
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), p = await ctx.newPage(); watch(p, base, "walk");
    await p.goto(base + CH); await ready(p, C1);
    const S = () => p.evaluate(() => JSON.parse(JSON.stringify(window.COURSE_API.state)));
    const badge = (k) => p.evaluate((k) => document.querySelector('[data-bd="' + k + '"]').textContent, k);
    ok(await p.evaluate(() => document.documentElement.getAttribute("data-lang")) === "ms", "walk: Malay by default");
    ok(await p.evaluate(() => { const a = document.querySelector("a.pnext"); return !!a && a.getAttribute("href") === "../../t4/bab-02/index.html"; }), "walk: Next leads to Chapter 2");
    /* the guide starts at step 1 and moves on when both recall questions are answered */
    ok(/1\/14/.test(await p.textContent("#rjtask .tstep")), "guide: step 1 of 14 at the start");
    await p.click('#r1 .opt[data-k="a"]'); await p.click('#r2 .opt[data-k="c"]');
    ok(await p.evaluate(() => document.querySelector('[data-stage-item="qc:r1"]').classList.contains("done")), "plan: recall 1 ticked");
    let st = await S(); ok(st.qc.r1.ok === true && st.qc.r2.ok === false, "recall: right and wrong answers recorded");
    await p.waitForFunction(() => /2\/14/.test(document.querySelector("#rjtask .tstep").textContent), null, { timeout: 6000 }).catch(() => {});
    ok(/2\/14/.test(await p.textContent("#rjtask .tstep")), "guide: moved to step 2 after the recall questions");
    await p.click("#rjtask .tb.primary"); await p.waitForTimeout(300);
    ok(await p.evaluate(() => window.RZ.current()) === "notes", "guide: Go to opens the Notes");
    await p.click("#rjtask .tb.ghost"); ok(/3\/14/.test(await p.textContent("#rjtask .tstep")), "guide: Skip moves to step 3");
    await p.evaluate(() => [...document.querySelectorAll("#rjtask .tb")].find((x) => /Petunjuk/.test(x.textContent)).click());
    ok(await p.evaluate(() => !document.querySelector("#rjtask .thint").hidden) && await p.evaluate(spill), "guide: the hint opens and stays inside the bubble");
    /* notes: read mark, quick check, key-points mode */
    await p.click("#n1 .readck input"); ok((await badge("notes")) === "1/6", "notes: badge 1/6 after marking §1 as read");
    await p.click('#q1 .opt[data-k="b"]'); ok((await S()).qc.q1.ok === true, "notes: quick check recorded");
    await p.reload(); await ready(p, C1);
    ok((await badge("notes")) === "1/6", "progress survives a reload");
    ok(await p.evaluate(() => document.querySelector("#r1").getAttribute("data-done")) === "ok", "recall answer survives a reload");
    ok(/3\/14/.test(await p.textContent("#rjtask .tstep")), "guide: step survives a reload");
    /* examples */
    await p.evaluate(() => window.RZ.goTo("examples", "x2")); await p.click("#x2 .xbar .btn.ghost");
    ok((await badge("examples")) === "1/4", "examples: badge 1/4 after the steps of Example 2");
    /* set code: the page and Node give the same questions */
    await p.evaluate(() => window.RZ.show("exercises")); await p.fill("#setcode", "4a1"); await p.click("#setapply");
    ok((await S()).ex.code === C1.code, "set code: normalised to 4A1");
    for (const id of gen.order) {
      const P = gen.specs[id].gen(core.rng(core.seedFor(C1.code, C1.id, id)));
      const here = await p.evaluate((id) => window.EX.specs[id].text(window.COURSE_API.exParams(id)), id);
      ok(here === gen.specs[id].text(P), `set code: ${id} on the page equals ${id} in Node`);
      ok(await p.evaluate((id) => { const n = [...document.querySelectorAll('article.qx[data-ex="' + id + '"] .qbar button')].find((x) => /Nombor baharu/.test(x.textContent)); return n && n.hidden; }, id), `set code: "New numbers" hidden in ${id}`);
      /* answer from the generator's own key, the roots typed in reverse order */
      const spec = gen.specs[id], sets = (spec.sets || []).map((g) => g.slice()), val = {};
      spec.fields.forEach((f) => { val[f.id] = f.fn(P); });
      sets.forEach((g) => { const vs = g.map((k) => val[k]).reverse(); g.forEach((k, i) => { val[k] = vs[i]; }); });
      for (const f of spec.fields) { const sel = `article.qx[data-ex="${id}"] .ans[data-f="${f.id}"]`; if (f.options) await p.selectOption(sel, String(val[f.id])); else await p.fill(sel, typed(val[f.id])); }
      await p.click(`article.qx[data-ex="${id}"] .qbar .btn:not(.ghost)`);
      st = await S(); ok(st.ex.chk[id] && st.ex.chk[id].ok === true, `exercise ${id}: the generator's key is marked correct (${JSON.stringify(st.ex.chk[id] && st.ex.chk[id].f)})`);
    }
    /* worksheet and answer key */
    ok(await p.evaluate(() => { const w = window.COURSE_API.worksheet("ws", true); return w.querySelectorAll(".wsq").length === 8 && /4A1/.test(w.textContent) && w.querySelectorAll(".wswork").length === 8 && !w.querySelector(".sol"); }), "worksheet: 8 questions, the code, space to work, no answers");
    ok(await p.evaluate(() => { const w = window.COURSE_API.worksheet("key", true); return w.querySelectorAll(".wsq").length === 8 && w.querySelectorAll(".sol").length === 8 && w.querySelectorAll(".wsa").length === 8; }), "answer key: 8 questions with answers and solutions");
    /* clearing the code gives the pupil's own numbers again, and a wrong answer is marked wrong */
    await p.click("#setclear"); st = await S(); ok(st.ex.code === "" && !st.ex.chk.b1, "set code: cleared, Part B answers cleared");
    await p.fill('article.qx[data-ex="b1"] .ans[data-f="a"]', "99"); await p.click('article.qx[data-ex="b1"] .qbar .btn:not(.ghost)');
    st = await S(); ok(st.ex.chk.b1 && st.ex.chk.b1.ok === false, "exercise b1: a wrong answer is marked wrong");
    /* Part A and Part C */
    await p.click('#a1 .opt[data-k="b"]'); await p.click('#c1 [data-k="2"]'); st = await S();
    ok(st.ex.chk.a1.ok && st.ex.chk.c1.ok, "Part A and Part C: right answers recorded");
    /* a select field is redrawn in the other language */
    const optMs = await p.evaluate(() => document.querySelector('article.qx[data-ex="b3"] select.ans option:nth-child(2)').textContent);
    await p.click("#btn-lang"); const optEn = await p.evaluate(() => document.querySelector('article.qx[data-ex="b3"] select.ans option:nth-child(2)').textContent);
    ok(optMs !== optEn && (await p.evaluate(() => document.documentElement.lang)) === "en", "language: the choices of a select change with the language");
    await p.click("#btn-lang");
    /* text size: 100 -> 115 -> 130 -> 90 -> 100, header buttons unchanged */
    const ts = () => p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--ts").trim()); const seq = [await ts()];
    for (let i = 0; i < 4; i++) { await p.click("#btn-font"); seq.push(await ts()); if (i === 1) { const s = await box(p, "#btn-font"); ok(s[0] === 30 && s[1] === 30, "text size 130 %: the button stays 30 x 30"); } }
    ok(seq.join(",") === "1,1.15,1.3,0.9,1", "text size cycles 100, 115, 130, 90, 100 (" + seq.join(",") + ")");
    /* Explorer: the six tasks, reported to the page */
    await p.evaluate(() => window.RZ.show("lab")); const fr = p.frameLocator("#labframe"); await fr.locator("#tasks li").first().waitFor();
    const set = (a, b2, c) => p.frames().find((f) => /labs\/quad\.html/.test(f.url())).evaluate(([a, b2, c]) => { const q = (i, v) => { if (v == null) return; const e = document.getElementById(i); e.value = String(v); e.dispatchEvent(new Event("input", { bubbles: true })); }; q("sa", a); q("sb", b2); q("sc", c); }, [a, b2, c]);
    await set(-1); await set(1);                          /* flip */
    await set(3); await set(0.5);                         /* width */
    await set(1, 0, -4);                                  /* y-intercept */
    await set(1, -6, 0); await set(1, 4, 0);              /* axis at 3, then at -2 */
    await set(1, -6, 5);                                  /* roots 1 and 5 */
    await set(1, -2, 1); await set(1, -2, 2);             /* touches, then no root */
    await p.waitForTimeout(400);
    ok((await badge("lab")) === "6/6", "Explorer: six tasks reported to the chapter page (" + (await badge("lab")) + ")");
    ok(await p.evaluate(() => document.querySelectorAll("#v-notes aside.try li.done").length) === 6, "Explorer: the tasks are ticked in the notes too");
    /* search and routes */
    await p.fill("#hq", "punca"); ok(await p.evaluate(() => document.querySelectorAll("#hres button").length) > 0, "search: results for punca");
    await p.keyboard.press("Enter"); await p.waitForTimeout(200);
    await p.goto(base + CH + "#notes-n3"); await p.waitForFunction(() => window.RZ); ok(await p.evaluate(() => window.RZ.current()) === "notes", "route: #notes-n3 opens the Notes");
    await p.goto(base + CH + "#slides-7"); await p.waitForFunction(() => window.RZ); await p.waitForTimeout(300);
    ok(/7 \/ 12/.test(await p.textContent("#svcount")), "route: #slides-7 opens slide 7");
    /* the home page shows this progress */
    await p.goto(base + "index.html"); await p.waitForFunction(() => window.RZ);
    ok(parseInt(await p.textContent('a.chcard[data-ch="t4b01"] .pct'), 10) > 0, "home: the chapter's progress is shown");
    ok(Object.keys(await p.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) o[localStorage.key(i)] = 1; return o; })).every((k) => /^(jejakmat-|rz-annotate$)/.test(k)), "storage: only the site's own keys are written");
    await ctx.close();
  }
  console.log("walk 1 done:", checks, "checks,", fails.length, "failed");

  /* ---------- 2b. one walk through the Chapter 2 page (Number Bases) ---------- */
  {
    const C = C2, gen = C.mod, tag = "walk 2", N = C.steps;
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), p = await ctx.newPage(); watch(p, base, tag);
    await p.goto(base + C.page); await ready(p, C);
    const S = () => p.evaluate(() => JSON.parse(JSON.stringify(window.COURSE_API.state)));
    const badge = (k) => p.evaluate((k) => document.querySelector('[data-bd="' + k + '"]').textContent, k);
    const stepNo = () => p.evaluate(() => (document.querySelector("#rjtask .tstep") || {}).textContent || "");
    const ex = (id) => `article.qx[data-ex="${id}"]`;
    const check = async (id) => { await p.click(ex(id) + " .qbar .btn:not(.ghost)"); return (await S()).ex.chk[id] || null; };
    const marks = (id) => p.evaluate((s) => [...document.querySelectorAll(s + " .ans")].map((i) => i.getAttribute("data-state") + ":" + (i.nextElementSibling ? i.nextElementSibling.textContent : "")), ex(id));
    ok(await p.evaluate(() => document.documentElement.getAttribute("data-lang")) === "ms", tag + ": Malay by default");
    ok(await p.evaluate(() => { const a = document.querySelector("a.pprev"); return !!a && a.getAttribute("href") === "../../t4/bab-01/index.html"; }), tag + ": Previous leads to Chapter 1");
    /* this chapter's own words around the content, and none of Chapter 1's */
    ok((await p.textContent("#dskp p.lead .ms")).startsWith("Standard kandungan SK 2.1."), tag + ": the DSKP card names SK 2.1");
    ok((await p.evaluate(() => { const e = document.querySelector("#sguide .sgsym b.sp"); return e && e.textContent; })) === "SP 2.1.2", tag + ": the screen guide's example is SP 2.1.2");
    ok(/Angka ditaip sebagai digitnya sahaja, tanpa asas/.test(await p.evaluate(() => document.querySelectorAll("p.parthow .ms")[1].textContent)), tag + ": Part B says how a numeral is typed");
    const ch1 = await p.evaluate(() => { const c = document.body.cloneNode(true); c.querySelectorAll("script,style").forEach((x) => x.remove()); const t = c.textContent;
      return ["SK 1.1", "SP 1.1.", "root or axis", "punca atau paksi", "Move a, b and c", "Predict first", "Ramal dahulu"].filter((w) => t.includes(w)); });
    ok(ch1.length === 0, tag + ": no Chapter 1 wording on the Chapter 2 page (" + ch1.join(", ") + ")");
    /* the guide starts at step 1, on the Recall questions, and moves on when both are answered */
    ok(new RegExp("1/" + N).test(await stepNo()), tag + ": guide at step 1 of " + N);
    ok(/Ingat semula/.test(await p.textContent("#rjtask .ttext .ms")), tag + ": the first step asks for the Recall questions");
    await p.click('#r1 .opt[data-k="c"]'); await p.click('#r2 .opt[data-k="a"]');
    let st = await S(); ok(st.qc.r1.ok === true && st.qc.r2.ok === false, tag + ": recall, right and wrong answers recorded");
    ok(await p.evaluate(() => ["r1", "r2"].every((q) => { const f = document.querySelector("#" + q + " .fb"); return f && !f.hidden && f.offsetHeight > 0; })), tag + ": recall, both explanations shown");
    ok(await p.evaluate(() => document.querySelector('[data-stage-item="qc:r1"]').classList.contains("done")), tag + ": plan, recall 1 ticked");
    await p.waitForFunction((n) => new RegExp("2/" + n).test(document.querySelector("#rjtask .tstep").textContent), N, { timeout: 6000 }).catch(() => {});
    ok(new RegExp("2/" + N).test(await stepNo()), tag + ": guide moved to step 2 after the recall questions");
    /* notes: §1 marked as read, its quick check; the progress survives a reload */
    await p.evaluate(() => window.RZ.goTo("notes", "n1"));
    await p.click("#n1 .readck input"); ok((await badge("notes")) === "1/6", tag + ": notes, badge 1/6 after marking §1 as read");
    await p.click('#q1 .opt[data-k="b"]'); ok((await S()).qc.q1.ok === true, tag + ": notes, quick check q1 recorded");
    await p.reload(); await ready(p, C);
    ok((await badge("notes")) === "1/6", tag + ": progress survives a reload");
    ok(await p.evaluate(() => document.querySelector("#r1").getAttribute("data-done")) === "ok", tag + ": recall answer survives a reload");
    ok(new RegExp("2/" + N).test(await stepNo()), tag + ": guide step survives a reload");
    /* examples: Example 3 opened one step at a time, to the end */
    await p.evaluate(() => window.RZ.goTo("examples", "x3"));
    const nx = await p.evaluate(() => document.querySelectorAll("#x3 .xstep").length);
    for (let i = 0; i < nx; i++) await p.click("#x3 .xbar .btn:not(.ghost)");
    ok(nx > 1 && (await badge("examples")) === "1/4", `${tag}: examples, badge 1/4 after the ${nx} steps of Example 3`);
    ok(await p.evaluate(() => [...document.querySelectorAll("#x3 .xstep")].every((s) => !s.hidden && s.offsetHeight > 0) && document.querySelector("#x3 .xbar .btn:not(.ghost)").hidden), tag + ": examples, every step of Example 3 shown, no step left to open");
    /* set code: the page and Node give the same questions */
    await p.evaluate(() => window.RZ.show("exercises")); await p.fill("#setcode", "4a1"); await p.click("#setapply");
    ok((await S()).ex.code === C.code, tag + ": set code normalised to 4A1");
    const P = {}; for (const id of gen.order) P[id] = gen.specs[id].gen(core.rng(core.seedFor(C.code, C.id, id)));
    for (const id of gen.order) {
      const here = await p.evaluate((id) => window.EX.specs[id].text(window.COURSE_API.exParams(id)), id);
      ok(here === gen.specs[id].text(P[id]), `${tag}: set code, ${id} on the page equals ${id} in Node`);
      ok(await p.evaluate((id) => { const n = [...document.querySelectorAll('article.qx[data-ex="' + id + '"] .qbar button')].find((x) => /Nombor baharu/.test(x.textContent)); return n && n.hidden; }, id), `${tag}: set code, "New numbers" hidden in ${id}`);
    }
    /* a numeral is typed as its digits only: a wrong numeral (the remainders read from the top down), and the right
       value written with a digit too big for the base, are both marked wrong */
    {
      const f = gen.specs.b3.fields[0], key = String(f.fn(P.b3)), bb = f.base(P.b3), sel = ex("b3") + ` .ans[data-f="${f.id}"]`;
      const wrong = otherNumeral(key, bb), big = ungrouped(key, bb);
      ok(wrong !== key && [...wrong].every((d) => +d < bb), `${tag}: B3, ${wrong} is another numeral of base ${bb}`);
      await p.fill(sel, wrong); let r = await check("b3");
      ok(r && r.ok === false && r.f[f.id] === false && (await marks("b3"))[0] === "wrong:✗", `${tag}: B3, the wrong numeral ${wrong} (for ${key} in base ${bb}) is marked ✗`);
      ok(!!big && valueIn(big, bb) === valueIn(key, bb) && [...big].some((d) => +d >= bb), `${tag}: B3, ${big} has the value of ${key} in base ${bb} but a digit too big for the base`);
      await p.fill(sel, big || "9"); r = await check("b3");
      ok(r && r.ok === false && r.f[f.id] === false, `${tag}: B3, ${big} (a digit too big for base ${bb}) is marked wrong`);
      /* a near miss, the last digit one out: within the engine's default tolerance of 1 %, so only rtol 0 rejects it */
      const near = key.slice(0, -1) + (+key.slice(-1) < bb - 1 ? +key.slice(-1) + 1 : +key.slice(-1) - 1);
      await p.fill(sel, near); r = await check("b3");
      ok(Math.abs(+near - +key) <= 0.01 * +key && r && r.ok === false && r.f[f.id] === false, `${tag}: B3, ${near} (the last digit one out of ${key}) is marked wrong`);
      /* B6: each field is marked on its own */
      const [fs6, fd6] = gen.specs.b6.fields, b6 = fs6.base(P.b6);
      await p.fill(ex("b6") + ` .ans[data-f="${fs6.id}"]`, String(fs6.fn(P.b6))); await p.fill(ex("b6") + ` .ans[data-f="${fd6.id}"]`, otherNumeral(String(fd6.fn(P.b6)), b6)); r = await check("b6");
      ok(r && r.ok === false && r.f[fs6.id] === true && r.f[fd6.id] === false && (await marks("b6")).join() === "right:✓,wrong:✗", `${tag}: B6, the right sum is marked ✓ and a wrong difference ✗`);
      ok(/1 daripada 2 betul/.test(await p.textContent(ex("b6") + " .resline .ms")), tag + ": B6, the verdict says 1 of 2 correct");
    }
    /* every Part B field from the generator's own key: numerals typed as their digits */
    for (const id of gen.order) {
      const spec = gen.specs[id], sets = (spec.sets || []).map((g) => g.slice()), val = {};
      spec.fields.forEach((f) => { val[f.id] = f.fn(P[id]); });
      sets.forEach((g) => { const vs = g.map((k) => val[k]).reverse(); g.forEach((k, i) => { val[k] = vs[i]; }); });
      for (const f of spec.fields) {
        const sel = `${ex(id)} .ans[data-f="${f.id}"]`, v = typed(val[f.id]);
        if (f.base) { const bb = f.base(P[id]); ok(/^[1-9][0-9]*$|^0$/.test(v) && [...v].every((d) => +d < bb), `${tag}: ${id}.${f.id}, the key ${v} is typed as a numeral of base ${bb}`); }
        if (f.options) await p.selectOption(sel, String(val[f.id])); else await p.fill(sel, v);
      }
      const r = await check(id);
      ok(r && r.ok === true, `${tag}: exercise ${id}, the generator's key is marked correct (${JSON.stringify(r && r.f)})`);
      ok((await marks(id)).every((m) => m === "right:✓"), `${tag}: exercise ${id}, every field marked ✓`);
    }
    ok((await p.evaluate(() => document.querySelectorAll('article.qx[data-ex="b6"] .ans').length)) === 2 && (await p.evaluate(() => document.querySelectorAll('article.qx[data-ex="b3"] .ans').length)) === 1, tag + ": B3 has one answer field and B6 two, as the guide says");
    /* worksheet and answer key; the key gives every numeral with its base */
    ok(await p.evaluate(() => { const w = window.COURSE_API.worksheet("ws", true); return w.querySelectorAll(".wsq").length === 8 && /4A1/.test(w.textContent) && w.querySelectorAll(".wswork").length === 8 && !w.querySelector(".sol"); }), tag + ": worksheet, 8 questions, the code, space to work, no answers");
    const key = await p.evaluate(() => { const w = window.COURSE_API.worksheet("key", true); return { n: [w.querySelectorAll(".wsq").length, w.querySelectorAll(".sol").length, w.querySelectorAll(".wsa").length].join(), html: w.innerHTML }; });
    ok(key.n === "8,8,8", tag + ": answer key, 8 questions with answers and solutions (" + key.n + ")");
    const shown = []; gen.order.forEach((id) => gen.specs[id].fields.forEach((f) => { if (f.show) shown.push(f.show(P[id])); }));
    const missing = shown.filter((h) => !key.html.includes(h));
    ok(shown.length >= 12 && missing.length === 0, `${tag}: answer key, every numeral with its base (${shown.length - missing.length} of ${shown.length}; missing ${missing.join(" ")})`);
    /* Part A and Part C */
    const PA = { a1: "c", a2: "a", a3: "b", a4: "c", a5: "b", a6: "c" };
    await p.click('#a1 .conf button[data-c="sure"]');
    for (const q of Object.keys(PA)) await p.click(`#${q} .opt[data-k="${PA[q]}"]`);
    await p.click('#c1 [data-k="4"]'); st = await S();
    ok(Object.keys(PA).every((q) => st.ex.chk[q] && st.ex.chk[q].ok) && st.ex.chk.a1.conf === "sure" && st.ex.chk.c1 && st.ex.chk.c1.ok, tag + ": Part A and Part C, right answers recorded");
    ok((await badge("exercises")) === "15/15", tag + ": exercises, badge 15/15 (" + (await badge("exercises")) + ")");
    /* "Open in the Explorer" in the box of §3 opens Tab 2 of the Explorer; the bar above it leads back to the box */
    await p.evaluate(() => window.RZ.goTo("notes", "n3"));
    await p.click('#try-n3 button[data-try="ladder"]');
    await p.waitForFunction(() => { try { const w = document.getElementById("labframe").contentWindow; return w.location.hash === "#convert" && !!w.document.querySelector('#t-convert[aria-selected="true"]'); } catch (e) { return false; } }, null, { timeout: 8000 }).catch(() => {});
    const f = await (await p.$("#labframe")).contentFrame(); await f.waitForSelector("#tasks li");
    ok(await p.evaluate(() => window.RZ.current()) === "lab", tag + ": try box, Open in the Explorer shows the Explorer tab");
    ok((await f.evaluate(() => location.hash)) === "#convert" && await f.isVisible("#p-convert"), tag + ": try box, the ladder task opens the Explorer on its Tab 2 (#convert)");
    ok(await p.isVisible(".tryback button"), tag + ": try box, the bar back to the notes is shown");
    await p.click(".tryback button");
    await p.waitForFunction(() => { const r = document.getElementById("try-n3").getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }, null, { timeout: 4000 }).catch(() => {});
    ok(await p.evaluate(() => { const r = document.getElementById("try-n3").getBoundingClientRect(); return window.RZ.current() === "notes" && r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; }), tag + ": try box, the bar leads back to the box in §3");
    ok(await p.evaluate(() => { const t = document.querySelector(".tryback"); return !t || t.hidden; }), tag + ": try box, the bar is gone once back");
    /* Explorer: the six tasks done with its own controls, inside the chapter page */
    await p.evaluate(() => window.RZ.show("lab")); await p.waitForTimeout(300);
    const clickN = async (s, n) => { for (let i = 0; i < n; i++) await f.click(s); };
    await f.click("#t-blocks"); await f.click('#bk-base .chip[data-b="5"]'); await f.click("#bk-reset"); await clickN("#bk-plusb", 4); await clickN("#bk-plus1", 3); await clickN("#bk-group", 4);   /* 23 in base 5 */
    await f.click('#bk-base .chip[data-b="3"]'); await clickN("#bk-plus1", 4); await f.click("#bk-all");                                                                                   /* 27 in base 3 */
    await f.click("#t-convert"); await f.click('#cv-mode .chip[data-m="ld"]'); await f.fill("#ld-n", "45"); await f.click('#ld-base .chip[data-b="2"]'); await clickN("#ld-next", 6); await f.click('#ld-ask button[data-up="1"]');
    await f.click('#cv-mode .chip[data-m="gp"]'); await f.fill("#gp-s", "101101"); await f.click('#gp-t .chip[data-t="8"]'); await f.click("#gp-next"); await f.click('#gp-ask button[data-right="1"]'); await clickN("#gp-next", 3);
    await f.click("#t-arith"); await f.click('#ar-base .chip[data-b="5"]'); await f.fill("#ar-a", "243"); await f.fill("#ar-d", "132"); await f.click('#ar-op .chip[data-op="+"]'); await clickN("#ar-next", 3);
    await f.fill("#ar-a", "402"); await f.fill("#ar-d", "143"); await f.click('#ar-op .chip[data-op="−"]'); await clickN("#ar-next", 3);
    await p.waitForTimeout(300); ok((await badge("lab")) === "5/6", tag + ": Explorer, 5/6 while the subtraction has one step to go (" + (await badge("lab")) + ")");
    await f.click("#ar-next"); await p.waitForTimeout(400);
    ok((await badge("lab")) === "6/6", tag + ": Explorer, six tasks reported to the chapter page (" + (await badge("lab")) + ")");
    ok(await p.evaluate(() => document.querySelectorAll("#v-notes aside.try li.done").length) === 6, tag + ": Explorer, every task ticked in the try boxes of the notes");
    ok(await p.evaluate(() => document.querySelectorAll("#v-lab .tk.done").length) === 6, tag + ": Explorer, the six task cards below it ticked");
    ok(await f.evaluate(() => document.querySelectorAll("#tasks li.done").length) === 6, tag + ": Explorer, its own list ticked");
    /* search: results for a word of the chapter, and its own words suggested when nothing matches */
    await p.fill("#hq", "baki"); ok(await p.evaluate(() => document.querySelectorAll("#hres button").length) > 0, tag + ": search, results for baki");
    await p.fill("#hq", "zzqx"); await p.waitForTimeout(150); ok(/contohnya asas atau digit\.$/.test((await p.textContent("#hres .none")) || ""), tag + ": search, no match suggests this chapter's words");
    await p.fill("#hq", "");
    /* the guide: every step's place exists; then the walk carries on with the guide to its closing message */
    const steps = await p.evaluate(() => window.GUIDE.steps.map((s) => ({ id: s.id, go: s.go, target: s.target, hint: !!s.hint })));
    ok(steps.length === N, `${tag}: guide, ${N} steps`);
    for (const s of steps) { await p.evaluate((g) => { const [v, a] = g.split("/"); window.RZ.goTo(v, a); }, s.go); await p.waitForTimeout(120);
      ok(await p.evaluate((s) => { const v = document.getElementById("v-" + s.go.split("/")[0]), t = document.querySelector(s.target); return !!v && !v.hidden && !!t && t.getClientRects().length > 0; }, s), `${tag}: guide step ${s.id}, ${s.go} shows ${s.target}`); }
    const DO = {
      n2: () => p.click("#n2 .readck input"), n3: () => p.click("#n3 .readck input"), n4: () => p.click("#n4 .readck input"), n5: () => p.click("#n5 .readck input"),
      x2: async () => { const n = await p.evaluate(() => document.querySelectorAll("#x2 .xstep").length); for (let i = 0; i < n; i++) await p.click("#x2 .xbar .btn:not(.ghost)"); },
      n6: async () => { await p.click("#n6 .readck input"); await p.evaluate(() => window.RZ.goTo("examples", "x4")); await p.click("#x4 .xbar .btn.ghost"); },
      cando: async () => { for (let i = 1; i <= 6; i++) await p.click(`.cando .row[data-c="c${i}"] button[data-v="${i % 3}"]`); },
    };
    const seen = [];
    for (let k = 0; k < 4 * N; k++) {
      const i = await p.evaluate(() => window.COURSE_API.state.guide.i); if (i >= N) break;
      const s = steps[i];
      if (!seen.includes(s.id)) { seen.push(s.id); ok((await stepNo()).includes(i + 1 + "/" + N), `${tag}: guide, step ${i + 1} shows ${i + 1}/${N}`); }
      if (!(await p.$("#rjtask .tok"))) {
        if (s.hint) { await p.evaluate(() => [...document.querySelectorAll("#rjtask .tb")].find((x) => /Petunjuk/.test(x.textContent)).click());
          ok(await p.evaluate(() => !document.querySelector("#rjtask .thint").hidden) && await p.evaluate(spill), `${tag}: guide step ${s.id}, the hint opens and stays inside the bubble`); }
        await p.click("#rjtask .tbtns .tb.primary"); await p.waitForTimeout(650);
        ok(await p.evaluate((s) => { const v = document.getElementById("v-" + s.go.split("/")[0]), t = document.querySelector(s.target); return !v.hidden && !!t && t.getClientRects().length > 0 && t.classList.contains("coach"); }, s), `${tag}: guide step ${s.id}, Go to lands on ${s.target}, pointed at`);
        if (!DO[s.id]) { ok(false, `${tag}: guide step ${s.id} is not done by the walk so far`); break; }
        await DO[s.id]();
        if (!(await p.waitForSelector("#rjtask .tok", { timeout: 5000 }).catch(() => null))) { ok(false, `${tag}: guide step ${s.id} not finished by doing what it asks`); break; }
      }
      if ((await p.evaluate(() => window.COURSE_API.state.guide.i)) === i) await p.click("#rjtask .tbtns .tb.primary");
      await p.waitForTimeout(200);
    }
    const end = () => p.evaluate(() => { const s = document.getElementById("rjsay"), r = s.getBoundingClientRect(), bb = document.getElementById("rjbubble").getBoundingClientRect(), g = window.COURSE_API.state.guide, n = document.querySelector("#rjfab .rjn");
      return { shown: !s.hidden && r.height > 0 && r.top >= bb.top - 1 && r.bottom <= bb.bottom + 1, text: s.innerText.trim() === window.GUIDE.done[1], i: g.i, done: g.done.length, skipped: g.skipped.length, fab: n ? n.textContent : "" }; });
    let e = await end();
    ok(e.i === N && e.done === N && e.skipped === 0, `${tag}: guide, all ${N} steps done, none skipped (${e.done} done, ${e.skipped} skipped)`);
    ok(e.shown && e.text, tag + ": guide, the closing message is shown inside the bubble");
    ok(e.fab === "✓", tag + ": guide, the round button shows ✓");
    /* routes */
    await p.goto(base + C.page + "#notes-n3"); await ready(p, C); ok(await p.evaluate(() => window.RZ.current()) === "notes", tag + ": route #notes-n3 opens the Notes");
    e = await end(); ok(e.shown && e.text, tag + ": guide, the closing message is still shown after a reload");
    await p.goto(base + C.page + "#slides-7"); await ready(p, C); await p.waitForTimeout(300);
    ok(/7 \/ 12/.test(await p.textContent("#svcount")), tag + ": route #slides-7 opens slide 7");
    /* the home page links the chapter and shows its progress */
    await p.goto(base + "index.html"); await p.waitForFunction(() => window.RZ);
    ok(await p.evaluate(() => { const a = document.querySelector('a.chcard[data-ch="t4b02"]'); return !!a && a.getAttribute("href") === "t4/bab-02/index.html"; }), tag + ": home links Chapter 2");
    ok(parseInt(await p.textContent('a.chcard[data-ch="t4b02"] .pct'), 10) > 0, tag + ": home shows Chapter 2's progress");
    const keys = await p.evaluate(() => { const o = []; for (let i = 0; i < localStorage.length; i++) o.push(localStorage.key(i)); return o; });
    ok(keys.every((k) => /^(jejakmat-|rz-annotate$)/.test(k)) && keys.includes("jejakmat-t4b02-v1") && keys.includes("jejakmat-lab-bases"), tag + ": storage, only the site's own keys are written (" + keys.join(", ") + ")");
    await ctx.close();
  }
  console.log("walk 2 done:", checks, "checks,", fails.length, "failed");

  /* ---------- 3. storage blocked; opened from a file ---------- */
  for (const c of CHAPTERS) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } }); });
    const p = await ctx.newPage(); watch(p, base, "no storage " + c.id);
    await p.goto(base + c.page); await ready(p, c);
    for (const v of VIEWS) await p.evaluate((v) => window.RZ.show(v), v);
    await p.evaluate(() => window.RZ.show("start")); await p.click(`#r1 .opt[data-k="${c.r1}"]`);
    ok(await p.evaluate(() => window.COURSE_API.state.qc.r1.ok) === true, "no storage: the page still works (" + c.id + ")");
    await p.goto(base + c.labPage); await p.waitForSelector("#tasks li"); await p.goto(base + "index.html"); await p.waitForFunction(() => window.RZ);
    await ctx.close();
    const c2 = await b.newContext({ viewport: { width: 1440, height: 900 } }), q = await c2.newPage(); watch(q, "file://", "from a file " + c.id);
    await q.goto("file://" + path.join(ROOT, c.page) + "#slides"); await q.waitForFunction(() => window.RZ); await q.waitForTimeout(400);
    ok(await q.evaluate(() => document.querySelectorAll("#svcv .sl").length) === c.slides, `from a file: the slides are there without a server (${c.id})`);
    await c2.close();
  }

  await b.close(); srv.close();
  console.log(fails.length ? `pages: ${fails.length} of ${checks} checks FAILED` : `pages OK: ${checks} checks`);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
