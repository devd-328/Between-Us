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
