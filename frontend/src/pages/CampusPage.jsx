import { useCallback, useEffect, useState } from "react";
import { getStudent } from "../api/client.js";
import BagPanel from "../components/BagPanel.jsx";
import IntroOverlay from "../components/IntroOverlay.jsx";
import PlaceWindow from "../components/PlaceWindow.jsx";
import QuestPanel from "../components/QuestPanel.jsx";
import StatusPanel from "../components/StatusPanel.jsx";
import { bus } from "../game/bus.js";
import CampusGame from "../game/CampusGame.jsx";

// Set once the opening story has been seen (or skipped), so it plays only the first time
const INTRO_SEEN_KEY = "semester-survival:intro-seen";

export default function CampusPage({ playerName, dressColor }) {
  const [place, setPlace] = useState(null);
  // The student comes from Java. It stays null while loading, or when the server can't be reached.
  const [student, setStudent] = useState(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [held, setHeld] = useState(null); // the bag item in the player's hand: { id, name, colour }
  const [introSeen] = useState(() => localStorage.getItem(INTRO_SEEN_KEY) === "yes");
  const [introPlaying, setIntroPlaying] = useState(false);
  const introStarted = useCallback(() => setIntroPlaying(true), []);
  const introEnded = useCallback(() => {
    setIntroPlaying(false);
    localStorage.setItem(INTRO_SEEN_KEY, "yes");
  }, []);
  // Eaten or gone from the bag: then it is not in the hand any more either
  const heldNow = held && student?.bag?.some((item) => item.id === held.id) ? held : null;
  // What Java says the student is wearing, by place on the body. A worn shirt replaces the setup page's colour.
  const outfit = Object.fromEntries((student?.outfit ?? []).map(({ slot, id, colour }) => [slot, { id, colour }]));
  const shirtColour = outfit.SHIRT?.colour ?? dressColor;

  useEffect(() => {
    bus.on("enter-place", setPlace);
    return () => bus.off("enter-place", setPlace);
  }, []);

  useEffect(() => {
    getStudent()
      .then(setStudent)
      .catch(() => setStudent(null));
  }, []);

  // B opens and closes the bag, but not while a window is open (its answers and code are typed there)
  useEffect(() => {
    const toggleBag = (event) => {
      if (event.key.toLowerCase() === "b" && !place && !introPlaying && event.target.tagName !== "INPUT") {
        setBagOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", toggleBag);
    return () => window.removeEventListener("keydown", toggleBag);
  }, [place, introPlaying]);

  function leave() {
    setPlace(null);
    bus.emit("leave-place");
  }

  return (
      <main className="relative h-screen w-screen overflow-hidden bg-slate-900 text-slate-300">
        <CampusGame
          playerName={playerName}
          dressColor={shirtColour}
          outfit={outfit}
          playIntro={!introSeen}
          questPlace={student?.quests?.[0]?.place}
          heldItem={heldNow}
          paused={bagOpen}
        />
        {/* During the opening story only the story shows: no panels, no buttons */}
        {!introPlaying && (
          <>
            <StatusPanel student={student} />
            <QuestPanel quests={student?.quests} />
            <BagPanel
              student={student}
              open={bagOpen}
              onOpen={() => setBagOpen(true)}
              onClose={() => setBagOpen(false)}
              onChange={setStudent}
              held={heldNow}
              onHold={setHeld}
            />
            <button
              onClick={() => bus.emit("intro-replay")}
              title="Only on the campus, not inside a building"
              className="pixel-slot absolute bottom-16 right-3 z-10 px-2 py-0.5 font-mono text-xs"
            >
              Replay intro
            </button>
            <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded bg-black/50 px-3 py-1.5 text-center text-sm">
              Walk with the arrow keys or WASD. Press E at a door, or at a thing inside. B opens your bag.
            </p>
          </>
        )}
        <IntroOverlay playerName={playerName} onStart={introStarted} onEnd={introEnded} />
        {place && <PlaceWindow place={place} student={student} onChange={setStudent} onLeave={leave} />}
      </main>
  );
}
