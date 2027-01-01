import Phaser from "phaser";
import { ICON_SIZE, pixelsOf } from "./itemIcons.js";
import { paintOutfit } from "./outfits.js";

const WALKING_SPEED = 90;
const TILE = 16;

// The character's standing pictures in campus-tiles.png. The two walking pictures are one and two rows below each.
const STANDING = { left: 23, down: 24, up: 25, right: 26 };
const TILES_PER_ROW = 27;
const DIRECTIONS = ["left", "down", "up", "right"];
const PLAYER_TEXTURE = "player-custom";
const PLAYER_FRAMES = { left: 0, down: 1, up: 2, right: 3 };
const DEFAULT_DRESS_COLOR = "#e11d48";
const SHADE_FACTOR = 0.78;

function hexToRgb(hex) {
  if (typeof hex !== "string") return hexToRgb(DEFAULT_DRESS_COLOR);
  const cleaned = hex.trim().replace(/^#/, "");
  const full =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : cleaned;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return hexToRgb(DEFAULT_DRESS_COLOR);
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function normalizeHex(hex) {
  const [r, g, b] = hexToRgb(hex);
  const part = (v) => v.toString(16).padStart(2, "0");
  return `#${part(r)}${part(g)}${part(b)}`;
}

// Matches every green shirt pixel even if the browser applies PNG gAMA / Display-P3 color shifting.
// In all 12 student frames, every non-shirt pixel has g - r <= -2, while shirt pixels have g - r >= +60.
function isShirtPixel(r, g, b, a) {
  return a >= 128 && g - r > 30 && g > b;
}

// The pants are the two beige colours (197,185,147) and (214,212,170): red a little above green, blue well below.
// No skin, hair or shoe pixel has red and green this close together.
function isPantsPixel(r, g, b, a) {
  return a >= 128 && r >= g && r - g <= 20 && g - b >= 25 && b >= 110;
}

/**
 * Builds the player's 12 frames (4 directions x 3 steps) in their own colours: the shirt and pants recoloured,
 * and the worn accessories (cap, glasses, gamchha, backpack) painted in.
 * @param outfit what is worn, from Java: { PANTS: { id, colour }, HEAD: ..., FACE: ..., NECK: ..., BACK: ... }
 */
function buildRecoloredPlayerCanvas(sourceImage, dressHex, outfit) {
  const canvas = document.createElement("canvas");
  canvas.width = DIRECTIONS.length * TILE;
  canvas.height = 3 * TILE;

  const ctx = canvas.getContext("2d", { willReadFrequently: true, colorSpace: "srgb" });
  ctx.imageSmoothingEnabled = false;

  DIRECTIONS.forEach((direction, col) => {
    const base = STANDING[direction];
    for (let row = 0; row < 3; row++) {
      const tileIndex = base + row * TILES_PER_ROW;
      const sx = (tileIndex % TILES_PER_ROW) * TILE;
      const sy = Math.floor(tileIndex / TILES_PER_ROW) * TILE;
      ctx.drawImage(sourceImage, sx, sy, TILE, TILE, col * TILE, row * TILE, TILE, TILE);
    }
  });

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  recolour(imageData.data, isShirtPixel, dressHex);
  if (outfit?.PANTS) recolour(imageData.data, isPantsPixel, outfit.PANTS.colour);
  ctx.putImageData(imageData, 0, 0);

  // Accessories, frame by frame, because each frame has the head at its own height
  DIRECTIONS.forEach((direction, col) => {
    for (let row = 0; row < 3; row++) {
      const frame = ctx.getImageData(col * TILE, row * TILE, TILE, TILE);
      paintOutfit(frame, direction, outfit);
      ctx.putImageData(frame, col * TILE, row * TILE);
    }
  });
  return canvas;
}

/** Paints every pixel that `matches` in a new colour: the lighter ones in the colour, the darker ones a shade darker. */
function recolour(data, matches, hex) {
  const main = hexToRgb(hex);
  const shadow = main.map((v) => Math.max(0, Math.min(255, Math.round(v * SHADE_FACTOR))));

  // Find brightness range dynamically so PNG gamma correction never misses shadow pixels.
  let minG = 255;
  let maxG = 0;
  const indices = [];
  for (let i = 0; i < data.length; i += 4) {
    if (matches(data[i], data[i + 1], data[i + 2], data[i + 3])) {
      indices.push(i);
      if (data[i + 1] < minG) minG = data[i + 1];
      if (data[i + 1] > maxG) maxG = data[i + 1];
    }
  }

  const splitG = (minG + maxG) / 2;
  const hasTwoShades = maxG - minG > 4;

  for (const i of indices) {
    const color = hasTwoShades && data[i + 1] < splitG ? shadow : main;
    data[i] = color[0];
    data[i + 1] = color[1];
    data[i + 2] = color[2];
  }
}

/**
 * Ensures the player's spritesheet and walk animations exist, in the right shirt colour and outfit
 * ("outfit" in the registry). NPCs keep using "tiles".
 */
export function ensurePlayerTexture(scene, dressColor) {
  const targetHex = normalizeHex(dressColor || scene.registry.get("dressColor") || DEFAULT_DRESS_COLOR);
  const outfit = scene.registry.get("outfit") ?? {};
  const look = JSON.stringify({ shirt: targetHex, outfit });

  if (scene.textures.exists(PLAYER_TEXTURE) && scene.registry.get("appliedLook") === look) {
    return PLAYER_TEXTURE;
  }

  const sourceImage = scene.textures.get("tiles").getSourceImage();
  const sheetCanvas = buildRecoloredPlayerCanvas(sourceImage, targetHex, outfit);

  for (const direction of DIRECTIONS) {
    const key = `walk-${direction}`;
    if (scene.anims.exists(key)) scene.anims.remove(key);
  }
  if (scene.textures.exists(PLAYER_TEXTURE)) scene.textures.remove(PLAYER_TEXTURE);

  scene.textures.addSpriteSheet(PLAYER_TEXTURE, sheetCanvas, {
    frameWidth: TILE,
    frameHeight: TILE,
  });

  DIRECTIONS.forEach((direction, col) => {
    scene.anims.create({
      key: `walk-${direction}`,
      frames: scene.anims.generateFrameNumbers(PLAYER_TEXTURE, {
        frames: [col + DIRECTIONS.length, col, col + 2 * DIRECTIONS.length, col],
      }),
      frameRate: 8,
      repeat: -1,
    });
  });

  scene.registry.set("appliedLook", look);
  return PLAYER_TEXTURE;
}

/** Updates an existing player sprite when the dress colour or the outfit changes. */
export function applyPlayerDressColor(scene, player, dressColor) {
  if (!player) return;
  const textureKey = ensurePlayerTexture(scene, dressColor);
  player.setTexture(textureKey, PLAYER_FRAMES[player.facing ?? "down"]);
}

/** Adds the walking student to a scene. The campus and every room use the same one. */
export function addPlayer(scene, x, y, solidLayers, dressColor) {
  const textureKey = ensurePlayerTexture(scene, dressColor);
  const player = scene.physics.add.sprite(x, y, textureKey, PLAYER_FRAMES.down);
  player.body.setSize(10, 8).setOffset(3, 8); // only the feet bump into things
  player.setCollideWorldBounds(true);
  player.facing = "down";

  for (const layer of solidLayers) {
    layer.setCollisionByExclusion([-1]);
    scene.physics.add.collider(player, layer);
  }

  addNameTag(scene, player);
  addHeldItem(scene, player);
  return player;
}

// Where the hand is, from the middle of the player (in campus pixels), for each way the player can face
const HAND = { down: [5, 3], up: [5, 2], left: [-5, 3], right: [5, 3] };
const HELD_SCALE = 0.6; // the 12-pixel icon is drawn about 7 pixels big, the size of a thing in a hand

/** The bag item in the player's hand ("heldItem" in the registry, set by React), drawn next to the hand. */
function addHeldItem(scene, player) {
  player.heldItem = scene.add.image(player.x, player.y, "__DEFAULT").setVisible(false);

  const show = (item) => {
    player.heldItem.setVisible(Boolean(item));
    if (item) player.heldItem.setTexture(itemTexture(scene, item));
  };
  show(scene.registry.get("heldItem"));
  const onChange = (_registry, item) => show(item);
  scene.registry.events.on("changedata-heldItem", onChange);

  const follow = () => {
    const [dx, dy] = HAND[player.facing ?? "down"];
    player.heldItem
      .setPosition(player.x + dx * player.scaleX, player.y + dy * player.scaleY)
      .setScale(HELD_SCALE * player.scaleX)
      .setFlipX(player.facing === "left")
      // Facing away, the hand is behind the body
      .setDepth(player.depth + (player.facing === "up" ? -0.5 : 0.5));
  };
  scene.events.on(Phaser.Scenes.Events.POST_UPDATE, follow);

  const cleanUp = () => {
    scene.events.off(Phaser.Scenes.Events.POST_UPDATE, follow);
    scene.registry.events.off("changedata-heldItem", onChange);
    scene.events.off(Phaser.Scenes.Events.SHUTDOWN, cleanUp);
    scene.events.off(Phaser.Scenes.Events.DESTROY, cleanUp);
  };
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, cleanUp);
  scene.events.once(Phaser.Scenes.Events.DESTROY, cleanUp);
}

/** Turns an item's pixel icon into a Phaser texture, once, and gives its name. Textures are shared by all scenes. */
function itemTexture(scene, { id, colour }) {
  const key = `item-${id}`;
  if (!scene.textures.exists(key)) {
    const canvas = scene.textures.createCanvas(key, ICON_SIZE, ICON_SIZE);
    const context = canvas.getContext();
    for (const pixel of pixelsOf(id, colour)) {
      context.fillStyle = pixel.colour;
      context.fillRect(pixel.x, pixel.y, 1, 1);
    }
    canvas.refresh();
  }
  return key;
}

/** The name the player typed on the setup page, floating above their head. */
function addNameTag(scene, player) {
  const name = scene.registry.get("playerName") ?? "";
  const text = scene.add.text(0, 0, name, {
    fontFamily: "monospace",
    fontSize: "6px",
    fontStyle: "bold",
    color: "#fef3c7",
    resolution: 6, // sharp letters when the camera zooms in
  });

  // A little wooden sign, drawn pixel by pixel like the buttons of the pixel UI. 0,0 is the tip of the arrow.
  const width = 2 * Math.ceil((text.width + 6) / 2); // even, so the arrow sits in the middle
  const height = Math.ceil(text.height) + 2;
  const left = -width / 2;
  const top = -3 - height;
  const sign = scene.add.graphics();
  sign.fillStyle(0x1a0f08).fillRect(left - 1, top - 1, width + 2, height + 2); // dark outline
  sign.fillStyle(0x6b4423).fillRect(left, top, width, height); // wood
  sign.fillStyle(0x9a6a3a).fillRect(left, top, width, 1); // light top edge
  sign.fillStyle(0x4a2e17).fillRect(left, top + height - 1, width, 1); // shadow at the bottom
  sign.fillStyle(0x1a0f08).fillRect(-2, -2, 5, 1).fillRect(-1, -1, 3, 1).fillRect(0, 0, 1, 1); // arrow outline
  sign.fillStyle(0x4a2e17).fillRect(-1, -2, 3, 1).fillRect(0, -1, 1, 1); // inside of the arrow
  text.setOrigin(0.5).setPosition(0, top + height / 2);

  player.nameTag = scene.add
    .container(player.x, player.y, [sign, text])
    .setVisible(name !== "")
    .setDepth(100000); // always in front of furniture and people

  // After the physics has moved the player this frame, so the tag doesn't trail behind
  const follow = () => {
    player.nameTag.setScale(player.scaleX); // inside rooms the player is drawn bigger
    player.nameTag.setPosition(player.x, player.y - player.displayHeight / 2);
  };
  scene.events.on(Phaser.Scenes.Events.POST_UPDATE, follow);
  // A room's scene is started again on every visit, so don't keep the old listener
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => scene.events.off(Phaser.Scenes.Events.POST_UPDATE, follow));
}

/** Moves the player with the arrow keys or WASD. Call it from the scene's update(). */
export function walk(player, keys) {
  const { UP, DOWN, LEFT, RIGHT, W, A, S, D } = keys;
  const x = Number(RIGHT.isDown || D.isDown) - Number(LEFT.isDown || A.isDown);
  const y = Number(DOWN.isDown || S.isDown) - Number(UP.isDown || W.isDown);

  // normalize() stops the player from walking faster diagonally. A player drawn bigger (inside rooms) walks faster too.
  const direction = new Phaser.Math.Vector2(x, y).normalize().scale(WALKING_SPEED * player.scaleX);
  player.setVelocity(direction.x, direction.y);

  if (x === 0 && y === 0) {
    stand(player);
    return;
  }
  if (x !== 0) {
    player.facing = x < 0 ? "left" : "right";
  } else {
    player.facing = y < 0 ? "up" : "down";
  }
  player.anims.play(`walk-${player.facing}`, true);
}

export function stand(player) {
  player.setVelocity(0, 0);
  player.anims.stop();
  player.setFrame(PLAYER_FRAMES[player.facing ?? "down"]);
}
