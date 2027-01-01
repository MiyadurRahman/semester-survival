import { useEffect, useRef } from "react";
import Phaser from "phaser";
import { bus } from "./bus.js";
import CampusScene from "./CampusScene.js";
import InteriorScene from "./InteriorScene.js";

/** Puts the Phaser campus inside a normal React page. The health bars and windows are React, on top of it. */
export default function CampusGame({
  playerName = "",
  dressColor = "#e11d48",
  outfit = {},
  playIntro = false,
  questPlace = null,
  heldItem = null,
  paused = false,
}) {
  const container = useRef(null);
  const gameRef = useRef(null);
  const initialNameRef = useRef(playerName);
  const initialColorRef = useRef(dressColor);

  useEffect(() => {
    const game = new Phaser.Game({
      type: Phaser.CANVAS,
      parent: container.current,
      pixelArt: true,
      backgroundColor: "#38cbab", // grass, seen through the rounded corners of some tiles
      scale: {
        // making the game fit to Screen
        mode: Phaser.Scale.RESIZE,
        width: "100%",
        height: "100%",
      },
      physics: { default: "arcade" },
      scene: [CampusScene, InteriorScene], // the first one starts; the other waits until a door is used
      callbacks: {
        preBoot: (bootedGame) => {
          bootedGame.registry.set("playerName", initialNameRef.current);
          bootedGame.registry.set("dressColor", initialColorRef.current);
        },
      },
    });
    gameRef.current = game;
    return () => {
      gameRef.current = null;
      game.destroy(true);
    };
  }, []);

  // The outfit is a new object on every render, so it is compared as text
  const outfitKey = JSON.stringify(outfit);
  useEffect(() => {
    const game = gameRef.current;
    if (!game) return;
    game.registry.set("playerName", playerName);
    game.registry.set("dressColor", dressColor);
    game.registry.set("outfit", JSON.parse(outfitKey)); // player.js paints it on the player
    bus.emit("player-appearance-changed", { playerName, dressColor });
  }, [playerName, dressColor, outfitKey]);

  // Read once by the campus scene when it starts (the opening story)
  useEffect(() => {
    gameRef.current?.registry.set("playIntro", playIntro);
  }, [playIntro]);

  // The campus shows a "!" over this place. The scene listens for changes to this registry value.
  useEffect(() => {
    gameRef.current?.registry.set("questPlace", questPlace);
  }, [questPlace]);

  // The thing in the player's hand (player.js draws it), or null for empty hands
  useEffect(() => {
    gameRef.current?.registry.set("heldItem", heldItem);
  }, [heldItem]);

  // While the bag is open, the whole game stands still
  useEffect(() => {
    const loop = gameRef.current?.loop;
    if (paused) loop?.sleep();
    else loop?.wake();
  }, [paused]);

  return <div ref={container} className="h-full w-full" />;
}
