import book from "../assets/ui/icons/book.png";

/**
 * The quests Java gave the player, in the top-right corner: the main quest (★) first, then the side quests.
 * Each one says where to go, and how far it is when it needs more than one try.
 */
export default function QuestPanel({ quests }) {
  if (!quests?.length) return null;

  return (
    <section
      aria-label="Quests"
      className="pixel-panel small pointer-events-none absolute right-3 top-3 z-10 w-64 font-mono text-xs"
    >
      <h2 className="mb-1 flex items-center gap-1 text-sm font-bold">
        <img src={book} alt="" className="pixel-icon h-5" /> Quests
      </h2>
      <ul className="space-y-1.5">
        {quests.map((quest) => (
          <li key={quest.title} className={quest.main ? "bg-[#3b2412] px-2 py-1 text-[#fef3c7]" : "px-2"}>
            <p className="font-bold">
              {quest.main ? <span className="text-[#fde047]">★ </span> : "• "}
              {quest.title}
              {quest.goal > 1 && <span className="font-normal"> ({quest.progress}/{quest.goal})</span>}
            </p>
            <p className={quest.main ? "text-[#fde68a]" : "text-[#6b4423]"}>
              {quest.place ? `Go to: ${quest.place}` : "Anywhere"} · {quest.reward}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
