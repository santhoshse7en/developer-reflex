import { ReplayEntry } from "@/types/incident";

function formatTimestamp(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function TimelineReplay({ replay }: { replay: ReplayEntry[] }) {
  return (
    <ol className="space-y-1.5">
      {replay.map((entry) => (
        <li key={entry.id} className="flex gap-3 text-xs font-mono">
          <span className="text-zinc-600 tabular-nums shrink-0">{formatTimestamp(entry.atSeconds)}</span>
          <span className="text-zinc-300">{entry.label}</span>
        </li>
      ))}
    </ol>
  );
}
