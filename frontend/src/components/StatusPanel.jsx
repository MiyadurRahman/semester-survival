import barBack from "../assets/ui/bar_back.png";
import barHealth from "../assets/ui/bar_health.png";
import barMana from "../assets/ui/bar_mana.png";
import barXp from "../assets/ui/bar_xp.png";
import book from "../assets/ui/icons/book.png";
import coin from "../assets/ui/icons/coin.png";
import fire from "../assets/ui/icons/fire.png";
import heart from "../assets/ui/icons/heart.png";
import hourglass from "../assets/ui/icons/hourglass.png";
import lightning from "../assets/ui/icons/lightning.png";

// The bar pictures are 64 x 8 pixels, drawn twice as big. The coloured fill sits 1 pixel inside the frame.
const SCALE = 2;
const BAR = { width: 64 * SCALE, height: 8 * SCALE, inset: SCALE, fillWidth: 62 * SCALE, fillHeight: 6 * SCALE };

/**
 * The small wooden panel in the top-left corner: health, energy, stress, the level, money and the time of day.
 * It is kept small, so inside a building it only covers the empty corner of the wall.
 */
export default function StatusPanel({ student }) {
  return (
    <div className="pixel-panel small pointer-events-none absolute left-3 top-3 z-10 font-mono text-xs font-bold">
      {student ? (
        <>
          <Meter icon={heart} label="Health" value={student.health} fill={barHealth} />
          <Meter icon={lightning} label="Energy" value={student.energy} fill={barXp} />
          {/* There is no orange bar picture, so the red one is turned orange for stress */}
          <Meter icon={fire} label="Stress" value={student.stress} fill={barHealth} tint="hue-rotate(25deg) saturate(1.3)" />
          {/* One level is 100 XP, so the XP inside this level is already a percent */}
          <Meter icon={book} label={`Level ${student.level}`} value={student.experience} text={`${student.experience} XP`} fill={barMana} />
          <div className="mt-1 flex items-center justify-between gap-3">
            <span className="flex items-center gap-1">
              <Icon src={coin} /> ৳{student.money.toLocaleString("en-IN")}
            </span>
            <span className="flex items-center gap-1">
              <Icon src={hourglass} /> {student.slot[0] + student.slot.slice(1).toLowerCase()}
            </span>
          </div>
        </>
      ) : (
        <p className="w-40">Can&apos;t reach the server. Is Java running?</p>
      )}
    </div>
  );
}

function Meter({ icon, label, value, text = value, fill, tint }) {
  const percent = Math.max(0, Math.min(100, value));
  return (
    <div className="mb-0.5 flex items-center gap-1">
      <Icon src={icon} />
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="pixel-icon relative"
        style={{ width: BAR.width, height: BAR.height, backgroundImage: `url(${barBack})`, backgroundSize: "100% 100%" }}
      >
        <div
          className="pixel-icon absolute transition-[width] duration-300"
          style={{
            left: BAR.inset,
            top: BAR.inset,
            height: BAR.fillHeight,
            width: (BAR.fillWidth * percent) / 100,
            backgroundImage: `url(${fill})`,
            backgroundSize: `${BAR.fillWidth}px 100%`,
            filter: tint,
          }}
        />
        {/* The name and number are written on the bar, so the panel stays small */}
        <span className="absolute inset-0 flex items-center justify-between px-1.5 text-[10px] leading-none text-white [text-shadow:1px_1px_0_#000]">
          <span>{label}</span>
          <span>{text}</span>
        </span>
      </div>
    </div>
  );
}

/** The icons are drawn a bit smaller than their real size, so they fit next to the bars. */
function Icon({ src }) {
  return (
    <span className="flex h-6 w-7 shrink-0 items-center justify-center">
      <img src={src} alt="" className="max-h-6 max-w-7" />
    </span>
  );
}
