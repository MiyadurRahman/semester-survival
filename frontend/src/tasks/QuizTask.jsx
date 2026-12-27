import { useEffect, useState } from "react";
import { makeQuiz, SECONDS_PER_QUESTION } from "./quiz.js";
import { TimerBar } from "./TimerBar.jsx";

const FEEDBACK_MS = 800;

/**
 * A quick quiz: the class quiz about a course, or the chat, health and club questions.
 * When it ends, onDone(score, summary) gets a score from 0 to 1, like 2 right out of 3 = 0.67.
 */
export default function QuizTask({ topic, title, onDone }) {
  const [quiz] = useState(() => makeQuiz(topic));
  const [index, setIndex] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const [chosen, setChosen] = useState(null); // the answer clicked, or "" when the time ran out
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);
  const question = quiz[index];

  // The timer: one tick every 0.1 seconds while the player is still thinking
  useEffect(() => {
    if (chosen !== null) return undefined;
    if (timeLeft <= 0) {
      setChosen("");
      return undefined;
    }
    const tick = setTimeout(() => setTimeLeft((t) => t - 0.1), 100);
    return () => clearTimeout(tick);
  }, [chosen, timeLeft]);

  // After each answer, show right or wrong for a moment, then go on
  useEffect(() => {
    if (chosen === null) return undefined;
    const next = setTimeout(() => {
      const right = rightCount + (chosen === question.right ? 1 : 0);
      if (index + 1 < quiz.length) {
        setRightCount(right);
        setIndex(index + 1);
        setChosen(null);
        setTimeLeft(SECONDS_PER_QUESTION);
      } else {
        onDone(right / quiz.length, `${title}: ${right} of ${quiz.length} right`);
      }
    }, FEEDBACK_MS);
    return () => clearTimeout(next);
  }, [chosen, index, quiz.length, question.right, rightCount, onDone, title]);

  return (
    <div className="mt-3 text-left">
      <TimerBar label={`${title} · Question ${index + 1} of ${quiz.length}`} timeLeft={timeLeft} seconds={SECONDS_PER_QUESTION} />

      <p className="mt-3 font-bold">{question.q}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {question.answers.map((answer) => {
          const isRight = chosen !== null && answer === question.right;
          const isWrongPick = chosen === answer && answer !== question.right;
          return (
            <button
              key={answer}
              aria-disabled={chosen !== null}
              onClick={() => chosen === null && setChosen(answer)}
              className={`pixel-slot px-2 py-1 text-sm ${isRight ? "text-lime-300!" : ""} ${isWrongPick ? "text-red-300!" : ""}`}
            >
              {isRight && "✓ "}
              {isWrongPick && "✗ "}
              {answer}
            </button>
          );
        })}
      </div>
      {chosen === "" && <p className="mt-2 text-sm font-bold text-[#991b1b]">Time's up!</p>}
    </div>
  );
}
