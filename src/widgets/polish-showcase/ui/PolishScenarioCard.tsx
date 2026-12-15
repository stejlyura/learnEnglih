"use client";

import React from "react";
import { PolishScenario } from "@/entities/polish-chunk";
import { SpeakButton } from "@/features/speech-pronounce";
import { cn } from "@/shared/lib";

interface PolishScenarioCardProps {
  readonly scenario: PolishScenario;
  readonly showPronunciation?: boolean;
}

export function PolishScenarioCard({
  scenario,
  showPronunciation = true,
}: PolishScenarioCardProps) {
  return (
    <div className="rounded-3xl bg-white/[0.02] border border-white/10 overflow-hidden shadow-xl">
      {/* Header */}
      <div className="p-5 sm:p-6 bg-gradient-to-r from-rose-950/35 via-slate-900/70 to-slate-900/40 border-b border-white/10">
        <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30">
            <span>{scenario.icon}</span>
            <span>{scenario.badge}</span>
          </span>
          <span className="text-[11px] text-slate-400 font-mono">
            {scenario.steps.length} реплик • Нажмите 🔊 для прослушивания
          </span>
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          {scenario.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">{scenario.context}</p>
      </div>

      {/* Dialogue Steps */}
      <div className="p-4 sm:p-6 space-y-3">
        {scenario.steps.map((step, idx) => {
          const isYou = step.role === "you";
          return (
            <div
              key={idx}
              className={cn(
                "p-4 rounded-2xl border transition-all",
                isYou
                  ? "bg-emerald-950/20 border-emerald-500/25 ml-0 sm:ml-6"
                  : "bg-slate-900/70 border-white/10 mr-0 sm:mr-6"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md",
                        isYou
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-white/10 text-slate-300"
                      )}
                    >
                      {step.speaker}
                    </span>
                  </div>
                  <div className="text-base sm:text-lg font-bold text-white leading-snug pt-0.5">
                    {step.pl}
                  </div>
                  {showPronunciation && (
                    <div className="text-xs font-mono text-amber-300/90">
                      [{step.pronRu}]
                    </div>
                  )}
                  <div className="text-xs sm:text-sm text-slate-300">{step.ru}</div>
                  {step.note && (
                    <div className="text-xs text-rose-300/90 pt-1.5 flex items-start gap-1.5">
                      <span>💡</span>
                      <span>{step.note}</span>
                    </div>
                  )}
                </div>

                <SpeakButton text={step.pl} lang="pl" size="sm" className="shrink-0 mt-1" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
