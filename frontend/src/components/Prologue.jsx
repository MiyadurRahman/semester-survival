import { useCallback, useEffect, useMemo, useState } from "react";
import { BUS, HOUSE } from "../game/prologueArt.js";
import PixelArt from "./PixelArt.jsx";

const TYPE_SPEED = 30; // milliseconds per letter
const LINE_PAUSE = 1200; // after a line, before the next one
const SCENE_PAUSE = 2000; // after the last line of a scene

/** The story before the campus: from the HSC results to the night bus to Dhaka. All the words are here. */
function scenesFor(name) {
  return [
    {
      art: "result",
      lines: [
        "Results day. The whole family crowded around one phone.",
        `The page loaded: ${name}, GPA 5.00!`,
        "Ammu cried. Abbu called every relative he had.",
      ],
    },
    {
      art: "letter",
      lines: [
        "Then came months of admission coaching.",
        "One test. Thousands of students. Only a few seats.",
        "And one morning, the letter came...",
      ],
    },
    {
      art: "home",
      lines: [
        "Ammu packed pitha in a tiffin box.",
        "Abbu pressed some folded notes into your hand.",
        '"Study properly. Eat properly. Call us every night."',
      ],
    },
    {
      art: "bus",
      lines: ["That night, you took the bus to Dhaka.", "One bag. Big dreams. No idea what was coming."],
    },
    {
      art: "title",
      lines: ["Classes. Tuition. Friends. Money. Exams.", "Your mission: survive the semester."],
    },
  ];
}

/**
 * Five short scenes on a black screen, each with a picture and lines that type out and move on by themselves.
 * Space, Enter or a click goes faster. (Esc, handled by IntroOverlay, skips the whole opening.)
 */
export default function Prologue({ playerName, onDone }) {
  const scenes = useMemo(() => scenesFor(playerName || "Rafi"), [playerName]);
  const [scene, setScene] = useState(0);
  const [line, setLine] = useState(0);
  const [shown, setShown] = useState(0); // letters of the current line showing
  const { art, lines } = scenes[scene];
  const text = lines[line];
  const typing = shown < text.length;

  const next = useCallback(() => {
    if (line + 1 < lines.length) {
      setLine(line + 1);
    } else if (scene + 1 < scenes.length) {
      setScene(scene + 1);
      setLine(0);
    } else {
      onDone();
      return;
    }
    setShown(0);
  }, [line, lines, scene, scenes, onDone]);

  // The typewriter
  useEffect(() => {
    if (!typing) return undefined;
    const timer = setTimeout(() => setShown((n) => n + 1), TYPE_SPEED);
    return () => clearTimeout(timer);
  }, [typing, shown]);

  // A finished line waits a moment, then the story goes on by itself
  useEffect(() => {
    if (typing) return undefined;
    const timer = setTimeout(next, line + 1 < lines.length ? LINE_PAUSE : SCENE_PAUSE);
    return () => clearTimeout(timer);
  }, [typing, next, line, lines]);

  useEffect(() => {
    const faster = (event) => {
      if (event.type === "keydown" && event.key !== " " && event.key !== "Enter") return;
      event.preventDefault();
      if (typing) setShown(text.length);
      else next();
    };
    window.addEventListener("keydown", faster);
    window.addEventListener("pointerdown", faster);
    return () => {
      window.removeEventListener("keydown", faster);
      window.removeEventListener("pointerdown", faster);
    };
  }, [typing, text, next]);

  return (
    <div className="pointer-events-auto absolute inset-0 z-30 flex flex-col items-center justify-center gap-8 bg-black font-mono text-[#fef3c7]">
      <p className="absolute right-4 top-4 text-sm text-slate-500">Space: faster · Esc: skip</p>

      {/* The key makes each scene start its animations from the beginning */}
      <div key={scene} className="scene-fade flex h-[52vh] w-full items-center justify-center">
        {art === "result" && <ResultCard name={playerName || "Rafi"} />}
        {art === "letter" && <AdmissionLetter name={playerName || "Rafi"} />}
        {art === "home" && <Home />}
        {art === "bus" && <NightBus />}
        {art === "title" && <Title />}
      </div>

      <div className="min-h-[6.5em] w-[min(44rem,90vw)] text-center text-xl leading-relaxed">
        {lines.slice(0, line).map((done) => (
          <p key={done} className="text-slate-400">
            {done}
          </p>
        ))}
        <p className="font-bold">
          {text.slice(0, shown)}
          {typing && <span className="animate-pulse">▌</span>}
        </p>
      </div>
    </div>
  );
}

/** The HSC result page: the GPA counts up to 5.00, then a gold stamp lands. */
function ResultCard({ name }) {
  const [gpa, setGpa] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setGpa((value) => Math.min(5, value + 0.05)), 25);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pixel-panel relative w-96 bg-transparent p-2 text-[#3b2412]">
      <p className="text-center text-sm font-bold text-[#9a3412]">EDUCATION BOARD RESULTS</p>
      <p className="mt-1 text-center text-lg font-bold">Higher Secondary Certificate</p>
      <div className="mt-3 space-y-1 text-sm">
        <p>Name: <b>{name}</b></p>
        <p>Group: <b>Science</b></p>
      </div>
      <p className="mt-3 text-center text-5xl font-bold">GPA {gpa.toFixed(2)}</p>
      {gpa >= 5 && (
        <p className="stamp-slam absolute -right-10 -top-6 border-4 border-[#ca8a04] bg-[#fef08a] px-3 py-1 text-xl font-bold text-[#a16207] shadow-lg">
          GOLDEN A+
        </p>
      )}
    </div>
  );
}

/** The admission letter slides up, then a red "ADMITTED" stamp slams onto it. */
function AdmissionLetter({ name }) {
  return (
    <div className="letter-up relative w-[26rem] border-4 border-[#a8a29e] bg-[#fffbeb] p-5 text-[#1c1917] shadow-2xl">
      <p className="text-center text-xs tracking-widest text-[#78716c]">OFFICE OF THE REGISTRAR</p>
      <p className="mt-1 text-center text-xl font-bold">ADMISSION LETTER</p>
      <hr className="my-3 border-[#d6d3d1]" />
      <p>Dear {name},</p>
      <p className="mt-2 text-sm leading-relaxed">
        Congratulations! You have been selected for <b>B.Sc. in Computer Science &amp; Engineering</b>.
      </p>
      <p className="mt-2 text-sm">Classes begin on Sunday at 9:00 AM. Do not be late.</p>
      {/* Room at the bottom for the signature, and for the stamp to land beside it */}
      <p className="mt-8 w-36 border-t border-[#78716c] pt-1 text-center text-xs text-[#78716c]">Registrar</p>
      <p className="stamp-slam-late absolute bottom-5 right-5 border-4 border-[#dc2626] px-3 py-1 text-3xl font-bold text-[#dc2626]">
        ADMITTED
      </p>
    </div>
  );
}

/** Home at sunset: the house with warm windows, the sun going down behind it. */
function Home() {
  return (
    <div className="relative flex h-full w-[min(36rem,90vw)] items-end justify-center overflow-hidden rounded-sm bg-gradient-to-b from-[#312e81] via-[#c2410c] to-[#fbbf24]">
      <div className="sun-set absolute bottom-24 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-[#fde047] opacity-90" />
      <PixelArt rows={HOUSE.rows} colours={HOUSE.colours} width={288} className="relative" />
    </div>
  );
}

// Where the stars are in the night sky (left %, top %), the same every time
const STARS = [
  [8, 12], [18, 30], [27, 8], [35, 22], [44, 14], [52, 35], [61, 6], [69, 26], [77, 12], [86, 32], [93, 9],
  [14, 44], [39, 40], [57, 20], [73, 42], [90, 24],
];

/** The night bus to Dhaka: stars, the moon, and the bus driving on a moving road. */
function NightBus() {
  return (
    <div className="relative h-full w-[min(44rem,92vw)] overflow-hidden rounded-sm bg-gradient-to-b from-[#020617] via-[#0f172a] to-[#1e293b]">
      {STARS.map(([left, top], i) => (
        <span
          key={`${left},${top}`}
          className="star-twinkle absolute h-1 w-1 bg-white"
          style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${(i % 5) * 0.4}s` }}
        />
      ))}
      <div className="absolute right-[12%] top-[10%] h-14 w-14 rounded-full bg-[#fef9c3] shadow-[0_0_30px_#fef9c3]" />
      {/* The road: grey, with white dashes that slide left so the bus seems to drive right */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-[#374151]">
        <div className="road-dashes absolute inset-x-0 top-9 h-1.5" />
      </div>
      <div className="bus-drive-in absolute bottom-14 left-1/2">
        <div className="bus-bob">
          <PixelArt rows={BUS.rows} colours={BUS.colours} width={256} />
        </div>
      </div>
    </div>
  );
}

/** The game's name slams in. */
function Title() {
  return (
    <div className="text-center">
      <p className="title-slam text-6xl font-bold tracking-wider text-[#fde047] [text-shadow:4px_4px_0_#9a3412,8px_8px_0_#3b2412]">
        SEMESTER
        <br />
        SURVIVAL
      </p>
    </div>
  );
}
