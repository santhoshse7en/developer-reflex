"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { IncidentSpec, ReplayEntry } from "@/types/incident";
import { currentPanicLevel } from "@/lib/panic";
import {
  WRONG_ATTEMPT_TIME_PENALTY,
  computeFailureScore,
  computeSuccessScore,
  wrongAttemptPointsPenalty,
} from "@/lib/scoring";

export type Phase = "briefing" | "playing" | "diagnosing" | "postmortem";

interface LogEntry {
  id: string;
  text: string;
  tone: "info" | "warn" | "error" | "system";
}

interface State {
  phase: Phase;
  timeRemaining: number;
  usedActionIds: string[];
  revealedEvidenceIds: string[];
  wrongAttempts: number;
  runningPenalty: number;
  result?: "success" | "failure";
  finalConfidence?: number;
  finalHypothesisId?: string;
  finalScore?: number;
  feed: LogEntry[];
  replay: ReplayEntry[];
}

type Action =
  | { type: "START" }
  | { type: "TICK" }
  | { type: "TAKE_ACTION"; actionId: string }
  | { type: "OPEN_DIAGNOSIS" }
  | { type: "CLOSE_DIAGNOSIS" }
  | { type: "SUBMIT_DIAGNOSIS"; hypothesisId: string; confidence: number }
  | { type: "TIME_UP" }
  | { type: "RESET" };

function initialState(spec: IncidentSpec): State {
  return {
    phase: "briefing",
    timeRemaining: spec.timeLimitSeconds,
    usedActionIds: [],
    revealedEvidenceIds: [],
    wrongAttempts: 0,
    runningPenalty: 0,
    feed: [{ id: "start", text: "Incident channel opened.", tone: "system" }],
    replay: [{ id: "start", atSeconds: 0, label: "Incident started" }],
  };
}

const TIME_UP_LABEL = "Time expired — incident escalated";

function makeReducer(spec: IncidentSpec) {
  return function reducer(state: State, action: Action): State {
    switch (action.type) {
      case "START":
        return { ...initialState(spec), phase: "playing" };

      case "TICK": {
        if (state.phase !== "playing") return state;
        const timeRemaining = state.timeRemaining - 1;
        if (timeRemaining <= 0) {
          const score = computeFailureScore(state.runningPenalty);
          return {
            ...state,
            timeRemaining: 0,
            phase: "postmortem",
            result: "failure",
            finalScore: score,
            feed: [
              { id: `timeout-${Date.now()}`, text: "Time expired. Incident escalated to management.", tone: "error" },
              ...state.feed,
            ],
            replay: [...state.replay, { id: `timeout-${Date.now()}`, atSeconds: spec.timeLimitSeconds, label: TIME_UP_LABEL }],
          };
        }
        return { ...state, timeRemaining };
      }

      case "TAKE_ACTION": {
        if (state.phase !== "playing") return state;
        if (state.usedActionIds.includes(action.actionId)) return state;
        const def = spec.actions.find((a) => a.id === action.actionId);
        if (!def) return state;

        const newlyRevealed = def.reveals.filter((id) => !state.revealedEvidenceIds.includes(id));
        const evidenceLines: LogEntry[] = newlyRevealed.map((id) => {
          const node = spec.evidence.find((e) => e.id === id)!;
          const tone: LogEntry["tone"] =
            node.category === "logs" ? "warn" : node.category === "teammate" ? "info" : "info";
          return { id: `${id}-${Date.now()}`, text: node.detail, tone };
        });

        const elapsedAtAction = spec.timeLimitSeconds - state.timeRemaining;
        const timeRemaining = Math.max(0, state.timeRemaining - def.cost);
        const feed = [
          ...evidenceLines.reverse(),
          { id: `${def.id}-${Date.now()}`, text: `You ran: ${def.label} (-${def.cost}s)`, tone: "system" as const },
          ...state.feed,
        ];
        const replay = [...state.replay, { id: `${def.id}-replay-${Date.now()}`, atSeconds: elapsedAtAction, label: def.label }];

        if (timeRemaining <= 0) {
          const score = computeFailureScore(state.runningPenalty);
          return {
            ...state,
            timeRemaining: 0,
            usedActionIds: [...state.usedActionIds, def.id],
            revealedEvidenceIds: [...state.revealedEvidenceIds, ...newlyRevealed],
            phase: "postmortem",
            result: "failure",
            finalScore: score,
            feed: [{ id: `timeout-${Date.now()}`, text: "Time expired. Incident escalated to management.", tone: "error" }, ...feed],
            replay: [...replay, { id: `timeout-${Date.now()}`, atSeconds: spec.timeLimitSeconds, label: TIME_UP_LABEL }],
          };
        }

        return {
          ...state,
          timeRemaining,
          usedActionIds: [...state.usedActionIds, def.id],
          revealedEvidenceIds: [...state.revealedEvidenceIds, ...newlyRevealed],
          feed,
          replay,
        };
      }

      case "OPEN_DIAGNOSIS":
        if (state.phase !== "playing") return state;
        return { ...state, phase: "diagnosing" };

      case "CLOSE_DIAGNOSIS":
        if (state.phase !== "diagnosing") return state;
        return { ...state, phase: "playing" };

      case "SUBMIT_DIAGNOSIS": {
        if (state.phase !== "diagnosing") return state;
        const hypothesis = spec.hypotheses.find((h) => h.id === action.hypothesisId);
        if (!hypothesis) return state;

        const elapsedAtSubmit = spec.timeLimitSeconds - state.timeRemaining;

        if (hypothesis.isCorrect) {
          const { score } = computeSuccessScore({
            timeLimitSeconds: spec.timeLimitSeconds,
            timeRemaining: state.timeRemaining,
            confidence: action.confidence,
            runningPenalty: state.runningPenalty,
          });
          return {
            ...state,
            phase: "postmortem",
            result: "success",
            finalConfidence: action.confidence,
            finalHypothesisId: action.hypothesisId,
            finalScore: score,
            feed: [
              { id: `resolved-${Date.now()}`, text: `Diagnosis correct: ${hypothesis.label}. Payment restored.`, tone: "system" },
              ...state.feed,
            ],
            replay: [
              ...state.replay,
              { id: `diagnosis-${Date.now()}`, atSeconds: elapsedAtSubmit, label: `Diagnosed "${hypothesis.label}" — solved` },
            ],
          };
        }

        const penalty = wrongAttemptPointsPenalty(action.confidence);
        const timeRemaining = Math.max(0, state.timeRemaining - WRONG_ATTEMPT_TIME_PENALTY);
        const wrongAttempts = state.wrongAttempts + 1;
        const runningPenalty = state.runningPenalty + penalty;
        const replay = [
          ...state.replay,
          { id: `diagnosis-${Date.now()}`, atSeconds: elapsedAtSubmit, label: `Guessed "${hypothesis.label}" — rejected` },
        ];

        if (timeRemaining <= 0) {
          return {
            ...state,
            timeRemaining: 0,
            wrongAttempts,
            runningPenalty,
            phase: "postmortem",
            result: "failure",
            finalScore: computeFailureScore(runningPenalty),
            feed: [
              { id: `wrong-${Date.now()}`, text: `Hypothesis rejected: ${hypothesis.label}. -${penalty} points.`, tone: "error" },
              ...state.feed,
            ],
            replay: [...replay, { id: `timeout-${Date.now()}`, atSeconds: spec.timeLimitSeconds, label: TIME_UP_LABEL }],
          };
        }

        return {
          ...state,
          phase: "playing",
          timeRemaining,
          wrongAttempts,
          runningPenalty,
          feed: [
            { id: `wrong-${Date.now()}`, text: `Hypothesis rejected: ${hypothesis.label}. -${penalty} points. Continue investigating.`, tone: "error" },
            ...state.feed,
          ],
          replay,
        };
      }

      case "RESET":
        return initialState(spec);

      default:
        return state;
    }
  };
}

export function useIncidentGame(spec: IncidentSpec) {
  const reducer = useMemo(() => makeReducer(spec), [spec]);
  const [state, dispatch] = useReducer(reducer, spec, initialState);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (state.phase === "playing") {
      intervalRef.current = setInterval(() => dispatch({ type: "TICK" }), 1000);
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [state.phase]);

  const elapsed = spec.timeLimitSeconds - state.timeRemaining;
  const panic = currentPanicLevel(elapsed, spec.panicLevels);

  const availableActions = spec.actions.filter((a) => !state.usedActionIds.includes(a.id));
  const usedActions = spec.actions.filter((a) => state.usedActionIds.includes(a.id));
  const usefulActionsCount = usedActions.filter((a) => a.relevant).length;
  const wastedActionsCount = usedActions.filter((a) => !a.relevant).length;

  const start = useCallback(() => dispatch({ type: "START" }), []);
  const takeAction = useCallback((actionId: string) => dispatch({ type: "TAKE_ACTION", actionId }), []);
  const openDiagnosis = useCallback(() => dispatch({ type: "OPEN_DIAGNOSIS" }), []);
  const closeDiagnosis = useCallback(() => dispatch({ type: "CLOSE_DIAGNOSIS" }), []);
  const submitDiagnosis = useCallback(
    (hypothesisId: string, confidence: number) => dispatch({ type: "SUBMIT_DIAGNOSIS", hypothesisId, confidence }),
    []
  );
  const reset = useCallback(() => dispatch({ type: "RESET" }), []);

  return {
    state,
    elapsed,
    panic,
    availableActions,
    usedActions,
    usefulActionsCount,
    wastedActionsCount,
    start,
    takeAction,
    openDiagnosis,
    closeDiagnosis,
    submitDiagnosis,
    reset,
  };
}
