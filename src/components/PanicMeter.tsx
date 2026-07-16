import { PanicLevel } from "@/types/incident";

const levelColors = ["bg-emerald-500", "bg-yellow-500", "bg-orange-500", "bg-red-500", "bg-red-700"];
const levelLabels = ["Calm", "Pressure", "Customers Angry", "CEO Joined Call", "Trending on Twitter"];

export function PanicMeter({ panic }: { panic: PanicLevel }) {
  return (
    <div className="border-t border-zinc-800 bg-zinc-950 px-6 py-3 flex items-center gap-4">
      <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 shrink-0">Panic</span>
      <div className="flex gap-1 flex-1 max-w-xs">
        {levelColors.map((color, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-sm ${i < panic.level ? color : "bg-zinc-800"}`}
          />
        ))}
      </div>
      <span className="text-xs font-mono text-zinc-400 shrink-0">{levelLabels[panic.level - 1]}</span>
      <span className="text-xs font-mono text-zinc-500 truncate">{panic.message}</span>
    </div>
  );
}
