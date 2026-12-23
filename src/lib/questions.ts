import deck from "./deck.json" with { type: "json" };

export interface Question {
  id: string;
  text: string;
  category: string;
  displayCategory?: string;
  intensity: number;
}

// Mild, Spicy and Deep → the 1-5 levels on questions
export const INTENSITY_LEVELS = {
  1: [1, 2],
  2: [3],
  3: [4, 5],
} satisfies Record<1 | 2 | 3, number[]>;

export type Level = keyof typeof INTENSITY_LEVELS | "random";

const LABELS: Record<string, string> = {
  icebreakers: "FUN",
  funny: "FUN",
  hypothetical: "WHAT IF",
  deep: "DEEP",
  relationship: "US",
  "late-night": "LATE NIGHT",
  truth: "TRUTH",
  dare: "DARE",
  together: "DARE", // dares that need both players in the same place
};

// Ids are positions in deck.json and online rooms store them, so only add new texts at the end of a list.
const CARDS: Question[] = deck.flatMap(({ category, intensity, texts }) =>
  texts.map((text, i) => ({ id: `${category}-${intensity}-${i}`, text, category, intensity, displayCategory: LABELS[category] })));

export const CARD_BY_ID = new Map(CARDS.map(c => [c.id, c]));

const isTruthOrDare = (c: Question) => ["truth", "dare", "together"].includes(c.category);
export const QUESTIONS = CARDS.filter(c => !isTruthOrDare(c));

// In Truth or Dare, this takes the place of a card id while a player is choosing.
// A game whose history starts with it is Truth or Dare, so online rooms need no extra field.
export const CHOOSE = "choose";

// Takes the place of a card id once a player ends the game, so both devices show the summary
export const END = "end";

type Turn = { history: string[]; histPos: number; player: 1 | 2 };

// What a change to an online room means for the score of the player whose turn it was
export const scoreMove = (prev: Turn, next: Turn): "done" | "passed" | "restart" | null => {
  if (prev.histPos > 0 && next.histPos === 0 && next.history.length === 1) return "restart";
  if (next.histPos <= prev.histPos || next.history[next.histPos] === END) return null;
  if (next.player !== prev.player) return "done";
  return prev.history[prev.histPos] === CHOOSE ? null : "passed";
};

export const questionPool = (level: Level) =>
  QUESTIONS.filter(q => level === "random" || INTENSITY_LEVELS[level].includes(q.intensity));

// "random" means Rising here: the level goes up as the rounds go by
export const truthOrDarePool = (pick: "truth" | "dare", level: Level, history: string[], online: boolean) => {
  const round = history.filter(id => id === CHOOSE).length;
  const now = level === "random" ? (round <= 6 ? 1 : round <= 14 ? 2 : 3) : level;
  return CARDS.filter(c => c.intensity === now && (c.category === pick || (pick === "dare" && !online && c.category === "together")));
};

// A random card: unseen first, then skipped ones, then any
export const drawCard = (pool: Question[], history: string[], skipped: string[]): string => {
  const ids = pool.map(c => c.id);
  const unseen = ids.filter(id => !history.includes(id));
  const again = ids.filter(id => skipped.includes(id));
  const from = unseen.length ? unseen : again.length ? again : ids;
  return from[Math.floor(Math.random() * from.length)];
};

// Fisher-Yates, on a copy
export const shuffle = <T,>(items: T[]): T[] => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const DUMMY_QUESTIONS: Question[] = [
  { id: "q1", text: "What's the most beautiful thing you've seen recently?", category: "ICEBREAKER", intensity: 1 },
  { id: "q2", text: "What is a controversial opinion you have about food?", category: "FUN", intensity: 1 },
  { id: "q3", text: "What's a hobby you've always wanted to pick up but never did?", category: "CURIOSITY", intensity: 2 },
  { id: "q4", text: "When was the last time you felt truly understood?", category: "DEEP", intensity: 4 },
  { id: "q5", text: "What's a version of the future you've had to mourn?", category: "DEEP", intensity: 5 },
  { id: "q6", text: "If you could redo one day in your life, what would it be?", category: "REFLECTION", intensity: 4 },
  { id: "q7", text: "What part of yourself do you hide from the world?", category: "VULNERABLE", intensity: 5 },
  { id: "q8", text: "What's the best compliment you've ever received?", category: "MEMORY", intensity: 2 },
  { id: "q9", text: "If our friendship was a movie, what genre would it be?", category: "US", intensity: 2 },
  { id: "q10", text: "What do you think is my greatest strength?", category: "US", intensity: 3 },
];
