/* node tools/test_detektif.js : checks the Detektif Sejarah pilot and the answer scaffold rule (JE.perancah).
 * 1. The case bank: one decisive label, labels that sit on the illustration's own markers, facts that resolve to the content packs,
 *    model answers tagged in the right order, and a Paper 2 question that really asks for F-H-C-I.
 * 2. The marking of one try (decision, evidence, reason) as detektif.js does it.
 * 3. JE.perancah over every Jawab and Finale part in the packs: (a) Nyatakan/Namakan -> F, (b) -> F-H-C, (c) -> F-H-C-I,
 *    Finale (a) and (b) -> F-H-C, Finale (c) -> F-H-C-I. */
const fs = require("fs"), path = require("path"), vm = require("vm"), root = path.join(__dirname, "..");
const JE = require(path.join(root, "engine.js"));
const fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
let n = 0, bad = 0; const fail = (id, m) => { bad++; console.log("FAIL " + id + ": " + m); }, ok = (c, id, m) => { n++; if (!c) fail(id, m); };

const packs = {}, facts = {};
for (const f of fs.readdirSync(path.join(root, "content")).filter((x) => /^t\d-b\d\d\.json$/.test(x))) {
  const p = JSON.parse(fs.readFileSync(path.join(root, "content", f), "utf8")); packs[p.chapter.id] = p;
  for (const c of p.cards) for (const x of c.facts) facts[c.id + ":" + x.id] = x;
}

/* ---- 1. the case bank ---- */
const doc = JSON.parse(fs.readFileSync(path.join(root, "content", "detektif-t4.json"), "utf8"));
ok(doc.schema === "jejak-detektif/1", "file", "schema");
const ids = new Set();
for (const cs of doc.cases) {
  const id = cs.id, p = packs[cs.ch];
  ok(!ids.has(id), id, "duplicate id"); ids.add(id);
  ok(!!p, id, "unknown chapter " + cs.ch);
  ok(p && p.cards.some((c) => c.id === cs.card), id, "card " + cs.card + " not in " + cs.ch);
  ok(cs.title && cs.cerita && cs.cerita.length && cs.alt && cs.min > 0, id, "title, story, alt text and minutes");
  ok(/rekaan/i.test(cs.sumber) && /hlm\./.test(cs.sumber), id, "the source line must say the case is invented and give pages");
  for (const r of cs.asas) ok(!!facts[r], id, "asas " + r + " not found");
  // decision: exactly one right option, every option explained
  ok(cs.dakwaan.opts.filter((o) => o.ok).length === 1, id, "exactly one right decision");
  cs.dakwaan.opts.forEach((o, i) => ok(!!o.why, id, "decision " + i + " has no explanation"));
  // labels: A, B, C, … each with a role and a reason; exactly one decisive label
  const roles = cs.labels.map((x) => x.role);
  ok(cs.labels.map((x) => x.id).join("") === "ABCDEFGH".slice(0, cs.labels.length), id, "labels must be A, B, C … in order");
  ok(roles.every((r) => ["kunci", "sokong", "sama", "umpan"].includes(r)), id, "unknown label role");
  ok(roles.filter((r) => r === "kunci").length === 1, id, "exactly one decisive (kunci) label");
  ok(roles.includes("sama") || roles.includes("umpan"), id, "needs at least one label that proves nothing, or there is nothing to reason about");
  cs.labels.forEach((x) => ok(x.t && x.on && x.why && Array.isArray(x.at) && x.at.every((v) => v > 0 && v < 100), id, "label " + x.id + " incomplete or off the picture"));
  // the illustration: says it is an illustration, and its own markers sit where the labels say
  const svgPath = path.join(root, cs.img); ok(fs.existsSync(svgPath), id, "image " + cs.img + " missing");
  if (fs.existsSync(svgPath)) {
    const svg = fs.readFileSync(svgPath, "utf8"), vb = (svg.match(/viewBox="0 0 (\d+) (\d+)"/) || []).slice(1).map(Number);
    ok(/>ILUSTRASI</.test(svg) && /<title[^>]*>[^<]+<\/title>/.test(svg), id, "the picture must carry ILUSTRASI and a title");
    ok(!/<image|href="http/.test(svg), id, "the picture must be self-contained");
    for (const x of cs.labels) {
      const m = svg.match(new RegExp('<text x="([\\d.]+)" y="([\\d.]+)"[^>]*>' + x.id + "</text>"));
      ok(!!m, id, "no marker " + x.id + " in the picture");
      if (m && vb.length) { const px = (+m[1] / vb[0]) * 100, py = ((+m[2] - 9) / vb[1]) * 100; ok(Math.abs(px - x.at[0]) < 0.6 && Math.abs(py - x.at[1]) < 0.6, id, "label " + x.id + " at " + x.at + " but marker at " + px.toFixed(1) + "," + py.toFixed(1)); }
    }
  }
  // the clue and the facts cited carry a textbook page that a fact in asas also has
  const pages = new Set(cs.asas.map((r) => facts[r] && facts[r].page));
  ok(pages.has(cs.petunjuk.page), id, "clue page " + cs.petunjuk.page + " is not the page of any asas fact");
  ok(cs.kw.length && cs.kw.every((k) => k === fold(k)), id, "keywords must be lower case");
  // model reasoning: decision (F), evidence (C), reason (H); the reason is the textbook sentence on cap mohor
  ok(cs.contoh.map((x) => x[0]).join("") === "FCH", id, "model reasoning must be tagged F, C, H");
  (cs.tahukah || []).forEach((x, i) => ok(x.t && x.page, id, "fact " + i + " needs a page"));
  // Paper 2: the question asks for F-H-C-I, the model has all four in order, and the comparison really is a points-only question
  const K2 = cs.kertas2;
  ok(JE.perancah(K2.q).el === "FHCI", id, "the Paper 2 question should ask for F-H-C-I, got " + JE.perancah(K2.q).el);
  ok(K2.model.map((x) => x[0]).join("") === "FHCI", id, "model answer must be tagged F, H, C, I");
  ok(["f", "h", "c", "i"].every((e) => K2.tanya[e] && K2.mula[e]), id, "a guiding question and a starter for each of F, H, C, I");
  const [bc, bm, bj] = K2.banding.ref.split(":"), card = p && p.cards.find((c) => c.id === bc), part = card && (card.applyItems.find((x) => x.id === bm) || { parts: [] }).parts[+bj];
  ok(!!part, id, "banding " + K2.banding.ref + " not found");
  if (part) {
    ok(JE.perancah(part.q).el === "F", id, "banding question should be points only: " + part.q);
    K2.banding.contoh.forEach((x) => ok(part.scheme.some((s) => fold(s) === fold(x)), id, "banding example '" + x + "' not in its scheme"));
  }
}

/* ---- 2. marking one try, as detektif.js does it ---- */
const ctx = { window: {}, document: {}, fetch: () => Promise.reject(new Error("offline test")), console };
vm.runInNewContext(fs.readFileSync(path.join(root, "detektif.js"), "utf8"), ctx);
const score = ctx.window.DETEKTIF._t.score, cs = doc.cases[0];
const right = cs.dakwaan.opts.findIndex((o) => o.ok), wrong = cs.dakwaan.opts.findIndex((o) => !o.ok);
const key = cs.labels.find((x) => x.role === "kunci").id, same = cs.labels.find((x) => x.role === "sama").id, lure = cs.labels.find((x) => x.role === "umpan").id;
const sup = (cs.labels.find((x) => x.role === "sokong") || {}).id;
ok(score(cs, right, [key], true).total === 3, "score", "right decision, decisive label, reason ticked = 3");
ok(score(cs, right, [same], true).total === 2, "score", "a label on both letters earns no evidence mark");
ok(score(cs, right, [lure], false).total === 1, "score", "a lure earns no evidence mark");
if (sup) ok(score(cs, right, [lure, sup], false).total === 2, "score", "a supporting label earns the evidence mark");
ok(score(cs, wrong, [key], true).total === 0, "score", "evidence and reason do not count for a wrong decision");
ok(score(cs, null, [], false).total === 0, "score", "nothing chosen = 0");

/* ---- 3. the scaffold rule over every question part ---- */
const expect = (kind, pos) => (kind === "finale" ? (pos === "c" ? "FHCI" : "FHC") : { a: "F", b: "FHC", c: "FHCI" }[pos]);
for (const p of Object.values(packs)) {
  for (const c of p.cards) for (const it of c.applyItems || []) for (const q of it.parts) { const pos = (q.q.match(/^\(([a-z])\)/) || [])[1], r = JE.perancah(q.q); ok(r.el === expect("jawab", pos), c.id, "Jawab " + q.q + " -> " + r.el + " (" + r.cue + ")"); }
  for (const B of p.boss || []) for (const q of B.parts) { const pos = (q.q.match(/^\(([a-z])\)/) || [])[1], r = JE.perancah(q.q); ok(r.el === expect("finale", pos), p.chapter.id, "Finale " + q.q + " -> " + r.el + " (" + r.cue + ")"); }
}
[["(a) Jelaskan konsep kedaulatan mengikut pandangan tokoh.", "FHC"], ["Jelaskan iktibar daripada peristiwa itu.", "FHCI"], ["(b) Mengapakah orang Melayu menentang Malayan Union?", "FHC"],
 ["(c) Mengapakah sempadan negara perlu diakui oleh masyarakat antarabangsa?", "FHCI"], ["(c) Bagaimanakah rakyat boleh menzahirkan taat setia kepada Yang di-Pertuan Agong?", "FHCI"], ["", "FHC"]]
  .forEach(([q, el]) => ok(JE.perancah(q).el === el, "perancah", JSON.stringify(q) + " -> " + JE.perancah(q).el + ", expected " + el));

console.log(bad ? bad + " of " + n + " checks failed" : "detektif OK: " + doc.cases.length + " case(s), " + n + " checks");
process.exit(bad ? 1 : 0);
