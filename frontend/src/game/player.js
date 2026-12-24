import Phaser from "phaser";

const WALKING_SPEED = 90;

// The character's standing pictures in campus-tiles.png. The two walking pictures are one and two rows below each.
const STANDING = { left: 23, down: 24, up: 25, right: 26 };
const TILES_PER_ROW = 27;

/** Adds the walking student to a scene. The campus and every room use the same one. */
export function addPlayer(scene, x, y, solidLayers) {
  const player = scene.physics.add.sprite(x, y, "tiles", STANDING.down);
  player.body.setSize(10, 8).setOffset(3, 8); // only the feet bump into things
  player.setCollideWorldBounds(true);
  player.facing = "down";

  for (const layer of solidLayers) {
    layer.setCollisionByExclusion([-1]);
    scene.physics.add.collider(player, layer);
  }

  // Animations belong to the whole game, so they are made only once.
  for (const [direction, standing] of Object.entries(STANDING)) {
    if (!scene.anims.exists(`walk-${direction}`)) {
      scene.anims.create({
        key: `walk-${direction}`,
        frames: scene.anims.generateFrameNumbers("tiles", {
          frames: [standing + TILES_PER_ROW, standing, standing + 2 * TILES_PER_ROW, standing],
        }),
        frameRate: 8,
        repeat: -1,
      });
    }
  }
  return player;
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
  player.setFrame(STANDING[player.facing]);
}
