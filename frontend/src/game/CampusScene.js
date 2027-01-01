import Phaser from "phaser";
import tilesImage from "../assets/campus-tiles.png";
import { bus } from "./bus.js";
import { buildCampus, FOOTBALL_FIELD, MAP_HEIGHT, MAP_WIDTH, NOTICE_BOARD, PLACES, START, TEA_STALL, TILE } from "./campusMap.js";
import { playIntro } from "./intro.js";
import { drawNoticeBoard, drawTeaStall } from "./openPlaces.js";
import { addPlayer, applyPlayerDressColor, stand, walk } from "./player.js";

const ZOOM = 3;
const DOOR_DISTANCE = 20;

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
    const stalls = [
      ...drawTeaStall(this, TEA_STALL.x * TILE, TEA_STALL.y * TILE),
      ...drawNoticeBoard(this, NOTICE_BOARD.x * TILE, NOTICE_BOARD.y * TILE),
    ];

    this.createPlayer(solidLayers);
    this.physics.add.collider(this.player, stalls);
    this.createLabels();
    this.createQuestMarker(); // before the minimap, whose extra camera only skips things that already exist

    this.keys = this.input.keyboard.addKeys("UP,DOWN,LEFT,RIGHT,W,A,S,D,E");

    this.createMinimap();

    bus.on("leave-place", this.leavePlace, this);
    bus.on("player-appearance-changed", this.updateAppearance, this);
    bus.on("intro-replay", this.replayIntro, this);
    this.registry.events.on("changedata-questPlace", this.onQuestPlace, this);
    // Destroying the whole game sends DESTROY, not SHUTDOWN. Without this, a dead scene keeps listening.
    this.events.once(Phaser.Scenes.Events.DESTROY, () => {
      bus.off("leave-place", this.leavePlace, this);
      bus.off("player-appearance-changed", this.updateAppearance, this);
      bus.off("intro-replay", this.replayIntro, this);
      this.registry.events.off("changedata-questPlace", this.onQuestPlace, this);
    });
    // Coming back out of a building: forget the keys that were held down inside and sync outfit color
    this.events.on(Phaser.Scenes.Events.WAKE, () => {
      this.input.keyboard.resetKeys();
      applyPlayerDressColor(this, this.player, this.registry.get("dressColor"));
    });

    // The first visit starts with the opening story (React decides: it remembers who has seen it)
    if (this.registry.get("playIntro")) {
      this.registry.set("playIntro", false);
      playIntro(this);
    }
  }

  /** "Replay intro": only on the campus itself, not from inside a building or a window. */
  replayIntro() {
    if (!this.introRunning && this.scene.isActive()) playIntro(this);
  }

  // Phaser calls this about 60 times a second.
  update() {
    if (this.introRunning) return; // nobody walks during the opening story
    walk(this.player, this.keys);

    const place = PLACES.find((p) => this.isNear(p));
    this.hint.setVisible(Boolean(place)).setPosition(this.player.x, this.player.y + 16); // under the feet, so it doesn't hide the place

    if (place && Phaser.Input.Keyboard.JustDown(this.keys.E)) {
      stand(this.player);
      if (place.inside) {
        this.scene.sleep();
        this.scene.run("Interior", { place });
      } else {
        this.scene.pause();
        this.input.keyboard.disableGlobalCapture(); // so W, A, S, D and E can be typed in the window
        bus.emit("enter-place", place);
      }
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
    this.player = addPlayer(
      this,
      centreOf(START.x),
      centreOf(START.y),
      solidLayers,
      this.registry.get("dressColor"),
    );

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
  /** A bouncing "!" over the place of the main quest, so the player always knows where to go next. */
  createQuestMarker() {
    this.questMarker = this.add
      .text(0, 0, "!", {
        fontFamily: "monospace",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#fde047",
        stroke: "#3b2412",
        strokeThickness: 4,
        resolution: ZOOM,
      })
      .setOrigin(0.5, 1)
      .setDepth(1000)
      .setVisible(false);
    this.showQuestMarker(this.registry.get("questPlace"));
  }

  onQuestPlace(_registry, placeName) {
    this.showQuestMarker(placeName);
  }

  showQuestMarker(placeName) {
    const place = PLACES.find((p) => p.name === placeName);
    this.questBounce?.remove();
    this.questMarker.setVisible(Boolean(place)); // a quest that can be done anywhere has no place
    if (!place) return;

    const y = place.labelY * TILE - 7; // just above the place's name
    this.questMarker.setPosition(place.labelX * TILE, y);
    this.questBounce = this.tweens.add({ targets: this.questMarker, y: y - 4, duration: 450, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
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
    this.minimap.ignore([this.hint, this.player.nameTag, this.player.heldItem]);

    // 5. Crisp round border using a 1x zoom UI camera
    const border = this.add.graphics().setScrollFactor(0).setDepth(1000);
    this.minimapBorder = border; // the opening story hides the minimap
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
  isNear(place) {
    const distance = Phaser.Math.Distance.Between(
      this.player.x, this.player.y, centreOf(place.doorX), centreOf(place.doorY));
    return distance < DOOR_DISTANCE;
  }

  updateAppearance({ dressColor }) {
    applyPlayerDressColor(this, this.player, dressColor);
  }

  leavePlace() {
    // resume() would also wake the campus while the player is inside a building, so check first
    if (this.scene.isPaused()) {
      this.input.keyboard.resetKeys();
      this.input.keyboard.enableGlobalCapture();
      this.scene.resume();
    }
  }
}
