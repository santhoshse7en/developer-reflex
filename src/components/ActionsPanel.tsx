import { IncidentAction } from "@/types/incident";

export function ActionsPanel({
  available,
  used,
  onTakeAction,
  onOpenDiagnosis,
}: {
  available: IncidentAction[];
  used: IncidentAction[];
  onTakeAction: (id: string) => void;
  onOpenDiagnosis: () => void;
}) {
  return (
    <div className="border border-zinc-800 rounded-md bg-zinc-950 p-4 h-full flex flex-col">
      <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-3">Actions</h2>
      <div className="space-y-2 flex-1">
        {available.map((action) => (
          <button
            key={action.id}
            onClick={() => onTakeAction(action.id)}
            className="w-full text-left px-3 py-2 rounded border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-700 transition-colors flex items-center justify-between group"
          >
            <span className="font-mono text-sm text-zinc-200">{action.label}</span>
            <span className="font-mono text-xs text-zinc-500 group-hover:text-amber-400">-{action.cost}s</span>
          </button>
        ))}
        {used.map((action) => (
          <div
            key={action.id}
            className="w-full text-left px-3 py-2 rounded border border-zinc-900 bg-zinc-950 flex items-center justify-between opacity-40"
          >
            <span className="font-mono text-sm text-zinc-500 line-through">{action.label}</span>
            <span className="font-mono text-xs text-zinc-600">done</span>
          </div>
        ))}
      </div>
      <button
        onClick={onOpenDiagnosis}
        className="mt-4 w-full py-2.5 rounded-md bg-red-600 hover:bg-red-500 transition-colors font-mono font-semibold tracking-wide uppercase text-xs"
      >
        I know what&apos;s wrong
      </button>
    </div>
  );
}
