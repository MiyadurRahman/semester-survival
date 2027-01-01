import { bus } from "./bus.js";
import { PLACES, TILE } from "./campusMap.js";
import { stand } from "./player.js";

// The opening story, the first time the player walks onto the campus. Phaser moves the camera and the senior;
// React (IntroOverlay.jsx) shows the words. They talk over the bus:
//   intro-start, intro-caption (text or null), intro-dialogue ({ speaker, lines }), intro-end   Phaser -> React
//   intro-prologue-done, intro-dialogue-done, intro-skip                                       React -> Phaser
// First React plays the prologue (Prologue.jsx: from the HSC results to the bus to Dhaka) on a black screen.

// The camera visits these places, with a line about each one
const TOUR = [
  ["Classroom", "The classrooms: where the semester is won or lost."],
  ["Library", "The library: quiet, until exam week."],
  ["Tea stall", "The tea stall: sooner or later, everyone ends up here."],
  ["Campus shop", "The campus shop: snacks, medicine and new clothes."],
];

const SENIOR = "Tanvir bhai";
export const SENIOR_FACE = 429; // his picture facing down, for the speech box
// The senior is one of the campus people (black hair). Facing left, down, up, right; the walking steps are 1 and 2 rows below.
const SENIOR_FRAMES = { left: 428, down: 429, up: 430, right: 431 };
const TILES_PER_ROW = 27;

function lines(name) {
  return [
    `Hey! You must be ${name}, the new student. I'm Tanvir, your senior.`,
    "Welcome to campus! This semester you'll juggle classes, tuition, friends and money.",
    "Keep your energy up and your stress down, or you'll burn out before the exams.",
    "Your first class starts soon. Follow the yellow ! to the Classroom.",
    "E goes inside a building, B opens your bag. Good luck!",
  ];
}

/** Plays the opening story on the campus scene. Esc (from React) skips it at any moment. */
export function playIntro(scene) {
  const camera = scene.cameras.main;
  const player = scene.player;
  const run = { cancelled: false };

  scene.introRunning = true; // the scene's update() lets nobody walk meanwhile
  player.facing = "down";
  stand(player);
  showMinimap(scene, false);
  bus.emit("intro-start");

  const senior = scene.add.sprite(0, 0, "tiles", SENIOR_FRAMES.left).setVisible(false);
  // The minimap's extra screen camera draws only things made before it; this one is new, so it must skip it
  scene.cameras.getCamera("minimap-ui")?.ignore(senior);
  addSeniorWalks(scene);

  const finish = () => {
    if (!scene.introRunning) return;
    run.cancelled = true;
    camera.panEffect.reset();
    camera.fadeEffect.reset();
    scene.tweens.killTweensOf(senior);
    senior.destroy();
    camera.startFollow(player, true);
    showMinimap(scene, true);
    scene.introRunning = false;
    bus.off("intro-skip", finish);
    bus.emit("intro-caption", null);
    bus.emit("intro-end");
  };
  bus.on("intro-skip", finish);

  const wait = (ms) => new Promise((done) => scene.time.delayedCall(ms, done));
  const panTo = (x, y, ms) =>
    new Promise((done) => camera.pan(x, y, ms, "Sine.easeInOut", true, (_camera, progress) => progress === 1 && done()));
  const walkTo = (x, y, facing, ms) =>
    new Promise((done) => {
      senior.anims.play(`senior-walk-${facing}`, true);
      scene.tweens.add({
        targets: senior,
        x,
        y,
        duration: ms,
        onComplete: () => {
          senior.anims.stop();
          done();
        },
      });
    });
  const say = (dialogue) =>
    new Promise((done) => {
      bus.once("intro-dialogue-done", done);
      bus.emit("intro-dialogue", dialogue);
    });

  (async () => {
    // 0. The prologue, in React, over a black screen. Meanwhile the camera waits above the first building.
    camera.stopFollow();
    const first = PLACES.find((p) => p.name === TOUR[0][0]);
    camera.centerOn(first.labelX * TILE - 120, first.labelY * TILE + 40);
    await new Promise((done) => bus.once("intro-prologue-done", done));
    if (run.cancelled) return;

    // 1. From black, the title
    camera.fadeIn(1500);
    bus.emit("intro-caption", "Semester 1 · Day 1");
    await wait(2500);

    // 2. The tour: fly to each place, then say a line about it
    for (const [name, caption] of TOUR) {
      if (run.cancelled) return;
      const place = PLACES.find((p) => p.name === name);
      bus.emit("intro-caption", null);
      await panTo(place.labelX * TILE, place.labelY * TILE + 48, 2000);
      if (run.cancelled) return;
      bus.emit("intro-caption", caption);
      await wait(2200);
    }
    if (run.cancelled) return;
    bus.emit("intro-caption", null);

    // 3. Back to the player, and the senior walks up
    await panTo(player.x, player.y, 2000);
    if (run.cancelled) return;
    senior.setPosition(player.x + 7 * TILE, player.y).setVisible(true);
    await walkTo(player.x + TILE + 2, player.y, "left", 2200);
    if (run.cancelled) return;
    player.facing = "right";
    stand(player);

    // 4. He talks
    await say({ speaker: SENIOR, face: SENIOR_FACE, lines: lines(scene.registry.get("playerName") || "Rafi") });
    if (run.cancelled) return;

    // 5. He walks off, and the game begins
    await walkTo(player.x + 9 * TILE, player.y, "right", 2400);
    finish();
  })();
}

function showMinimap(scene, visible) {
  scene.minimap?.setVisible(visible);
  scene.minimapBorder?.setVisible(visible);
}

/** The senior's walking animations, made once from the campus tiles (shared by every scene). */
function addSeniorWalks(scene) {
  for (const [facing, frame] of Object.entries(SENIOR_FRAMES)) {
    const key = `senior-walk-${facing}`;
    if (scene.anims.exists(key)) continue;
    scene.anims.create({
      key,
      frames: scene.anims.generateFrameNumbers("tiles", {
        frames: [frame + TILES_PER_ROW, frame, frame + 2 * TILES_PER_ROW, frame],
      }),
      frameRate: 8,
      repeat: -1,
    });
  }
}
