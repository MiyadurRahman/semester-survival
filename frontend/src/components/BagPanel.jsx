import { useState } from "react";
import { takeFromBag } from "../api/client.js";

const button = "pixel-slot px-2 py-0.5 text-xs";

/**
 * The bag in the bottom-right corner: a button that opens it (or the B key), and what the student has bought.
 * Food and medicine are used from here; a shirt is worn; tools work by themselves.
 */
export default function BagPanel({ student, open, onToggle, onChange, onWear }) {
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  async function use(item) {
    setBusy(true);
    try {
      const result = await takeFromBag(item.id);
      onChange(result.student);
      setMessage(result.message);
      if (item.colour) onWear(item.colour);
    } catch {
      setMessage("Can't reach the server. Is Java running?");
    } finally {
      setBusy(false);
    }
  }

  const items = student?.bag ?? [];

  return (
    <div className="absolute bottom-3 right-3 z-10 flex flex-col items-end gap-2 font-mono">
      {open && (
        <section aria-label="Bag" className="pixel-panel small w-72 text-xs">
          <h2 className="mb-1 text-sm font-bold">Bag</h2>
          {items.length === 0 && <p>Empty. Buy things at the Campus shop.</p>}
          <ul className="space-y-1.5">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-2">
                {item.colour && <span className="h-3 w-3 shrink-0 border border-[#3b2412]" style={{ background: item.colour }} />}
                <div className="min-w-0 flex-1">
                  <p className="font-bold">
                    {item.name}
                    {item.count > 1 && ` ×${item.count}`}
                  </p>
                  <p className="text-[#6b4423]">{item.useLabel ? item.description : "Works by itself"}</p>
                </div>
                {item.useLabel && (
                  <button disabled={busy} onClick={() => use(item)} className={button}>
                    {item.useLabel}
                  </button>
                )}
              </li>
            ))}
          </ul>
          {message && (
            <p role="status" className="mt-2 bg-[#3b2412] px-2 py-1 font-bold text-[#bef264]">
              {message}
            </p>
          )}
        </section>
      )}
      <button onClick={onToggle} aria-expanded={open} className="pixel-slot px-3 py-1 text-sm">
        Bag (B){items.length > 0 && ` · ${items.reduce((sum, item) => sum + item.count, 0)}`}
      </button>
    </div>
  );
}
