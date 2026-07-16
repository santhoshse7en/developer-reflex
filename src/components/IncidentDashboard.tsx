import { IncidentSpec } from "@/types/incident";
import { IncidentHeader } from "./IncidentHeader";
import { TimelinePanel } from "./TimelinePanel";
import { LogsPanel } from "./LogsPanel";
import { ActionsPanel } from "./ActionsPanel";
import { NotebookPanel } from "./NotebookPanel";
import { PanicMeter } from "./PanicMeter";
import { useIncidentGame } from "@/hooks/useIncidentGame";

export function IncidentDashboard({ game, spec }: { game: ReturnType<typeof useIncidentGame>; spec: IncidentSpec }) {
  const { state, elapsed, panic, availableActions, usedActions, takeAction, openDiagnosis } = game;

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col">
      <IncidentHeader spec={spec} timeRemaining={state.timeRemaining} elapsed={elapsed} />
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-4 max-w-5xl w-full mx-auto">
        <TimelinePanel timeline={spec.timeline} />
        <LogsPanel feed={state.feed} />
        <ActionsPanel
          available={availableActions}
          used={usedActions}
          onTakeAction={takeAction}
          onOpenDiagnosis={openDiagnosis}
        />
        <NotebookPanel evidence={spec.evidence} revealedIds={state.revealedEvidenceIds} />
      </div>
      <PanicMeter panic={panic} />
    </div>
  );
}
