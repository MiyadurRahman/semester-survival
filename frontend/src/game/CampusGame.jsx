import { useEffect, useRef } from "react";
import Phaser from "phaser";
import { bus } from "./bus.js";
import CampusScene from "./CampusScene.js";
import InteriorScene from "./InteriorScene.js";

/** Puts the Phaser campus inside a normal React page. The health bars and windows are React, on top of it. */
export default function CampusGame({ playerName = "", dressColor = "#e11d48", questPlace = null }) {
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

  useEffect(() => {
    const game = gameRef.current;
    if (!game) return;
    game.registry.set("playerName", playerName);
    game.registry.set("dressColor", dressColor);
    bus.emit("player-appearance-changed", { playerName, dressColor });
  }, [playerName, dressColor]);

  // The campus shows a "!" over this place. The scene listens for changes to this registry value.
  useEffect(() => {
    gameRef.current?.registry.set("questPlace", questPlace);
  }, [questPlace]);

  return <div ref={container} className="h-full w-full" />;
}
