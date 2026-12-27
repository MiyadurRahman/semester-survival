import { useEffect, useRef, useState } from "react";

/** Counts down from `seconds` in steps of 0.1 while `running`, and stops at 0. */
export function useCountdown(seconds, running = true) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (!running || timeLeft <= 0) return undefined;
    const tick = setTimeout(() => setTimeLeft((t) => Math.max(0, t - 0.1)), 100);
    return () => clearTimeout(tick);
  }, [running, timeLeft]);

  return timeLeft;
}

/** Gives finish(score, summary), which calls onDone only the first time: a task ends once. */
export function useFinish(onDone) {
  const finished = useRef(false);
  return (score, summary) => {
    if (finished.current) return;
    finished.current = true;
    onDone(score, summary);
  };
}
