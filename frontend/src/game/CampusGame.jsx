import { useEffect, useRef } from "react";
import Phaser from "phaser";
import CampusScene from "./CampusScene.js";
import InteriorScene from "./InteriorScene.js";

/** Puts the Phaser campus inside a normal React page. */
export default function CampusGame({ health = 100, energy = 100 }) {
  const container = useRef(null);

  useEffect(() => {
    const game = new Phaser.Game({
      type: Phaser.CANVAS,
      parent: container.current,
      pixelArt: true,
      backgroundColor: "#38cbab", // grass, seen through the rounded corners of some tiles
      scale: {  // making the game fit to Screen
        mode: Phaser.Scale.RESIZE,
        width: "100%",
        height: "100%",
      },
      physics: { default: "arcade" },
      scene: [CampusScene, InteriorScene], // the first one starts; the other waits until a door is used
    });
    return () => game.destroy(true);
  }, []);

  return (
      <div className="relative h-full w-full">
        <div ref={container} className="h-full w-full" />

        {/* Top-right Health & Energy HUD */}
        <div className="pointer-events-none absolute left-5 top-5 z-10 w-64 space-y-2 text-white">
          {/* Health Bar */}
          <div>
            <div className="mb-1 flex justify-between text-xs font-semibold drop-shadow">
              <span>Health</span>
              <span>{health}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-900/50">
              <div
                  className="h-full rounded-full bg-red-500 transition-all duration-300"
                  style={{ width: `${Math.max(0, Math.min(100, health))}%` }} /> </div> </div>
          {/* Energy Bar */} <div> <div className="mb-1 flex justify-between text-xs font-semibold"> <span>Energy</span> <span>{energy}%</span>
          </div> <div className="h-3 w-full overflow-hidden rounded-full bg-slate-900/50">
          <div className="h-full rounded-full bg-yellow-400 transition-all duration-300" style={{ width: `${Math.max(0, Math.min(100, energy))}%` }}
        />
        </div>
        </div>
        </div>
      </div>
  );
}
