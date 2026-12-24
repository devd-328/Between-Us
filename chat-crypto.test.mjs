// Run: node --test chat-crypto.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { decrypt, encrypt, newSecret, roomCodeOf, secretIn } from "./src/lib/chatCrypto.ts";

const secret = newSecret();

test("the other player reads exactly what was written", async () => {
  for (const text of ["hi", "Hi\nthere", "😊 ہیلو", "€".repeat(2000)]) {
    const locked = await encrypt(secret, "m1", "Ali", text);
    assert(!locked.includes(text));
    assert.equal(await decrypt(secret, "m1", "Ali", locked), text);
  }
});

test("the same message never looks the same twice", async () => {
  assert.notEqual(await encrypt(secret, "m1", "Ali", "hi"), await encrypt(secret, "m1", "Ali", "hi"));
});

test("another secret, sender or place cannot open it, and neither can a changed or plain message", async () => {
  const locked = await encrypt(secret, "m1", "Ali", "hi");
  const changed = (locked[20] === "A" ? "B" : "A");
  assert.equal(await decrypt(newSecret(), "m1", "Ali", locked), null);
  assert.equal(await decrypt(secret, "m1", "Sara", locked), null);
  assert.equal(await decrypt(secret, "m2", "Ali", locked), null);
  assert.equal(await decrypt(secret, "m1", "Ali", locked.slice(0, 20) + changed + locked.slice(21)), null);
  assert.equal(await decrypt(secret, "m1", "Ali", "Just some text"), null);
});

test("an invite link gives back its secret, and a cut one gives nothing", async () => {
  const code = await roomCodeOf(secret);
  const link = `https://example.com/play?room=${code}#${secret}`;
  assert.match(code, /^[A-Z0-9]{5}$/);
  assert.equal(await roomCodeOf(secretIn(`Join me: ${link} now`)), code);
  assert.equal(secretIn(link.toUpperCase()), secret);
  for (const bad of ["", code, link.split("#")[0], link.slice(0, -1), `${link}a`]) assert.equal(secretIn(bad), undefined);
});
