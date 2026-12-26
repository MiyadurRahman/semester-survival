import Phaser from "phaser";
import tilesetImage from "../assets/rooms/interior_tileset.png";
import { bus } from "./bus.js";
import { buildRoom, ROOM_TILE as TILE, WALL_COLOUR } from "./interiors.js";
import { addPlayer, applyPlayerDressColor, stand, walk } from "./player.js";

// Every furniture picture, by its file name: { "../assets/rooms/furniture/bed_medical.png": url, ... }
const FURNITURE = import.meta.glob("../assets/rooms/furniture/*.png", { eager: true, import: "default" });

// The campus characters are 16 pixels; the room pictures are 32. So inside, people are drawn twice as big.
const PEOPLE_SCALE = 2;
const SPOT_DISTANCE = 20;
const ON_TOP = 10000;

const centreOf = (tile) => tile * TILE + TILE / 2;
const furnitureKey = (name) => `furniture-${name}`;

/** The inside of one building. The campus sleeps while the player is in here, and wakes up when they walk out. */
export default class InteriorScene extends Phaser.Scene {
  constructor() {
    super("Interior");
  }

  init({ place }) {
    this.place = place;
  }

  preload() {
    this.load.image("room-tiles", tilesetImage);
    for (const [path, url] of Object.entries(FURNITURE)) {
      this.load.image(furnitureKey(path.split("/").pop().replace(".png", "")), url);
    }
  }

  create() {
    const room = buildRoom(this.place.name);
    this.room = room;

    this.addLayer(room.tiles);
    // An invisible layer of the solid tiles: walls, furniture and people. The player bumps into it.
    const solid = this.addLayer(room.solid.map((cells) => cells.map((isSolid) => (isSolid ? 0 : -1)))).setVisible(false);
    if (room.board) this.drawBoard(room.board);
    room.balls.forEach((ball) => this.drawBall(ball));
    this.addPieces(room.pieces);
    this.addPeople(room.people);

    // The player starts just inside the door, facing into the room
    this.player = addPlayer(
      this,
      centreOf(room.door.x),
      centreOf(room.door.y - 1),
      [solid],
      this.registry.get("dressColor"),
    );
    this.player.setScale(PEOPLE_SCALE);
    this.player.facing = "up";
    stand(this.player);
    this.addLabels(room);

    this.physics.world.setBounds(0, 0, room.width * TILE, room.height * TILE);
    this.cameras.main.setBackgroundColor(WALL_COLOUR);
    this.fitCamera();
    this.scale.on("resize", this.fitCamera, this);

    this.keys = this.input.keyboard.addKeys("UP,DOWN,LEFT,RIGHT,W,A,S,D,E");
    bus.on("leave-place", this.leaveSpot, this);
    bus.on("player-appearance-changed", this.updateAppearance, this);
    // SHUTDOWN comes when the player walks out, DESTROY when the whole game closes
    const cleanUp = () => {
      this.scale.off("resize", this.fitCamera, this);
      bus.off("leave-place", this.leaveSpot, this);
      bus.off("player-appearance-changed", this.updateAppearance, this);
      this.events.off(Phaser.Scenes.Events.SHUTDOWN, cleanUp);
      this.events.off(Phaser.Scenes.Events.DESTROY, cleanUp);
    };
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, cleanUp);
    this.events.once(Phaser.Scenes.Events.DESTROY, cleanUp);
  }

  update() {
    walk(this.player, this.keys);
    // Things lower on the screen are drawn in front, so the player can stand in front of a shelf or behind a chair
    this.player.setDepth(this.player.y + TILE / 2);

    // Walking out through the door, back to the campus
    if (this.player.y > this.room.door.y * TILE + 4) {
      stand(this.player);
      this.scene.stop();
      this.scene.wake("Campus");
      return;
    }

    const spot = this.room.spots.find((s) => this.isNear(s));
    this.hint
      .setVisible(Boolean(spot))
      .setText(spot ? `Press E: ${spot.label}` : "")
      .setPosition(this.player.x, this.player.y - TILE * 0.75);

    if (spot && Phaser.Input.Keyboard.JustDown(this.keys.E)) {
      stand(this.player);
      this.scene.pause();
      bus.emit("enter-place", {
        name: this.place.name,
        spot: spot.label,
        only: spot.actions ?? [],
        activities: spot.comingSoon ?? [],
      });
    }
  }

  addLayer(tiles) {
    const map = this.make.tilemap({ data: tiles, tileWidth: TILE, tileHeight: TILE });
    return map.createLayer(0, map.addTilesetImage("room-tiles"));
  }

  /** Each piece is its own picture, standing on its bottom-left tile. */
  addPieces(pieces) {
    for (const { name, x, y, flat } of pieces) {
      const bottom = (y + 1) * TILE;
      this.add.image(x * TILE, bottom, furnitureKey(name)).setOrigin(0, 1).setDepth(flat ? 1 : bottom);
    }
  }

  addPeople(people) {
    for (const { frame, x, y } of people) {
      this.add.sprite(centreOf(x), centreOf(y), "tiles", frame).setScale(PEOPLE_SCALE).setDepth((y + 1) * TILE);
    }
  }

  /** None of the packs has a blackboard, so we draw one: a wooden frame, a green board and a bit of chalk. */
  drawBoard({ x, y, width, height }) {
    const left = x * TILE;
    const top = y * TILE;
    const w = width * TILE;
    const h = height * TILE;
    const pen = this.add.graphics().setDepth(1);
    pen.fillStyle(0x8b5a2b).fillRect(left, top, w, h);
    pen.fillStyle(0x24523f).fillRect(left + 3, top + 3, w - 6, h - 6);
    pen.lineStyle(2, 0xe2e8f0, 0.7);
    pen.lineBetween(left + 14, top + 14, left + 80, top + 14);
    pen.lineBetween(left + 14, top + 24, left + 60, top + 24);
    pen.strokeCircle(left + w - 40, top + h / 2, 10);
  }

  /** The pack has no sports gear either: a football is white with black patches, a basketball orange with lines. */
  drawBall({ kind, x, y }) {
    const cx = x * TILE;
    const cy = y * TILE;
    const r = 6;
    const pen = this.add.graphics().setDepth(cy + r);
    pen.fillStyle(0x000000, 0.25).fillEllipse(cx, cy + r, r * 2, 4); // shadow
    if (kind === "football") {
      pen.fillStyle(0xf8fafc).fillCircle(cx, cy, r);
      pen.fillStyle(0x1e293b).fillCircle(cx, cy, 2).fillCircle(cx - 4, cy - 3, 1.5).fillCircle(cx + 4, cy - 3, 1.5);
      pen.fillCircle(cx - 3, cy + 4, 1.5).fillCircle(cx + 3, cy + 4, 1.5);
    } else {
      pen.fillStyle(0xea7a1f).fillCircle(cx, cy, r);
      pen.lineStyle(1, 0x3b1d08).lineBetween(cx - r, cy, cx + r, cy).lineBetween(cx, cy - r, cx, cy + r);
    }
    pen.lineStyle(1, 0x1e293b).strokeCircle(cx, cy, r);
  }

  addLabels(room) {
    const style = {
      fontFamily: "monospace",
      fontSize: "12px",
      color: "#ffffff",
      backgroundColor: "#1e293bcc",
      padding: { x: 4, y: 2 },
      resolution: 4, // keeps the letters sharp when the camera zooms in
    };
    // The room fills the screen, so its name goes on the dark bottom wall, away from the health bars and the pictures
    this.add.text(TILE, centreOf(room.door.y), room.name, style).setOrigin(0, 0.5).setDepth(ON_TOP);
    this.add.text(centreOf(room.door.x), centreOf(room.door.y), "Exit", style).setOrigin(0.5).setDepth(ON_TOP);

    // Name boards, like the clubs in the club room
    const sign = { ...style, color: "#fef3c7", backgroundColor: "#78350fe6", padding: { x: 6, y: 3 } };
    for (const { text, x, y } of room.signs) {
      this.add.text(x * TILE, y * TILE, text, sign).setOrigin(0.5).setDepth(ON_TOP - 1);
    }
    this.hint = this.add.text(0, 0, "", style).setOrigin(0.5).setVisible(false).setDepth(ON_TOP);
  }

  /**
   * Shows the whole room as big as fits on the screen. The zoom is a whole number (2 on a laptop, 3 on a big
   * screen), because pixel art looks uneven at in-between sizes.
   */
  fitCamera() {
    const width = this.room.width * TILE;
    const height = this.room.height * TILE;
    const fits = Math.min(this.scale.width / width, this.scale.height / height);
    const zoom = Phaser.Math.Clamp(Math.floor(fits), 1, 3);
    this.cameras.main.setSize(this.scale.width, this.scale.height).setZoom(zoom).centerOn(width / 2, height / 2);
  }

  isNear(spot) {
    const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, centreOf(spot.x), centreOf(spot.y));
    return distance < SPOT_DISTANCE;
  }

  updateAppearance({ dressColor }) {
    applyPlayerDressColor(this, this.player, dressColor);
  }

  leaveSpot() {
    if (this.scene.isPaused()) {
      this.input.keyboard.resetKeys();
      this.scene.resume();
    }
  }
}
