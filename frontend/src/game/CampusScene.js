import Phaser from "phaser";
import tilesImage from "../assets/campus-tiles.png";
import { bus } from "./bus.js";
import { buildCampus, FOOTBALL_FIELD, MAP_HEIGHT, MAP_WIDTH, PLACES, START, TILE } from "./campusMap.js";

const WALKING_SPEED = 90;
const ZOOM = 3;
const DOOR_DISTANCE = 20;

// The character's standing pictures. The two walking pictures are one and two rows below each.
const STANDING = { left: 23, down: 24, up: 25, right: 26 };
const TILES_PER_ROW = 27;

const centreOf = (tile) => tile * TILE + TILE / 2;

/** The campus you walk around in. It only shows things: the rules of the game live in Java. */
export default class CampusScene extends Phaser.Scene {
  constructor() {
    super("Campus");
  }

  preload() {
    this.load.spritesheet("tiles", tilesImage, { frameWidth: TILE, frameHeight: TILE });
  }

  create() {
    const { ground, walls, things } = buildCampus();
    this.addLayer(ground);
    this.drawFootballField();
    const solidLayers = [this.addLayer(walls), this.addLayer(things)];

    this.createPlayer(solidLayers);
    this.createLabels();

    this.keys = this.input.keyboard.addKeys("UP,DOWN,LEFT,RIGHT,W,A,S,D,E");

    this.createMinimap();

    bus.on("leave-place", this.leavePlace, this);
    // Destroying the whole game sends DESTROY, not SHUTDOWN. Without this, a dead scene keeps listening.
    this.events.once(Phaser.Scenes.Events.DESTROY, () => bus.off("leave-place", this.leavePlace, this));
  }

  // Phaser calls this about 60 times a second.
  update() {
    this.walk();

    const place = PLACES.find((p) => this.isNear(p));
    this.hint.setVisible(Boolean(place)).setPosition(this.player.x, this.player.y - 14);

    if (place && Phaser.Input.Keyboard.JustDown(this.keys.E)) {
      this.scene.pause();
      bus.emit("enter-place", place);
    }
  }

  addLayer(tiles) {
    const map = this.make.tilemap({ data: tiles, tileWidth: TILE, tileHeight: TILE });
    return map.createLayer(0, map.addTilesetImage("tiles"));
  }

  /** The tile pack has no football field, so we draw the lines, goals and ball ourselves. */
  drawFootballField() {
    const left = FOOTBALL_FIELD.x * TILE + 14;
    const top = FOOTBALL_FIELD.y * TILE + 10;
    const width = FOOTBALL_FIELD.width * TILE - 28;
    const height = FOOTBALL_FIELD.height * TILE - 20;
    const right = left + width;
    const middleX = left + width / 2;
    const middleY = top + height / 2;

    const pen = this.add.graphics().lineStyle(1, 0xffffff);
    pen.strokeRect(left, top, width, height);
    pen.lineBetween(middleX, top, middleX, top + height);
    pen.strokeCircle(middleX, middleY, 16);

    // The box in front of each goal, then the goal itself
    pen.strokeRect(left, middleY - 26, 22, 52);
    pen.strokeRect(right - 22, middleY - 26, 22, 52);
    this.drawGoal(left - 9, middleY - 14);
    this.drawGoal(right, middleY - 14);

    pen.fillStyle(0x1e293b).fillCircle(middleX, middleY, 3.5);
    pen.fillStyle(0xffffff).fillCircle(middleX, middleY, 2.5);
  }

  drawGoal(x, y) {
    const width = 9;
    const height = 28;
    const pen = this.add.graphics().fillStyle(0xffffff, 0.35).fillRect(x, y, width, height);
    pen.lineStyle(1, 0xffffff, 0.6);
    for (let net = 4; net < height; net += 4) {
      pen.lineBetween(x, y + net, x + width, y + net);
    }
    pen.lineStyle(2, 0xffffff).strokeRect(x, y, width, height);
  }

  createPlayer(solidLayers) {
    this.player = this.physics.add.sprite(centreOf(START.x), centreOf(START.y), "tiles", STANDING.down);
    this.player.body.setSize(10, 8).setOffset(3, 8); // only the feet bump into things
    this.player.setCollideWorldBounds(true);
    this.facing = "down";

    for (const layer of solidLayers) {
      layer.setCollisionByExclusion([-1]);
      this.physics.add.collider(this.player, layer);
    }

    for (const [direction, standing] of Object.entries(STANDING)) {
      this.anims.create({
        key: `walk-${direction}`,
        frames: this.anims.generateFrameNumbers("tiles", {
          frames: [standing + TILES_PER_ROW, standing, standing + 2 * TILES_PER_ROW, standing],
        }),
        frameRate: 8,
        repeat: -1,
      });
    }

    this.physics.world.setBounds(0, 0, MAP_WIDTH * TILE, MAP_HEIGHT * TILE);
    this.cameras.main
      .setBounds(0, 0, MAP_WIDTH * TILE, MAP_HEIGHT * TILE)
      .setZoom(ZOOM)
      .startFollow(this.player, true);
  }

  createLabels() {
    const style = {
      fontFamily: "monospace",
      fontSize: "8px",
      color: "#ffffff",
      backgroundColor: "#1e293bcc",
      padding: { x: 3, y: 2 },
      resolution: ZOOM, // keeps the letters sharp when the camera zooms in
    };
    for (const place of PLACES) {
      this.add.text(place.labelX * TILE, place.labelY * TILE, place.name, style).setOrigin(0.5);
    }
    this.hint = this.add.text(0, 0, "Press E", style).setOrigin(0.5).setVisible(false);
  }
  createMinimap() {
    // 1. Scale the minimap size smoothly with the browser window (between 140px and 220px)
    const getLayout = (width, height) => {
      const size = Math.round(Phaser.Math.Clamp(Math.min(width, height) * 0.25, 140, 220));
      const margin = 20;
      return {
        size,
        margin,
        radius: size / 2,
        x: margin,
        y: height - margin - size,
        centerX: margin + size / 2,
        centerY: height - margin - size / 2,
      };
    };

    const layout = getLayout(this.scale.width, this.scale.height);

    // 2. Create the minimap camera
    this.minimap = this.cameras
        .add(layout.x, layout.y, layout.size, layout.size)
        .setZoom(0.42)
        .setName("minimap")
        .setBackgroundColor(0x0f172a)
        .setBounds(0, 0, MAP_WIDTH * TILE, MAP_HEIGHT * TILE)
        .startFollow(this.player, true);

    // 3. Round mask (GeometryMask never crashes)
    const maskShape = this.make.graphics({ add: false });
    const drawMask = (l) => {
      maskShape.clear();
      maskShape.fillStyle(0xffffff, 1);
      maskShape.fillCircle(l.centerX, l.centerY, l.radius);
    };
    drawMask(layout);
    this.minimap.setMask(maskShape.createGeometryMask());

    // 4. Hide the "Press E" hint from the minimap
    this.minimap.ignore(this.hint);

    // 5. Crisp round border using a 1x zoom UI camera
    const border = this.add.graphics().setScrollFactor(0).setDepth(1000);
    const drawBorder = (l) => {
      border.clear();
      border.lineStyle(4, 0x10b981, 1);
      border.strokeCircle(l.centerX, l.centerY, l.radius);
    };
    drawBorder(layout);

    this.cameras.main.ignore(border);
    this.minimap.ignore(border);

    const uiCam = this.cameras.add(0, 0, this.scale.width, this.scale.height).setName("minimap-ui");
    uiCam.ignore(this.children.list.filter((obj) => obj !== border));

    // 6. Keep everything adjustable & pinned to bottom-left on window resize
    const onResize = (gameSize) => {
      const next = getLayout(gameSize.width, gameSize.height);
      this.minimap.setViewport(next.x, next.y, next.size, next.size);
      uiCam.setSize(gameSize.width, gameSize.height);
      drawMask(next);
      drawBorder(next);
    };

    this.scale.on("resize", onResize);
    this.events.once(Phaser.Scenes.Events.DESTROY, () => {
      this.scale.off("resize", onResize);
    });
  }
  walk() {
    const { UP, DOWN, LEFT, RIGHT, W, A, S, D } = this.keys;
    const x = Number(RIGHT.isDown || D.isDown) - Number(LEFT.isDown || A.isDown);
    const y = Number(DOWN.isDown || S.isDown) - Number(UP.isDown || W.isDown);

    // normalize() stops the player from walking faster diagonally
    const direction = new Phaser.Math.Vector2(x, y).normalize().scale(WALKING_SPEED);
    this.player.setVelocity(direction.x, direction.y);

    if (x === 0 && y === 0) {
      this.player.anims.stop();
      this.player.setFrame(STANDING[this.facing]);
      return;
    }
    if (x !== 0) {
      this.facing = x < 0 ? "left" : "right";
    } else {
      this.facing = y < 0 ? "up" : "down";
    }
    this.player.anims.play(`walk-${this.facing}`, true);
  }

  isNear(place) {
    const distance = Phaser.Math.Distance.Between(
      this.player.x, this.player.y, centreOf(place.doorX), centreOf(place.doorY));
    return distance < DOOR_DISTANCE;
  }

  leavePlace() {
    this.input.keyboard.resetKeys();
    this.scene.resume();
  }
}
