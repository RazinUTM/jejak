/* node tools/test_kbat.js : checks the KBAT item bank against the content packs.
 * Every 'asas' reference must resolve to a fact, every sample answer must carry the right elements,
 * the target phrase must occur in the question, and each point's keywords must find that point's own wording. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const facts = {};
for (const f of fs.readdirSync(path.join(root, "content")).filter((x) => /^t\d-b\d\d\.json$/.test(x))) {
  const p = JSON.parse(fs.readFileSync(path.join(root, "content", f), "utf8"));
  for (const c of p.cards) for (const x of c.facts) facts[c.id + ":" + x.id] = x;
}
let n = 0, bad = 0; const ids = new Set(), fail = (id, m) => { bad++; console.log("FAIL " + id + ": " + m); };
for (const f of ["kbat-t4.json", "kbat-t5.json"]) {
  const d = JSON.parse(fs.readFileSync(path.join(root, "content", f), "utf8"));
  for (const it of d.items) {
    n++;
    if (ids.has(it.id)) fail(it.id, "duplicate id"); ids.add(it.id);
    if (!fs.existsSync(path.join(root, "content", it.ch + ".json"))) fail(it.id, "unknown chapter " + it.ch);
    if (![4, 8].includes(it.marks)) fail(it.id, "marks must be 4 or 8");
    if (!["mengapakah", "bagaimanakah", "sejauh"].includes(it.kata)) fail(it.id, "unknown task word");
    const w = { mengapakah: "mengapakah", bagaimanakah: "bagaimanakah", sejauh: "sejauh manakah" }[it.kata];
    if (!fold(it.q).includes(w)) fail(it.id, "task word not in question");
    if (!((it.konteks || "") + " " + it.q).includes(it.sasaran)) fail(it.id, "sasaran not found in the question text");
    for (const r of it.asas) if (!facts[r]) fail(it.id, "asas " + r + " not found");
    if (it.isi.length < 3) fail(it.id, "fewer than 3 points");
    it.isi.forEach((s, i) => {
      if (!s.f || !s.tanya || !s.h || !s.kw || !s.kw.length) fail(it.id, "isi " + i + " incomplete");
      else if (!s.kw.some((k) => fold(s.f).includes(fold(k)))) fail(it.id, "isi " + i + ": no keyword matches its own wording");
    });
    for (const e of ["h", "c", "i"]) if (!it.tanya[e]) fail(it.id, "missing follow-up question " + e);
    const seq = it.model.map((x) => x[0]).join("");
    if (seq !== (it.marks === 8 ? "FHCIFHCI" : "FHCI")) fail(it.id, "model sequence " + seq);
    for (const [, t] of it.model) if (!/[.!?]$/.test(t)) fail(it.id, "model sentence without end mark: " + t.slice(0, 30));
  }
}
console.log(n + " KBAT items checked, " + bad + " problem(s)");
process.exit(bad ? 1 : 0);
