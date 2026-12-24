// Run: node --test chat-file.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { chatText } from "./src/lib/chatFile.ts";

test("the file has both names and every message in order, with who sent it", () => {
  const at = (minute) => ({ toDate: () => new Date(2026, 11, 25, 20, minute) });
  const text = chatText(["Ali", "سارہ"], [
    { senderName: "Ali", text: "Hi\nthere", timestamp: at(1) },
    { senderName: "سارہ", text: "😊 ہیلو", timestamp: at(2) },
  ]);
  const lines = text.split("\n");
  assert.equal(lines[0], "Between Us: chat between Ali and سارہ");
  assert.match(lines[3], /^\[.*2026.*\] Ali: Hi$/);
  assert.equal(lines[4], "there");
  assert.match(lines[5], /^\[.*2026.*\] سارہ: 😊 ہیلو$/);
});
