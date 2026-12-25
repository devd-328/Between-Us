// Whether this phone can put the game on its home screen, and how.

// Chrome's own event, which TypeScript does not know
type InstallEvent = Event & { prompt: () => Promise<unknown> };

let offer: InstallEvent | null = null;
let onChange = () => {};

function setOffer(next: InstallEvent | null) {
  offer = next;
  onChange();
}

// Chrome sends the event once per page load, on whichever page that was
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", e => {
    if (!/Android/.test(navigator.userAgent)) return;
    e.preventDefault(); // no banner from Chrome on top of our button
    setOffer(e as InstallEvent);
  });
  window.addEventListener("appinstalled", () => setOffer(null));
}

export function onInstallChange(listener: () => void) {
  onChange = listener;
  return () => { onChange = () => {}; };
}

// "prompt": Android can ask. "steps": an iPhone or iPad, where only the player can do it. null: neither, or already installed.
export function installWay() {
  if (offer) return "prompt";
  // iPads say they are Macs, but no Mac has a touch screen
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  return apple && !matchMedia("(display-mode: standalone)").matches ? "steps" : null;
}

export function askToInstall() {
  offer?.prompt().catch(() => { /* already asked */ });
  setOffer(null); // each event works once. Chrome sends another if the player can be asked again
}
