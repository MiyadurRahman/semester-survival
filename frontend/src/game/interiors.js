// The inside of each building. Like campusMap.js, everything is measured in tiles of 16 x 16 pixels.
// The pictures are three free Kenney packs (CC0): Roguelike RPG, Roguelike Indoors and Roguelike Modern City.

// Phaser numbers all tiles of all three pictures in one row: first the RPG ones, then Indoors, then City.
export const SHEETS = [
  { key: "room-rpg", columns: 57, rows: 31 },
  { key: "room-indoors", columns: 27, rows: 18 },
  { key: "room-city", columns: 37, rows: 28 },
];
const INDOORS_START = 57 * 31;
const CITY_START = INDOORS_START + 27 * 18;

// R, I and C take a tile's number in its own picture, counted from 0 at the top left.
const R = (n) => n;
const I = (n) => INDOORS_START + n;
const C = (n) => CITY_START + n;
const EMPTY = -1;

// The pictures of the people in the rooms are in campus-tiles.png, facing down or up.
const PEOPLE = {
  greyHair: { down: 186 },
  bald: { down: 348 },
  redHair: { down: 105, up: 106 },
  blackHair: { down: 429, up: 430 },
};

// Floors and walls
const WOOD = R(119);
const GREY_STONE = R(120);
const LIGHT_STONE = R(121);
// The top of the wall seen from above. Nine tiles: corners, edges and the middle, like the boxes in campusMap.js.
const BEIGE_FRAME = [1431, 1432, 1433, 1488, 1489, 1490, 1545, 1546, 1547].map(R);
const GREY_FRAME = [1428, 1429, 1430, 1485, 1486, 1487, 1542, 1543, 1544].map(R);
// The wall you look at, two tiles high: left end, middle and right end of each row.
const BEIGE_FACE = [[1214, 1215, 1216], [1271, 1272, 1273]].map((row) => row.map(R));
const GREY_FACE = [[875, 876, 877], [932, 933, 934]].map((row) => row.map(R));

// Furniture. Each piece is a small grid of tiles, rows from top to bottom.
const BED = [[I(257)], [I(284)]];
const PATIENT_BED = [[I(311)], [I(338)]];
const BOOKSHELF = [[R(729)], [R(843)]];
const BOOKSHELF_2 = [[R(730)], [R(844)]];
const WARDROBE = [[R(199)], [R(256)]];
const CUPBOARD = [[R(311)], [R(368)]];
const WINDOW = [[R(159)], [R(216)]];
const GREY_WINDOW = [[R(41)], [R(98)]];
const BANNER = [[R(49)], [R(106)]];
const LONG_TABLE = [[R(361), R(362), R(363), R(364)]];
const SMALL_TABLE = [[R(361), R(364)]];
const GREY_TABLE = [[R(194), R(195), R(196)]];
const BIG_TABLE = [[I(0), I(1), I(2)]];
const ROUND_TABLE = [[I(3), I(4)]];
const SOFA = [[I(193), I(194), I(195), I(196)]];
const COUNTER = [[I(351), I(352), I(353), I(354)]];
const STOVE = [[I(392)], [I(419)]];
const RED_RUG = [[I(243), I(244), I(245)]];
const GREEN_RUG = [[I(250), I(251), I(252)]];
const PAINTING = [[I(371), I(372)]];
const ORANGE_ARCADE = [[C(287)], [C(324)]];
const GREEN_ARCADE = [[C(288)], [C(325)]];
const WHITEBOARD = [[C(182), C(183), C(184)]];
// Chairs are named by the way the person sitting on them looks.
const CHAIR_DOWN = [[I(54)]];
const CHAIR_UP = [[I(55)]];
const CHAIR_RIGHT = [[I(56)]];
const CHAIR_LEFT = [[I(57)]];
const OFFICE_CHAIR_UP = [[R(134)]];
const PLANT = [[I(16)]];
const PLANT_2 = [[I(17)]];
const COMPUTER = [[C(323)]];
const ATM = [[C(321)]];
const PRINTER = [[C(322)]];
const ARCADE = [[C(320)]];
const CUSHION = [[I(98)]];
const SHIELD = [[I(265)]];
const TROPHY = [[R(613)]];
const CLOCK = [[R(482)]];
const BOOK = [[R(901)]];
const POSTERS = [[I(343)], [I(370)], [I(397)]];

/*
 * Every room has the same frame: the top of the wall all around, the wall face in rows 1 and 2,
 * and the floor from row 3 down. The door is in the middle of the bottom wall.
 *
 * In each room:
 *   things  are solid, the player walks around them
 *   rugs    lie on the floor, the player walks over them
 *   onWall  hang on the wall face, or stand on a table
 *   people  stand or sit, and are solid too
 *   spots   are floor tiles where pressing E does something: a Java action, or a list of what is coming
 */
const ROOMS = {
  Classroom: {
    width: 16, height: 12, floor: WOOD, frame: BEIGE_FRAME, face: BEIGE_FACE,
    board: { x: 5, y: 1, width: 6, height: 2 },
    onWall: [[WINDOW, 2, 1], [WINDOW, 13, 1]],
    things: [
      [PLANT, 1, 3], [PLANT_2, 14, 3], [LONG_TABLE, 6, 4],
      [LONG_TABLE, 2, 6], [LONG_TABLE, 10, 6], [LONG_TABLE, 2, 8], [LONG_TABLE, 10, 8],
      ...row(CHAIR_UP, [2, 3, 4, 5, 10, 11, 12, 13], 7),
      ...row(CHAIR_UP, [2, 3, 5, 10, 11, 12, 13], 9),
    ],
    people: [["greyHair", "down", 8, 3], ["redHair", "up", 11, 7], ["blackHair", "up", 2, 9]],
    spots: [{ x: 4, y: 9, label: "Your seat", actions: ["ATTEND_CLASS"] }],
  },

  Library: {
    width: 16, height: 12, floor: WOOD, frame: BEIGE_FRAME, face: BEIGE_FACE,
    onWall: [[PAINTING, 7, 1]],
    things: [
      ...row(BOOKSHELF, [1, 3, 5, 10, 12, 14], 3), ...row(BOOKSHELF_2, [2, 4, 6, 9, 11, 13], 3),
      [SMALL_TABLE, 7, 4],
      [BIG_TABLE, 2, 7], ...row(CHAIR_DOWN, [2, 3, 4], 6),
      [ROUND_TABLE, 7, 7],
      [BIG_TABLE, 11, 7], ...row(CHAIR_DOWN, [11, 12, 13], 6),
      [PLANT, 1, 10], [PLANT_2, 14, 10],
    ],
    people: [["blackHair", "down", 7, 3], ["redHair", "down", 11, 6], ["blackHair", "down", 13, 6]],
    spots: [
      { x: 3, y: 8, label: "Reading table", actions: ["SELF_STUDY"] },
      { x: 8, y: 8, label: "Assignment table", comingSoon: ["Work on an assignment"] },
      { x: 12, y: 8, label: "Group study table", comingSoon: ["Group study"] },
    ],
  },

  "Computer lab": {
    width: 16, height: 12, floor: GREY_STONE, frame: GREY_FRAME, face: GREY_FACE,
    onWall: [[GREY_WINDOW, 3, 1], [GREY_WINDOW, 12, 1], [WHITEBOARD, 7, 1], [COMPUTER, 8, 4],
      ...row(COMPUTER, [2, 3, 4, 11, 12, 13], 6), ...row(COMPUTER, [2, 3, 4, 11, 12, 13], 8)],
    things: [
      [ATM, 1, 3], [PRINTER, 2, 3], [PRINTER, 13, 3], [ATM, 14, 3], [GREY_TABLE, 7, 4],
      [GREY_TABLE, 2, 6], [GREY_TABLE, 11, 6], [GREY_TABLE, 2, 8], [GREY_TABLE, 11, 8],
      ...row(OFFICE_CHAIR_UP, [2, 3, 4, 11, 12, 13], 7),
      ...row(OFFICE_CHAIR_UP, [2, 4, 11, 12, 13], 9),
    ],
    people: [["bald", "down", 8, 3], ["redHair", "up", 12, 7]],
    spots: [{ x: 3, y: 9, label: "Free computer", comingSoon: ["Lab class"] }],
  },

  Clinic: {
    width: 14, height: 11, floor: LIGHT_STONE, frame: BEIGE_FRAME, face: BEIGE_FACE,
    onWall: [[WINDOW, 2, 1], [WINDOW, 11, 1], [CLOCK, 7, 1]],
    things: [
      [PATIENT_BED, 1, 3], [PATIENT_BED, 3, 3], [PATIENT_BED, 5, 3],
      [WARDROBE, 11, 3], [CUPBOARD, 12, 3],
      [LONG_TABLE, 8, 6], [PLANT, 12, 9], [PLANT_2, 1, 9],
    ],
    people: [["bald", "down", 10, 5], ["blackHair", "down", 3, 5]],
    spots: [{ x: 9, y: 7, label: "Doctor", comingSoon: ["Visit the doctor"] }],
  },

  "Game house": {
    width: 14, height: 10, floor: WOOD, frame: BEIGE_FRAME, face: BEIGE_FACE,
    rugs: [[GREEN_RUG, 6, 6]],
    onWall: [[POSTERS.slice(0, 1), 5, 1], [POSTERS.slice(1, 2), 8, 1], [POSTERS.slice(2, 3), 10, 1]],
    things: [
      [ORANGE_ARCADE, 1, 3], [GREEN_ARCADE, 2, 3], [ORANGE_ARCADE, 3, 3], [ARCADE, 11, 3], [ARCADE, 12, 3],
      [ROUND_TABLE, 7, 5], [CUSHION, 6, 5], [CUSHION, 9, 5],
      [SOFA, 9, 8], [PLANT, 1, 8],
    ],
    people: [["blackHair", "up", 2, 5], ["redHair", "down", 9, 5]],
    spots: [{ x: 3, y: 5, label: "Arcade", comingSoon: ["Play games with friends"] }],
  },

  "Your room": {
    width: 14, height: 10, floor: WOOD, frame: BEIGE_FRAME, face: BEIGE_FACE,
    rugs: [[GREEN_RUG, 6, 6], [CUSHION, 11, 7]],
    onWall: [[WINDOW, 3, 1], [WINDOW, 11, 1], [BOOK, 5, 3]],
    things: [
      [BED, 1, 3], [SMALL_TABLE, 5, 3], [OFFICE_CHAIR_UP, 5, 4],
      [WARDROBE, 9, 3], [CUPBOARD, 10, 3], [BED, 12, 3], [PLANT, 1, 8],
    ],
    people: [],
    spots: [
      { x: 2, y: 4, label: "Bed", actions: ["SLEEP"] },
      { x: 6, y: 4, label: "Study desk", actions: ["SELF_STUDY"] },
      { x: 11, y: 7, label: "Beanbag", comingSoon: ["Scroll the phone"] },
    ],
  },

  "Club room": {
    width: 14, height: 10, floor: WOOD, frame: BEIGE_FRAME, face: BEIGE_FACE,
    rugs: [[RED_RUG, 6, 7]],
    onWall: [[BANNER, 2, 1], [BANNER, 4, 1], [BANNER, 9, 1], [BANNER, 11, 1], [SHIELD, 7, 1]],
    things: [
      [CUPBOARD, 1, 3], [TROPHY, 12, 3],
      [BIG_TABLE, 6, 5], ...row(CHAIR_DOWN, [6, 7, 8], 4), [CHAIR_RIGHT, 5, 5], [CHAIR_LEFT, 9, 5],
      [CHAIR_UP, 6, 6], [CHAIR_UP, 8, 6], [PLANT, 12, 8],
    ],
    people: [["redHair", "down", 6, 4], ["blackHair", "down", 8, 4]],
    spots: [{ x: 7, y: 6, label: "Club table", comingSoon: ["Club activity"] }],
  },

  "Student's house": {
    width: 14, height: 10, floor: WOOD, frame: BEIGE_FRAME, face: BEIGE_FACE,
    rugs: [[RED_RUG, 7, 6]],
    onWall: [[PAINTING, 9, 1], [WINDOW, 12, 1], [CLOCK, 6, 1], [BOOK, 8, 5]],
    things: [
      [COUNTER, 1, 3], [STOVE, 5, 3], [PLANT_2, 12, 3],
      [ROUND_TABLE, 8, 5], [CHAIR_LEFT, 10, 5],
      [SOFA, 9, 8],
    ],
    people: [["blackHair", "down", 10, 5]],
    spots: [{ x: 8, y: 6, label: "Teach the child", comingSoon: ["Tuition job"] }],
  },
};

/** The same piece at several x positions on one row. */
function row(piece, xs, y) {
  return xs.map((x) => [piece, x, y]);
}

/** Builds the layers of one room, from bottom to top, plus the people, the spots and the door. */
export function buildRoom(name) {
  const room = ROOMS[name];
  const { width, height } = room;
  const layer = (tile) => Array.from({ length: height }, () => Array(width).fill(tile));
  const floor = layer(room.floor);
  const rugs = layer(EMPTY);
  const walls = layer(EMPTY);
  const things = layer(EMPTY);
  const onWall = layer(EMPTY);
  const door = { x: Math.floor(width / 2), y: height - 1 };

  drawWalls(walls, room, door);
  for (const [piece, x, y] of room.rugs ?? []) put(rugs, piece, x, y);
  for (const [piece, x, y] of room.things) put(things, piece, x, y);
  for (const [piece, x, y] of room.onWall ?? []) put(onWall, piece, x, y);

  const people = room.people.map(([who, facing, x, y]) => ({ frame: PEOPLE[who][facing], x, y }));
  return { name, width, height, door, board: room.board, spots: room.spots, people, layers: { floor, rugs, walls, things, onWall } };
}

function put(layer, piece, left, top) {
  piece.forEach((tiles, y) => tiles.forEach((tile, x) => (layer[top + y][left + x] = tile)));
}

function drawWalls(walls, { width, height, frame, face }, door) {
  const last = { x: width - 1, y: height - 1 };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const column = x === 0 ? 0 : x === last.x ? 2 : 1;
      const row = y === 0 ? 0 : y === last.y ? 2 : 1;
      if (column !== 1 || row !== 1) {
        walls[y][x] = frame[row * 3 + column];
      }
    }
  }
  for (let x = 1; x < last.x; x++) {
    const end = x === 1 ? 0 : x === last.x - 1 ? 2 : 1;
    walls[1][x] = face[0][end];
    walls[2][x] = face[1][end];
  }

  // The gap for the door, with the wall ending neatly on both sides
  walls[door.y][door.x] = EMPTY;
  walls[door.y][door.x - 1] = frame[8];
  walls[door.y][door.x + 1] = frame[6];
}
