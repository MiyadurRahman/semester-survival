import assert from "node:assert/strict";
import test from "node:test";
import { buildCampus, MAP_HEIGHT, MAP_WIDTH, PLACES, START } from "./campusMap.js";

test("the player can walk to every place on the map", () => {
  const reachable = tilesReachableFrom(START);

  for (const place of PLACES) {
    assert.ok(reachable.has(`${place.doorX},${place.doorY}`), `${place.name} can't be reached`);
  }
});

function tilesReachableFrom(start) {
  const { walls, things } = buildCampus();
  const isFree = (x, y) =>
    x >= 0 && y >= 0 && x < MAP_WIDTH && y < MAP_HEIGHT && walls[y][x] === -1 && things[y][x] === -1;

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
