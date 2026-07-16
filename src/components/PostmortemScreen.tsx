import { Hypothesis, IncidentSpec, ReplayEntry } from "@/types/incident";
import { TimelineReplay } from "./TimelineReplay";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}

export function PostmortemScreen({
  spec,
  result,
  elapsed,
  actionsCount,
  usefulActionsCount,
  wastedActionsCount,
  wrongAttempts,
  finalHypothesisId,
  finalConfidence,
  score,
  replay,
  onPlayAgain,
}: {
  spec: IncidentSpec;
  result: "success" | "failure";
  elapsed: number;
  actionsCount: number;
  usefulActionsCount: number;
  wastedActionsCount: number;
  wrongAttempts: number;
  finalHypothesisId?: string;
  finalConfidence?: number;
  score: number;
  replay: ReplayEntry[];
  onPlayAgain: () => void;
}) {
  const finalHypothesis: Hypothesis | undefined = spec.hypotheses.find((h) => h.id === finalHypothesisId);

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex items-center justify-center p-6">
      <div className="max-w-lg w-full border border-zinc-800 bg-zinc-950 rounded-lg p-8">
        <div
          className={`text-[11px] font-mono uppercase tracking-widest mb-2 ${
            result === "success" ? "text-emerald-500" : "text-red-500"
          }`}
        >
          {result === "success" ? "Incident Resolved" : "Incident Escalated"}
        </div>
        <h1 className="text-2xl font-bold font-mono mb-6">Postmortem</h1>

        <div className="grid grid-cols-2 gap-y-4 gap-x-6 font-mono text-sm mb-6">
          <Stat label="Score" value={score.toString()} highlight />
          <Stat label="Time" value={formatTime(elapsed)} />
          <Stat
            label="Diagnosis"
            value={result === "success" ? finalHypothesis?.label ?? "—" : "Not resolved"}
            wide
          />
          {result === "success" && <Stat label="Confidence" value={`${finalConfidence}%`} />}
          <Stat label="Wrong Attempts" value={wrongAttempts.toString()} />
          <Stat label="Actions Taken" value={actionsCount.toString()} />
          <Stat label="Useful Actions" value={usefulActionsCount.toString()} />
          <Stat label="Wasted Actions" value={wastedActionsCount.toString()} />
        </div>

        <div className="border-t border-zinc-800 pt-4 mb-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-2">Root Cause</div>
          <p className="text-xs font-mono text-zinc-400 leading-relaxed">{spec.rootCauseExplanation}</p>
        </div>

        <div className="border-t border-zinc-800 pt-4 mb-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-2">Timeline Replay</div>
          <TimelineReplay replay={replay} />
        </div>

        <div className="border-t border-zinc-800 pt-4 mb-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-2">Community Stats</div>
          <p className="text-xs font-mono text-zinc-500">
            Community benchmarks unlock once enough runs are collected.
          </p>
        </div>

        <button
          onClick={onPlayAgain}
          className="w-full py-3 rounded-md bg-red-600 hover:bg-red-500 transition-colors font-mono font-semibold tracking-wide uppercase text-sm"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value, highlight, wide }: { label: string; value: string; highlight?: boolean; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2" : ""}>
      <div className="text-[11px] uppercase tracking-widest text-zinc-500">{label}</div>
      <div className={highlight ? "text-amber-400 font-bold" : "text-zinc-200"}>{value}</div>
    </div>
  );
}
