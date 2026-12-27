import { useEffect, useState } from "react";
import { FIND_SECONDS, findScore, makeBoard, TUITION_ON_BOARD } from "./find.js";
import { TimerBar } from "./TimerBar.jsx";
import { useCountdown, useFinish } from "./useCountdown.js";

/** The notice board: click every tuition offer among the other notices, then press Done. */
export default function FindTask({ title, onDone }) {
  const [board] = useState(() => makeBoard());
  const [picked, setPicked] = useState(() => new Set());
  const [stopped, setStopped] = useState(false);
  const timeLeft = useCountdown(FIND_SECONDS, !stopped);
  const finish = useFinish(onDone);

  useEffect(() => {
    if (timeLeft <= 0 || stopped) {
      const found = board.filter((notice, i) => notice.tuition && picked.has(i)).length;
      finish(findScore(board, picked), `${title}: found ${found} of ${TUITION_ON_BOARD} tuition offers`);
    }
  });

  function toggle(i) {
    setPicked((old) => {
      const next = new Set(old);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <div className="mt-3 text-left">
      <TimerBar label={`${title} · click every tuition offer`} timeLeft={timeLeft} seconds={FIND_SECONDS} />
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {board.map((notice, i) => (
          <button
            key={notice.text}
            aria-pressed={picked.has(i)}
            onClick={() => toggle(i)}
            className={`min-h-12 border-2 px-1 py-1 text-[11px] leading-tight font-bold ${
              picked.has(i) ? "border-amber-500 bg-amber-200" : "border-[#8b5a2b] bg-[#fef3c7]"
            }`}
          >
            📌 {notice.text}
          </button>
        ))}
      </div>
      <button onClick={() => setStopped(true)} className="pixel-slot mt-3 w-full px-3 py-1 text-sm">
        Done
      </button>
    </div>
  );
}
