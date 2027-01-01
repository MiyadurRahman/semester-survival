import assert from "node:assert/strict";
import test from "node:test";
import { BUS, HOUSE } from "./prologueArt.js";

test("the prologue pictures have even rows and only their own colours", () => {
  for (const [name, { rows, colours }] of Object.entries({ BUS, HOUSE })) {
    const width = rows[0].length;
    rows.forEach((row, y) => {
      assert.equal(row.length, width, `${name}, row ${y}`);
      for (const letter of row) {
        assert.ok(letter === "." || colours[letter], `${name}, row ${y}: no colour for "${letter}"`);
      }
    });
  }
});
