import { IncidentSpec } from "@/types/incident";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function IncidentHeader({
  spec,
  timeRemaining,
  elapsed,
}: {
  spec: IncidentSpec;
  timeRemaining: number;
  elapsed: number;
}) {
  const urgent = timeRemaining <= 60;
  return (
    <div className="border-b border-zinc-800 bg-zinc-950 px-6 py-4 flex items-center justify-between">
      <div>
        <div className="flex items-center gap-2 text-red-500 text-[11px] font-mono tracking-widest uppercase">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
          {spec.severity}
        </div>
        <h1 className="text-lg font-bold font-mono">{spec.title}</h1>
      </div>
      <div className="text-right">
        <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Revenue Loss</div>
        <div className="text-amber-400 font-mono font-semibold">
          ₹{(spec.revenueLossPerMin * (elapsed / 60)).toFixed(0).toLocaleString()} lost so far
        </div>
      </div>
      <div className="text-right">
        <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Time Remaining</div>
        <div className={`text-2xl font-mono font-bold tabular-nums ${urgent ? "text-red-500 animate-pulse" : "text-zinc-100"}`}>
          {formatTime(timeRemaining)}
        </div>
      </div>
    </div>
  );
}
