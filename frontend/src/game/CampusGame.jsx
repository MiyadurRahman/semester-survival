import { useEffect, useRef } from "react";
import Phaser from "phaser";
import CampusScene from "./CampusScene.js";

/** Puts the Phaser campus inside a normal React page. */
export default function CampusGame() {
  const container = useRef(null);

  useEffect(() => {
    const game = new Phaser.Game({
      parent: container.current,
      pixelArt: true,
      backgroundColor: "#38cbab", // grass, seen through the rounded corners of some tiles
      scale: {  // making the game fit to Screen
        mode: Phaser.Scale.RESIZE,
        width: "100%",
        height: "100%",
      },
      physics: { default: "arcade" },
      scene: [CampusScene],
    });
    return () => game.destroy(true);
  }, []);

  return <div ref={container} className="h-full w-full" />;
}
