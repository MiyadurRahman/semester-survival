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

  return (
    <main className="grid min-h-screen grid-cols-1 place-items-center bg-slate-900 p-4 text-slate-300">
      <div className="w-full max-w-[960px]">
        <CampusGame />
        <p className="mt-3 text-center text-sm">Walk with the arrow keys or WASD. Press E near a door.</p>
      </div>
      {place && <PlaceWindow place={place} onLeave={leave} />}
    </main>
  );
}
