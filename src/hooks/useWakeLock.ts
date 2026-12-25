import { useEffect } from "react";

// Stops the phone from dimming and locking while two people talk about a card
export function useWakeLock(on: boolean) {
  useEffect(() => {
    if (!on || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | undefined;
    let stopped = false;
    const keep = async () => {
      if (document.hidden) return;
      try {
        const next = await navigator.wakeLock.request("screen");
        if (stopped) next.release();
        else lock = next;
      } catch { /* refused, for example on low battery */ }
    };
    keep();
    // The browser drops the lock whenever the player switches to another app
    document.addEventListener("visibilitychange", keep);
    return () => {
      stopped = true;
      document.removeEventListener("visibilitychange", keep);
      lock?.release();
    };
  }, [on]);
}
