// Run: node --test page-url.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { pageUrl } from "./src/lib/pageUrl.ts";

test("visitor statistics never get the room code or the chat key", () => {
  const play = "https://example.com/play";
  assert.equal(pageUrl(`${play}?room=ABCDE#secret`), play);
  assert.equal(pageUrl(`${play}#secret?x`), play);
  assert.equal(pageUrl(play), play);
});
