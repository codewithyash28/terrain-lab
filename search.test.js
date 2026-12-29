const test = require("node:test"),
  assert = require("node:assert/strict"),
  search = require("./search");
test("detour beats the shortest geometric route", () =>
  assert.deepEqual(search([1, 9, 1, 1, 1, 1], 3, 0, 2).route, [0, 3, 4, 5, 2]));
test("edges never wrap", () =>
  assert.equal(search([0, 1, 1, 0], 2, 1, 2).cost, Infinity));
test("blocked and same endpoints", () => {
  assert.equal(search([0], 1, 0, 0).cost, Infinity);
  assert.equal(search([1], 1, 0, 0).cost, 0);
  assert.throws(() => search([1, -1], 2, 0, 1));
});
test("compare 200 maps against independent relaxation", () => {
  let seed = 7;
  for (let k = 0; k < 200; k++) {
    const a = Array.from(
      { length: 48 },
      () => (seed = (seed * 16807) % 2147483647) % 5,
    );
    a[0] = a[47] = 1;
    const d = a.map(() => Infinity);
    d[0] = 0;
    for (let t = 0; t < 48; t++)
      for (let i = 0; i < 48; i++)
        if (a[i])
          for (let j = 0; j < 48; j++)
            if (
              Math.abs((i % 8) - (j % 8)) + Math.abs((i >> 3) - (j >> 3)) ===
              1
            )
              d[i] = Math.min(d[i], d[j] + a[i]);
    for (const mode of [true, false]) {
      const r = search(a, 8, 0, 47, mode);
      assert.equal(r.cost, d[47]);
      if (r.route.length)
        assert.equal(
          r.route.slice(1).reduce((s, i) => s + a[i], 0),
          r.cost,
        );
    }
  }
});
