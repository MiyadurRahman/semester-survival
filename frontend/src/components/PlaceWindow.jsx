import { useEffect, useRef, useState } from "react";
import { doActivity } from "../api/client.js";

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

const button = "rounded-lg px-3 py-1.5 text-sm font-semibold disabled:opacity-50";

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
      className="m-auto w-96 rounded-2xl bg-slate-800 p-6 text-center text-white backdrop:bg-black/50"
    >
      <h2 id="place-name" className="text-2xl font-bold">{place.name}</h2>
      {place.spot && <p className="font-semibold text-amber-300">{place.spot}</p>}

      {hasActions && student && (
        <>
          <p className="mt-1 text-sm text-slate-400">
            {student.slot[0] + student.slot.slice(1).toLowerCase()} · Energy {student.energy} · Stress {student.stress}
          </p>
          {actions.map(({ label, activity, needsCourse }) => (
            <div key={activity} className="mt-4">
              {needsCourse ? (
                <>
                  <p className="mb-2 font-semibold">{label}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {student.courses.map((course) => (
                      <button
                        key={course.id}
                        title={course.title}
                        disabled={busy}
                        onClick={() => choose(activity, course.id)}
                        className={`${button} bg-sky-500 text-sky-950`}
                      >
                        {course.code}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <button disabled={busy} onClick={() => choose(activity)} className={`${button} bg-sky-500 text-sky-950`}>
                  {label}
                </button>
              )}
            </div>
          ))}
        </>
      )}

      {hasActions && !student && <p className="mt-3 text-sm text-red-300">Can't reach the server. Is Java running?</p>}

      {!hasActions && (
        <>
          <p className="mt-3 text-sm text-slate-400">Coming soon here:</p>
          <ul className="mt-1">
            {place.activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </>
      )}

      {message && (
        <p role="status" className="mt-4 rounded-lg bg-slate-900 px-3 py-2 text-sm text-emerald-300">
          {message}
        </p>
      )}

      <button
        onClick={() => dialog.current.close()}
        className="mt-5 rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-emerald-950"
      >
        Leave (F)
      </button>
    </dialog>
  );
}
