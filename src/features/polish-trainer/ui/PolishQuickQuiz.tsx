"use client";

import React, { useState, useMemo } from "react";
import { PolishChunkItem } from "@/entities/polish-chunk";
import { SpeakButton } from "@/features/speech-pronounce";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/lib";

interface PolishQuickQuizProps {
  readonly chunks: readonly PolishChunkItem[];
  readonly showPronunciation?: boolean;
}

export function PolishQuickQuiz({
  chunks,
  showPronunciation = true,
}: PolishQuickQuizProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  const safeIndex = chunks.length > 0 ? questionIndex % chunks.length : 0;
  const currentTarget = chunks[safeIndex];

  const options = useMemo(() => {
    if (chunks.length < 4 || !currentTarget) {
      return [];
    }

    const others = chunks.filter((c) => c.id !== currentTarget.id);
    // Pick 3 varied deterministic distractors based on questionIndex
    const step = Math.max(1, Math.floor(others.length / 3));
    const picked: PolishChunkItem[] = [];
    for (let i = 0; i < 3; i++) {
      const candidate = others[(questionIndex * 3 + i * step) % others.length];
      if (candidate && !picked.some((p) => p.id === candidate.id)) {
        picked.push(candidate);
      }
    }
    for (const candidate of others) {
      if (picked.length >= 3) break;
      if (!picked.some((p) => p.id === candidate.id)) {
        picked.push(candidate);
      }
    }

    return [currentTarget, ...picked].sort((a, b) => a.id.localeCompare(b.id));
  }, [chunks, currentTarget, questionIndex]);

  if (chunks.length < 4 || !currentTarget) {
    return (
      <div className="text-center py-12 glass-panel rounded-2xl">
        <p className="text-slate-400">Нужно как минимум 4 чанка для запуска квиза.</p>
      </div>
    );
  }

  const handleSelect = (id: string) => {
    if (isAnswered) return;
    setSelectedOption(id);
    setIsAnswered(true);
    if (id === currentTarget.id) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setQuestionIndex((prev) => prev + 1);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Quiz Progress Header */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          Вопрос <strong className="text-white">{questionIndex + 1}</strong>
        </span>
        <span className="text-rose-400 font-semibold">
          Очки: {score} из {questionIndex + (isAnswered ? 1 : 0)}
        </span>
      </div>

      {/* Question Card */}
      <div className="glass-panel-elevated rounded-3xl p-6 sm:p-8 space-y-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
            Как естественно сказать это по-польски:
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 leading-snug">
            «{currentTarget.transRu}»
          </h3>
          {currentTarget.note && (
            <p className="text-xs text-slate-400 mt-1">Ситуация: {currentTarget.note}</p>
          )}
        </div>

        {/* Options */}
        <div className="space-y-2.5 pt-2">
          {options.map((option) => {
            const isSelected = selectedOption === option.id;
            const isCorrect = option.id === currentTarget.id;

            let buttonStyle =
              "bg-white/5 border-white/10 hover:border-rose-500/40 text-slate-200";

            if (isAnswered) {
              if (isCorrect) {
                buttonStyle =
                  "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 font-semibold";
              } else if (isSelected) {
                buttonStyle = "bg-rose-500/20 border-rose-500/60 text-rose-300";
              } else {
                buttonStyle = "opacity-40 border-white/5";
              }
            }

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelect(option.id)}
                disabled={isAnswered}
                className={cn(
                  "w-full text-left p-4 rounded-xl border text-sm transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer",
                  buttonStyle
                )}
              >
                <div>
                  <div className="font-mono font-semibold">{option.pl}</div>
                  {showPronunciation && (
                    <div className="text-[11px] font-mono text-amber-300/80 mt-0.5">
                      [{option.pronRu}]
                    </div>
                  )}
                </div>
                {isAnswered && isCorrect && (
                  <span className="text-emerald-400 text-xs font-bold shrink-0">✓ Верно</span>
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <span className="text-rose-400 text-xs font-bold shrink-0">✕ Неверно</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback & Audio Example */}
        {isAnswered && (
          <div className="pt-4 border-t border-white/10 space-y-3">
            <div className="bg-black/30 rounded-xl p-3.5 border border-white/5 space-y-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-slate-300">
                  Пример в живой речи (PL):
                </span>
                <SpeakButton text={currentTarget.exPl} lang="pl" size="sm" />
              </div>
              <p className="font-serif italic text-rose-100 text-sm">
                &ldquo;{currentTarget.exPl}&rdquo;
              </p>
              {showPronunciation && (
                <p className="text-[11px] font-mono text-amber-300/80">
                  [{currentTarget.exPronRu}]
                </p>
              )}
              <p className="text-xs text-slate-400">{currentTarget.exRu}</p>
            </div>

            <Button variant="primary" className="w-full" onClick={handleNext}>
              Следующий вопрос →
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
