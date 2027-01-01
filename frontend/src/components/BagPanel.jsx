import { useEffect, useRef, useState } from "react";
import { takeFromBag } from "../api/client.js";
import ItemIcon from "./ItemIcon.jsx";

const button = "pixel-slot px-3 py-1 text-sm";
const SLOTS_PER_ROW = 5;

/**
 * The bag: a button in the bottom-right corner, and (when open) a window with a slot for each thing bought.
 * Pick a slot to see the thing, then use it (eat, take, wear) or hold it in your hand on the campus.
 * B, Esc or the Close button closes the window.
 */
export default function BagPanel({ student, open, onOpen, onClose, onChange, held, onHold }) {
  const items = student?.bag ?? [];
  const count = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <>
      <button
        onClick={onOpen}
        className={`${button} absolute bottom-3 right-3 z-10 flex items-center gap-2 font-mono`}
      >
        {held && <ItemIcon id={held.id} colour={held.colour} size={20} />}
        Bag (B){count > 0 && ` · ${count}`}
      </button>
      {open && (
        <BagWindow items={items} onClose={onClose} onChange={onChange} held={held} onHold={onHold} />
      )}
    </>
  );
}

function BagWindow({ items, onClose, onChange, held, onHold }) {
  const dialog = useRef(null);
  const [chosenId, setChosenId] = useState(held?.id ?? items[0]?.id ?? null);
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const chosen = items.find((item) => item.id === chosenId) ?? null;
  // Always a few empty slots, so it looks like a bag with room in it
  const slots = Math.max(2 * SLOTS_PER_ROW, Math.ceil((items.length + 1) / SLOTS_PER_ROW) * SLOTS_PER_ROW);

  async function use(item) {
    setBusy(true);
    try {
      const result = await takeFromBag(item.id);
      onChange(result.student);
      setMessage(result.message); // a shirt or cap shows on the player by itself: Java now says it is worn
    } catch {
      setMessage("Can't reach the server. Is Java running?");
    } finally {
      setBusy(false);
    }
  }

  const holding = chosen && held?.id === chosen.id;

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="bag-title"
      className="pixel-panel m-auto w-md bg-transparent p-2 font-mono backdrop:bg-black/50"
    >
      <h2 id="bag-title" className="text-center text-2xl font-bold">
        Bag
      </h2>

      <ul className="mt-3 grid grid-cols-5 gap-1.5" aria-label="Things in the bag">
        {Array.from({ length: slots }, (_, i) => {
          const item = items[i];
          if (!item) return <li key={`empty-${i}`} className="pixel-slot aspect-square opacity-60" />;
          return (
            <li key={item.id}>
              <button
                onClick={() => {
                  setChosenId(item.id);
                  setMessage(null);
                }}
                aria-pressed={item.id === chosenId}
                title={item.name}
                className={`pixel-slot relative flex aspect-square w-full items-center justify-center ${item.id === chosenId ? "selected" : ""}`}
              >
                <ItemIcon id={item.id} colour={item.colour} size={40} />
                {item.count > 1 && (
                  <span className="absolute -bottom-1 -right-1 text-xs font-bold [text-shadow:1px_1px_0_#000]">
                    ×{item.count}
                  </span>
                )}
                {item.worn && (
                  <span className="absolute -bottom-1 -left-1 bg-[#15803d] px-0.5 text-[10px] font-bold text-white">
                    ON
                  </span>
                )}
                {held?.id === item.id && (
                  <span className="absolute -left-1 -top-1 text-xs [text-shadow:1px_1px_0_#000]" title="In your hand">
                    ✋
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {items.length === 0 && <p className="mt-3 text-center text-sm">Empty. Buy things at the Campus shop.</p>}

      {chosen && (
        <div className="mt-3 flex items-center gap-3 bg-[#3b2412]/10 p-2">
          <ItemIcon id={chosen.id} colour={chosen.colour} size={56} />
          <div className="min-w-0 flex-1">
            <p className="font-bold">
              {chosen.name}
              {chosen.count > 1 && ` ×${chosen.count}`}
              {chosen.worn && <span className="ml-1 text-xs text-[#15803d]">(wearing)</span>}
            </p>
            <p className="text-xs">{chosen.useLabel ? chosen.description : `${chosen.description}. Works by itself.`}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {chosen.useLabel && (
                <button disabled={busy} onClick={() => use(chosen)} className={button}>
                  {chosen.useLabel}
                </button>
              )}
              {/* Something you wear is on you, not in your hand */}
              {!chosen.worn && (
                <button onClick={() => onHold(holding ? null : chosen)} className={button}>
                  {holding ? "Put away" : "Hold in hand"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {message && (
        <p role="status" className="mt-3 bg-[#3b2412] px-3 py-2 text-center text-sm font-bold text-[#bef264]">
          {message}
        </p>
      )}

      <div className="mt-4 text-center">
        <button onClick={() => dialog.current.close()} className={`${button} px-4`}>
          Close (B)
        </button>
      </div>
    </dialog>
  );
}
