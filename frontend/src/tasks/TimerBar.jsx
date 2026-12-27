/** The top line of every task: what it is, the seconds left, and a shrinking bar. */
export function TimerBar({ label, timeLeft, seconds }) {
  return (
    <>
      <div className="flex justify-between text-xs font-bold">
        <span>{label}</span>
        <span>{Math.ceil(timeLeft)}s</span>
      </div>
      <div className="mt-1 h-2 bg-[#3b2412]" aria-hidden="true">
        <div className="h-full bg-amber-400" style={{ width: `${(timeLeft / seconds) * 100}%` }} />
      </div>
    </>
  );
}
