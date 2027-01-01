import assert from "node:assert/strict";
import test from "node:test";
import { drawingsOf, OUTFIT_NAMES, outfitName, paintOutfit } from "./outfits.js";

test("every outfit drawing is 16 wide and uses only known letters", () => {
  for (const name of OUTFIT_NAMES) {
    for (const { rows } of drawingsOf(name)) {
      for (const row of rows) {
        assert.equal(row.length, 16, `${name}: "${row}"`);
        assert.match(row, /^[.kcdwg]+$/, `${name}: "${row}"`);
      }
    }
  }
});

test("a blue cap uses the cap drawing", () => {
  assert.equal(outfitName("CAP_BLUE"), "CAP");
  assert.equal(outfitName("GAMCHHA"), "GAMCHHA");
});

test("a cap is painted from the top of the head, in its colour", () => {
  // A frame whose head starts at row 3
  const pixels = { data: new Uint8ClampedArray(16 * 16 * 4) };
  for (let x = 4; x < 12; x++) pixels.data[(3 * 16 + x) * 4 + 3] = 255;

  paintOutfit(pixels, "down", { HEAD: { id: "CAP_BLUE", colour: "#2563eb" } });

  const at = (x, y) => [...pixels.data.slice((y * 16 + x) * 4, (y * 16 + x) * 4 + 3)];
  assert.deepEqual(at(8, 4), [0x25, 0x63, 0xeb]); // the cap's colour, one row below the top
  assert.equal(pixels.data[(2 * 16 + 8) * 4 + 3], 0); // nothing above the head
});
