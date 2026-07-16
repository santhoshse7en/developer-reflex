export const WRONG_ATTEMPT_TIME_PENALTY = 20;

export function wrongAttemptPointsPenalty(confidence: number): number {
  return Math.round(80 * (confidence / 50));
}

export function computeSuccessScore({
  timeLimitSeconds,
  timeRemaining,
  confidence,
  runningPenalty,
}: {
  timeLimitSeconds: number;
  timeRemaining: number;
  confidence: number;
  runningPenalty: number;
}) {
  const timeBonus = Math.round((Math.max(timeRemaining, 0) / timeLimitSeconds) * 500);
  const confidenceBonus = Math.round(confidence * 5);
  const resolutionBonus = 300;
  const score = Math.max(0, resolutionBonus + timeBonus + confidenceBonus - runningPenalty);
  return { score, timeBonus, confidenceBonus, resolutionBonus };
}

export function computeFailureScore(runningPenalty: number) {
  return Math.max(0, 100 - runningPenalty);
}
