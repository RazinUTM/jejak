/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   JEJAK Matematik — browser checks of the built pages (Playwright, Chromium).
     node src/tests/check_pages.cjs          (from matematik/; build first with src/tools/build.sh)
   The script serves the folder itself on a free local port, so it needs no other server.
   1. Every page at 1440 px and 390 px, light and dark, Malay and English: no page error, no request to another
      site, no sideways overflow in any tab, settings buttons 30 x 30.
   2. One walk through the chapter page: progress and its survival of a reload, examples, the set code (the numbers
      on the page must equal the numbers Node computes from the same code), every Part B exercise answered from the
      generator's own key, the worksheet, the Explorer's six tasks, the scripted guide, text size, search, routes.
   3. The page with localStorage blocked, and opened from a file (no server). */
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, "..", "..");
const core = require(path.join(ROOT, "shared/generators/core.js"));
const gen = require(path.join(ROOT, "shared/generators/t4b01.js"));
const CH = "t4/bab-01/index.html", VIEWS = ["start", "notes", "slides", "examples", "exercises", "lab", "glossary", "feedback"];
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
const overflow = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const box = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }, sel);
/* the guide panel: nothing below the bubble's edge, and no line of text under the avatar */
const spill = () => { const b = document.getElementById("rjbubble").getBoundingClientRect(), t = document.getElementById("rjtask").getBoundingClientRect(), a = document.getElementById("rjav").getBoundingClientRect();
  if (t.bottom > b.bottom + 1) return false;
  return [...document.querySelectorAll("#rjtask .ttext, #rjtask .thint:not([hidden]), #rjtask .tb")].every((e) => { const r = document.createRange(); r.selectNodeContents(e);
    return [...r.getClientRects()].filter((q) => q.width > 1).every((q) => q.right <= a.left + 14 || q.bottom <= a.top + 6); }); };
/* a reference value as a pupil would type it: an integer, or a fraction with a small denominator */
function typed(v) { if (Number.isInteger(v)) return String(v); for (let d = 2; d <= 12; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return Math.round(v * d) + "/" + d; return String(Math.round(v * 1000) / 1000); }

(async () => {
  const srv = await serve(), base = "http://127.0.0.1:" + srv.address().port + "/matematik/";
  const b = await chromium.launch();

  /* ---------- 1. every page, every setting ---------- */
  for (const [W, H] of [[1440, 900], [390, 844]]) for (const theme of ["light", "dark"]) for (const lang of ["ms", "en"]) {
    const tag = `${W}px ${theme} ${lang}`;
    const ctx = await b.newContext({ viewport: { width: W, height: H }, colorScheme: theme });
    await ctx.addInitScript(([l, t]) => { try { if (!localStorage.getItem("jejakmat-prefs")) localStorage.setItem("jejakmat-prefs", JSON.stringify({ lang: l, theme: t })); } catch (e) {} }, [lang, theme]);
    const p = await ctx.newPage(); watch(p, base, tag);
    await p.goto(base + CH); await p.waitForFunction(() => window.RZ && window.EX && Object.keys(window.EX.specs).length === 8);
    ok(await p.evaluate(() => document.documentElement.getAttribute("data-lang")) === lang, tag + ": language attribute");
    ok(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === theme, tag + ": theme attribute");
    ok(await p.evaluate((l) => { const e = document.querySelector("#hsub ." + (l === "ms" ? "en" : "ms")); return getComputedStyle(e).display === "none"; }, lang), tag + ": the other language is hidden");
    for (const id of ["#btn-lang", "#btn-theme", "#btn-font", "#btn-qr", "#btn-info"]) { const s = await box(p, id); if (id === "#btn-qr" && W < 600) continue; ok(s && s[0] === 30 && s[1] === 30, `${tag}: ${id} is ${s} (want 30 x 30)`); }
    for (const v of VIEWS) { await p.evaluate((v) => window.RZ.show(v), v); await p.waitForTimeout(v === "lab" ? 500 : 120); const o = await overflow(p); ok(o <= 1, `${tag}: tab ${v} overflows sideways by ${o}px`); }
    ok(await p.evaluate(() => document.querySelectorAll("#svcv .sl").length) === 12, tag + ": 12 slides in the viewer");
    ok(await p.evaluate(spill), tag + ": the guide's text stays inside its bubble and clear of Dr RJ");
    ok(await p.evaluate(() => document.querySelectorAll("#v-notes aside.try li[data-ms]").length) === 6, tag + ": six Explorer tasks placed in the notes");
    await p.goto(base + "index.html"); await p.waitForFunction(() => window.RZ);
    ok((await overflow(p)) <= 1, tag + ": home overflows sideways");
    ok(await p.evaluate(() => document.querySelectorAll(".chcard").length) === 18, tag + ": 18 chapter cards on the home page");
    await p.goto(base + "labs/quad.html"); await p.waitForSelector("#tasks li");
    ok((await overflow(p)) <= 1, tag + ": Explorer overflows sideways");
    ok(await p.evaluate(() => document.querySelectorAll("#tasks li").length) === 6, tag + ": six tasks in the Explorer");
    for (const id of ["#btn-lang", "#btn-theme", "#btn-font"]) { const s = await box(p, id); ok(s && s[0] === 30 && s[1] === 30, `${tag}: Explorer ${id} is ${s}`); }
    ok(await p.evaluate(() => document.documentElement.getAttribute("data-lang")) === lang, tag + ": Explorer follows the course language");
    await ctx.close();
  }
  console.log("matrix done:", checks, "checks,", fails.length, "failed");

  /* ---------- 2. one walk through the chapter page ---------- */
  {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), p = await ctx.newPage(); watch(p, base, "walk");
    await p.goto(base + CH); await p.waitForFunction(() => window.RZ && window.EX && Object.keys(window.EX.specs).length === 8);
    const S = () => p.evaluate(() => JSON.parse(JSON.stringify(window.COURSE_API.state)));
    const badge = (k) => p.evaluate((k) => document.querySelector('[data-bd="' + k + '"]').textContent, k);
    ok(await p.evaluate(() => document.documentElement.getAttribute("data-lang")) === "ms", "walk: Malay by default");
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
    await p.reload(); await p.waitForFunction(() => window.RZ && window.EX && Object.keys(window.EX.specs).length === 8);
    ok((await badge("notes")) === "1/6", "progress survives a reload");
    ok(await p.evaluate(() => document.querySelector("#r1").getAttribute("data-done")) === "ok", "recall answer survives a reload");
    ok(/3\/14/.test(await p.textContent("#rjtask .tstep")), "guide: step survives a reload");
    /* examples */
    await p.evaluate(() => window.RZ.goTo("examples", "x2")); await p.click("#x2 .xbar .btn.ghost");
    ok((await badge("examples")) === "1/4", "examples: badge 1/4 after the steps of Example 2");
    /* set code: the page and Node give the same questions */
    await p.evaluate(() => window.RZ.show("exercises")); await p.fill("#setcode", "4a1"); await p.click("#setapply");
    ok((await S()).ex.code === "4A1", "set code: normalised to 4A1");
    for (const id of gen.order) {
      const P = gen.specs[id].gen(core.rng(core.seedFor("4A1", "t4b01", id)));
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

  /* ---------- 3. storage blocked; opened from a file ---------- */
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } }); });
    const p = await ctx.newPage(); watch(p, base, "no storage");
    await p.goto(base + CH); await p.waitForFunction(() => window.RZ && window.EX && Object.keys(window.EX.specs).length === 8);
    for (const v of VIEWS) await p.evaluate((v) => window.RZ.show(v), v);
    await p.evaluate(() => window.RZ.show("start")); await p.click('#r1 .opt[data-k="a"]');
    ok(await p.evaluate(() => window.COURSE_API.state.qc.r1.ok) === true, "no storage: the page still works");
    await p.goto(base + "labs/quad.html"); await p.waitForSelector("#tasks li"); await p.goto(base + "index.html"); await p.waitForFunction(() => window.RZ);
    await ctx.close();
    const c2 = await b.newContext({ viewport: { width: 1440, height: 900 } }), q = await c2.newPage(); watch(q, "file://", "from a file");
    await q.goto("file://" + path.join(ROOT, CH) + "#slides"); await q.waitForFunction(() => window.RZ); await q.waitForTimeout(400);
    ok(await q.evaluate(() => document.querySelectorAll("#svcv .sl").length) === 12, "from a file: the slides are there without a server");
    await c2.close();
  }

  await b.close(); srv.close();
  console.log(fails.length ? `pages: ${fails.length} of ${checks} checks FAILED` : `pages OK: ${checks} checks`);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
