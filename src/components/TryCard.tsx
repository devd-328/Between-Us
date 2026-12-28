"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import FlipCard from "@/components/FlipCard";
import { CARD_BY_ID, type Question } from "@/lib/questions";

const LANDING = ["truth-2-0", "deep-4-4", "dare-2-3", "hypothetical-3-4", "truth-3-4", "icebreakers-1-2"];

// Real cards on a page, so visitors can feel the game before they start
export default function TryCard({ ids = LANDING }: { ids?: string[] }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const cards = ids.map(id => CARD_BY_ID.get(id)).filter((c): c is Question => !!c);
  const card = cards[idx % cards.length];

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full max-w-[20rem] flex flex-col items-center">
        <FlipCard key={idx} question={card} isFlipped={flipped} onFlip={() => setFlipped(f => !f)} />
        <button onClick={() => { setIdx(i => i + 1); setFlipped(false); }}
          className="mt-7 px-4 py-2 text-[0.9rem] text-text-muted hover:text-text-main underline underline-offset-4 transition-colors">
          Deal another card
        </button>
      </div>
    </MotionConfig>
  );
}
