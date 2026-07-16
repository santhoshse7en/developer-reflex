import { TimelineEvent } from "@/types/incident";

export function TimelinePanel({ timeline }: { timeline: TimelineEvent[] }) {
  return (
    <div className="border border-zinc-800 rounded-md bg-zinc-950 p-4 h-full">
      <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-3">Timeline</h2>
      <ol className="space-y-3">
        {timeline.map((event, i) => (
          <li key={i} className="flex gap-3 text-sm font-mono">
            <span className="text-zinc-600 shrink-0">{event.time}</span>
            <span className="text-zinc-300">{event.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
