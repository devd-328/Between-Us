// Run: node --test install.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

const ANDROID = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/143.0.0.0 Mobile Safari/537.36";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 Version/26.0 Mobile/15E148 Safari/604.1";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15";
const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36";

function device(userAgent, { touch = 0, installed = false } = {}) {
  Object.defineProperty(globalThis, "navigator", { value: { userAgent, maxTouchPoints: touch }, configurable: true });
  globalThis.matchMedia = () => ({ matches: installed });
}
function offerInstall() {
  const event = new Event("beforeinstallprompt", { cancelable: true });
  event.asked = 0;
  event.prompt = async () => { event.asked++; };
  window.dispatchEvent(event);
  return event;
}

globalThis.window = new EventTarget();
const { askToInstall, installWay } = await import("./src/lib/install.ts");

test("Android asks once, and only after Chrome offers it", () => {
  device(ANDROID, { touch: 5 });
  assert.equal(installWay(), null);
  const event = offerInstall();
  assert.equal(event.defaultPrevented, true);
  assert.equal(installWay(), "prompt");
  askToInstall();
  assert.equal(event.asked, 1);
  assert.equal(installWay(), null);
});

test("installing from Chrome's own menu hides the button", () => {
  device(ANDROID, { touch: 5 });
  offerInstall();
  window.dispatchEvent(new Event("appinstalled"));
  assert.equal(installWay(), null);
});

test("iPhones and iPads get the steps, until the game is installed", () => {
  device(IPHONE, { touch: 5 });
  assert.equal(installWay(), "steps");
  device(MAC, { touch: 5 }); // an iPad
  assert.equal(installWay(), "steps");
  device(IPHONE, { touch: 5, installed: true });
  assert.equal(installWay(), null);
});

test("computers get no button, and Chrome keeps its own", () => {
  device(MAC);
  assert.equal(installWay(), null);
  device(WINDOWS);
  assert.equal(offerInstall().defaultPrevented, false);
  assert.equal(installWay(), null);
});
