// The inside of each building. Rooms are measured in tiles of 32 x 32 pixels, twice the size of the campus tiles,
// because the pictures come from JaiGod's "RPG Pixel Pack" (CC0), which is drawn at 32 pixels.

export const ROOM_TILE = 32;

// interior_tileset.png has 8 columns. Row 0: floors. Row 1: the top half of each wall. Row 2: the bottom half.
// Row 3: the dark wall cap, then the door mat.
const TILESET_COLUMNS = 8;
const FLOORS = { planks: 0, darkPlanks: 1, stone: 2, carpet: 3, checker: 4, metal: 5, lab: 6 };
const WALLS = { wallpaper: 0, woodPanel: 1, stone: 2, brick: 3, plaster: 4, tech: 5, lab: 6 };
const WALL_CAP = 3 * TILESET_COLUMNS;
const DOOR_MAT = 3 * TILESET_COLUMNS + 1;
const EMPTY = -1;
// The colour of the wall cap. The side walls are left empty and the background shows this colour instead,
// because the cap tile has a light line along its bottom that looks like stripes when stacked.
export const WALL_COLOUR = "#181422";

// Every piece of furniture used, with its size in tiles (width, height). The picture is furniture/<name>.png.
const SOLID = {
  chair_wood: [1, 1], chair_cushion: [1, 1], chair_office: [1, 1], chair_stool: [1, 1], chair_armchair: [1, 1],
  chair_bench: [2, 1], couch_red: [2, 1], couch_blue: [2, 1],
  table_desk: [2, 1], table_long: [2, 1], table_round: [1, 1], scroll_table: [1, 1],
  computer_crt: [1, 1], computer_retro: [1, 1], computer_laptop: [1, 1], computer_terminal: [1, 1],
  computer_workstation: [2, 1], computer_holo_desk: [2, 1],
  console_control: [2, 1], console_reactor: [1, 1], console_comms: [1, 1], console_hologram: [1, 2],
  bed_single_blue: [1, 2], bed_single_red: [1, 2], bed_single_green: [1, 2], bed_medical: [1, 2],
  shelf_books: [1, 2], shelf_books_dark: [1, 2], shelf_low_books: [1, 1], shelf_potions: [1, 2], shelf_display: [1, 2],
  shelf_server: [1, 2], shelf_pantry: [1, 2], wardrobe_wood: [1, 2], dresser_wood: [1, 1], fridge_scifi: [1, 2],
  arcade_cabinet: [1, 2], vending_machine: [1, 2], tv_set: [1, 1], piano: [2, 1], stove_iron: [1, 1],
  statue_hero: [1, 2], grandfather_clock: [1, 2], floor_lamp: [1, 2], coat_rack: [1, 2], telescope: [1, 2],
  specimen_tank: [1, 2], neon_lamp: [1, 1], candelabra: [1, 1], globe: [1, 1], book_stack: [1, 1],
  chest_wood: [1, 1], chest_gold: [1, 1], crate_tech: [1, 1], barrel_water: [1, 1], trash_bin: [1, 1],
  vase_blue: [1, 1], vase_amphora: [1, 1],
  plant_fern: [1, 1], plant_bush: [1, 1], plant_flowers: [1, 1], plant_cactus: [1, 1], plant_alien: [1, 1],
};
// Rugs lie on the floor and pictures hang on the wall, so the player never bumps into them.
const FLAT = {
  rug_round: [2, 1], rug_red: [2, 1], rug_royal: [2, 1], rug_blue: [2, 1],
  wall_window: [1, 1], wall_clock: [1, 1], wall_mirror: [1, 1], painting_landscape: [1, 1], painting_portrait: [1, 1],
  banner_red: [1, 1], banner_blue: [1, 1], banner_green: [1, 1], console_wall_panel: [1, 1], wall_neon_sign: [1, 1],
};
export const FURNITURE_NAMES = [...Object.keys(SOLID), ...Object.keys(FLAT)];

// The people are the campus characters from campus-tiles.png, facing down or up. Inside they are drawn twice as big.
const PEOPLE = {
  greyHair: { down: 186 },
  bald: { down: 348 },
  redHair: { down: 105, up: 106 },
  blackHair: { down: 429, up: 430 },
};

const WIDTH = 20;
const HEIGHT = 11;

/*
 * Every room is 20 tiles wide and 11 high, so it fills a laptop screen at double size (and a big screen at triple):
 *   rows 0 and 1   the wall          (pictures hang at y 0.5; keep the top-left corner clear for the health bars)
 *   rows 2 to 9    the floor
 *   row 10         the bottom wall, with the door mat in the middle at x 10
 *
 * x and y of a piece are its bottom-left tile, like in the pack. A bed at (1, 3) covers rows 2 and 3.
 *   furniture  is solid: the player walks around it
 *   flat       is rugs and pictures
 *   signs      are name boards, at the centre of (x, y)
 *   balls      are drawn by the code, because the pack has no sports gear
 *   people     stand or sit, and are solid too
 *   spots      are floor tiles where pressing E offers some of the place's Java actions (see actions.js),
 *              or, in the shop, one section of the shop (shop: "FOOD", like the Section enum in Java)
 */
const ROOMS = {
  Classroom: {
    floor: "planks", wall: "plaster",
    board: { x: 6, y: 0.2, width: 8, height: 1.6 },
    flat: [["wall_window", 4, 0.5], ["wall_window", 5, 0.5], ["wall_window", 15, 0.5], ["wall_window", 17, 0.5]],
    furniture: [
      ["shelf_books", 1, 3], ["plant_fern", 2, 2], ["table_desk", 9, 3], ["globe", 13, 3],
      ["plant_fern", 17, 2], ["shelf_books_dark", 18, 3],
      ...row("table_long", [2, 4, 6, 12, 14, 16], 5), ...row("chair_wood", [2, 3, 4, 5, 6, 7, 12, 13, 14, 15, 16, 17], 6),
      ...row("table_long", [2, 4, 6, 12, 14, 16], 7), ...row("chair_wood", [2, 4, 5, 6, 7, 12, 13, 14, 15, 16, 17], 8),
      ["plant_bush", 1, 9], ["coat_rack", 18, 8], ["trash_bin", 18, 9],
    ],
    people: [
      ["greyHair", "down", 10, 2],
      ["redHair", "up", 5, 6], ["blackHair", "up", 13, 6], ["blackHair", "up", 6, 8], ["redHair", "up", 15, 8],
    ],
    spots: [{ x: 3, y: 8, label: "Your seat", actions: ["ATTEND_CLASS"] }],
  },

  Library: {
    floor: "carpet", wall: "woodPanel",
    flat: [["painting_landscape", 9, 0.5], ["painting_portrait", 11, 0.5], ["rug_royal", 9, 5]],
    furniture: [
      ...row("shelf_books", [1, 3, 5, 7, 13, 15, 17], 3), ...row("shelf_books_dark", [2, 4, 6, 14, 16, 18], 3),
      ["floor_lamp", 8, 3], ["table_desk", 9, 3], ["book_stack", 11, 3], ["floor_lamp", 12, 3],
      ["shelf_low_books", 6, 5], ["shelf_low_books", 13, 5],
      ["table_long", 2, 7], ["table_long", 4, 7], ...row("chair_cushion", [2, 3, 4, 5], 6),
      ["scroll_table", 8, 7], ["candelabra", 11, 7],
      ["table_long", 14, 7], ["table_long", 16, 7], ...row("chair_cushion", [14, 15, 16, 17], 6),
      ["globe", 1, 9], ["plant_fern", 6, 9], ["plant_fern", 13, 9], ["telescope", 18, 9],
    ],
    people: [["blackHair", "down", 10, 2], ["redHair", "down", 4, 6], ["redHair", "down", 15, 6], ["blackHair", "down", 16, 6]],
    spots: [
      { x: 3, y: 8, label: "Reading table", actions: ["SELF_STUDY"] },
      { x: 8, y: 8, label: "Assignment table", actions: ["ASSIGNMENT"] },
      { x: 15, y: 8, label: "Group study table", actions: ["GROUP_STUDY"] },
    ],
  },

  "Computer lab": {
    floor: "metal", wall: "tech",
    flat: [["console_wall_panel", 4, 0.5], ["wall_neon_sign", 7, 0.5], ["console_wall_panel", 16, 0.5]],
    furniture: [
      ...row("shelf_server", [1, 2, 17, 18], 3), ["crate_tech", 7, 3], ["computer_workstation", 9, 3], ["console_hologram", 12, 3],
      ...row("computer_crt", [2, 3, 4, 5, 6, 7, 12, 13, 14, 15, 16, 17], 5),
      ...row("chair_office", [2, 3, 4, 5, 6, 7, 12, 13, 14, 15, 16, 17], 6),
      ...row("computer_crt", [2, 3, 4, 5, 6, 7, 12, 13, 14, 15, 16, 17], 7),
      ...row("chair_office", [2, 4, 5, 6, 7, 12, 13, 14, 15, 16, 17], 8),
      ["plant_alien", 1, 9], ["trash_bin", 18, 9],
    ],
    people: [["bald", "down", 10, 2], ["redHair", "up", 6, 6], ["blackHair", "up", 13, 6], ["redHair", "up", 16, 8]],
    spots: [{ x: 3, y: 8, label: "Free computer", actions: ["ATTEND_LAB"] }],
  },

  Clinic: {
    floor: "lab", wall: "lab",
    flat: [["wall_window", 4, 0.5], ["wall_window", 6, 0.5], ["wall_clock", 10, 0.5], ["wall_window", 13, 0.5], ["wall_window", 17, 0.5]],
    furniture: [
      ...row("bed_medical", [1, 3, 5, 7], 3), ["plant_flowers", 9, 2],
      ["coat_rack", 15, 3], ["shelf_potions", 16, 3], ["shelf_potions", 17, 3], ["fridge_scifi", 18, 3],
      ["table_desk", 13, 5], ["chair_cushion", 13, 6], ["trash_bin", 12, 5],
      ["chair_bench", 2, 7], ["chair_bench", 4, 7], ["vase_blue", 6, 7],
      ["plant_fern", 1, 9], ["barrel_water", 17, 9], ["plant_flowers", 18, 9],
    ],
    people: [["bald", "down", 14, 4], ["blackHair", "down", 2, 7], ["redHair", "down", 5, 7]],
    spots: [{ x: 14, y: 6, label: "Doctor", actions: ["VISIT_DOCTOR"] }],
  },

  "Game house": {
    floor: "checker", wall: "brick",
    flat: [["wall_neon_sign", 5, 0.5], ["banner_blue", 9, 0.5], ["banner_red", 11, 0.5], ["wall_neon_sign", 14, 0.5], ["rug_blue", 9, 6]],
    furniture: [
      ...row("arcade_cabinet", [1, 2, 3, 4, 5], 3), ["neon_lamp", 7, 2], ["trash_bin", 8, 2],
      ["tv_set", 10, 2], ["couch_red", 9, 4], ["couch_blue", 11, 4],
      ["vending_machine", 17, 3], ["vending_machine", 18, 3],
      ["table_round", 14, 7], ["chair_stool", 13, 7], ["chair_stool", 15, 7],
      ["couch_blue", 2, 8], ["chest_wood", 6, 9], ["piano", 15, 9], ["plant_cactus", 18, 9],
    ],
    people: [["blackHair", "up", 2, 4], ["redHair", "down", 15, 7], ["blackHair", "down", 11, 4]],
    spots: [
      { x: 3, y: 4, label: "Arcade", actions: ["ADDA"] },
      { x: 14, y: 8, label: "Carrom table", actions: ["ADDA"] },
    ],
  },

  "Your room": {
    floor: "planks", wall: "wallpaper",
    flat: [
      ["wall_window", 4, 0.5], ["wall_window", 6, 0.5], ["wall_mirror", 9, 0.5], ["painting_landscape", 11, 0.5],
      ["wall_window", 13, 0.5], ["wall_window", 17, 0.5], ["rug_round", 9, 6],
    ],
    furniture: [
      ["bed_single_blue", 1, 3], ["table_desk", 3, 2], ["chair_office", 3, 3], ["shelf_low_books", 5, 2],
      ["floor_lamp", 7, 3], ["wardrobe_wood", 8, 3], ["dresser_wood", 9, 2], ["wardrobe_wood", 11, 3], ["coat_rack", 12, 3],
      ["shelf_low_books", 14, 2], ["table_desk", 15, 2], ["chair_office", 16, 3], ["bed_single_red", 18, 3],
      ["chair_armchair", 6, 7], ["table_round", 13, 7], ["chair_wood", 14, 7],
      ["plant_fern", 1, 9], ["chest_wood", 5, 9], ["trash_bin", 17, 9], ["plant_bush", 18, 9],
    ],
    people: [["redHair", "down", 14, 7]],
    spots: [
      { x: 2, y: 3, label: "Bed", actions: ["SLEEP"] },
      { x: 4, y: 3, label: "Study desk", actions: ["SELF_STUDY"] },
      { x: 7, y: 7, label: "Armchair", actions: ["SCROLL_PHONE"] },
    ],
  },

  // One room, five clubs: one in each corner and the Developer Hub at the top in the middle
  "Club room": {
    floor: "darkPlanks", wall: "stone",
    signs: [
      ["Sports Club", 3.5, 1.5], ["Developer Hub", 10, 1.5], ["Computer Club", 16.5, 1.5],
      ["App Forum", 3, 5.6], ["EEE Club", 16, 5.6],
    ],
    balls: [["football", 3.4, 2.5], ["basketball", 4.4, 2.6], ["football", 2.6, 2.7]],
    flat: [
      ["banner_green", 4, 0.2], ["banner_red", 5, 0.2],
      ["wall_neon_sign", 7.5, 0.5], ["console_wall_panel", 12.5, 0.5],
      ["console_wall_panel", 14, 0.5], ["banner_blue", 18, 0.5],
      ["rug_royal", 9, 6],
    ],
    furniture: [
      // Sports Club: trophies, a statue, a bench to rest on
      ["shelf_display", 1, 3], ["chest_gold", 5, 2], ["statue_hero", 5, 4], ["chair_bench", 2, 4],
      // Developer Hub: big screens and a hologram desk
      ["grandfather_clock", 6, 3], ["computer_workstation", 7, 3], ["chair_office", 7, 4], ["neon_lamp", 9, 2],
      ["computer_holo_desk", 11, 3], ["chair_office", 12, 4], ["floor_lamp", 13, 3],
      // Computer Club: old and new computers between two servers
      ["shelf_server", 14, 3], ["computer_retro", 15, 3], ["computer_crt", 16, 3], ["computer_crt", 17, 3], ["shelf_server", 18, 3],
      ["chair_office", 15, 4], ["chair_office", 17, 4],
      // App Forum: a table to talk over apps, with laptops
      ["computer_laptop", 1, 7], ["table_long", 2, 7], ["computer_laptop", 4, 7], ...row("chair_cushion", [2, 3], 6),
      ["plant_cactus", 1, 9], ["book_stack", 5, 9],
      // EEE Club: control desks, a generator and an antenna
      ["console_control", 14, 7], ["console_reactor", 17, 7], ["console_comms", 18, 7],
      ["crate_tech", 14, 9], ["specimen_tank", 18, 9],
      // The middle
      ["plant_bush", 7, 9], ["plant_bush", 12, 9],
    ],
    people: [
      ["redHair", "up", 8, 4], ["blackHair", "up", 17, 4], ["redHair", "down", 3, 6], ["bald", "down", 15, 8],
    ],
    spots: [
      { x: 4, y: 4, label: "Sports Club", actions: ["CLUB"] },
      { x: 10, y: 4, label: "Developer Hub", actions: ["CLUB"] },
      { x: 16, y: 4, label: "Computer Club", actions: ["CLUB"] },
      { x: 3, y: 8, label: "App Forum", actions: ["CLUB"] },
      { x: 16, y: 8, label: "EEE Club", actions: ["CLUB"] },
    ],
  },

  "Student's house": {
    floor: "darkPlanks", wall: "plaster",
    flat: [
      ["wall_window", 4, 0.5], ["painting_portrait", 7, 0.5], ["wall_clock", 10, 0.5],
      ["painting_landscape", 13, 0.5], ["wall_window", 16, 0.5], ["rug_red", 11, 6],
    ],
    furniture: [
      ["shelf_pantry", 1, 3], ["stove_iron", 2, 2], ["fridge_scifi", 3, 3], ["table_long", 2, 6], ...row("chair_wood", [2, 3], 5),
      ["tv_set", 12, 2], ["floor_lamp", 14, 3], ["couch_blue", 11, 4], ["plant_bush", 18, 2], ["grandfather_clock", 18, 4],
      ["table_round", 7, 6], ["chair_wood", 8, 6], ["book_stack", 7, 7],
      ["plant_flowers", 1, 9], ["vase_amphora", 14, 9], ["chest_wood", 17, 9],
    ],
    people: [["blackHair", "down", 8, 6], ["bald", "down", 15, 6]],
    spots: [{ x: 6, y: 6, label: "Teach the child", actions: ["TUITION"] }],
  },

  "Campus shop": {
    floor: "checker", wall: "plaster",
    flat: [["wall_window", 5, 0.5], ["wall_clock", 10, 0.5], ["wall_neon_sign", 14.5, 0.5], ["rug_round", 9, 7]],
    furniture: [
      // Food & drinks: a pantry, a fridge and a stove behind the counter
      ["shelf_pantry", 1, 3], ["fridge_scifi", 2, 3], ["stove_iron", 4, 2], ["table_long", 2, 4],
      // Stationery: books, and a desk to pay at
      ["shelf_books", 6, 3], ["shelf_low_books", 7, 2], ["shelf_books_dark", 9, 3], ["table_desk", 7, 4],
      // Pharmacy: shelves of medicine
      ["shelf_potions", 11, 3], ["shelf_potions", 12, 3], ["shelf_potions", 14, 3], ["table_desk", 12, 4],
      // Gadgets & clothes: a coat rack, a wardrobe and a display
      ["coat_rack", 16, 3], ["wardrobe_wood", 18, 3], ["computer_laptop", 17, 2], ["table_long", 16, 4],
      // Caps, glasses & bags: a counter in the middle of the floor, a display and a rack of caps
      ["table_long", 15, 7], ["shelf_display", 18, 8], ["coat_rack", 14, 8],
      // The shop floor
      ["vending_machine", 1, 9], ["crate_tech", 2, 9], ["plant_fern", 6, 9], ["trash_bin", 8, 9],
      ["plant_flowers", 13, 9], ["barrel_water", 17, 9], ["plant_bush", 18, 9],
    ],
    people: [
      ["redHair", "down", 3, 3], ["blackHair", "down", 8, 3], ["bald", "down", 13, 3], ["greyHair", "down", 17, 3],
      ["redHair", "up", 16, 8],
    ],
    spots: [
      { x: 3, y: 5, label: "Food & drinks", shop: "FOOD" },
      { x: 8, y: 5, label: "Stationery & books", shop: "STATIONERY" },
      { x: 13, y: 5, label: "Pharmacy", shop: "PHARMACY" },
      { x: 17, y: 5, label: "Gadgets & clothes", shop: "GADGETS" },
      { x: 16, y: 6, label: "Caps, glasses & bags", shop: "ACCESSORIES" },
    ],
  },
};

/** The same piece at several x positions on one row. */
function row(name, xs, y) {
  return xs.map((x) => [name, x, y]);
}

/**
 * Builds one room: the tile numbers to draw, which tiles are solid, and where every piece and person goes.
 * Throws if a piece stands on a wall or on another piece, so a mistake shows up in `npm test` and not in the game.
 */
export function buildRoom(name) {
  const room = ROOMS[name];
  const door = { x: WIDTH / 2, y: HEIGHT - 1 };
  const tiles = Array.from({ length: HEIGHT }, (_, y) =>
    Array.from({ length: WIDTH }, (_, x) => {
      if (x === door.x && y === door.y) return DOOR_MAT;
      if (x === 0 || x === WIDTH - 1) return EMPTY;
      if (y === HEIGHT - 1) return WALL_CAP;
      if (y < 2) return (y + 1) * TILESET_COLUMNS + WALLS[room.wall];
      return FLOORS[room.floor];
    }),
  );
  // Everything but the floor is solid, and the door is open
  const solid = tiles.map((cells, y) => cells.map((tile) => y < 2 || tile === WALL_CAP || tile === EMPTY));

  const pieces = [];
  for (const [piece, x, y] of room.furniture) {
    const [width, height] = SOLID[piece];
    pieces.push({ name: piece, x, y, width, height, flat: false });
    for (let dy = 0; dy < height; dy++) {
      for (let dx = 0; dx < width; dx++) {
        const tx = x + dx;
        const ty = y - dy;
        if (solid[ty][tx]) throw new Error(`${name}: ${piece} at ${tx},${ty} is on a wall or on another piece`);
        solid[ty][tx] = true;
      }
    }
  }
  for (const [piece, x, y] of room.flat) {
    const [width, height] = FLAT[piece];
    pieces.push({ name: piece, x, y, width, height, flat: true });
  }

  const people = room.people.map(([who, facing, x, y]) => ({ frame: PEOPLE[who][facing], x, y }));
  for (const { x, y } of people) solid[y][x] = true;

  const signs = (room.signs ?? []).map(([text, x, y]) => ({ text, x, y }));
  const balls = (room.balls ?? []).map(([kind, x, y]) => ({ kind, x, y }));
  return { name, width: WIDTH, height: HEIGHT, door, tiles, solid, pieces, people, signs, balls, board: room.board, spots: room.spots };
}
