import { useEffect, useRef, useState } from "react";
import { doActivity } from "../api/client.js";
import book from "../assets/ui/icons/book.png";

// What Java can already do in each place. The names match the ActivityType enum in Java.
// The other places still say "Coming soon".
const JAVA_ACTIONS = {
  Library: [{ label: "Self-study", activity: "SELF_STUDY", needsCourse: true }],
  Classroom: [{ label: "Attend class", activity: "ATTEND_CLASS", needsCourse: true }],
  "Your room": [
    { label: "Sleep", activity: "SLEEP" },
    { label: "Self-study", activity: "SELF_STUDY", needsCourse: true },
  ],
};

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
  const [busy, setBusy] = useState(false);
  const actions = (JAVA_ACTIONS[place.name] ?? []).filter((a) => !place.only || place.only.includes(a.activity));
  const hasActions = actions.length > 0;

  useEffect(() => {
    const el = dialog.current;
    el.showModal();

    const handleKeyDown = (event) => {
      if (event.key.toLowerCase() === "f") {
        el.close();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  async function choose(activity, course) {
    setBusy(true);
    try {
      const result = await doActivity(activity, course);
      onChange(result.student);
      setMessage(result.message);
    } catch {
      setMessage("Can't reach the server. Is Java running?");
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      onClose={onLeave}
      aria-labelledby="place-name"
      className="pixel-panel m-auto w-[26rem] bg-transparent p-2 text-center font-mono backdrop:bg-black/50"
    >
      <h2 id="place-name" className="text-2xl font-bold">{place.name}</h2>
      {place.spot && <p className="font-bold text-[#9a3412]">{place.spot}</p>}

      {hasActions && student && (
        <>
          <p className="mt-1 text-sm">
            {student.slot[0] + student.slot.slice(1).toLowerCase()} · Energy {student.energy} · Stress {student.stress}
          </p>
          {actions.map(({ label, activity, needsCourse }) => (
            <div key={activity} className="mt-4">
              {needsCourse ? (
                <>
                  <p className="mb-2 flex items-center justify-center gap-2 font-bold">
                    <img src={book} alt="" className="pixel-icon h-[33px]" /> {label}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {student.courses.map((course) => (
                      <button
                        key={course.id}
                        title={course.title}
                        disabled={busy}
                        onClick={() => choose(activity, course.id)}
                        className={button}
                      >
                        {course.code}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <button disabled={busy} onClick={() => choose(activity)} className={button}>
                  {label}
                </button>
              )}
            </div>
          ))}
        </>
      )}

      {hasActions && !student && <p className="mt-3 text-sm font-bold text-[#991b1b]">Can't reach the server. Is Java running?</p>}

      {!hasActions && (
        <>
          <p className="mt-3 text-sm">Coming soon here:</p>
          <ul className="mt-1 font-bold">
            {place.activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </>
      )}

      {message && (
        <p role="status" className="mt-4 bg-[#3b2412] px-3 py-2 text-sm font-bold text-[#bef264]">
          {message}
        </p>
      )}

      <button onClick={() => dialog.current.close()} className={`${button} mt-5 px-4`}>
        Leave (F)
      </button>
    </dialog>
  );
}
