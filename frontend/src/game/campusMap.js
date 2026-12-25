// The campus map. Everything is measured in tiles, and one tile is 16 x 16 pixels.
// The numbers below are positions in assets/campus-tiles.png, counted from 0 at the top left.

export const TILE = 16;
export const MAP_WIDTH = 48;
export const MAP_HEIGHT = 32;

// Where the player starts
export const START = { x: 23, y: 15 };

// The grass of the football field. CampusScene draws the white lines and the goals on it.
export const FOOTBALL_FIELD = { x: 36, y: 20, width: 10, height: 8 };

const EMPTY = -1;
const GRASS = 28;
const BENCH = 381;
const TREES = [292, 265, 292, 319];

// Nine tiles that draw a box of any size: corners, edges and the middle.
const TAN_ROOF = [81, 82, 83, 108, 109, 110, 135, 136, 137];
const GREY_ROOF = [89, 90, 91, 116, 117, 118, 143, 144, 145];
const RED_WALL = [17, 18, 19, 71, 72, 73, 98, 99, 100];
const ORANGE_WALL = [125, 126, 127, 179, 180, 181, 206, 207, 208];
const POND = [170, 171, 172, 197, 198, 199, 224, 225, 226];
const SPORTS_FIELD = [0, 1, 2, 27, 28, 29, 54, 55, 56];
const PATH = [8, 9, 10, 35, 36, 37, 62, 63, 64];

const RED_STYLE = { wall: RED_WALL, roof: TAN_ROOF, window: 363, door: 284 };
const ORANGE_STYLE = { wall: ORANGE_WALL, roof: GREY_ROOF, window: 444, door: 285 };

// Buildings are 6 tiles high: 3 of roof and 3 of wall. The door is in the middle.
// The player can walk into each one: its inside is in interiors.js.
const BUILDINGS = [
  { name: "Classroom", x: 3, y: 3, width: 9, style: RED_STYLE, activities: ["Attend class"] },
  { name: "Library", x: 14, y: 3, width: 9, style: ORANGE_STYLE, activities: ["Self-study", "Group study", "Assignment"] },
  { name: "Computer lab", x: 26, y: 3, width: 9, style: RED_STYLE, activities: ["Lab class"] },
  { name: "Clinic", x: 38, y: 3, width: 7, style: ORANGE_STYLE, activities: ["Visit the doctor"] },
  { name: "Game house", x: 2, y: 12, width: 5, style: RED_STYLE, activities: ["Play games with friends"] },
  { name: "Your room", x: 3, y: 20, width: 9, style: ORANGE_STYLE, activities: ["Sleep", "Self-study", "Scroll phone"] },
  { name: "Club room", x: 14, y: 20, width: 7, style: RED_STYLE, activities: ["Club activity"] },
  { name: "Student's house", x: 26, y: 20, width: 7, style: ORANGE_STYLE, activities: ["Tuition job"] },
];

// Places without walls. The player can use them from the tile (doorX, doorY).
const OPEN_PLACES = [
  { name: "Tea stall", doorX: 10, doorY: 16, labelX: 10.5, labelY: 13.3, activities: ["Adda with friends"] },
  { name: "Notice board", doorX: 26, doorY: 15, labelX: 26.5, labelY: 13, activities: ["Look for a tuition job"] },
  { name: "Football field", doorX: 40, doorY: 23, labelX: 41, labelY: 19.5, activities: ["Play football", "Exercise"] },
];

export const PLACES = [
  ...BUILDINGS.map(({ name, x, y, width, activities }) => ({
    name,
    activities,
    inside: true,
    doorX: x + Math.floor(width / 2),
    doorY: y + 6,
    labelX: x + width / 2,
    labelY: y + 1.5,
  })),
  ...OPEN_PLACES,
];

/** Builds the three layers of the map, from bottom to top. The player can't walk through walls or things. */
export function buildCampus() {
  const ground = emptyLayer(GRASS);
  const walls = emptyLayer(EMPTY);
  const things = emptyLayer(EMPTY);

  drawPaths(ground);
  const field = FOOTBALL_FIELD;
  drawBox(ground, SPORTS_FIELD, field.x, field.y, field.width, field.height);

  for (const building of BUILDINGS) {
    drawBuilding(walls, things, building);
  }

  drawBox(walls, POND, 36, 13, 8, 4);
  drawTeaStall(things);
  things[14][26] = 250; // notice board

  for (const [x, y] of [[33, 14], [33, 16], [19, 14], [30, 14]]) {
    things[y][x] = BENCH;
  }
  plantTrees(ground, walls, things);

  return { ground, walls, things };
}

function emptyLayer(tile) {
  return Array.from({ length: MAP_HEIGHT }, () => Array(MAP_WIDTH).fill(tile));
}

function drawBox(layer, tiles, left, top, width, height) {
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const column = x === 0 ? 0 : x === width - 1 ? 2 : 1;
      const row = y === 0 ? 0 : y === height - 1 ? 2 : 1;
      layer[top + y][left + x] = tiles[row * 3 + column];
    }
  }
}

function drawBuilding(walls, things, { x, y, width, style }) {
  drawBox(walls, style.roof, x, y, width, 3);
  drawBox(walls, style.wall, x, y + 3, width, 3);

  const door = Math.floor(width / 2);
  for (let column = 1; column < width - 1; column += 2) {
    things[y + 4][x + column] = style.window;
  }
  things[y + 4][x + door] = EMPTY;
  things[y + 5][x + door] = style.door;
}

function drawTeaStall(things) {
  things[14].splice(9, 3, 328, 329, 330); // green roof
  things[15].splice(9, 3, 277, 303, 304); // counter with snacks
  things[17][8] = BENCH;
  things[15][8] = BENCH;
}

function drawPaths(ground) {
  const paths = [
    { x: 2, y: 9, width: 44, height: 3 }, // in front of the classrooms
    { x: 2, y: 26, width: 33, height: 3 }, // in front of the rooms
    { x: 22, y: 9, width: 3, height: 20 }, // the main walkway
    { x: 9, y: 16, width: 24, height: 2 }, // from the tea stall to the pond
    { x: 3, y: 18, width: 8, height: 2 }, // from the game house to the tea stall
  ];
  const isPath = (x, y) =>
    paths.some((p) => x >= p.x && x < p.x + p.width && y >= p.y && y < p.y + p.height);

  for (let y = 0; y < MAP_HEIGHT; y++) {
    for (let x = 0; x < MAP_WIDTH; x++) {
      if (isPath(x, y)) {
        // An edge is drawn wherever the path stops.
        const column = !isPath(x - 1, y) ? 0 : !isPath(x + 1, y) ? 2 : 1;
        const row = !isPath(x, y - 1) ? 0 : !isPath(x, y + 1) ? 2 : 1;
        ground[y][x] = PATH[row * 3 + column];
      }
    }
  }
}

function plantTrees(ground, walls, things) {
  const plant = (x, y) => {
    const isFree = ground[y][x] === GRASS && walls[y][x] === EMPTY && things[y][x] === EMPTY;
    if (isFree) {
      things[y][x] = TREES[(x + y) % TREES.length];
    }
  };

  // A line of trees around the campus
  for (let x = 0; x < MAP_WIDTH; x++) {
    plant(x, 0);
    plant(x, MAP_HEIGHT - 1);
  }
  for (let y = 0; y < MAP_HEIGHT; y++) {
    plant(0, y);
    plant(MAP_WIDTH - 1, y);
  }

  // A few more, to make it feel like a garden
  const garden = [[15, 13], [17, 18], [20, 13], [31, 18], [34, 12], [35, 18], [45, 14], [12, 22], [24, 1], [36, 7], [23, 30]];
  garden.forEach(([x, y]) => plant(x, y));
}
