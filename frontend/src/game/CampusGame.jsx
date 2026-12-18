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
      scale: { mode: Phaser.Scale.FIT, width: 960, height: 540 },
      physics: { default: "arcade" },
      scene: [CampusScene],
    });
    return () => game.destroy(true);
  }, []);

  return <div ref={container} className="aspect-video w-full" />;
}
