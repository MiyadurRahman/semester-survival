import { useCallback, useEffect, useState } from "react";
import { buyItem, getShop } from "../api/client.js";
import ItemIcon from "./ItemIcon.jsx";

const button = "pixel-slot px-3 py-1 text-sm";

/**
 * One section of the campus shop, inside the place window: what is on its shelf right now, and a Buy button
 * for each thing. Java decides the prices, the deal of the day and whether the player can pay.
 */
export default function ShopSection({ section, student, onChange }) {
  const [shop, setShop] = useState(null);
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(
    () =>
      getShop()
        .then(setShop)
        .catch(() => setMessage("Can't reach the server. Is Java running?")),
    [],
  );

  useEffect(() => {
    load();
  }, [load]);

  async function buy(item) {
    setBusy(true);
    try {
      const result = await buyItem(item.id);
      onChange(result.student);
      setMessage(result.message);
      await load(); // a tool or shirt is now owned
    } catch {
      setMessage("Can't reach the server. Is Java running?");
    } finally {
      setBusy(false);
    }
  }

  const items = shop?.sections.find((s) => s.id === section)?.items ?? [];

  return (
    <div className="mt-2 text-left">
      {shop && (
        <p className="mb-2 text-center text-xs">
          Deal of the day: <span className="font-bold text-[#9a3412]">{shop.deal}</span> · You have ৳
          {student.money.toLocaleString("en-IN")}
        </p>
      )}
      <ul className="space-y-2">
        {items.map((item) => {
          const tooExpensive = student.money < item.price;
          return (
            <li key={item.id} className="flex items-center gap-2 bg-[#3b2412]/10 px-2 py-1">
              <ItemIcon id={item.id} colour={item.colour} />
              <div className="min-w-0 flex-1">
                <p className="font-bold">
                  {item.name}
                  {item.price < item.fullPrice && <span className="ml-1 bg-[#b91c1c] px-1 text-xs text-white">DEAL</span>}
                </p>
                <p className="text-xs">{item.description}</p>
              </div>
              <p className="shrink-0 text-right text-sm font-bold">
                {item.price < item.fullPrice && <span className="mr-1 text-xs font-normal line-through">৳{item.fullPrice}</span>}
                ৳{item.price}
              </p>
              <button
                disabled={busy || item.owned || tooExpensive}
                onClick={() => buy(item)}
                className={`${button} w-20 shrink-0`}
                title={tooExpensive ? "Not enough money" : undefined}
              >
                {item.owned ? "Owned" : "Buy"}
              </button>
            </li>
          );
        })}
      </ul>
      {message && (
        <p role="status" className="mt-3 bg-[#3b2412] px-3 py-2 text-center text-sm font-bold text-[#bef264]">
          {message}
        </p>
      )}
    </div>
  );
}
