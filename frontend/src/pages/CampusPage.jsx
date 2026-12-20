import { useEffect, useState } from "react";
import PlaceWindow from "../components/PlaceWindow.jsx";
import { bus } from "../game/bus.js";
import CampusGame from "../game/CampusGame.jsx";

export default function CampusPage() {
  const [place, setPlace] = useState(null);

  useEffect(() => {
    bus.on("enter-place", setPlace);
    return () => bus.off("enter-place", setPlace);
  }, []);

  function leave() {
    setPlace(null);
    bus.emit("leave-place");
  }
 //padding
  return (
      <main className="relative h-screen w-screen overflow-hidden bg-slate-900 text-slate-300">
        <CampusGame />
        <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded bg-black/50 px-3 py-1.5 text-center text-sm">
          Walk with the arrow keys or WASD. Press E near a door.
        </p>
        {place && <PlaceWindow place={place} onLeave={leave} />}
      </main>
  );
}
