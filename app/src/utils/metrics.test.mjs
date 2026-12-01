// Pure helpers from metrics.ts, loaded through Node's TypeScript type stripping.
import { test } from "node:test";
import assert from "node:assert/strict";
import { age, bmi, bmiClass } from "./metrics.ts";

test("age counts full years by the local calendar date", () => {
  // Local-time constructors: the result must not depend on the machine's timezone.
  assert.equal(age("1990-06-01", new Date(2026, 4, 31, 23, 30)), 35);
  assert.equal(age("1990-06-01", new Date(2026, 5, 1, 0, 30)), 36);
  assert.equal(age("1990-06-01", new Date(2026, 5, 2)), 36);
  assert.equal(age("1990-12-31", new Date(2026, 0, 1)), 35);
});

test("age accepts a timestamp-shaped birth date", () => {
  assert.equal(age("1990-06-01T00:00:00Z", new Date(2026, 4, 31)), 35);
});

test("bmi and its class", () => {
  assert.equal(Math.round(bmi(70, 175) * 10) / 10, 22.9);
  assert.equal(bmiClass(18.4), "under");
  assert.equal(bmiClass(24.9), "normal");
  assert.equal(bmiClass(29.9), "over");
  assert.equal(bmiClass(30), "obese");
});
