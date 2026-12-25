// The open game, kept on this device so that closing the tab does not lose it. It holds the names and what
// opens the chat, so it goes as soon as the player leaves the game, and is not used after a week.
const KEY = "bu_game";
const WEEK = 7 * 24 * 60 * 60 * 1000;

export function keepGame(game: object) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...game, keptAt: Date.now() })); } catch { /* private window */ }
}

export function forgetGame() {
  try { localStorage.removeItem(KEY); } catch { /* private window */ }
}

export function keptGame() {
  try {
    const game = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (game && Date.now() - game.keptAt < WEEK) return game;
  } catch { /* private window, or damaged */ }
  forgetGame();
  return null;
}
