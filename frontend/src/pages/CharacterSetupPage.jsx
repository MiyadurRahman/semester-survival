import { useEffect, useRef, useState } from "react";
import tilesImage from "../assets/campus-tiles.png";

const DRESS_COLORS = [
  { name: "Crimson", hex: "#e11d48", ring: "ring-rose-300" },
  { name: "Royal Blue", hex: "#2563eb", ring: "ring-blue-300" },
  { name: "Emerald", hex: "#10b981", ring: "ring-emerald-300" },
  { name: "Amber", hex: "#f59e0b", ring: "ring-amber-200" },
  { name: "Violet", hex: "#8b5cf6", ring: "ring-violet-300" },
  { name: "Slate", hex: "#475569", ring: "ring-slate-300" },
];

const DEFAULT_COLOR = DRESS_COLORS[0].hex;
const TILE = 16;
const TILES_PER_ROW = 27;
const STANDING = { left: 23, down: 24, up: 25, right: 26 };
const DIRECTIONS = ["left", "down", "up", "right"];
const SHADE_FACTOR = 0.78;

const ORBIT_SPEED = (Math.PI * 2) / 14;
const ORBIT_RX = 58;
const ORBIT_RY = 18;
const WALK_SEQUENCE = [1, 0, 2, 0];
const WALK_FRAME_MS = 190;
const SPRITE_SCALE = 7.5;
const ANGLE_LABELS = { down: "Front", right: "Right", up: "Back", left: "Left" };

function hexToRgb(hex) {
  if (typeof hex !== "string") return hexToRgb(DEFAULT_COLOR);
  const cleaned = hex.trim().replace(/^#/, "");
  const full =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : cleaned;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return hexToRgb(DEFAULT_COLOR);
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function normalizeHex(hex) {
  const [r, g, b] = hexToRgb(hex);
  const part = (v) => v.toString(16).padStart(2, "0");
  return `#${part(r)}${part(g)}${part(b)}`;
}

// Matches every green shirt pixel even if the browser applies PNG gAMA / Display-P3 color shifting.
// In all 12 student frames, every non-shirt pixel has g - r <= -2, while shirt pixels have g - r >= +60.
function isShirtPixel(r, g, b, a) {
  return a >= 128 && g - r > 30 && g > b;
}

function buildRecoloredSheet(sourceImage, dressHex) {
  const canvas = document.createElement("canvas");
  canvas.width = DIRECTIONS.length * TILE;
  canvas.height = 3 * TILE;

  const ctx = canvas.getContext("2d", { willReadFrequently: true, colorSpace: "srgb" });
  ctx.imageSmoothingEnabled = false;

  DIRECTIONS.forEach((direction, col) => {
    const base = STANDING[direction];
    for (let row = 0; row < 3; row++) {
      const tileIndex = base + row * TILES_PER_ROW;
      const sx = (tileIndex % TILES_PER_ROW) * TILE;
      const sy = Math.floor(tileIndex / TILES_PER_ROW) * TILE;
      ctx.drawImage(sourceImage, sx, sy, TILE, TILE, col * TILE, row * TILE, TILE, TILE);
    }
  });

  const main = hexToRgb(dressHex);
  const shadow = main.map((v) => Math.max(0, Math.min(255, Math.round(v * SHADE_FACTOR))));
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  // Find brightness range of the shirt pixels dynamically so gamma shifts never break main vs shadow.
  let minG = 255;
  let maxG = 0;
  const shirtIndices = [];
  for (let i = 0; i < data.length; i += 4) {
    if (isShirtPixel(data[i], data[i + 1], data[i + 2], data[i + 3])) {
      shirtIndices.push(i);
      if (data[i + 1] < minG) minG = data[i + 1];
      if (data[i + 1] > maxG) maxG = data[i + 1];
    }
  }

  const splitG = (minG + maxG) / 2;
  const hasTwoShades = maxG - minG > 4;

  for (const i of shirtIndices) {
    const color = hasTwoShades && data[i + 1] < splitG ? shadow : main;
    data[i] = color[0];
    data[i + 1] = color[1];
    data[i + 2] = color[2];
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

function directionFromAngle(angle) {
  const s = Math.sin(angle);
  const c = Math.cos(angle);
  if (Math.abs(c) >= Math.abs(s)) return c >= 0 ? "down" : "up";
  return s >= 0 ? "right" : "left";
}

function CharacterTurntable({ playerName, dressColor, dressLabel }) {
  const spriteCanvasRef = useRef(null);
  const sourceImageRef = useRef(null);
  const sheetCanvasRef = useRef(null);
  const dragRef = useRef({ active: false, lastX: 0 });
  const angleRef = useRef(0);
  const walkStepRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const lastWalkTimeRef = useRef(0);
  const prevColorRef = useRef(dressColor);
  const [imageReady, setImageReady] = useState(false);
  const [isSpinning, setIsSpinning] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [orbit, setOrbit] = useState({ angle: 0, walkRow: 0 });
  const [pulseKey, setPulseKey] = useState(0);

  const safeHex = normalizeHex(dressColor);

  useEffect(() => {
    const img = new Image();
    img.src = tilesImage;
    img.onload = () => {
      sourceImageRef.current = img;
      setImageReady(true);
    };
  }, []);

  useEffect(() => {
    if (!imageReady || !sourceImageRef.current) return;
    sheetCanvasRef.current = buildRecoloredSheet(sourceImageRef.current, safeHex);

    if (prevColorRef.current !== dressColor) {
      prevColorRef.current = dressColor;
      setPulseKey((k) => k + 1);
    }
  }, [imageReady, dressColor, safeHex]);

  useEffect(() => {
    let rafId = 0;
    lastFrameTimeRef.current = performance.now();
    lastWalkTimeRef.current = lastFrameTimeRef.current;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastFrameTimeRef.current) / 1000);
      lastFrameTimeRef.current = now;

      let changed = false;
      if (isSpinning && !dragRef.current.active) {
        angleRef.current = (angleRef.current + ORBIT_SPEED * dt) % (Math.PI * 2);
        changed = true;
        if (now - lastWalkTimeRef.current >= WALK_FRAME_MS) {
          walkStepRef.current = (walkStepRef.current + 1) % WALK_SEQUENCE.length;
          lastWalkTimeRef.current = now;
        }
      } else if (walkStepRef.current !== 1 && !isSpinning) {
        walkStepRef.current = 1;
        changed = true;
      }

      if (changed) {
        setOrbit({
          angle: angleRef.current,
          walkRow: WALK_SEQUENCE[walkStepRef.current],
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isSpinning]);

  const direction = directionFromAngle(orbit.angle);

  useEffect(() => {
    const canvas = spriteCanvasRef.current;
    const sheet = sheetCanvasRef.current;
    if (!canvas || !sheet || !imageReady) return;

    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, TILE, TILE);

    const col = DIRECTIONS.indexOf(direction);
    ctx.drawImage(sheet, col * TILE, orbit.walkRow * TILE, TILE, TILE, 0, 0, TILE, TILE);
  }, [imageReady, safeHex, direction, orbit.walkRow]);

  const nudgeAngle = (delta) => {
    angleRef.current = (angleRef.current + delta + Math.PI * 2) % (Math.PI * 2);
    setOrbit({ angle: angleRef.current, walkRow: 0 });
  };

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    angleRef.current = (angleRef.current + dx * 0.014 + Math.PI * 2) % (Math.PI * 2);
    setOrbit({ angle: angleRef.current, walkRow: 0 });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const x = Math.sin(orbit.angle) * ORBIT_RX;
  const y = Math.cos(orbit.angle) * ORBIT_RY;
  const depth = (Math.cos(orbit.angle) + 1) / 2;
  const perspectiveScale = 0.88 + depth * 0.16;
  const spritePx = Math.round(TILE * SPRITE_SCALE);
  const rotationDeg = (orbit.angle * 180) / Math.PI;

  return (
    <div className="relative flex w-full max-w-md flex-col items-center justify-center select-none">
      {/* Overhead spotlight tinted with the selected dress color */}
      <div
        className="pointer-events-none absolute -top-6 h-72 w-72 rounded-full blur-3xl transition-colors duration-500"
        style={{
          background: `radial-gradient(circle, ${safeHex}40 0%, ${safeHex}14 45%, transparent 72%)`,
        }}
      />

      {/* Floating student nameplate */}
      <div className="float-bob relative z-20 mb-4 flex flex-col items-center">
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-slate-900/85 px-4 py-1.5 shadow-lg backdrop-blur-sm">
          <span
            className="h-2.5 w-2.5 rounded-full border border-white/30 transition-colors duration-300"
            style={{ backgroundColor: safeHex }}
          />
          <span className="max-w-[200px] truncate text-sm font-bold text-white">
            {playerName?.trim() || "Unnamed Student"}
          </span>
        </div>
        <span className="mt-1.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
          {dressLabel} Outfit · {ANGLE_LABELS[direction]} View
        </span>
      </div>

      {/* Round platform stage */}
      <div
        role="region"
        aria-label="Character preview platform. Drag left or right to rotate."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative flex h-72 w-full max-w-sm items-center justify-center touch-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div className="pointer-events-none absolute bottom-7 left-1/2 h-32 w-72 -translate-x-1/2">
          <div className="absolute bottom-0 left-1/2 h-20 w-72 -translate-x-1/2 rounded-[100%] bg-black/65 blur-md" />

          <div
            className="absolute bottom-2 left-1/2 h-24 w-68 -translate-x-1/2 rounded-[100%] border border-slate-700/80 transition-colors duration-500"
            style={{
              background: "linear-gradient(180deg, #1e293b 0%, #0f172a 65%, #020617 100%)",
              boxShadow: `0 10px 30px ${safeHex}2e`,
            }}
          />

          <div
            className="absolute bottom-6 left-1/2 h-24 w-68 -translate-x-1/2 overflow-hidden rounded-[100%] border-2 transition-colors duration-500"
            style={{
              borderColor: `${safeHex}bb`,
              background: "radial-gradient(ellipse at 50% 45%, #334155 0%, #1e293b 58%, #0f172a 100%)",
              boxShadow: `inset 0 0 26px ${safeHex}38, 0 0 24px ${safeHex}33`,
            }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ transform: `scaleY(0.36) rotate(${rotationDeg}deg)` }}
            >
              <div
                className="h-56 w-56 rounded-full border border-dashed opacity-45"
                style={{ borderColor: safeHex }}
              />
            </div>

            <div
              className="absolute top-1/2 left-1/2 h-14 w-44 -translate-x-1/2 -translate-y-1/2 rounded-[100%] border transition-colors duration-500"
              style={{
                borderColor: `${safeHex}66`,
                background: `radial-gradient(ellipse, ${safeHex}22 0%, transparent 72%)`,
              }}
            />
          </div>

          {pulseKey > 0 && (
            <div
              key={pulseKey}
              className="platform-pulse absolute left-1/2 h-24 w-68 rounded-[100%] border-2"
              style={{
                borderColor: safeHex,
                top: "calc(100% - 4.5rem)",
                boxShadow: `0 0 24px ${safeHex}`,
              }}
            />
          )}
        </div>

        {/* Character slowly circling the round platform */}
        <div
          className="pointer-events-none absolute left-1/2 flex flex-col items-center will-change-transform"
          style={{
            bottom: "5.25rem",
            zIndex: Math.round(10 + depth * 10),
            transform: `translate(-50%, 0) translate3d(${x}px, ${y}px, 0) scale(${perspectiveScale})`,
          }}
        >
          <canvas
            ref={spriteCanvasRef}
            width={TILE}
            height={TILE}
            style={{
              width: spritePx,
              height: spritePx,
              imageRendering: "pixelated",
              filter: `drop-shadow(0 6px 12px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 12px ${safeHex}38)`,
            }}
          />
          <div className="-mt-3 h-3.5 w-16 rounded-[100%] bg-black/55 blur-[2px]" />
        </div>

        <span className="pointer-events-none absolute bottom-1 text-[11px] text-slate-500">
          Drag to rotate or watch your student circle
        </span>
      </div>

      {/* Turntable controls */}
      <div className="relative z-20 mt-3 flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/85 p-1.5 shadow-lg backdrop-blur-sm">
        <button
          type="button"
          onClick={() => nudgeAngle(-Math.PI / 2)}
          aria-label="Rotate left"
          title="Turn left"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-lg font-bold text-slate-300 transition hover:bg-slate-800 hover:text-amber-300"
        >
          ‹
        </button>

        <button
          type="button"
          onClick={() => setIsSpinning((s) => !s)}
          className="cursor-pointer rounded-full border border-slate-700/80 bg-slate-950 px-4 py-1 text-xs font-semibold text-slate-200 transition hover:border-amber-300/70 hover:text-amber-300"
        >
          {isSpinning ? "⏸ Pause Orbit" : "▶ Resume Orbit"}
        </button>

        <button
          type="button"
          onClick={() => nudgeAngle(Math.PI / 2)}
          aria-label="Rotate right"
          title="Turn right"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-lg font-bold text-slate-300 transition hover:bg-slate-800 hover:text-amber-300"
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default function CharacterSetupPage({
  initialName = "",
  initialColor = DEFAULT_COLOR,
  onBack,
  onConfirm,
}) {
  const [name, setName] = useState(initialName);
  const [dressColor, setDressColor] = useState(normalizeHex(initialColor));
  const [error, setError] = useState("");

  const matchedPreset = DRESS_COLORS.find((c) => c.hex.toLowerCase() === dressColor.toLowerCase());
  const dressLabel = matchedPreset?.name ?? `Custom (${dressColor.toUpperCase()})`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter your name before entering campus.");
      return;
    }
    setError("");
    onConfirm({ playerName: trimmed, dressColor });
  };

  return (
    <div className="relative flex min-h-screen w-screen items-center justify-center overflow-x-hidden bg-slate-950 px-5 py-8 text-slate-100">
      <div
        className="pointer-events-none fixed inset-0 opacity-40 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 72% 48%, ${dressColor}28 0%, transparent 48%), radial-gradient(circle at 20% 20%, rgba(251,191,36,0.08) 0%, transparent 42%)`,
        }}
      />

      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,430px)_1fr] lg:gap-14">
        {/* Left: student profile box */}
        <form
          onSubmit={handleSubmit}
          className="w-full rounded-2xl border border-slate-800 bg-slate-900/95 p-7 shadow-2xl backdrop-blur-sm"
        >
          <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">
            Student Profile
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white">
            Prepare for Semester Survival
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Pick your name and outfit color. Changes appear live on your student and carry onto campus.
          </p>

          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {name.trim() || "Unnamed Student"}
              </p>
              <p className="text-xs text-slate-400">
                Dress color: <span className="font-medium text-slate-200">{dressLabel}</span>
              </p>
            </div>
            <span
              className="h-7 w-7 shrink-0 rounded-full border-2 border-white/25 shadow-md transition-colors duration-300"
              style={{ backgroundColor: dressColor }}
            />
          </div>

          <div className="mt-5">
            <label htmlFor="player-name" className="block text-sm font-medium text-slate-200">
              Your Name
            </label>
            <input
              id="player-name"
              type="text"
              maxLength={24}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g. Sayadi"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:outline-none"
            />
            {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between">
              <span className="block text-sm font-medium text-slate-200">Dress Color</span>
              <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-amber-300">
                <span>Custom</span>
                <input
                  type="color"
                  aria-label="Pick custom dress color"
                  value={dressColor}
                  onChange={(e) => setDressColor(normalizeHex(e.target.value))}
                  className="h-5 w-6 cursor-pointer rounded border border-slate-700 bg-transparent p-0"
                />
              </label>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {DRESS_COLORS.map((color) => {
                const selected = dressColor.toLowerCase() === color.hex.toLowerCase();
                return (
                  <button
                    key={color.name}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setDressColor(color.hex)}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                      selected
                        ? `border-amber-300 bg-slate-800 text-white ring-2 ${color.ring}`
                        : "border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700 hover:bg-slate-900"
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-white/25"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="truncate">{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="cursor-pointer rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
            >
              ← Back
            </button>
            <button
              type="submit"
              className="flex-1 cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300 active:scale-[0.98]"
            >
              Enter Campus →
            </button>
          </div>
        </form>

        {/* Right: interactive character slowly circling on a round platform */}
        <div className="flex items-center justify-center">
          <CharacterTurntable
            playerName={name}
            dressColor={dressColor}
            dressLabel={dressLabel}
          />
        </div>
      </div>
    </div>
  );
}
