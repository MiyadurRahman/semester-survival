import { useCallback, useEffect, useRef, useState } from "react";
import { doActivity } from "../api/client.js";
import book from "../assets/ui/icons/book.png";
import { actionsFor } from "../game/actions.js";
import ShopSection from "./ShopSection.jsx";
import FindTask from "../tasks/FindTask.jsx";
import FocusTask from "../tasks/FocusTask.jsx";
import MathTask from "../tasks/MathTask.jsx";
import QuizTask from "../tasks/QuizTask.jsx";
import TimingTask from "../tasks/TimingTask.jsx";
import TypingTask from "../tasks/TypingTask.jsx";

// The task that runs before each kind of activity (the names are used in game/actions.js)
const TASKS = { quiz: QuizTask, focus: FocusTask, typing: TypingTask, math: MathTask, find: FindTask, timing: TimingTask };

// The buttons are wooden slots from the RPG Pixel Pack (see .pixel-slot in index.css). They turn gold on hover.
const button = "pixel-slot px-3 py-1 text-sm";

/**
 * The window that opens when the player presses E at a place, or at a spot inside a building.
 * A spot (like the bed in Your room) lists in place.only which of the place's actions it offers.
 * F, Esc or the button closes it.
 */
export default function PlaceWindow({ place, student, onChange, onLeave }) {
  const dialog = useRef(null);
  const [message, setMessage] = useState(null);
  const [questsDone, setQuestsDone] = useState([]); // lines like "Quest complete: ... (+30 XP)" from Java
  const [busy, setBusy] = useState(false);
  const [task, setTask] = useState(null); // the task being played: { activity, course, Task, props }
  const actions = actionsFor(place);

  useEffect(() => {
    const el = dialog.current;
    el.showModal();

    const handleKeyDown = (event) => {
      // F leaves, but not while typing an answer or a line of code
      if (event.key.toLowerCase() === "f" && event.target.tagName !== "INPUT") {
        el.close();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  /** Asks Java to do the activity, with the task's score if there was a task. */
  const send = useCallback(
    async (activity, course, score, summary) => {
      setBusy(true);
      try {
        const result = await doActivity(activity, course, score);
        onChange(result.student);
        setMessage(summary ? `${summary} · ${result.message}` : result.message);
        setQuestsDone(result.questsDone ?? []);
      } catch {
        setMessage("Can't reach the server. Is Java running?");
        setQuestsDone([]);
      } finally {
        setBusy(false);
      }
    },
    [onChange],
  );

  /** The player picked an activity (and a course): play its task first. */
  function choose({ activity, label, task: taskName, topic, hint }, course) {
    setMessage(null);
    setQuestsDone([]);
    if (!taskName) {
      send(activity, course?.id);
      return;
    }
    // A course quiz asks about that course; the other quizzes have their own topic
    const props = { topic: topic ?? course?.id, title: course?.code ?? label, hint };
    setTask({ activity, course: course?.id, Task: TASKS[taskName], props });
  }

  const taskDone = useCallback(
    (score, summary) => {
      setTask(null);
      send(task.activity, task.course, score, summary);
    },
    [task, send],
  );

  return (
    <dialog
      ref={dialog}
      onClose={onLeave}
      aria-labelledby="place-name"
      className={`pixel-panel m-auto ${place.shop ? "w-lg" : "w-104"} bg-transparent p-2 text-center font-mono backdrop:bg-black/50`}
    >
      <h2 id="place-name" className="text-2xl font-bold">{place.name}</h2>
      {place.spot && <p className="font-bold text-[#9a3412]">{place.spot}</p>}

      {student && place.shop && <ShopSection section={place.shop} student={student} onChange={onChange} />}

      {student && task && <task.Task {...task.props} onDone={taskDone} />}

      {student && !task && !place.shop && (
        <>
          <p className="mt-1 text-sm">
            {student.slot[0] + student.slot.slice(1).toLowerCase()} · Energy {student.energy} · Stress {student.stress}
          </p>
          {actions.map((action) => (
            <div key={action.activity} className="mt-4">
              {student.blocked?.[action.activity] ? (
                // A game rule says no right now: say why, instead of starting a task for nothing
                <p className="text-sm">
                  <span className="font-bold">{action.label}:</span>{" "}
                  <span className="font-bold text-[#991b1b]">{student.blocked[action.activity]}</span>
                </p>
              ) : action.needsCourse ? (
                <>
                  <p className="mb-2 flex items-center justify-center gap-2 font-bold">
                    <img src={book} alt="" className="pixel-icon h-8.25" /> {action.label}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {student.courses.map((course) => (
                      <button
                        key={course.id}
                        title={course.title}
                        disabled={busy}
                        onClick={() => choose(action, course)}
                        className={button}
                      >
                        {course.code}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <button disabled={busy} onClick={() => choose(action)} className={button}>
                  {action.label}
                </button>
              )}
            </div>
          ))}
        </>
      )}

      {!student && <p className="mt-3 text-sm font-bold text-[#991b1b]">Can't reach the server. Is Java running?</p>}

      {message && (
        <p role="status" className="mt-4 bg-[#3b2412] px-3 py-2 text-sm font-bold text-[#bef264]">
          {message}
        </p>
      )}
      {questsDone.map((line) => (
        <p key={line} className="mt-1 bg-[#3b2412] px-3 py-1.5 text-sm font-bold text-[#fde047]">
          ★ {line}
        </p>
      ))}

      <button onClick={() => dialog.current.close()} className={`${button} mt-5 px-4`}>
        Leave (F)
      </button>
    </dialog>
  );
}
