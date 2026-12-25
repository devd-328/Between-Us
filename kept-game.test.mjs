// Run: node --test kept-game.test.mjs
import { test, beforeEach, mock } from "node:test";
import assert from "node:assert/strict";
import { forgetGame, keepGame, keptGame } from "./src/lib/keptGame.ts";

const DAY = 24 * 60 * 60 * 1000;
let store;
beforeEach(() => {
  store = new Map();
  globalThis.localStorage = {
    getItem: k => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
    removeItem: k => store.delete(k),
  };
  mock.timers.reset();
  mock.timers.enable({ apis: ["Date"], now: 1000 * DAY });
});

test("a game comes back within a week, and is removed after that", () => {
  keepGame({ p1: "Ali", secret: "abc" });
  mock.timers.tick(6 * DAY);
  assert.equal(keptGame().p1, "Ali");
  mock.timers.tick(DAY);
  assert.equal(keptGame(), null);
  assert.equal(store.size, 0);
});

test("leaving a game removes it at once", () => {
  keepGame({ secret: "abc" });
  forgetGame();
  assert.equal(store.size, 0);
  assert.equal(keptGame(), null);
});

test("damaged or blocked storage counts as no game", () => {
  store.set("bu_game", "{not json");
  assert.equal(keptGame(), null);
  assert.equal(store.size, 0);
  globalThis.localStorage = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); }, removeItem() { throw new Error("blocked"); } };
  keepGame({ p1: "Ali" });
  assert.equal(keptGame(), null);
});
