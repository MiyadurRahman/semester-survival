import { useEffect, useState } from "react";
import { TimerBar } from "./TimerBar.jsx";
import { pickLines, rightCharacters, TYPING_SECONDS, typingScore } from "./typing.js";
import { useCountdown, useFinish } from "./useCountdown.js";

/** The assignment and the lab: type the lines of Java code exactly. Press Enter for the next line. */
export default function TypingTask({ title, onDone }) {
  const [lines] = useState(() => pickLines());
  const [done, setDone] = useState([]); // the lines already typed
  const [typed, setTyped] = useState("");
  const timeLeft = useCountdown(TYPING_SECONDS);
  const finish = useFinish(onDone);
  const target = lines[done.length];

  useEffect(() => {
    const all = [...done, typed];
    if (timeLeft <= 0 || done.length === lines.length) {
      const score = typingScore(lines, all);
      finish(score, `${title}: ${Math.round(score * 100)}% typed right`);
    }
  });

  function nextLine() {
    setDone((d) => [...d, typed]);
    setTyped("");
  }

  return (
    <div className="mt-3 text-left">
      <TimerBar label={`${title} · line ${Math.min(done.length + 1, lines.length)} of ${lines.length}`} timeLeft={timeLeft} seconds={TYPING_SECONDS} />
      {target && (
        <>
          {/* Each letter turns green when typed right and red when wrong */}
          <p className="mt-3 bg-[#3b2412] px-2 py-2 font-mono text-sm text-[#fef3c7]" aria-label={`Type: ${target}`}>
            {[...target].map((char, i) => (
              <span key={i} className={i < typed.length ? (typed[i] === char ? "text-lime-300" : "bg-red-700 text-white") : ""}>
                {char}
              </span>
            ))}
          </p>
          <input
            autoFocus
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && nextLine()}
            spellCheck={false}
            aria-label="Type the line here, then press Enter"
            className="mt-2 w-full border-2 border-[#3b2412] bg-[#fef3c7] px-2 py-1 font-mono text-sm outline-none"
          />
          <p className="mt-1 text-xs">
            {rightCharacters(target, typed)} of {target.length} right · press Enter for the next line
          </p>
        </>
      )}
    </div>
  );
}
