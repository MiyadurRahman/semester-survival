import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { ICON_NAMES, ICON_SIZE, iconFor, iconName, pixelsOf, shade } from "./itemIcons.js";

test("every icon is 12 x 12 and only uses its own colours", () => {
  for (const name of ICON_NAMES) {
    const { rows, colours } = iconFor(name);
    assert.equal(rows.length, ICON_SIZE, `${name} has ${rows.length} rows`);
    rows.forEach((row, y) => {
      assert.equal(row.length, ICON_SIZE, `${name}, row ${y} is ${row.length} wide`);
      for (const letter of row) {
        assert.ok(letter === "." || colours[letter], `${name}, row ${y}: no colour for "${letter}"`);
      }
    });
  }
});

test("every item the Java shop sells has its own drawing", () => {
  const catalog = readFileSync(
    new URL("../../../backend/src/main/java/com/semestersurvival/game/shop/Catalog.java", import.meta.url),
    "utf8",
  );
  const made = [...catalog.matchAll(/new (?:Consumable|Tool|Clothing)\("([A-Z_]+)"/g)].map((match) => match[1]);
  // shirt("CRIMSON", ...) makes "SHIRT_CRIMSON", and pants("BLACK", ...) "PANTS_BLACK"
  const coloured = [...catalog.matchAll(/(shirt|pants)\("([A-Z_]+)"/g)].map(([, kind, colour]) => `${kind.toUpperCase()}_${colour}`);
  const ids = [...made, ...coloured];
  assert.ok(ids.length > 30, `found the items in Catalog.java (${ids.length})`);
  for (const id of ids) {
    assert.ok(ICON_NAMES.includes(iconName(id)), `no icon for ${id}`);
  }
});

test("a shirt is drawn in its own colour", () => {
  const colours = new Set(pixelsOf("SHIRT_VIOLET", "#8b5cf6").map((pixel) => pixel.colour));
  assert.ok(colours.has("#8b5cf6"));
});

test("a darker shade is darker", () => {
  assert.equal(shade("#ffffff", 0.5), "#808080");
  assert.equal(shade("#dc2626"), "#9a1b1b");
});
