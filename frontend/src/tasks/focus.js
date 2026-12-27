// The focus game for studying: notes and phones pop up on a grid. Click the notes, leave the phones alone.
// The game moves in ticks of 0.1 seconds. These functions only work out the next state, so they are easy to test.

export const FOCUS_SECONDS = 15;
export const CELLS = 12;
const SPAWN_EVERY = 6; // ticks between two new things on the grid
const LIFE = 12; // ticks a thing stays before it disappears
const NOTE_CHANCE = 0.7;

export function newFocusGame() {
  return { tick: 0, items: [], nextId: 1, shown: 0, caught: 0, distracted: 0 };
}

export function isFocusOver(game) {
  return game.tick >= FOCUS_SECONDS * 10;
}

/** One tick: old things disappear, and sometimes a new note or phone pops up in a free cell. */
export function stepFocus(game, random = Math.random) {
  if (isFocusOver(game)) return game;
  const tick = game.tick + 1;
  let items = game.items.filter((item) => tick - item.born < LIFE);
  let { nextId, shown } = game;

  if (tick % SPAWN_EVERY === 0) {
    const free = [...Array(CELLS).keys()].filter((cell) => !items.some((item) => item.cell === cell));
    if (free.length > 0) {
      const kind = random() < NOTE_CHANCE ? "note" : "phone";
      items = [...items, { id: nextId, cell: free[Math.floor(random() * free.length)], kind, born: tick }];
      nextId += 1;
      if (kind === "note") shown += 1;
    }
  }
  return { ...game, tick, items, nextId, shown };
}

/** The player clicked a thing: a note counts as studied, a phone as a distraction. */
export function hitFocus(game, id) {
  const item = game.items.find((i) => i.id === id);
  if (!item || isFocusOver(game)) return game;
  return {
    ...game,
    items: game.items.filter((i) => i.id !== id),
    caught: game.caught + (item.kind === "note" ? 1 : 0),
    distracted: game.distracted + (item.kind === "phone" ? 1 : 0),
  };
}

/** From 0 to 1: notes caught out of notes shown, minus one for every phone touched. */
export function focusScore(game) {
  if (game.shown === 0) return 0;
  return Math.max(0, Math.min(1, (game.caught - game.distracted) / game.shown));
}
