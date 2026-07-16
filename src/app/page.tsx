"use client";

import { fridayDeployment } from "@/data/friday-deployment";
import { useIncidentGame } from "@/hooks/useIncidentGame";
import { useDebugMode } from "@/hooks/useDebugMode";
import { IncidentBriefing } from "@/components/IncidentBriefing";
import { IncidentDashboard } from "@/components/IncidentDashboard";
import { DiagnosisModal } from "@/components/DiagnosisModal";
import { PostmortemScreen } from "@/components/PostmortemScreen";
import { DebugOverlay } from "@/components/DebugOverlay";

export default function Home() {
  const spec = fridayDeployment;
  const game = useIncidentGame(spec);
  const debugEnabled = useDebugMode();
  const { state } = game;

  let content: React.ReactNode;

  if (state.phase === "briefing") {
    content = <IncidentBriefing spec={spec} onStart={game.start} />;
  } else if (state.phase === "postmortem" && state.result) {
    content = (
      <PostmortemScreen
        spec={spec}
        result={state.result}
        elapsed={spec.timeLimitSeconds - state.timeRemaining}
        actionsCount={state.usedActionIds.length}
        usefulActionsCount={game.usefulActionsCount}
        wastedActionsCount={game.wastedActionsCount}
        wrongAttempts={state.wrongAttempts}
        finalHypothesisId={state.finalHypothesisId}
        finalConfidence={state.finalConfidence}
        score={state.finalScore ?? 0}
        replay={state.replay}
        onPlayAgain={game.reset}
      />
    );
  } else {
    content = (
      <>
        <IncidentDashboard game={game} spec={spec} />
        {state.phase === "diagnosing" && (
          <DiagnosisModal hypotheses={spec.hypotheses} onSubmit={game.submitDiagnosis} onClose={game.closeDiagnosis} />
        )}
      </>
    );
  }

  return (
    <>
      {content}
      {debugEnabled && <DebugOverlay spec={spec} game={game} />}
    </>
  );
}
