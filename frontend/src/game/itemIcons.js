// Pixel icons for the things the shop sells, drawn by us: 12 x 12 pixels, one letter per pixel.
// "." is see-through and "k" is the dark outline. Every other letter is a colour listed in `colours`.
// The keys match the item ids in Catalog.java. Shirts, pants and caps in many colours share one drawing each:
// "c" is then the item's own colour, and "d" a darker shade of it.
// React draws them as SVG (ItemIcon.jsx), and Phaser turns them into a texture for the item in the player's hand.

export const OUTLINE = "#2d1a0c";

const ICONS = {
  SINGARA: {
    colours: { y: "#e9a83b", o: "#c47a1e", d: "#a35f14" },
    rows: [
      "............",
      ".....kk.....",
      "....kyyk....",
      "....kyyk....",
      "...kyyyyk...",
      "...kyoyyk...",
      "..kyyyyoyk..",
      "..kyoyyyyk..",
      ".kyyyyyyoyk.",
      ".kyyyoyyyyk.",
      ".kddddddddk.",
      ".kkkkkkkkkk.",
    ],
  },
  BANANA: {
    colours: { y: "#facc15", d: "#ca8a04", b: "#5b3a1e" },
    rows: [
      "............",
      "..........b.",
      ".........bk.",
      "........kyk.",
      ".......kyyk.",
      "......kyyk..",
      "....kkyyyk..",
      "..kkyyyyk...",
      ".kyyyydk....",
      ".kdddkk.....",
      "..kkk.......",
      "............",
    ],
  },
  CHA: {
    colours: { w: "#f8fafc", g: "#cbd5e1", t: "#92400e", s: "#e2e8f0" },
    rows: [
      "...s..s.....",
      "....s..s....",
      "...s..s.....",
      "............",
      ".kkkkkkkk...",
      ".kttttttkkk.",
      ".kwwwwwwk.k.",
      ".kwwwwwwk.k.",
      ".kwwwwwwkkk.",
      "..kgwwgk....",
      "...kkkk.....",
      "............",
    ],
  },
  BISCUITS: {
    colours: { b: "#d89b4a", d: "#a66a2c" },
    rows: [
      "............",
      "...kkkkkk...",
      "..kbbbbbbk..",
      ".kbbdbbdbbk.",
      ".kbbbbbbbbk.",
      ".kbdbbbbdbk.",
      ".kbbbbdbbbk.",
      ".kbbdbbbbbk.",
      ".kbbbbbdbbk.",
      "..kbbbbbbk..",
      "...kkkkkk...",
      "............",
    ],
  },
  CHOCOLATE: {
    colours: { c: "#6b3a1e", l: "#8b5a2b", r: "#dc2626", w: "#fef3c7" },
    rows: [
      "............",
      ".kkkkkkkkkk.",
      ".kllkllkllk.",
      ".kcckcckcck.",
      ".kkkkkkkkkk.",
      ".kllkllkllk.",
      ".kcckcckcck.",
      ".kkkkkkkkkk.",
      ".krrrrrrrrk.",
      ".krwwrrwwrk.",
      ".krrrrrrrrk.",
      ".kkkkkkkkkk.",
    ],
  },
  ENERGY_DRINK: {
    colours: { b: "#2563eb", s: "#cbd5e1", y: "#facc15" },
    rows: [
      "....kkkk....",
      "...kssssk...",
      "...kbbbbk...",
      "...kbbybk...",
      "...kbyybk...",
      "...kyyyyk...",
      "...kbyybk...",
      "...kbybbk...",
      "...kbbbbk...",
      "...kssssk...",
      "....kkkk....",
      "............",
    ],
  },
  KHICHURI: {
    colours: { y: "#eab308", o: "#f97316", h: "#16a34a", g: "#cbd5e1", w: "#f1f5f9" },
    rows: [
      "............",
      "............",
      "....kkkk....",
      "..kkyyyykk..",
      ".kyyoyyyyyk.",
      ".kyyyyhyoyk.",
      "kgkkkkkkkkgk",
      "kwwwwwwwwwwk",
      ".kggwwwwggk.",
      "..kkkkkkkk..",
      "............",
      "............",
    ],
  },
  NOTEBOOK: {
    colours: { b: "#2563eb", w: "#f8fafc", s: "#94a3b8" },
    rows: [
      "............",
      "..kkkkkkkkk.",
      ".skbbbbbbbk.",
      "..kbwwwwwbk.",
      ".skbbbbbbbk.",
      "..kbbbbbbbk.",
      ".skbbbbbbbk.",
      "..kbbbbbbbk.",
      ".skbbbbbbbk.",
      "..kbbbbbbbk.",
      "..kkkkkkkkk.",
      "............",
    ],
  },
  HIGHLIGHTERS: {
    colours: { y: "#fde047", p: "#f472b6", g: "#4ade80" },
    rows: [
      "............",
      "..k...k...k.",
      ".kyk.kpk.kgk",
      ".kyk.kpk.kgk",
      ".kkk.kkk.kkk",
      ".kyk.kpk.kgk",
      ".kyk.kpk.kgk",
      ".kyk.kpk.kgk",
      ".kyk.kpk.kgk",
      ".kyk.kpk.kgk",
      ".kkk.kkk.kkk",
      "............",
    ],
  },
  GUIDE_BOOK: {
    colours: { r: "#b91c1c", p: "#fef3c7", y: "#fbbf24" },
    rows: [
      "............",
      ".kkkkkkkkkk.",
      ".krrrrrrrrk.",
      ".krryyyyrrk.",
      ".krrrrrrrrk.",
      ".krryyyrrrk.",
      ".krrrrrrrrk.",
      ".krrrrrrrrk.",
      ".krrrrrrrrk.",
      ".kpppppppkk.",
      ".kkkkkkkkk..",
      "............",
    ],
  },
  STUDY_LAMP: {
    colours: { g: "#16a34a", y: "#fde047", s: "#64748b" },
    rows: [
      "............",
      "...kkkk.....",
      "..kggggk....",
      ".kggggggk...",
      ".kkkkkkkk...",
      "..yyyks.....",
      ".....ks.....",
      "......ks....",
      ".......ks...",
      "......kss...",
      "...ksssssk..",
      "...kkkkkkk..",
    ],
  },
  CALCULATOR: {
    colours: { g: "#475569", s: "#a7f3d0", w: "#e2e8f0", o: "#f97316" },
    rows: [
      "............",
      "..kkkkkkkk..",
      "..kggggggk..",
      "..kgssssgk..",
      "..kggggggk..",
      "..kgwgwgwk..",
      "..kggggggk..",
      "..kgwgwgwk..",
      "..kggggggk..",
      "..kgwgwgok..",
      "..kggggggk..",
      "..kkkkkkkk..",
    ],
  },
  QUESTION_BANK: {
    colours: { w: "#f8fafc", l: "#94a3b8" },
    rows: [
      "............",
      "..kkkkkkk...",
      "..kwwwwwkk..",
      "..kwlllwwk..",
      "..kwwwwwwk..",
      "..kwllllwk..",
      "..kwwwwwwk..",
      "..kwlllwwk..",
      "..kwwwwwwk..",
      "..kwllllwk..",
      "..kkkkkkkk..",
      "............",
    ],
  },
  ORS: {
    colours: { o: "#fb923c", w: "#fff7ed", b: "#2563eb" },
    rows: [
      "............",
      "..kkkkkkkk..",
      "..kwwwwwwk..",
      "..kooooook..",
      "..kowwwwok..",
      "..kowbbwok..",
      "..kowbbwok..",
      "..kowwwwok..",
      "..kooooook..",
      "..kooooook..",
      "..kkkkkkkk..",
      "............",
    ],
  },
  PARACETAMOL: {
    colours: { s: "#cbd5e1", w: "#ffffff" },
    rows: [
      "............",
      "............",
      ".kkkkkkkkkk.",
      ".kssssssssk.",
      ".kswwswwswk.",
      ".kswwswwswk.",
      ".kssssssssk.",
      ".kswwswwswk.",
      ".kswwswwswk.",
      ".kssssssssk.",
      ".kkkkkkkkkk.",
      "............",
    ],
  },
  BALM: {
    colours: { r: "#dc2626", y: "#fde68a", o: "#f59e0b" },
    rows: [
      "............",
      "............",
      "............",
      "...kkkkkk...",
      "..krrrrrrk..",
      "..kkkkkkkk..",
      "..kyyyyyyk..",
      "..kyooooyk..",
      "..kyooooyk..",
      "..kyyyyyyk..",
      "...kkkkkk...",
      "............",
    ],
  },
  VITAMIN_C: {
    colours: { o: "#f97316", w: "#fff7ed" },
    rows: [
      "............",
      "....kkkk....",
      "....kwwk....",
      "...kkkkkk...",
      "..kooooook..",
      "..kowwwwok..",
      "..kowoowok..",
      "..kowwwwok..",
      "..kooooook..",
      "..kooooook..",
      "..kkkkkkkk..",
      "............",
    ],
  },
  MULTIVITAMIN: {
    colours: { w: "#f1f5f9", b: "#3b82f6", r: "#ef4444" },
    rows: [
      "............",
      "...kkkkkk...",
      "...krrrrk...",
      "..kkkkkkkk..",
      "..kwwwwwwk..",
      "..kbbbbbbk..",
      "..kbwbbwbk..",
      "..kbbbbbbk..",
      "..kwwwwwwk..",
      "..kwwwwwwk..",
      "..kkkkkkkk..",
      "............",
    ],
  },
  HEADPHONES: {
    colours: { d: "#1f2937", r: "#ef4444" },
    rows: [
      "............",
      "...kkkkkk...",
      "..kddddddk..",
      ".kdk....kdk.",
      ".kdk....kdk.",
      ".kk......kk.",
      "krrk....krrk",
      "krrk....krrk",
      "krrk....krrk",
      ".kk......kk.",
      "............",
      "............",
    ],
  },
  DESK_FAN: {
    colours: { s: "#94a3b8", b: "#60a5fa", d: "#475569" },
    rows: [
      "...kkkkkk...",
      "..kssssssk..",
      ".ksbbssbbsk.",
      ".ksbbbbbbsk.",
      ".kssbddbssk.",
      ".ksbbbbbbsk.",
      ".ksbbssbbsk.",
      "..kssssssk..",
      "...kkddkk...",
      "....kddk....",
      "...kddddk...",
      "...kkkkkk...",
    ],
  },
  SHIRT: {
    colours: { c: "#e11d48" },
    rows: [
      "............",
      "..kkk..kkk..",
      "..kcckkcck..",
      ".kcccccccck.",
      "kcccccccccck",
      "kcckcccckcck",
      "kkkkcccckkkk",
      "...kcccck...",
      "...kcccck...",
      "...kcccck...",
      "...kkkkkk...",
      "............",
    ],
  },
  PANTS: {
    colours: { c: "#1e3a8a", d: "#172554" },
    rows: [
      "............",
      ".kkkkkkkkkkk",
      ".kdddddddddk",
      ".kccccccccck",
      ".kccccccccck",
      ".kcccckcccck",
      ".kccck.kccck",
      ".kccck.kccck",
      ".kccck.kccck",
      ".kccck.kccck",
      ".kkkkk.kkkkk",
      "............",
    ],
  },
  CAP: {
    colours: { c: "#dc2626", d: "#991b1b", w: "#f8fafc" },
    rows: [
      "............",
      "............",
      "............",
      "....kkkk....",
      "...kcwcck...",
      "..kcccccck..",
      "..kcccccck..",
      "..kddddddddk",
      "..kkkkkkkkkk",
      "............",
      "............",
      "............",
    ],
  },
  BUCKET_HAT: {
    colours: { c: "#65a30d", d: "#3f6212" },
    rows: [
      "............",
      "............",
      "............",
      "....kkkk....",
      "...kcccck...",
      "...kcccck...",
      "..kddddddk..",
      ".kddddddddk.",
      ".kkkkkkkkkk.",
      "............",
      "............",
      "............",
    ],
  },
  GLASSES: {
    colours: { g: "#bae6fd" },
    rows: [
      "............",
      "............",
      "............",
      "............",
      ".kkkk..kkkk.",
      "kkggkkkkggkk",
      ".kggk..kggk.",
      ".kkkk..kkkk.",
      "............",
      "............",
      "............",
      "............",
    ],
  },
  SUNGLASSES: {
    colours: { d: "#111827", w: "#e5e7eb" },
    rows: [
      "............",
      "............",
      "............",
      "............",
      ".kkkk..kkkk.",
      "kkwdkkkkwdkk",
      ".kddk..kddk.",
      "..kk....kk..",
      "............",
      "............",
      "............",
      "............",
    ],
  },
  GAMCHHA: {
    colours: { c: "#dc2626", w: "#f8fafc" },
    rows: [
      "............",
      "............",
      "..kkkkkkkk..",
      "..kcwcwcwk..",
      "..kwcwcwck..",
      "..kcwcwcwk..",
      "..kwcwcwck..",
      "..kcwcwcwk..",
      "..kkkkkkkk..",
      "...k.k.k.k..",
      "............",
      "............",
    ],
  },
  SCARF: {
    colours: { c: "#7c3aed", d: "#5b21b6" },
    rows: [
      "............",
      "............",
      ".kkkkkkkkkk.",
      ".kccddccddk.",
      ".kccddccddk.",
      ".kkkkkkcddk.",
      "......kcdk..",
      "......kcdk..",
      "......kcdk..",
      "......kkkk..",
      "......k.k...",
      "............",
    ],
  },
  BACKPACK: {
    colours: { c: "#b45309", d: "#78350f" },
    rows: [
      "............",
      "....kkkk....",
      "....k..k....",
      "..kkkkkkkk..",
      ".kcccccccck.",
      ".kcccccccck.",
      ".kkkkkkkkkk.",
      ".kcckkkkcck.",
      ".kcckddkcck.",
      ".kcckkkkcck.",
      ".kcccccccck.",
      ".kkkkkkkkkk.",
    ],
  },
  // For anything new in the shop that has no drawing yet: a small brown box
  BOX: {
    colours: { b: "#b07a45", d: "#8b5a2b" },
    rows: [
      "............",
      "............",
      "..kkkkkkkk..",
      "..kbbbbbbk..",
      "..kddddddk..",
      "..kbbbbbbk..",
      "..kbbbbbbk..",
      "..kbbbbbbk..",
      "..kbbbbbbk..",
      "..kkkkkkkk..",
      "............",
      "............",
    ],
  },
};

export const ICON_SIZE = 12;
export const ICON_NAMES = Object.keys(ICONS);

/** The drawing an item id uses: "SHIRT_EMERALD" uses SHIRT, "CAP_BLUE" uses CAP, "SINGARA" its own. */
export function iconName(id) {
  const shared = ["SHIRT", "PANTS", "CAP"].find((name) => id?.startsWith(`${name}_`));
  return shared ?? id;
}

/**
 * The drawing for an item id from Java, like "SINGARA" or "SHIRT_EMERALD".
 * @param colour the item's own colour, for drawings that have one ("c")
 * @returns { rows, colours } where colours also holds the outline "k"
 */
export function iconFor(id, colour) {
  const icon = ICONS[iconName(id)] ?? ICONS.BOX;
  const colours = { k: OUTLINE, ...icon.colours };
  if (colour && colours.c) {
    colours.c = colour;
    if (colours.d) colours.d = shade(colour);
  }
  return { rows: icon.rows, colours };
}

/** The same colour, a bit darker: for the shadow side of a shirt or the brim of a cap. */
export function shade(hex, factor = 0.7) {
  const value = parseInt(hex.slice(1), 16);
  const part = (shift) => Math.round(((value >> shift) & 255) * factor);
  return `#${[16, 8, 0].map((shift) => part(shift).toString(16).padStart(2, "0")).join("")}`;
}

/** The same icon as a list of coloured pixels: [{ x, y, colour }]. */
export function pixelsOf(id, colour) {
  const { rows, colours } = iconFor(id, colour);
  const pixels = [];
  rows.forEach((row, y) => {
    [...row].forEach((letter, x) => {
      if (letter !== ".") pixels.push({ x, y, colour: colours[letter] });
    });
  });
  return pixels;
}
