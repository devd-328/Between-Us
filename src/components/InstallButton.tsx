"use client";

import { useState, useSyncExternalStore } from "react";
import { Download } from "lucide-react";
import Dialog from "@/components/Dialog";
import { askToInstall, installWay, onInstallChange } from "@/lib/install";

// Only shown on phones that can install the game
export default function InstallButton() {
  const way = useSyncExternalStore(onInstallChange, installWay, () => null);
  const [steps, setSteps] = useState(false);
  if (!way) return null;

  return (
    <>
      <button onClick={() => way === "prompt" ? askToInstall() : setSteps(true)}
        className="inline-flex items-center gap-2 rounded-full border border-card-border px-4 py-2 text-[0.9rem] text-text-muted hover:text-text-main hover:border-text-dim transition-colors">
        <Download size={16} aria-hidden /> Install app
      </button>
      {steps && <Dialog title="Put it on your home screen" text="In Safari, tap Share, scroll down and tap “Add to Home Screen”. If you can’t see Share, tap the ••• button first." onClose={() => setSteps(false)} />}
    </>
  );
}
