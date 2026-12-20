import { useEffect, useRef } from "react";

/** The window that opens when the player enters a place. Esc or the button closes it. */
export default function PlaceWindow({ place, onLeave }) {
  const dialog = useRef(null);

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

  return (
    <dialog
      ref={dialog}
      onClose={onLeave}
      aria-labelledby="place-name"
      className="m-auto w-80 rounded-2xl bg-slate-800 p-6 text-center text-white backdrop:bg-black/50"
    >
      <h2 id="place-name" className="text-2xl font-bold">{place.name}</h2>
      <p className="mt-3 text-sm text-slate-400">Coming soon here:</p>
      <ul className="mt-1">
        {place.activities.map((activity) => (
          <li key={activity}>{activity}</li>
        ))}
      </ul>
      <button
        onClick={() => dialog.current.close()}
        className="mt-5 rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-emerald-950"
      >
        Leave (F)
      </button>
    </dialog>
  );
}
