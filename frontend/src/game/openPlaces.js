// The tile pack has no tea stall or notice board, so we draw them pixel by pixel, like the football field.
// Each function gets the top-left corner in pixels and returns the parts the player can't walk through.

const DARK_WOOD = 0x4a2e17;
const WOOD = 0x8b5a2b;
const LIGHT_WOOD = 0xb07a45;
const OUTLINE = 0x2d1a0c;

/** A tea stall (cha er dokan) for a space of 4 x 3 tiles: striped awning, counter, kettle, cups and a biscuit jar. */
export function drawTeaStall(scene, left, top) {
  const pen = scene.add.graphics();

  // The back of the stall and the two poles holding the awning
  pen.fillStyle(0x5b3a1e).fillRect(left + 6, top + 10, 52, 18);
  pen.fillStyle(DARK_WOOD).fillRect(left + 5, top + 8, 2, 22).fillRect(left + 57, top + 8, 2, 22);

  // The awning: red and cream stripes, with a wavy bottom edge
  pen.fillStyle(OUTLINE).fillRect(left + 1, top + 1, 62, 12);
  for (let x = 0; x < 60; x += 4) {
    pen.fillStyle(x % 8 === 0 ? 0xc0392b : 0xf5e6c8);
    pen.fillRect(left + 2 + x, top + 2, 4, 10);
    pen.fillRect(left + 3 + x, top + 12, 2, 2); // one point of the wavy edge
  }
  pen.fillStyle(0xffffff, 0.25).fillRect(left + 2, top + 2, 60, 1); // light falling on the top

  // The counter, with planks on the front
  pen.fillStyle(OUTLINE).fillRect(left + 2, top + 26, 60, 21);
  pen.fillStyle(LIGHT_WOOD).fillRect(left + 3, top + 27, 58, 3);
  pen.fillStyle(WOOD).fillRect(left + 3, top + 30, 58, 16);
  pen.fillStyle(DARK_WOOD);
  for (let x = 10; x < 58; x += 8) {
    pen.fillRect(left + x, top + 31, 1, 15);
  }

  // A kettle on a small stove
  pen.fillStyle(0x1f2937).fillRect(left + 9, top + 24, 10, 3);
  pen.fillStyle(0x6b7280).fillRect(left + 10, top + 18, 8, 6);
  pen.fillStyle(0xcbd5e1).fillRect(left + 11, top + 18, 3, 5); // shine
  pen.fillStyle(0x4b5563).fillRect(left + 12, top + 16, 4, 2).fillRect(left + 18, top + 19, 2, 1).fillRect(left + 20, top + 18, 1, 1);

  // Cups of tea
  for (const x of [26, 32, 38]) {
    pen.fillStyle(0xf8fafc).fillRect(left + x, top + 23, 4, 4);
    pen.fillStyle(0x92400e).fillRect(left + x + 1, top + 23, 2, 1);
  }

  // A glass jar of biscuits with a red lid
  pen.fillStyle(0xdc2626).fillRect(left + 46, top + 17, 8, 2);
  pen.fillStyle(0xdbeafe, 0.85).fillRect(left + 46, top + 19, 8, 8);
  pen.fillStyle(0xd89b4a).fillRect(left + 47, top + 22, 3, 2).fillRect(left + 50, top + 24, 3, 2).fillRect(left + 47, top + 25, 2, 1);

  // Steam rising from the kettle, over and over
  for (let i = 0; i < 3; i++) {
    const puff = scene.add.circle(left + 20, top + 17, 1.5, 0xffffff, 0.8);
    scene.tweens.add({ targets: puff, y: top + 5, x: left + 22, alpha: 0, scale: 2.2, duration: 1600, delay: i * 530, repeat: -1 });
  }

  return [blocker(scene, left + 1, top + 8, 62, 39)];
}

/** A notice board for a space of 3 x 2 tiles: wooden frame on two posts, cork, and papers pinned to it. */
export function drawNoticeBoard(scene, left, top) {
  const pen = scene.add.graphics();

  // Two posts in the ground
  pen.fillStyle(OUTLINE).fillRect(left + 7, top + 20, 5, 12).fillRect(left + 36, top + 20, 5, 12);
  pen.fillStyle(DARK_WOOD).fillRect(left + 8, top + 20, 3, 12).fillRect(left + 37, top + 20, 3, 12);

  // The frame, the cork, and a little roof to keep the rain off
  pen.fillStyle(OUTLINE).fillRect(left + 2, top + 2, 44, 23);
  pen.fillStyle(WOOD).fillRect(left + 3, top + 3, 42, 21);
  pen.fillStyle(0xc9945c).fillRect(left + 5, top + 5, 38, 17);
  pen.fillStyle(0xb07d47);
  for (const [x, y] of [[8, 19], [15, 13], [24, 20], [33, 16], [40, 19], [29, 13]]) {
    pen.fillRect(left + x, top + y, 1, 1); // little holes in the cork
  }
  pen.fillStyle(OUTLINE).fillRect(left, top, 48, 4);
  pen.fillStyle(0x7c4a26).fillRect(left + 1, top + 1, 46, 2);

  // The papers: [x, y, width, height, colour]. Each has a red pin and a few lines of writing.
  const papers = [
    [7, 6, 8, 9, 0xf8fafc],
    [17, 7, 7, 7, 0xfde68a],
    [26, 6, 9, 8, 0xfbcfe8],
    [36, 7, 6, 9, 0xbfdbfe],
    [19, 15, 8, 6, 0xbbf7d0],
  ];
  for (const [x, y, width, height, colour] of papers) {
    pen.fillStyle(colour).fillRect(left + x, top + y, width, height);
    pen.fillStyle(0x94a3b8);
    for (let line = 3; line < height - 1; line += 2) {
      pen.fillRect(left + x + 1, top + y + line, width - 3, 1);
    }
    pen.fillStyle(0xdc2626).fillRect(left + x + Math.floor(width / 2), top + y, 1, 1);
  }

  // One paper is only pinned at the top, so it flutters in the wind
  const loose = scene.add.rectangle(left + 12, top + 15, 5, 6, 0xfed7aa).setOrigin(0.5, 0);
  scene.add.rectangle(left + 12, top + 15, 1, 1, 0xdc2626);
  scene.tweens.add({ targets: loose, angle: { from: -10, to: 10 }, duration: 900, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });

  return [blocker(scene, left + 2, top + 2, 44, 30)];
}

/** An invisible box the player bumps into. */
function blocker(scene, x, y, width, height) {
  const box = scene.add.zone(x, y, width, height).setOrigin(0);
  scene.physics.add.existing(box, true);
  return box;
}
