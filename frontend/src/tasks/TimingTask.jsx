import { useEffect, useRef, useState } from "react";
import { markerAt, ROUNDS, SPEEDS, ZONES, zoneScore } from "./timing.js";
import { useFinish } from "./useCountdown.js";

/** Exercise, sleep and the phone: press "Now!" (or Space) when the sliding marker is in the green middle. */
export default function TimingTask({ title, hint, onDone }) {
  const [round, setRound] = useState(0);
  const [scores, setScores] = useState([]);
  const [position, setPosition] = useState(0);
  const start = useRef(performance.now());
  const finish = useFinish(onDone);

  // Move the marker every frame. Each round starts again from the left.
  useEffect(() => {
    if (round >= ROUNDS) return undefined;
    start.current = performance.now();
    let frame;
    const move = (now) => {
      setPosition(markerAt((now - start.current) / 1000, SPEEDS[round]));
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [round]);

  useEffect(() => {
    if (scores.length === ROUNDS) {
      const total = scores.reduce((sum, s) => sum + s, 0) / ROUNDS;
      const perfect = scores.filter((s) => s === 1).length;
      finish(total, `${title}: ${perfect} of ${ROUNDS} perfect`);
    }
  });

  function press() {
    if (round >= ROUNDS) return;
    setScores((s) => [...s, zoneScore(position)]);
    setRound((r) => r + 1);
  }

  const zone = (half) => ({ left: `${(0.5 - half) * 100}%`, width: `${half * 200}%` });
  return (
    <div className="mt-3 text-left">
      <div className="flex justify-between text-xs font-bold">
        <span>
          {title} · round {Math.min(round + 1, ROUNDS)} of {ROUNDS}
        </span>
        <span>{scores.map((s) => (s === 1 ? "★" : s > 0 ? "☆" : "✗")).join(" ")}</span>
      </div>
      <p className="mt-1 text-sm">{hint}</p>

      <div className="relative mt-3 h-8 border-2 border-[#3b2412] bg-[#991b1b]/40" aria-hidden="true">
        <div className="absolute inset-y-0 bg-amber-400/70" style={zone(ZONES.yellow)} />
        <div className="absolute inset-y-0 bg-lime-500" style={zone(ZONES.green)} />
        <div className="absolute -inset-y-1 w-1.5 -translate-x-1/2 bg-[#3b2412]" style={{ left: `${position * 100}%` }} />
      </div>

      <button autoFocus onClick={press} className="pixel-slot mt-3 w-full px-3 py-2 text-base">
        Now! (Space)
      </button>
    </div>
  );
}
