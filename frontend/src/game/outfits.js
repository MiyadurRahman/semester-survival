import { OUTLINE, shade } from "./itemIcons.js";

// How caps, glasses, a gamchha or a backpack look ON the player, painted into each 16 x 16 frame of the player.
// Each drawing has 16 letters per row. `from` is the first row, counted from the top of the head (the first row
// with a pixel), because the walking frames move the whole body up by 1 pixel. Facing left is facing right, mirrored.
// Letters: "." leaves the player as it is, "k" dark outline, "c" the item's colour, "d" a darker shade of it,
// "w" white, "g" light glass.
//
// Where things are in a frame, from the top of the head: the hair is rows 0 to 3, the eyes rows 5 and 6
// (columns 6 and 9 facing down, column 9 facing right), the neck and shoulders row 8, the legs rows 11 and 12.

const OUTFITS = {
  CAP: {
    down: { from: 0, rows: ["......kkkk......", "....kkcccckk....", "...kcccccccck...", "..kddddddddddk.."] },
    up: { from: 0, rows: ["......kkkk......", "....kkcccckk....", "...kcccccccck...", "...kccckkccck..."] },
    right: { from: 0, rows: ["........kkkk....", ".....kkccccck...", "....kcccccccck..", "....kccccdddddk."] },
  },
  BUCKET_HAT: {
    down: { from: 0, rows: ["......kkkk......", "....kkcccckk....", "...kcccccccck...", ".kddddddddddddk."] },
    up: { from: 0, rows: ["......kkkk......", "....kkcccckk....", "...kcccccccck...", ".kddddddddddddk."] },
    right: { from: 0, rows: ["........kkkk....", ".....kkccccck...", "....kcccccccck..", "..kdddddddddddk."] },
  },
  // Dark frames with light glass over the eyes
  GLASSES: {
    down: { from: 5, rows: [".....kgkkgk.....", ".....kgkkgk....."] },
    right: { from: 5, rows: ["......kkkgk.....", "........kgk....."] },
  },
  // The same frames with dark glass over the eyes
  SUNGLASSES: {
    down: { from: 5, rows: [".....kdkkdk.....", ".....kdkkdk....."] },
    right: { from: 5, rows: ["......kkkdk.....", "........kdk....."] },
  },
  // Red and white checks round the neck, with the ends hanging down the front
  GAMCHHA: {
    down: { from: 8, rows: ["...kcwcwcwcwk...", "......kcwk......", "......kwck......"] },
    up: { from: 7, rows: ["...kcwcwcwcwk..."] },
    right: { from: 8, rows: ["....kcwcwck....."] },
  },
  SCARF: {
    down: { from: 8, rows: ["...kccddccddk...", "......kcdk......", "......kcdk......"] },
    up: { from: 7, rows: ["...kccddccddk..."] },
    right: { from: 8, rows: ["....kccddck....."] },
  },
  // From behind you see the whole bag; from the front only the straps on the shoulders
  BACKPACK: {
    down: { from: 9, rows: ["....d......d....", "....d......d...."] },
    up: { from: 8, rows: ["....kkkkkkkk....", "....kcccccck....", "....kcddddck....", "....kcccccck....", "....kkkkkkkk...."] },
    right: { from: 8, rows: ["..kkk...........", ".kcck...........", ".kcdk...........", ".kcck...........", ".kkkk..........."] },
  },
};

// Painted in this order, so a cap goes over a scarf's knot and the bag's straps go under the gamchha
const ORDER = ["BACK", "NECK", "FACE", "HEAD"];

export const OUTFIT_NAMES = Object.keys(OUTFITS);

/** The drawing a worn item uses: "CAP_BLUE" uses CAP. Shirts and pants are not drawn here: they are recoloured. */
export function outfitName(id) {
  return id?.startsWith("CAP_") ? "CAP" : id;
}

/**
 * Paints the worn accessories into one 16 x 16 frame of the player.
 * @param pixels  the frame's RGBA pixels (from getImageData of just this frame)
 * @param facing  "down", "up", "left" or "right"
 * @param worn    what is being worn: { HEAD: { id, colour }, FACE: ..., NECK: ..., BACK: ... }
 */
export function paintOutfit(pixels, facing, worn) {
  const top = topOfHead(pixels);
  if (top === null) return;

  for (const slot of ORDER) {
    const item = worn?.[slot];
    const outfit = item && OUTFITS[outfitName(item.id)];
    const drawing = outfit?.[facing === "left" ? "right" : facing];
    if (!drawing) continue; // like glasses seen from behind

    const colours = { k: OUTLINE, c: item.colour, d: shade(item.colour), w: "#f8fafc", g: "#bae6fd" };
    drawing.rows.forEach((row, dy) => {
      const y = top + drawing.from + dy;
      [...row].forEach((letter, column) => {
        if (letter === "." || y < 0 || y > 15) return;
        const x = facing === "left" ? 15 - column : column;
        setPixel(pixels, x, y, colours[letter]);
      });
    });
  }
}

/** The first row that has a pixel: the top of the hair. */
function topOfHead(pixels) {
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (pixels.data[(y * 16 + x) * 4 + 3] >= 128) return y;
    }
  }
  return null;
}

function setPixel(pixels, x, y, hex) {
  const i = (y * 16 + x) * 4;
  const value = parseInt(hex.slice(1), 16);
  pixels.data[i] = (value >> 16) & 255;
  pixels.data[i + 1] = (value >> 8) & 255;
  pixels.data[i + 2] = value & 255;
  pixels.data[i + 3] = 255;
}

/** For the tests: every drawing of every outfit. */
export function drawingsOf(name) {
  return Object.values(OUTFITS[name]);
}
