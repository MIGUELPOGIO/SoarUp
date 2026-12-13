import { test } from "node:test";
import assert from "node:assert/strict";
import { nutrition, seed, plan, session, move, sports } from "./app/engine.ts";
test("energy equations and day adjustments", () => {
  const a = nutrition(seed, "Training");
  assert.equal(a.bmr, 1708);
  assert.equal(nutrition({ ...seed, fat: 20 }, "Rest").bmr, 1614);
  assert.ok(nutrition(seed, "Competition").kcal > a.kcal);
  assert.ok(nutrition(seed, "Rest").kcal < a.kcal);
  assert.ok(nutrition(seed, "Training", 400).t > a.t);
});
test("moves preserve volume and recovery", () => {
  for (const sport in sports)
    for (let days = 1; days <= 7; days++) {
      const w = plan({ ...seed, days, sport });
      assert.equal(w.filter((x) => x !== 4).length, days);
      for (let a = 0; a < 7; a++)
        for (let b = 0; b < 7; b++) {
          const next = move(w, a, b);
          assert.equal(next[b], w[a]);
          assert.deepEqual([...next].sort(), [...w].sort());
          assert.ok(next.every((x, i) => x === 4 || next[(i + 1) % 7] !== x));
        }
    }
});
test("lower readiness reduces work", () => {
  const light = session(seed, 0, true);
  assert.ok(light.length < session(seed, 0, false).length);
  assert.ok(light.every((x) => !x.kg && x.sets === 1));
});
