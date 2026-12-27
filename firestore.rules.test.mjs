// Run (needs Java 21+). Uses a local emulator with a demo project, never the live database:
// npx firebase-tools@15 emulators:exec --only firestore --project demo-between-us "node --test firestore.rules.test.mjs"
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import {
  getFirestore, connectFirestoreEmulator, setLogLevel, doc, collection, getDoc, getDocs, setDoc, updateDoc,
  deleteDoc, addDoc, onSnapshot, query, orderBy, serverTimestamp, writeBatch, increment,
} from "firebase/firestore";
import { encrypt } from "./src/lib/chatCrypto.ts";

const emulator = process.env.FIRESTORE_EMULATOR_HOST;
assert(emulator, "Run this through the Firestore emulator, see the first lines of this file");
const project = "demo-between-us";
const app = initializeApp({ projectId: project, apiKey: "demo" });
const db = getFirestore(app);
const [host, port] = emulator.split(":");
connectFirestoreEmulator(db, host, Number(port));
setLogLevel("silent");

const denied = (p) => assert.rejects(p, { code: "permission-denied" });
const room = (extra = {}) => ({
  p1: "Ana", p2: "", history: ["q1"], histPos: 0, flipped: false, player: 1, intensityPref: "random", ...extra,
});
const ref = (code) => doc(db, "rooms", code);
const now = new Date();
const month = `${now.getUTCFullYear()}-${now.getUTCMonth() + 1}`;
const games = doc(db, "limits", `games-${month}-${now.getUTCDate()}`);
const calls = doc(db, "limits", `calls-${month}`);
const one = { count: increment(1) };
const create = (code, data = room()) => {
  const batch = writeBatch(db);
  batch.set(games, { ...one, room: code }, { merge: true });
  batch.set(ref(code), data);
  return batch.commit();
};
const setCount = async (target, count) => { // as the owner, see before()
  const r = await fetch(`http://${emulator}/v1/${target.path.replace("limits", `projects/${project}/databases/(default)/documents/limits`)}?updateMask.fieldPaths=count`, {
    method: "PATCH", headers: { Authorization: "Bearer owner" }, body: JSON.stringify({ fields: { count: { integerValue: String(count) } } }),
  });
  assert(r.ok, await r.text());
};
const locked = (text) => encrypt("secret", "id", "Ana", text);
const hi = await locked("hi");
const msg = (extra = {}) => ({ text: hi, senderName: "Ana", timestamp: serverTimestamp(), ...extra });
const say = (code, extra) => addDoc(collection(db, "rooms", code, "messages"), msg(extra));
const open = async (code, joined = true) => {
  await create(code);
  if (joined) await updateDoc(ref(code), { p2: "Ben" });
};
const first = (target) => new Promise((ok, fail) => { const stop = onSnapshot(target, (s) => { ok(s); queueMicrotask(() => stop()); }, fail); });

before(async () => {
  // "owner" skips the rules, in the emulator only.
  const r = await fetch(`http://${emulator}/v1/projects/${project}/databases/(default)/documents/questions?documentId=q1`, {
    method: "POST", headers: { Authorization: "Bearer owner" },
    body: JSON.stringify({ fields: { text: { stringValue: "Hello?" } } }),
  });
  assert(r.ok, await r.text());
});
after(() => deleteApp(app));

test("questions are read-only", async () => {
  assert.equal((await getDocs(collection(db, "questions"))).size, 1);
  await denied(addDoc(collection(db, "questions"), { text: "spam" }));
  await denied(updateDoc(doc(db, "questions", "q1"), { text: "changed" }));
  await denied(deleteDoc(doc(db, "questions", "q1")));
});

test("a whole online game works", async () => {
  assert.equal((await getDoc(ref("NOPE1"))).exists(), false);
  await open("GAME1");
  assert.equal((await first(ref("GAME1"))).data().p2, "Ben");
  await updateDoc(ref("GAME1"), { flipped: true });
  await updateDoc(ref("GAME1"), { history: ["q1", "q2"], histPos: 1, player: 2, flipped: false }); // next
  await updateDoc(ref("GAME1"), { history: ["q1", "q2", "q3"], histPos: 2, flipped: false }); // skip
  await updateDoc(ref("GAME1"), { histPos: 1, player: 1, flipped: false }); // previous
  await updateDoc(ref("GAME1"), { player: 2 });
  await updateDoc(ref("GAME1"), { v1: true });
  await updateDoc(ref("GAME1"), { v2: false });
  await updateDoc(ref("GAME1"), { p2: "Ben" }); // same player rejoins
});

test("every intensity can start a room", () =>
  Promise.all([1, 2, 3, "random"].map((intensityPref, i) => create(`LEVE${i}`, room({ intensityPref })))));

test("chat works between the two players", async () => {
  await open("CHAT1");
  await say("CHAT1");
  await say("CHAT1", { senderName: "Ben" });
  assert.equal((await first(query(collection(db, "rooms", "CHAT1", "messages"), orderBy("timestamp", "asc")))).size, 2);
});

test("rooms cannot be listed, deleted or taken over", async () => {
  await open("SAFE1");
  await denied(getDocs(collection(db, "rooms")));
  await denied(deleteDoc(ref("SAFE1")));
  await denied(create("SAFE1", room({ p1: "Eve" })));
  await denied(updateDoc(ref("SAFE1"), { p1: "Eve" }));
  await denied(updateDoc(ref("SAFE1"), { p2: "Eve" }));
  await denied(updateDoc(ref("SAFE1"), { intensityPref: 1 }));
});

test("bad room data is rejected", async () => {
  await open("DATA1");
  const bad = [
    { junk: 1 }, { p1: "" }, { p1: "x".repeat(41) }, { p2: "Ben" }, { history: [] }, { history: "q1" }, { histPos: 5 },
    { histPos: -1 }, { history: [1] }, { history: Array(1001).fill("q1") }, { player: 3 }, { flipped: "yes" },
    { intensityPref: 9 }, { v1: "yes" },
  ];
  await Promise.all(bad.map((b, i) => denied(create(`BAD${String(i).padStart(2, "0")}`, room(b)))));
  await denied(create("lower"));
  await denied(create("TOOLONG"));
  await denied(updateDoc(ref("DATA1"), { junk: 1 }));
  await denied(updateDoc(ref("DATA1"), { histPos: 7 }));
});

test("bad chat messages are rejected", async () => {
  await open("CHAT2");
  await Promise.all([
    { senderName: "Eve" }, { text: "" }, { text: "Plain text that anyone with the database could read" }, { text: "hi" }, { text: "A".repeat(8041) }, { text: 5 }, { timestamp: new Date(0) }, { junk: 1 },
  ].map((b) => denied(say("CHAT2", b))));
  await denied(say("NOPE2"));
  const sent = await say("CHAT2", { text: await locked("€".repeat(2000)) }); // the longest a message can get
  await denied(updateDoc(sent, { text: hi }));
});

test("a player can delete the whole chat and leave a note in one go", async () => {
  await open("CHAT3");
  const sent = [await say("CHAT3"), await say("CHAT3")];
  const batch = writeBatch(db);
  sent.forEach((m) => batch.delete(m));
  const note = await locked("Deleted the chat.");
  batch.set(doc(collection(db, "rooms", "CHAT3", "messages")), msg({ text: note }));
  await batch.commit();
  const left = await getDocs(collection(db, "rooms", "CHAT3", "messages"));
  assert.deepEqual(left.docs.map((d) => d.data().text), [note]);
  await denied(deleteDoc(ref("CHAT3")));
});

test("feedback can be sent, but not read or changed", async () => {
  const feedback = collection(db, "feedback");
  const good = { kind: "idea", message: "More cards", contact: "", timestamp: serverTimestamp() };
  const sent = await addDoc(feedback, good);
  await addDoc(feedback, { ...good, kind: "problem", message: "x".repeat(2000), contact: "x".repeat(200) });
  await Promise.all([
    { kind: "spam" }, { message: "" }, { message: "x".repeat(2001) }, { message: 5 }, { contact: "x".repeat(201) },
    { contact: 5 }, { timestamp: new Date(0) }, { junk: 1 },
  ].map((b) => denied(addDoc(feedback, { ...good, ...b }))));
  await denied(getDoc(sent));
  await denied(getDocs(feedback));
  await denied(updateDoc(sent, { message: "edited" }));
  await denied(deleteDoc(sent));
});

test("online games stop at the daily limit", async () => {
  await denied(setDoc(ref("FREE1"), room())); // not counted
  await create("FREE2");
  await denied(setDoc(ref("FREE3"), room())); // counted for another room
  await denied(setDoc(games, { ...one, room: "FREE4", junk: 1 }, { merge: true }));
  await denied(setDoc(games, one, { merge: true }).then(() => setDoc(games, { count: 1, room: "FREE4" })));
  await setCount(games, 249);
  await create("LAST1");
  await denied(create("LATE1"));
  assert.equal((await getDoc(ref("LATE1"))).exists(), false);
  await updateDoc(ref("LAST1"), { p2: "Ben" }); // games that are open go on
  await setCount(games, 0);
});

test("voice calls stop at the monthly limit", async () => {
  await setDoc(calls, one, { merge: true });
  await denied(setDoc(calls, { count: increment(2) }, { merge: true }));
  await denied(setDoc(calls, { count: 0 }));
  await denied(deleteDoc(calls));
  await denied(getDoc(calls));
  await denied(setDoc(doc(db, "limits", "calls-2020-1"), one, { merge: true }));
  await setCount(calls, 659);
  await setDoc(calls, one, { merge: true });
  await denied(setDoc(calls, one, { merge: true }));
  await setCount(calls, 0);
});

test("other collections are closed", async () => {
  await denied(getDocs(collection(db, "anything")));
  await denied(addDoc(collection(db, "anything"), { a: 1 }));
});
