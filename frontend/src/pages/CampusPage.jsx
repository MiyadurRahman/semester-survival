import { useEffect, useState } from "react";
import { getStudent } from "../api/client.js";
import PlaceWindow from "../components/PlaceWindow.jsx";
import QuestPanel from "../components/QuestPanel.jsx";
import StatusPanel from "../components/StatusPanel.jsx";
import { bus } from "../game/bus.js";
import CampusGame from "../game/CampusGame.jsx";

export default function CampusPage({ playerName, dressColor }) {
  const [place, setPlace] = useState(null);
  // The student comes from Java. It stays null while loading, or when the server can't be reached.
  const [student, setStudent] = useState(null);

  useEffect(() => {
    bus.on("enter-place", setPlace);
    return () => bus.off("enter-place", setPlace);
  }, []);

  useEffect(() => {
    getStudent()
      .then(setStudent)
      .catch(() => setStudent(null));
  }, []);

  function leave() {
    setPlace(null);
    bus.emit("leave-place");
  }

  return (
      <main className="relative h-screen w-screen overflow-hidden bg-slate-900 text-slate-300">
        <CampusGame playerName={playerName} dressColor={dressColor} questPlace={student?.quests?.[0]?.place} />
        <StatusPanel student={student} />
        <QuestPanel quests={student?.quests} />
        <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded bg-black/50 px-3 py-1.5 text-center text-sm">
          Walk with the arrow keys or WASD. Press E at a door, or at a thing inside.
        </p>
        {place && <PlaceWindow place={place} student={student} onChange={setStudent} onLeave={leave} />}
      </main>
  );
}
