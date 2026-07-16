import { IncidentSpec } from "@/types/incident";

export function IncidentBriefing({ spec, onStart }: { spec: IncidentSpec; onStart: () => void }) {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex items-center justify-center p-6">
      <div className="max-w-xl w-full border border-red-900/50 bg-zinc-950 rounded-lg p-8 shadow-[0_0_60px_-15px_rgba(239,68,68,0.3)]">
        <div className="flex items-center gap-2 text-red-500 text-xs font-mono tracking-widest uppercase mb-6">
          <span className="inline-block h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          {spec.severity} incident
        </div>
        <h1 className="text-3xl font-bold mb-6 font-mono">{spec.title}</h1>
        <div className="space-y-2 font-mono text-sm text-zinc-300 mb-8">
          {spec.briefing.map((line, i) => (
            <p key={i} className={i === spec.briefing.length - 2 ? "text-red-400 font-semibold" : ""}>
              {line}
            </p>
          ))}
        </div>
        <button
          onClick={onStart}
          className="w-full py-3 rounded-md bg-red-600 hover:bg-red-500 transition-colors font-mono font-semibold tracking-wide uppercase text-sm"
        >
          Start Incident
        </button>
      </div>
    </div>
  );
}
