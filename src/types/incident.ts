export type EvidenceCategory =
  | "deployment"
  | "metrics"
  | "logs"
  | "customer"
  | "teammate"
  | "mitigation";

export interface EvidenceNode {
  id: string;
  category: EvidenceCategory;
  pinned: string;
  detail: string;
}

export interface IncidentAction {
  id: string;
  label: string;
  category: EvidenceCategory;
  cost: number;
  reveals: string[];
  /** Whether this action meaningfully helps identify the root cause (used for postmortem useful/wasted tally, not shown to the player). */
  relevant: boolean;
}

export interface Hypothesis {
  id: string;
  label: string;
  isCorrect: boolean;
}

export interface TimelineEvent {
  time: string;
  label: string;
}

export interface PanicLevel {
  level: number;
  atElapsed: number;
  message: string;
}

export interface ReplayEntry {
  id: string;
  atSeconds: number;
  label: string;
}

export interface IncidentSpec {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium";
  briefing: string[];
  revenueLossPerMin: number;
  timeLimitSeconds: number;
  timeline: TimelineEvent[];
  actions: IncidentAction[];
  evidence: EvidenceNode[];
  hypotheses: Hypothesis[];
  panicLevels: PanicLevel[];
  rootCauseExplanation: string;
}
