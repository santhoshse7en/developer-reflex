import { EvidenceNode } from "@/types/incident";

export function NotebookPanel({ evidence, revealedIds }: { evidence: EvidenceNode[]; revealedIds: string[] }) {
  const revealed = evidence.filter((e) => revealedIds.includes(e.id));
  return (
    <div className="border border-zinc-800 rounded-md bg-zinc-950 p-4 h-full">
      <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-3">Notebook</h2>
      {revealed.length === 0 && <p className="text-xs font-mono text-zinc-600">Nothing pinned yet.</p>}
      <ul className="space-y-1.5">
        {revealed.map((e) => (
          <li key={e.id} className="text-xs font-mono text-zinc-300 flex gap-2">
            <span className="text-emerald-500">✓</span>
            <span>{e.pinned}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
