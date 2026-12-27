import { useEffect, useState } from "react";
import { makeProblems, MATH_SECONDS } from "./math.js";
import { TimerBar } from "./TimerBar.jsx";
import { useCountdown, useFinish } from "./useCountdown.js";

/** Tuition: help the child with the homework. Type each answer and press Enter. */
export default function MathTask({ title, onDone }) {
  const [problems] = useState(() => makeProblems());
  const [index, setIndex] = useState(0);
  const [right, setRight] = useState(0);
  const [answer, setAnswer] = useState("");
  const [lastWasRight, setLastWasRight] = useState(null);
  const timeLeft = useCountdown(MATH_SECONDS);
  const finish = useFinish(onDone);
  const problem = problems[index];

  useEffect(() => {
    if (timeLeft <= 0 || index === problems.length) {
      finish(right / problems.length, `${title}: ${right} of ${problems.length} sums right`);
    }
  });

  function submit() {
    if (answer.trim() === "") return;
    const correct = Number(answer) === problem.answer;
    setRight((r) => r + (correct ? 1 : 0));
    setLastWasRight(correct);
    setAnswer("");
    setIndex((i) => i + 1);
  }

  return (
    <div className="mt-3 text-left">
      <TimerBar label={`${title} · sum ${Math.min(index + 1, problems.length)} of ${problems.length}`} timeLeft={timeLeft} seconds={MATH_SECONDS} />
      {problem && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <span className="text-2xl font-bold">{problem.text} =</span>
          <input
            autoFocus
            inputMode="numeric"
            value={answer}
            onChange={(e) => setAnswer(e.target.value.replace(/[^0-9-]/g, ""))}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            aria-label={`Answer for ${problem.text}`}
            className="w-20 border-2 border-[#3b2412] bg-[#fef3c7] px-2 py-1 text-center text-xl font-bold outline-none"
          />
        </div>
      )}
      <p className="mt-2 text-center text-sm font-bold">
        {lastWasRight === true && <span className="text-[#166534]">✓ Right! </span>}
        {lastWasRight === false && <span className="text-[#991b1b]">✗ Not quite. </span>}
        Right so far: {right}
      </p>
    </div>
  );
}
