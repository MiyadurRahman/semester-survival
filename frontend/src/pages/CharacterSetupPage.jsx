import { useState } from "react";

const DRESS_COLORS = [
    { name: "Crimson", hex: "#e11d48", ring: "ring-rose-300" },
    { name: "Royal Blue", hex: "#2563eb", ring: "ring-blue-300" },
    { name: "Emerald", hex: "#10b981", ring: "ring-emerald-300" },
    { name: "Amber", hex: "#f59e0b", ring: "ring-amber-200" },
    { name: "Violet", hex: "#8b5cf6", ring: "ring-violet-300" },
    { name: "Slate", hex: "#475569", ring: "ring-slate-300" },
];

export default function CharacterSetupPage({
                                               initialName = "",
                                               initialColor = DRESS_COLORS[0].hex,
                                               onBack,
                                               onConfirm,
                                           }) {
    const [name, setName] = useState(initialName);
    const [dressColor, setDressColor] = useState(initialColor);
    const [error, setError] = useState("");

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
        <div className="flex min-h-screen w-screen items-center justify-center bg-slate-950 px-4 text-slate-100">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/95 p-7 shadow-2xl"
            >
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                    Student Profile
                </p>
                <h1 className="mt-1 text-2xl font-bold text-white">
                    Prepare for Semester Survival
                </h1>
                <p className="mt-1 text-sm text-slate-400">
                    Pick your name and outfit color before stepping onto campus.
                </p>

                {/* Live character preview */}
                <div className="mt-6 flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                    <div className="flex flex-col items-center">
                        <div className="h-6 w-6 rounded-full bg-amber-200" />
                        <div
                            className="-mt-0.5 h-10 w-12 rounded-t-xl rounded-b-md shadow-inner transition-colors"
                            style={{ backgroundColor: dressColor }}
                        />
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-base font-semibold text-white">
                            {name.trim() || "Unnamed Student"}
                        </p>
                        <p className="text-xs text-slate-400">
                            Dress color:{" "}
                            <span className="font-medium text-slate-200">
                {DRESS_COLORS.find((c) => c.hex === dressColor)?.name ?? dressColor}
              </span>
                        </p>
                    </div>
                </div>

                {/* Name input */}
                <div className="mt-5">
                    <label
                        htmlFor="player-name"
                        className="block text-sm font-medium text-slate-200"
                    >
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
                        className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                    {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
                </div>

                {/* Dress color picker */}
                <div className="mt-5">
          <span className="block text-sm font-medium text-slate-200">
            Dress Color
          </span>
                    <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                        {DRESS_COLORS.map((color) => {
                            const selected = dressColor === color.hex;
                            return (
                                <button
                                    key={color.name}
                                    type="button"
                                    onClick={() => setDressColor(color.hex)}
                                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                                        selected
                                            ? `border-amber-300 bg-slate-800 text-white ring-2 ${color.ring}`
                                            : "border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700"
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

                {/* Actions */}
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
                        className="flex-1 cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
                    >
                        Enter Campus →
                    </button>
                </div>
            </form>
        </div>
    );
}