import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { PLACES } from "./campusMap.js";
import { buildRoom, FURNITURE_NAMES } from "./interiors.js";

// buildRoom() itself throws if a piece stands on a wall or on another piece.
const rooms = PLACES.filter((place) => place.inside).map((place) => buildRoom(place.name));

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

test("every piece of furniture has its picture", () => {
  for (const name of FURNITURE_NAMES) {
    const file = new URL(`../assets/rooms/furniture/${name}.png`, import.meta.url);
    assert.ok(existsSync(file), `missing picture for ${name}`);
  }
});

function tilesReachableFrom(room, start) {
  const isFree = (x, y) => x >= 0 && y >= 0 && x < room.width && y < room.height && !room.solid[y][x];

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
