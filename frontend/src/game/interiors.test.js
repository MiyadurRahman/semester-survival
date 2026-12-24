import assert from "node:assert/strict";
import test from "node:test";
import { PLACES } from "./campusMap.js";
import { buildRoom, SHEETS } from "./interiors.js";

const rooms = PLACES.filter((place) => place.inside).map((place) => buildRoom(place.name));
const allTiles = SHEETS.reduce((sum, sheet) => sum + sheet.columns * sheet.rows, 0);

test("every building on the campus has an inside", () => {
  assert.equal(rooms.length, 8);
});

test("in every room, the player can reach every spot and the door", () => {
  for (const room of rooms) {
    const reachable = tilesReachableFrom(room, { x: room.door.x, y: room.door.y - 1 });
    for (const spot of room.spots) {
      assert.ok(reachable.has(`${spot.x},${spot.y}`), `${room.name}: can't reach "${spot.label}"`);
    }
    assert.ok(reachable.has(`${room.door.x},${room.door.y}`), `${room.name}: can't reach the door`);
  }
});

test("every tile in every room is a real tile of the pictures", () => {
  for (const room of rooms) {
    for (const layer of Object.values(room.layers)) {
      for (const tile of layer.flat()) {
        assert.ok(Number.isInteger(tile) && tile >= -1 && tile < allTiles, `${room.name}: bad tile ${tile}`);
      }
    }
  }
});

function tilesReachableFrom(room, start) {
  const { walls, things } = room.layers;
  const people = new Set(room.people.map((p) => `${p.x},${p.y}`));
  const isFree = (x, y) =>
    x >= 0 && y >= 0 && x < room.width && y < room.height &&
    walls[y][x] === -1 && things[y][x] === -1 && !people.has(`${x},${y}`);

  const seen = new Set();
  const toVisit = [[start.x, start.y]];
  while (toVisit.length > 0) {
    const [x, y] = toVisit.pop();
    if (isFree(x, y) && !seen.has(`${x},${y}`)) {
      seen.add(`${x},${y}`);
      toVisit.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  }
  return seen;
}
