import { IncidentSpec } from "@/types/incident";
import { useIncidentGame } from "@/hooks/useIncidentGame";
import { computeSuccessScore } from "@/lib/scoring";

const CONFIDENCE_STEPS = [20, 40, 60, 80, 100];

export function DebugOverlay({ spec, game }: { spec: IncidentSpec; game: ReturnType<typeof useIncidentGame> }) {
  const { state, elapsed, panic } = game;

  return (
    <div className="fixed bottom-4 right-4 z-[100] w-72 rounded-md border border-emerald-900/60 bg-black/90 p-3 font-mono text-[10px] text-emerald-400 shadow-lg backdrop-blur">
      <div className="mb-2 flex items-center justify-between text-emerald-500">
        <span className="uppercase tracking-widest">Debug</span>
        <span>Ctrl+Shift+D</span>
      </div>

      <Row label="Phase" value={state.phase} />
      <Row label="Elapsed / Limit" value={`${elapsed}s / ${spec.timeLimitSeconds}s`} />
      <Row label="Panic" value={`L${panic.level} — ${panic.message}`} />
      <Row label="Wrong Attempts" value={state.wrongAttempts.toString()} />
      <Row label="Running Penalty" value={`-${state.runningPenalty}`} />
      <Row label="Actions Used" value={`${state.usedActionIds.length}/${spec.actions.length}`} />

      <div className="mt-2 border-t border-emerald-900/60 pt-2">
        <div className="mb-1 uppercase tracking-widest text-emerald-500">Root Causes</div>
        {spec.hypotheses.map((h) => (
          <div key={h.id} className="flex justify-between">
            <span>{h.label}</span>
            <span>{h.isCorrect ? "✓" : "✗"}</span>
          </div>
        ))}
      </div>

      <div className="mt-2 border-t border-emerald-900/60 pt-2">
        <div className="mb-1 uppercase tracking-widest text-emerald-500">Score If Solved Now</div>
        {CONFIDENCE_STEPS.map((confidence) => {
          const { score, timeBonus, confidenceBonus, resolutionBonus } = computeSuccessScore({
            timeLimitSeconds: spec.timeLimitSeconds,
            timeRemaining: state.timeRemaining,
            confidence,
            runningPenalty: state.runningPenalty,
          });
          return (
            <div key={confidence} className="flex justify-between">
              <span>{confidence}% conf.</span>
              <span>
                {score} ({resolutionBonus}+{timeBonus}+{confidenceBonus}-{state.runningPenalty})
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-emerald-600">{label}</span>
      <span>{value}</span>
    </div>
  );
}
