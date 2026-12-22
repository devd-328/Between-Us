// Run: node --test questions.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { INTENSITY_LEVELS, cleanQuestions, shuffle } from "./src/lib/questions.ts";

const q = (id, text) => ({ id, text, category: "deep", intensity: 4 });

test("blank and repeated questions are dropped, keeping the first copy", () => {
  const kept = cleanQuestions([q("a", "Why?"), q("b", " "), q("c", "why? "), q("d", "How?")]);
  assert.deepEqual(kept.map(x => x.id), ["a", "d"]);
});

test("shuffle keeps every item, changes the order and leaves the input alone", () => {
  const input = Array.from({ length: 300 }, (_, i) => i);
  const out = shuffle(input);
  assert.notDeepEqual(out, input);
  assert.deepEqual(out.toSorted((a, b) => a - b), input);
  assert.equal(input[299], 299);
});

test("Mild, Spicy and Deep cover each stored level once", () => {
  assert.deepEqual([1, 2, 3].flatMap(k => INTENSITY_LEVELS[k]), INTENSITY_LEVELS.random);
});
