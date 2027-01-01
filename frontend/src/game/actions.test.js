import assert from "node:assert/strict";
import test from "node:test";
import { ACTIONS, actionsFor, PLACE_ACTIONS } from "./actions.js";
import { PLACES } from "./campusMap.js";
import { buildRoom } from "./interiors.js";

test("every place on the campus offers something to do", () => {
  for (const place of PLACES.filter((p) => !p.shop)) {
    assert.ok(actionsFor(place).length > 0, `${place.name} has nothing to do`);
  }
});

test("every spot inside a building offers one of its building's actions", () => {
  for (const place of PLACES.filter((p) => p.inside && !p.shop)) {
    for (const spot of buildRoom(place.name).spots) {
      const offered = actionsFor({ name: place.name, only: spot.actions });
      assert.equal(offered.length, spot.actions.length, `${place.name}, ${spot.label}: ${spot.actions}`);
    }
  }
});

test("every spot in the shop is one of the shop sections", () => {
  for (const place of PLACES.filter((p) => p.shop)) {
    for (const spot of buildRoom(place.name).spots) {
      assert.ok(["FOOD", "STATIONERY", "PHARMACY", "GADGETS", "ACCESSORIES"].includes(spot.shop), `${spot.label}: ${spot.shop}`);
    }
  }
});

test("every action has a button text", () => {
  for (const activity of Object.values(PLACE_ACTIONS).flat()) {
    assert.ok(ACTIONS[activity]?.label, `${activity} has no label`);
  }
});
