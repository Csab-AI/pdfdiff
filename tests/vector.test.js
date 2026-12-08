const test = require("node:test");
const assert = require("node:assert/strict");
const V = require("../vector.js");

const rect = (x, y, w, h) => [
  [x, y, x + w, y],
  [x + w, y, x + w, y + h],
  [x + w, y + h, x, y + h],
  [x, y + h, x, y],
];

test("identical geometry gives no regions", () => {
  const a = rect(100, 100, 200, 100);
  const r = V.compareGeometry(a, a.map((s) => s.slice()));
  assert.equal(r.regions.length, 0);
});

test("split and reversed segments count as unchanged", () => {
  const a = [[0, 0, 300, 0]];
  const b = [
    [300, 0, 150, 0],
    [150, 0, 0, 0],
  ];
  assert.equal(V.compareGeometry(a, b).regions.length, 0);
});

test("added and removed lines are reported separately", () => {
  const base = rect(100, 100, 200, 100);
  const a = base.concat([[400, 400, 500, 400]]);
  const b = base.concat([[100, 500, 100, 600]]);
  const r = V.compareGeometry(a, b);
  const kinds = r.regions.map((x) => x.kind).sort();
  assert.deepEqual(kinds, ["added", "removed"]);
  const add = r.regions.find((x) => x.kind === "added");
  assert.ok(Math.abs(add.addedLength - 100) < 2);
});

test("a wall moved by 10 pt is a move with the right shift", () => {
  const a = [[100, 100, 100, 300], [300, 100, 300, 300]];
  const b = [[100, 100, 100, 300], [310, 100, 310, 300]];
  const r = V.compareGeometry(a, b);
  assert.equal(r.regions.length, 1);
  assert.equal(r.regions[0].kind, "moved");
  assert.ok(Math.abs(r.regions[0].shift - 10) < 0.6, "shift " + r.regions[0].shift);
  assert.ok(Math.abs(V.toMillimetres(r.regions[0].shift, 100) - 352.8) < 25);
});

test("alignment transform is applied before comparing", () => {
  const a = rect(100, 100, 200, 100);
  const b = a.map((s) => [s[0] + 40, s[1] - 15, s[2] + 40, s[3] - 15]);
  const toA = (x, y) => ({ x: x - 40, y: y + 15 });
  assert.equal(V.compareGeometry(a, b, { toA }).regions.length, 0);
  assert.ok(V.compareGeometry(a, b).regions.length > 0);
});

test("excluded regions are ignored", () => {
  const a = [[10, 10, 90, 10]];
  const b = [];
  const r = V.compareGeometry(a, b, {
    regions: [{ x: 0, y: 0, w: 0.5, h: 0.5 }],
    width: 200,
    height: 200,
  });
  assert.equal(r.regions.length, 0);
});

test("operator list paths become viewport segments", () => {
  const OPS = { save: 1, restore: 2, transform: 3, constructPath: 4, moveTo: 5, lineTo: 6, rectangle: 7, closePath: 8, stroke: 9, endPath: 10, curveTo: 11, curveTo2: 12, curveTo3: 13 };
  const view = [1, 0, 0, -1, 0, 800];
  const ops = {
    fnArray: [OPS.save, OPS.transform, OPS.constructPath, OPS.stroke, OPS.restore, OPS.constructPath, OPS.endPath],
    argsArray: [null, [2, 0, 0, 2, 10, 10], [[OPS.moveTo, OPS.lineTo], [0, 0, 50, 0]], null, null, [[OPS.rectangle], [0, 0, 10, 10]], null],
  };
  const r = V.segmentsFromOperatorList(ops, OPS, view);
  assert.equal(r.segments.length, 1, "clip-only rectangle is ignored");
  assert.deepEqual(r.segments[0].map(Math.round), [10, 790, 110, 790]);
});
