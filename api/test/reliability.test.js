const test = require("node:test");
const assert = require("node:assert");
const { scoreModels } = require("../utils/reliability");

const model = (R2) => ({ performance_metrics: { R2 } });

test("a pillar's score is the share of its models that are reliable", () => {
  const scores = scoreModels({
    environment: [model(0.99), model(0.7), model(0.69), model(-3)],
    social: [model(0.9)],
    governance: [],
  });
  assert.deepStrictEqual([scores.environment, scores.social, scores.governance], [50, 100, 0]);
  assert.strictEqual(scores.overall, 45);
});

test("one absurd R² cannot push a score out of range", () => {
  const scores = scoreModels({ environment: [model(-6.8e22), model(0.9), model(undefined)] });
  assert.strictEqual(scores.environment, 33);
  assert.ok(scores.dataQuality >= 0 && scores.dataQuality <= 1);
  assert.ok(scores.overall >= 0 && scores.overall <= 100);
});
