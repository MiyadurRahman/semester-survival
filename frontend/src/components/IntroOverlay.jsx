import { useEffect, useState } from "react";
import tiles from "../assets/campus-tiles.png";
import { bus } from "../game/bus.js";
import Prologue from "./Prologue.jsx";

const TYPE_SPEED = 28; // milliseconds per letter

// campus-tiles.png: 27 tiles of 16 pixels per row, 18 rows. A face is drawn 4 times as big.
const TILES_PER_ROW = 27;
const FACE_SCALE = 4;

/**
 * The words of the opening story (game/intro.js moves the camera and the senior): black cinema bars, a caption
 * for each place, and the senior's speech box. Space or Enter goes on, Esc skips the whole story.
 */
export default function IntroOverlay({ playerName, onStart, onEnd }) {
  const [playing, setPlaying] = useState(false);
  const [prologue, setPrologue] = useState(false); // the story before the campus, on a black screen
  const [caption, setCaption] = useState(null);
  const [dialogue, setDialogue] = useState(null); // { speaker, lines }

  useEffect(() => {
    const start = () => {
      setPlaying(true);
      setPrologue(true);
      onStart();
    };
    const end = () => {
      setPlaying(false);
      setPrologue(false);
      setCaption(null);
      setDialogue(null);
      onEnd();
    };
    bus.on("intro-start", start);
    bus.on("intro-end", end);
    bus.on("intro-caption", setCaption);
    bus.on("intro-dialogue", setDialogue);
    return () => {
      bus.off("intro-start", start);
      bus.off("intro-end", end);
      bus.off("intro-caption", setCaption);
      bus.off("intro-dialogue", setDialogue);
    };
  }, [onStart, onEnd]);

  useEffect(() => {
    if (!playing) return undefined;
    const skip = (event) => {
      if (event.key === "Escape") bus.emit("intro-skip");
    };
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, [playing]);

  if (!playing) return null;

  if (prologue) {
    return (
      <Prologue
        playerName={playerName}
        onDone={() => {
          setPrologue(false);
          bus.emit("intro-prologue-done"); // the camera tour starts
        }}
      />
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-20 font-mono">
      <div className="letterbox-in absolute inset-x-0 top-0 h-[11vh] bg-black" />
      <div className="letterbox-in absolute inset-x-0 bottom-0 h-[11vh] bg-black" />
      <p className="absolute right-4 top-[3.5vh] text-sm text-slate-400">Esc: skip</p>

      {caption && (
        <p
          key={caption}
          className="caption-in absolute inset-x-0 top-[14vh] mx-auto w-fit max-w-[80vw] bg-black/60 px-5 py-2 text-center text-2xl font-bold text-[#fef3c7] [text-shadow:2px_2px_0_#000]"
        >
          {caption}
        </p>
      )}

      {dialogue && (
        <Dialogue
          dialogue={dialogue}
          onDone={() => {
            setDialogue(null);
            bus.emit("intro-dialogue-done");
          }}
        />
      )}
    </div>
  );
}

/** The senior's speech box: each line types out letter by letter. Space, Enter or a click shows it all, then goes on. */
function Dialogue({ dialogue, onDone }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0); // how many letters of the line are showing
  const line = dialogue.lines[index];
  const typing = shown < line.length;

  useEffect(() => {
    if (!typing) return undefined;
    const timer = setTimeout(() => setShown((n) => n + 1), TYPE_SPEED);
    return () => clearTimeout(timer);
  }, [typing, shown]);

  useEffect(() => {
    const next = (event) => {
      if (event.type === "keydown" && event.key !== " " && event.key !== "Enter") return;
      event.preventDefault();
      if (typing) {
        setShown(line.length);
      } else if (index + 1 < dialogue.lines.length) {
        setIndex(index + 1);
        setShown(0);
      } else {
        onDone();
      }
    };
    window.addEventListener("keydown", next);
    window.addEventListener("pointerdown", next);
    return () => {
      window.removeEventListener("keydown", next);
      window.removeEventListener("pointerdown", next);
    };
  }, [typing, line, index, dialogue, onDone]);

  return (
    <div
      role="dialog"
      aria-label={`${dialogue.speaker} is talking`}
      className="pixel-panel absolute inset-x-0 bottom-[13vh] mx-auto flex w-[min(42rem,92vw)] gap-3 bg-transparent text-left"
    >
      {dialogue.face !== undefined && <Face frame={dialogue.face} />}
      <div className="min-w-0 flex-1">
        <p className="mb-1 text-sm font-bold text-[#9a3412]">{dialogue.speaker}</p>
        <p className="min-h-[3.5em] text-lg font-bold leading-snug" aria-live="polite">
          {line.slice(0, shown)}
        </p>
        <p className={`text-right text-xs ${typing ? "invisible" : "animate-pulse"}`}>
          ▼ Space ({index + 1}/{dialogue.lines.length})
        </p>
      </div>
    </div>
  );
}

/** The speaker's picture: one 16 x 16 tile of campus-tiles.png, drawn big and sharp, in a wooden slot. */
function Face({ frame }) {
  const size = 16 * FACE_SCALE;
  return (
    <div className="pixel-slot shrink-0 self-start p-1">
      <div
        className="pixel-icon"
        style={{
          width: size,
          height: size,
          backgroundImage: `url(${tiles})`,
          backgroundSize: `${TILES_PER_ROW * size}px ${18 * size}px`,
          backgroundPosition: `-${(frame % TILES_PER_ROW) * size}px -${Math.floor(frame / TILES_PER_ROW) * size}px`,
        }}
      />
    </div>
  );
}
