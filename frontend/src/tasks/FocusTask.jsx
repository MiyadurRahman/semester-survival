import { useEffect, useState } from "react";
import book from "../assets/ui/icons/book.png";
import { CELLS, FOCUS_SECONDS, focusScore, hitFocus, isFocusOver, newFocusGame, stepFocus } from "./focus.js";
import { TimerBar } from "./TimerBar.jsx";
import { useFinish } from "./useCountdown.js";

/** Studying: click the notes as they pop up, and don't touch the phones. */
export default function FocusTask({ title, onDone }) {
  const [game, setGame] = useState(newFocusGame);
  const over = isFocusOver(game);
  const finish = useFinish(onDone);

  useEffect(() => {
    const timer = setInterval(() => setGame((g) => stepFocus(g)), 100);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (over) finish(focusScore(game), `${title}: ${game.caught} notes, ${game.distracted} phones touched`);
  });

  return (
    <div className="mt-3 text-left">
      <TimerBar label={`${title} · catch the notes, not the phones`} timeLeft={FOCUS_SECONDS - game.tick / 10} seconds={FOCUS_SECONDS} />
      <div className="mt-3 grid grid-cols-4 gap-2">
        {Array.from({ length: CELLS }, (_, cell) => {
          const item = game.items.find((i) => i.cell === cell);
          return (
            <button
              key={cell}
              aria-label={item ? item.kind : "empty"}
              onClick={() => item && setGame((g) => hitFocus(g, item.id))}
              className="flex h-14 items-center justify-center bg-[#3b2412]/20 text-3xl"
            >
              {item?.kind === "note" && <img src={book} alt="" className="pixel-icon h-8" />}
              {item?.kind === "phone" && "📱"}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-sm font-bold">
        Notes: {game.caught} · Distracted: {game.distracted}
      </p>
    </div>
  );
}
