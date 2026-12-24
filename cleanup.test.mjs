// Run (needs Java 21+). Uses a local emulator with a demo project, never the live database:
// npx firebase-tools@15 emulators:exec --only firestore --project demo-between-us "node --test cleanup.test.mjs"
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as sleep } from "node:timers/promises";
import { KEEP_DAYS, deleteOldRooms } from "./src/lib/cleanup.ts";

const emulator = process.env.FIRESTORE_EMULATOR_HOST;
assert(emulator, "Run this through the Firestore emulator, see the first lines of this file");
const api = `http://${emulator}`;
const project = "demo-cleanup"; // its own project, so the rules tests can run at the same time
const root = `projects/${project}/databases/(default)/documents`;
const headers = { Authorization: "Bearer owner", "Content-Type": "application/json" };
const KEEP = KEEP_DAYS * 24 * 60 * 60 * 1000;

const request = async (path, body) => {
  const res = await fetch(`${api}/v1/${path}`, { method: body ? "POST" : "GET", headers, body: body && JSON.stringify(body) });
  if (!res.ok && res.status !== 404) throw new Error(await res.text());
  return { ok: res.ok, ...await res.json() };
};
const write = (...paths) => request(`${root}:commit`, { writes: paths.map(p => ({ update: { name: `${root}/${p}`, fields: { text: { stringValue: "x" } } } })) });
const exists = async (path) => (await request(`${root}/${path}`)).ok;
const run = (now, dry) => deleteOldRooms({ api, project, token: "owner", now, dry });

beforeEach(() => fetch(`${api}/emulator/v1/${root}`, { method: "DELETE", headers }));

test("a room is kept for 30 days, then deleted with its chat", async () => {
  await write("rooms/AAAAA", "rooms/AAAAA/messages/1", "rooms/AAAAA/messages/2", "feedback/1");
  assert.deepEqual(await run(Date.now() + KEEP - 60_000), { rooms: 0, messages: 0, failed: 0 });
  assert(await exists("rooms/AAAAA/messages/1"));
  assert.deepEqual(await run(Date.now() + KEEP + 60_000), { rooms: 1, messages: 2, failed: 0 });
  for (const path of ["rooms/AAAAA", "rooms/AAAAA/messages/1", "rooms/AAAAA/messages/2"]) assert(!await exists(path), path);
  assert(await exists("feedback/1"), "feedback is not part of the cleanup");
});

test("a dry run counts and deletes nothing", async () => {
  await write("rooms/AAAAA", "rooms/AAAAA/messages/1");
  assert.deepEqual(await run(Date.now() + KEEP + 60_000, true), { rooms: 1, messages: 1, failed: 0 });
  assert(await exists("rooms/AAAAA") && await exists("rooms/AAAAA/messages/1"));
});

test("a recent message keeps an old room, and other rooms are judged on their own", async () => {
  await write("rooms/AAAAA", "rooms/BBBBB", "rooms/AAAAA/messages/1");
  await sleep(1000);
  const between = Date.now();
  await sleep(1000);
  await write("rooms/AAAAA/messages/2");
  assert.deepEqual(await run(between + KEEP), { rooms: 1, messages: 0, failed: 0 });
  assert(await exists("rooms/AAAAA") && await exists("rooms/AAAAA/messages/1"));
  assert(!await exists("rooms/BBBBB"));
});

test("a chat without its room, and one longer than a batch and a page, are deleted", async () => {
  const messages = Array.from({ length: 620 }, (_, i) => `rooms/AAAAA/messages/${i}`);
  await write("rooms/AAAAA", ...messages.slice(0, 400));
  await write(...messages.slice(400), "rooms/GONE0/messages/1");
  assert.deepEqual(await run(Date.now() + KEEP + 60_000), { rooms: 2, messages: 621, failed: 0 });
  assert.deepEqual(await run(Date.now() + KEEP + 60_000), { rooms: 0, messages: 0, failed: 0 });
});
