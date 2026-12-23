import { useEffect, useState } from "react";
import bgImage from "../assets/FrontPage.jpeg";

export default function FrontPage({
                                      onPlay,
                                      onRetryHealth,
                                      serverStatus = "Server: ok",
                                      status = "ok",
                                      badgeClassName = "bg-emerald-500 text-emerald-950",
                                  }) {
    const [showHelp, setShowHelp] = useState(false);
    const [soundOn, setSoundOn] = useState(true);
    const [parallax, setParallax] = useState({ x: 0, y: 0 });
    const [titleHover, setTitleHover] = useState(false);
    const [titlePulse, setTitlePulse] = useState(false);

    // Relative to the 16:9 FrontPage.jpeg stage (stays aligned on all screens)
    const playBox = {
        top: "75.5%",
        left: "50%",
        width: "28.5%",
        height: "15.5%",
    };

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === "Escape") setShowHelp(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setParallax({ x: nx * -10, y: ny * -7 });
    };

    const playClickTone = () => {
        if (!soundOn) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(520, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.09);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.13);
        } catch {
            // Ignore audio autoplay restrictions
        }
    };

    const handlePlayClick = () => {
        if (status === "error") return;
        playClickTone();
        onPlay?.();
    };

    return (
        <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                setParallax({ x: 0, y: 0 });
                setTitleHover(false);
            }}
            className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-slate-950 select-none"
        >
            {/* Locked 16:9 stage so artwork and hit-boxes never drift apart */}
            <div
                className="relative aspect-video max-h-full max-w-full overflow-hidden shadow-2xl"
                style={{ width: "min(100vw, calc(100vh * 16 / 9))" }}
            >
                <img
                    src={bgImage}
                    alt="Semester Survival Campus"
                    className="pointer-events-none h-full w-full object-fill transition-transform duration-200 ease-out"
                    style={{
                        transform: `scale(${titleHover ? 1.04 : 1.015}) translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                        filter: "none",
                    }}
                />

                {/* Soft vignette so HUD controls stay readable */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/45" />

                {/* Interactive hit-zone over the painted SEMESTER SURVIVAL heading */}
                <div
                    role="button"
                    tabIndex={0}
                    onMouseEnter={() => setTitleHover(true)}
                    onMouseLeave={() => setTitleHover(false)}
                    onClick={() => {
                        playClickTone();
                        setTitlePulse(true);
                        setTimeout(() => setTitlePulse(false), 450);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setShowHelp(true);
                        }
                    }}
                    aria-label="Semester Survival title easter egg"
                    className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-3xl border-0 transition duration-200 focus:outline-none focus-visible:ring-0 ${
                        titlePulse ? "scale-105 bg-amber-300/20" : "bg-transparent"
                    }`}
                    style={{
                        top: "39%",
                        left: "50%",
                        width: "46%",
                        height: "28%",
                        boxShadow: titleHover
                            ? "0 0 42px rgba(251, 191, 36, 0.35)"
                            : "none",
                    }}
                />

                {/* Interactive hit-box mapped over the painted PLAY button */}
                <button
                    type="button"
                    onClick={handlePlayClick}
                    disabled={status === "error"}
                    aria-label="Play Semester Survival"
                    className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-[22px] border-0 transition duration-150 focus:outline-none focus-visible:ring-0 ${
                        status === "error"
                            ? "cursor-not-allowed opacity-50"
                            : "cursor-pointer hover:scale-[1.03] hover:shadow-[0_0_36px_rgba(251,191,36,0.75)] active:scale-[0.97]"
                    }`}
                    style={{
                        top: playBox.top,
                        left: playBox.left,
                        width: playBox.width,
                        height: playBox.height,
                    }}
                >
                    <span className="pointer-events-none block h-full w-full rounded-[22px] bg-amber-300/0 transition duration-150 group-hover:bg-amber-300/20 group-active:bg-amber-200/30" />
                    <span className="sr-only">Play</span>
                </button>
            </div>

            {/* Top HUD Bar */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4">
                <div className="pointer-events-auto flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setShowHelp(true)}
                        className="cursor-pointer rounded-full border border-white/20 bg-slate-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-sm transition hover:border-amber-300/70 hover:bg-slate-900 focus:outline-none focus-visible:ring-0"
                    >
                        How to Play
                    </button>
                    <button
                        type="button"
                        onClick={() => setSoundOn((s) => !s)}
                        className="cursor-pointer rounded-full border border-white/20 bg-slate-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-sm transition hover:border-amber-300/70 hover:bg-slate-900 focus:outline-none focus-visible:ring-0"
                    >
                        SFX: {soundOn ? "On" : "Off"}
                    </button>
                </div>

                <button
                    type="button"
                    onClick={onRetryHealth}
                    className={`pointer-events-auto cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold shadow transition hover:brightness-110 focus:outline-none focus-visible:ring-0 ${badgeClassName}`}
                    title="Click to re-check Spring Boot health"
                >
                    {serverStatus}
                </button>
            </div>

            {/* Bottom quick-action strip */}
            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex justify-center px-4">
                <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/15 bg-slate-950/75 px-4 py-2 text-xs text-slate-200 backdrop-blur-sm">
                    <span>Move: WASD / Arrows</span>
                    <span className="text-slate-500">•</span>
                    <span>Interact: E</span>
                    <span className="text-slate-500">•</span>
                    <button
                        type="button"
                        onClick={handlePlayClick}
                        disabled={status === "error"}
                        className="cursor-pointer font-semibold text-amber-300 underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-slate-500 focus:outline-none focus-visible:ring-0"
                    >
                        Quick Enter Campus →
                    </button>
                </div>
            </div>

            {/* How to Play Modal */}
            {showHelp && (
                <div
                    className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
                    onClick={() => setShowHelp(false)}
                >
                    <div
                        className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="text-lg font-bold text-amber-300">Semester Survival</h2>
                        <p className="mt-2 text-sm text-slate-300">
                            Survive the semester by balancing classes, tuition shifts, energy, and campus events.
                        </p>
                        <ul className="mt-4 space-y-2 text-sm text-slate-200">
                            <li>
                                • <strong>WASD / Arrow Keys</strong>: Walk around campus
                            </li>
                            <li>
                                • <strong>E</strong>: Enter buildings and talk to NPCs
                            </li>
                        </ul>
                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setShowHelp(false)}
                                className="cursor-pointer rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium hover:bg-slate-700"
                            >
                                Close
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setShowHelp(false);
                                    handlePlayClick();
                                }}
                                disabled={status === "error"}
                                className="cursor-pointer rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-50"
                            >
                                Start Now
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}