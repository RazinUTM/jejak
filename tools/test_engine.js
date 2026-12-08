const JE = require(require("path").join(__dirname, "..", "engine.js"));
const assert = require("assert");
const d0 = JE.dayOf("2027-01-04"), D = (k) => JE.isoOf(d0 + k);
const card = {};
const xs = [];
xs.push(JE.attempt(card, 7, 12, D(0)).xp);  assert.equal(card.due, D(2));
xs.push(JE.attempt(card, 10, 12, D(2)).xp); assert.equal(card.stage, 2); assert.equal(card.due, D(9));
assert.equal(JE.status(card, D(9)), "amber"); xs.push(0);
assert.equal(JE.status(card, D(16)), "grey"); xs.push(0);
xs.push(JE.attempt(card, 8, 12, D(17)).xp); assert.equal(card.stage, 1); assert.equal(card.due, D(19));
assert.deepEqual(xs, [70, 130, 0, 0, 100]);
// green -> amber -> grey boundaries for stage 2 (grace 3.5 days)
assert.equal(JE.status({stage:2,due:D(9)}, D(8)), "green");
assert.equal(JE.status({stage:2,due:D(9)}, D(12)), "amber");
assert.equal(JE.status({stage:2,due:D(9)}, D(13)), "grey");
// early review: no XP, schedule unchanged
const c2 = {}; JE.attempt(c2, 12, 12, D(0)); const r = JE.attempt(c2, 12, 12, D(1)); assert.equal(r.xp, 0); assert.equal(c2.due, D(2));
// all passes: reviews on days 2, 9, 30, 75, 165
const c3 = {}; JE.attempt(c3, 12, 12, D(0)); const days=[]; let t=0;
for (let i=0;i<5;i++){ t = JE.dayOf(c3.due)-d0; days.push(t); JE.attempt(c3, 12, 12, D(t)); }
assert.deepEqual(days, [2, 9, 30, 75, 165]); assert.equal(c3.mastered, true); assert.equal(JE.status(c3, D(170)), "gold");
// levels
assert.equal(JE.levelOf(849).level, 1); assert.equal(JE.levelOf(850).level, 2); assert.equal(JE.levelOf(2050).level, 3);
assert.equal(JE.levelOf(43750).level, 15); assert.equal(JE.levelOf(7750).rank, "Pencatat");
assert.equal(JE.xpSusun(3,4), 20); assert.equal(JE.adjacentPairs([1,2,4,3]), 2);
console.log("engine OK", xs, days);
