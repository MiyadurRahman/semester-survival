import Phaser from "phaser";
import rpgTiles from "../assets/room-tiles-rpg.png";
import indoorTiles from "../assets/room-tiles-indoors.png";
import cityTiles from "../assets/room-tiles-city.png";
import { bus } from "./bus.js";
import { TILE } from "./campusMap.js";
import { buildRoom, SHEETS } from "./interiors.js";
import { addPlayer, stand, walk } from "./player.js";

const IMAGES = { "room-rpg": rpgTiles, "room-indoors": indoorTiles, "room-city": cityTiles };
const SPOT_DISTANCE = 12;

const centreOf = (tile) => tile * TILE + TILE / 2;

/** The inside of one building. The campus sleeps while the player is in here, and wakes up when they walk out. */
export default class InteriorScene extends Phaser.Scene {
  constructor() {
    super("Interior");
  }

  init({ place }) {
    this.place = place;
  }

  preload() {
    for (const { key } of SHEETS) {
      this.load.image(key, IMAGES[key]);
    }
  }

  create() {
    const room = buildRoom(this.place.name);
    this.room = room;
    const { floor, rugs, walls, things, onWall } = room.layers;

    this.addLayer(floor);
    this.addLayer(rugs);
    const solidLayers = [this.addLayer(walls), this.addLayer(things)];
    this.addLayer(onWall);
    if (room.board) this.drawBoard(room.board);

    // The player starts just inside the door, facing into the room
    this.player = addPlayer(this, centreOf(room.door.x), centreOf(room.door.y - 1), solidLayers);
    this.player.facing = "up";
    stand(this.player);
    this.addPeople(room.people);
    this.addLabels(room);

    this.physics.world.setBounds(0, 0, room.width * TILE, room.height * TILE);
    this.cameras.main.setBackgroundColor("#0f172a");
    this.fitCamera();
    this.scale.on("resize", this.fitCamera, this);

    this.keys = this.input.keyboard.addKeys("UP,DOWN,LEFT,RIGHT,W,A,S,D,E");
    bus.on("leave-place", this.leaveSpot, this);
    // SHUTDOWN comes when the player walks out, DESTROY when the whole game closes
    const cleanUp = () => {
      this.scale.off("resize", this.fitCamera, this);
      bus.off("leave-place", this.leaveSpot, this);
      this.events.off(Phaser.Scenes.Events.SHUTDOWN, cleanUp);
      this.events.off(Phaser.Scenes.Events.DESTROY, cleanUp);
    };
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, cleanUp);
    this.events.once(Phaser.Scenes.Events.DESTROY, cleanUp);
  }

  update() {
    walk(this.player, this.keys);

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
      .setPosition(this.player.x, this.player.y - 14);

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
    let firstTile = 0;
    const tilesets = SHEETS.map(({ key, columns, rows }) => {
      const tileset = map.addTilesetImage(key, key, TILE, TILE, 0, 0, firstTile);
      firstTile += columns * rows;
      return tileset;
    });
    return map.createLayer(0, tilesets);
  }

  /** None of the packs has a blackboard, so we draw one: a wooden frame, green board and a bit of chalk. */
  drawBoard({ x, y, width, height }) {
    const left = x * TILE;
    const top = y * TILE + 4;
    const w = width * TILE;
    const h = height * TILE - 8;
    const pen = this.add.graphics();
    pen.fillStyle(0x8b5a2b).fillRect(left, top, w, h);
    pen.fillStyle(0x24523f).fillRect(left + 2, top + 2, w - 4, h - 4);
    pen.lineStyle(1, 0xe2e8f0, 0.7);
    pen.lineBetween(left + 8, top + 8, left + 40, top + 8);
    pen.lineBetween(left + 8, top + 13, left + 30, top + 13);
    pen.strokeCircle(left + w - 22, top + h / 2, 5);
  }

  addPeople(people) {
    for (const { frame, x, y } of people) {
      const person = this.physics.add.staticSprite(centreOf(x), centreOf(y), "tiles", frame);
      this.physics.add.collider(this.player, person);
    }
  }

  addLabels(room) {
    const style = {
      fontFamily: "monospace",
      fontSize: "8px",
      color: "#ffffff",
      backgroundColor: "#1e293bcc",
      padding: { x: 3, y: 2 },
      resolution: 4, // keeps the letters sharp when the camera zooms in
    };
    this.add.text((room.width * TILE) / 2, TILE / 2, room.name, style).setOrigin(0.5);
    this.add.text(centreOf(room.door.x), centreOf(room.door.y), "Exit", style).setOrigin(0.5);
    this.hint = this.add.text(0, 0, "", style).setOrigin(0.5).setVisible(false).setDepth(10);
  }

  /** Shows the whole room, as big as fits on the screen, leaving room for the bars at the top. */
  fitCamera() {
    const width = this.room.width * TILE;
    const height = this.room.height * TILE;
    const fits = Math.min(this.scale.width / width, this.scale.height / height) * 0.8;
    const zoom = Phaser.Math.Clamp(Math.floor(fits), 2, 4);
    this.cameras.main.setSize(this.scale.width, this.scale.height).setZoom(zoom).centerOn(width / 2, height / 2);
  }

  isNear(spot) {
    const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, centreOf(spot.x), centreOf(spot.y));
    return distance < SPOT_DISTANCE;
  }

  leaveSpot() {
    if (this.scene.isPaused()) {
      this.input.keyboard.resetKeys();
      this.scene.resume();
    }
  }
}
