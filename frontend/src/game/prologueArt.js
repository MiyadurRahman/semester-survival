// Pixel pictures for the prologue (the story before the campus), drawn by us: one letter per pixel,
// "." see-through, "k" the dark outline, every other letter a colour from `colours`.

import { OUTLINE } from "./itemIcons.js";

/** A green Dhaka bus seen from the side, driving right, its windows lit at night. */
export const BUS = {
  colours: { k: OUTLINE, g: "#15803d", l: "#fde68a", w: "#bfdbfe", y: "#facc15", h: "#fef08a", d: "#111827", s: "#9ca3af" },
  rows: [
    "..kkkkkkkkkkkkkkkkkkkkkkkkkkk...",
    ".kggggggggggggggggggggggggggggk.",
    ".kglllgglllgglllgglllgglllggwwk.",
    ".kglllgglllgglllgglllgglllggwwk.",
    ".kglllgglllgglllgglllgglllggwwk.",
    ".kggggggggggggggggggggggggggggk.",
    ".kyyyyyyyyyyyyyyyyyyyyyyyyyyyyk.",
    ".kggggggggggggggggggggggggggghk.",
    ".kggggggggggggggggggggggggggggk.",
    ".kkkkdddkkkkkkkkkkkkkkdddkkkkkk.",
    "....kdsdk............kdsdk......",
    ".....kkk..............kkk.......",
  ],
};

/** Home: a village house with a tin roof and warm light in the windows, at sunset. */
export const HOUSE = {
  colours: { k: OUTLINE, m: "#64748b", w: "#fde68a", l: "#f59e0b", d: "#78350f", g: "#15803d" },
  rows: [
    "..........kkkk..........",
    "........kkmmmmkk........",
    "......kkmmmmmmmmkk......",
    "....kkmmmmmmmmmmmmkk....",
    "..kkmmmmmmmmmmmmmmmmkk..",
    ".kkkkkkkkkkkkkkkkkkkkkk.",
    "..kwwwwwwwwwwwwwwwwwwk..",
    "..kwwkkkkwwwwwwkkkkwwk..",
    "..kwwkllkwwwwwwkllkwwk..",
    "..kwwkllkwkkkkwkllkwwk..",
    "..kwwkkkkwkddkwkkkkwwk..",
    "..kwwwwwwwkddkwwwwwwwk..",
    "..kwwwwwwwkddkwwwwwwwk..",
    "..kwwwwwwwkddkwwwwwwwk..",
    "gggggggggggggggggggggggg",
    "gggggggggggggggggggggggg",
  ],
};
