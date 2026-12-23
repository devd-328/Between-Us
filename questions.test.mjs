// Run: node --test questions.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { CARD_BY_ID, CHOOSE, END, QUESTIONS, drawCard, questionPool, scoreMove, shuffle, truthOrDarePool } from "./src/lib/questions.ts";

const levels = (pool) => [...new Set(pool.map(c => c.intensity))].sort();

test("no card is blank, repeated or missing a label", () => {
  const cards = [...CARD_BY_ID.values()];
  const texts = cards.map(c => c.text.trim().toLowerCase());
  assert.equal(new Set(texts).size, cards.length);
  assert(cards.every(c => c.text.trim() && c.displayCategory && c.id.length <= 100));
});

test("shuffle keeps every item, changes the order and leaves the input alone", () => {
  const input = Array.from({ length: 300 }, (_, i) => i);
  const out = shuffle(input);
  assert.notDeepEqual(out, input);
  assert.deepEqual(out.toSorted((a, b) => a - b), input);
  assert.equal(input[299], 299);
});

test("Mild, Spicy and Deep cover every question once", () => {
  assert.equal([1, 2, 3].reduce((n, l) => n + questionPool(l).length, 0), QUESTIONS.length);
  assert.equal(questionPool("random").length, QUESTIONS.length);
});

test("Truth or Dare rises in level, and online play has no in-person dares", () => {
  const rounds = (n) => Array(n).fill(CHOOSE);
  assert.deepEqual([1, 7, 15].map(n => levels(truthOrDarePool("dare", "random", rounds(n), false))), [[1], [2], [3]]);
  assert(truthOrDarePool("dare", 2, rounds(1), false).some(c => c.category === "together"));
  assert(truthOrDarePool("dare", 2, rounds(1), true).every(c => c.category === "dare"));
  assert(truthOrDarePool("truth", 3, rounds(1), false).every(c => c.category === "truth" && c.intensity === 3));
});

test("a room change scores the right way", () => {
  const at = (player, ...history) => ({ history, histPos: history.length - 1, player });
  assert.equal(scoreMove(at(1, "a"), at(2, "a", "b")), "done");
  assert.equal(scoreMove(at(1, "a"), at(1, "a", "b")), "passed");
  assert.equal(scoreMove(at(1, CHOOSE), at(1, CHOOSE, "a")), null);
  assert.equal(scoreMove(at(1, "a"), at(2, "a")), null); // handing over the turn
  assert.equal(scoreMove(at(1, "a"), at(1, "a", END)), null);
  assert.equal(scoreMove(at(1, "a", END), { ...at(1, "a", END), histPos: 0 }), null); // keep playing
  assert.equal(scoreMove(at(2, "a", "b", END), at(1, "c")), "restart");
});

test("drawing prefers unseen cards, then skipped ones", () => {
  const pool = questionPool(2);
  const all = pool.map(c => c.id);
  assert.equal(drawCard(pool, all.slice(1), []), all[0]);
  assert.equal(drawCard(pool, all, [all[5]]), all[5]);
  assert(all.includes(drawCard(pool, all, [])));
});
