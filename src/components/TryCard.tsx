"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import FlipCard from "@/components/FlipCard";
import { CARD_BY_ID, type Question } from "@/lib/questions";

const CARDS = ["truth-2-0", "deep-4-4", "dare-2-3", "hypothetical-3-4", "truth-3-4", "icebreakers-1-2"]
  .map(id => CARD_BY_ID.get(id)).filter((c): c is Question => !!c);

// A real card on the landing page, so visitors can feel the game before they start
export default function TryCard() {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = CARDS[idx % CARDS.length];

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
