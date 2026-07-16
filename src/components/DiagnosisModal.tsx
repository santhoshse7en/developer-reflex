"use client";

import { useState } from "react";
import { Hypothesis } from "@/types/incident";

const CONFIDENCE_STEPS = [20, 40, 60, 80, 100];

export function DiagnosisModal({
  hypotheses,
  onSubmit,
  onClose,
}: {
  hypotheses: Hypothesis[];
  onSubmit: (hypothesisId: string, confidence: number) => void;
  onClose: () => void;
}) {
  const [confidence, setConfidence] = useState<number | null>(null);
  const [hypothesisId, setHypothesisId] = useState<string | null>(null);

  const canSubmit = confidence !== null && hypothesisId !== null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50">
      <div className="max-w-md w-full border border-red-900/50 bg-zinc-950 rounded-lg p-6">
        <h2 className="font-mono font-bold text-lg mb-1">Commit Diagnosis</h2>
        <p className="text-xs font-mono text-zinc-500 mb-5">
          A wrong guess costs points and time, but doesn&apos;t end the incident.
        </p>

        <div className="mb-5">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-2">How confident?</div>
          <div className="flex gap-2">
            {CONFIDENCE_STEPS.map((step) => (
              <button
                key={step}
                onClick={() => setConfidence(step)}
                className={`flex-1 py-2 rounded font-mono text-xs border transition-colors ${
                  confidence === step
                    ? "bg-red-600 border-red-500 text-white"
                    : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600"
                }`}
              >
                {step}%
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-2">What&apos;s your diagnosis?</div>
          <div className="space-y-2">
            {hypotheses.map((h) => (
              <button
                key={h.id}
                onClick={() => setHypothesisId(h.id)}
                className={`w-full text-left px-3 py-2 rounded border font-mono text-sm transition-colors ${
                  hypothesisId === h.id
                    ? "bg-red-600/20 border-red-500 text-white"
                    : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-600"
                }`}
              >
                {h.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-md border border-zinc-800 hover:bg-zinc-900 transition-colors font-mono text-xs uppercase tracking-wide"
          >
            Keep investigating
          </button>
          <button
            disabled={!canSubmit}
            onClick={() => canSubmit && onSubmit(hypothesisId, confidence)}
            className="flex-1 py-2.5 rounded-md bg-red-600 hover:bg-red-500 disabled:opacity-30 disabled:hover:bg-red-600 transition-colors font-mono font-semibold text-xs uppercase tracking-wide"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
