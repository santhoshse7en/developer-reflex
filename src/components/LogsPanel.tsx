interface FeedEntry {
  id: string;
  text: string;
  tone: "info" | "warn" | "error" | "system";
}

const toneStyles: Record<FeedEntry["tone"], string> = {
  info: "text-zinc-300",
  warn: "text-amber-400",
  error: "text-red-400",
  system: "text-emerald-500/80 italic",
};

export function LogsPanel({ feed }: { feed: FeedEntry[] }) {
  return (
    <div className="border border-zinc-800 rounded-md bg-zinc-950 p-4 h-full flex flex-col">
      <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-3">Live Logs</h2>
      <div className="space-y-2 overflow-y-auto text-xs font-mono leading-relaxed flex-1 max-h-64">
        {feed.length === 0 && <p className="text-zinc-600">No activity yet. Take an investigative action.</p>}
        {feed.map((entry) => (
          <p key={entry.id} className={toneStyles[entry.tone]}>
            {entry.text}
          </p>
        ))}
      </div>
    </div>
  );
}
