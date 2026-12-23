"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import type { Question } from "@/lib/questions";

// Shown on the face-down card, so there is something to wonder about before the reveal
const TEASERS: Record<string, string> = {
  FUN: "Something light. Probably.",
  "WHAT IF": "Just imagine…",
  DEEP: "This one goes deeper.",
  US: "This one is about love.",
  "LATE NIGHT": "Best asked quietly.",
  TRUTH: "No hiding now.",
  DARE: "No backing out now.",
};

// Truths and dares have 3 levels, questions have 5
export const heatOf = (card: Question) =>
  `var(--heat-${["TRUTH", "DARE"].includes(card.displayCategory ?? "") ? card.intensity * 2 - 1 : card.intensity})`;

interface FlipCardProps {
  question: Question;
  isFlipped: boolean;
  onFlip: () => void;
  disabled?: boolean;
}

export default function FlipCard({ question, isFlipped, onFlip, disabled = false }: FlipCardProps) {
  const label = question.displayCategory ?? "";
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 30 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 30 });

  const flip = () => { if (!disabled) onFlip(); };

  return (
    <div
      className="card-scene"
      style={{ "--heat": heatOf(question) } as React.CSSProperties}
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
    >
      {/* The rest of the deck */}
      <div className="card-under rotate-[2.5deg] translate-x-1 translate-y-2" />
      <div className="card-under rotate-[-2deg] -translate-x-1 translate-y-1" />

      {/* Dealt from below, then tilts with the mouse */}
      <motion.div
        className="h-full"
        initial={{ y: 140, rotate: 9, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 170, damping: 21 }}
        style={{ rotateX, rotateY, transformPerspective: 1400 }}
      >
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled}
          aria-label={isFlipped ? `${label}: ${question.text}` : `Reveal the ${label.toLowerCase()} card`}
          className={`card-inner ${isFlipped ? "is-flipped" : ""} ${disabled ? "" : "cursor-pointer"}`}
          onClick={flip}
          onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } }}
        >
          {/* Face down */}
          <div className="card-face card-pattern items-center justify-center gap-6 text-center">
            <span className="font-serif text-[clamp(1.4rem,7.5vw,1.9rem)] font-light tracking-[0.15em] uppercase heat-text">Between Us</span>
            <span className="font-serif italic text-[1.2rem] text-text-muted">{TEASERS[label]}</span>
            <span className="text-[0.85rem] text-text-dim">{disabled ? "Waiting for the reveal…" : "Tap to reveal"}</span>
          </div>

          {/* Question */}
          <div className="card-face card-back" aria-hidden>
            <span className="text-[0.85rem] tracking-[0.16em] font-medium heat-text">{label}</span>
            <p className="flex-1 flex items-center font-serif text-[clamp(1.45rem,6.4vw,1.95rem)] leading-[1.35] text-text-main text-balance">
              {question.text}
            </p>
            <span className="text-center text-[0.8rem]">{"🌶️".repeat(question.intensity)}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
