/* Buku Silap, the mock-paper picker, and the shape of the question bank the mock papers rely on. Run: node tools/test_uji.js */
const fs = require("fs"), path = require("path"), assert = require("assert");
const root = path.join(__dirname, ".."), JE = require(path.join(root, "engine.js"));
const d0 = JE.dayOf("2027-01-04"), D = (k) => JE.isoOf(d0 + k);
// Buku Silap: miss -> +1 day; right -> +3, +7, out; early right changes nothing; a new miss starts again
const b = { items: {}, out: 0 }, k = "t4-b01-k1#0";
assert.equal(JE.silapMark(b, k, true, D(0)), null);
assert.equal(JE.silapMark(b, k, false, D(0)), "in"); assert.equal(b.items[k].due, D(1));
assert.equal(JE.silapMark(b, k, true, D(0)), null); assert.deepEqual(JE.silapDue(b, D(0)), []);
assert.deepEqual(JE.silapDue(b, D(1)), [k]);
assert.equal(JE.silapMark(b, k, true, D(1)), "up"); assert.equal(b.items[k].due, D(4));
assert.equal(JE.silapMark(b, k, false, D(4)), "in"); assert.equal(b.items[k].n, 2); assert.equal(b.items[k].due, D(5));
assert.equal(JE.silapMark(b, k, true, D(5)), "up"); assert.equal(JE.silapMark(b, k, true, D(8)), "up"); assert.equal(b.items[k].due, D(15));
assert.equal(JE.silapMark(b, k, true, D(15)), "out"); assert.deepEqual(b, { items: {}, out: 1 });
const seed = JE.silapSeed([{ date: D(3), miss: ["a", "x"] }, { date: D(0), miss: ["a"] }, { date: D(1) }], (q) => q !== "x");
assert.deepEqual(seed.items, { a: { s: 0, due: D(4), n: 2 } });
// the bank
const packs = fs.readdirSync(path.join(root, "content")).filter((f) => /^t\d-b\d+\.json$/.test(f)).sort().map((f) => JSON.parse(fs.readFileSync(path.join(root, "content", f), "utf8")));
let n = 0, longest = 0;
packs.forEach((p) => {
  p.cards.forEach((c) => {
    c.mcq.forEach((q, j) => { n++; assert.equal(new Set(q.o).size, 4, c.id + "#" + j); const l = q.o.map((x) => x.length); if (l[0] > Math.max(...l.slice(1))) longest++; });
    assert.equal(c.applyItems[0].marks, 10, c.id); assert.equal(c.applyItems[0].parts.reduce((a, x) => a + x.m, 0), 10, c.id);
    c.applyItems[0].parts.forEach((x) => assert(x.scheme.length >= x.m, c.id + " " + x.q));
  });
  const B = p.boss[0]; assert.equal(B.marks, 20); assert.equal(B.parts.reduce((a, x) => a + x.m, 0), 20, p.chapter.id);
  B.parts.forEach((x) => assert(x.scheme.length * 2 >= x.m, p.chapter.id + " " + x.q));
});
// the right option must not give itself away by its length (it was the longest in 43% of questions; chance is about 25%)
assert(longest / n <= 0.36, "right option is the longest in " + longest + " of " + n);
// picker: 40 different keys, evenly spread, none from the last paper while others are left
const sh = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
for (const form of [4, 5]) {
  const g = packs.filter((p) => p.chapter.form === form).map((p) => p.cards.flatMap((c) => c.mcq.map((_, j) => c.id + "#" + j)));
  const p1 = JE.pickSpread(g, 40, [], sh), p2 = JE.pickSpread(g, 40, p1, sh);
  assert.equal(new Set(p1).size, 40); assert.equal(new Set(p2).size, 40); assert.equal(p2.filter((x) => p1.includes(x)).length, 0);
  g.forEach((ks) => assert.equal(p1.filter((x) => ks.includes(x)).length, 4));
}
assert.equal(JE.pickSpread([["a"], ["b"]], 5, ["a"], sh).length, 2);
console.log("uji OK:", n, "questions, right option longest in", longest, "(" + Math.round((longest / n) * 100) + "%)");
