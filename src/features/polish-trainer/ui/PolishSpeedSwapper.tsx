"use client";

import React, { useState, useMemo } from "react";
import { PolishDrillPreset } from "@/entities/polish-chunk";
import { SpeakButton } from "@/features/speech-pronounce";
import { Check, Copy } from "lucide-react";

interface PolishSpeedSwapperProps {
  readonly presets: readonly PolishDrillPreset[];
  readonly showPronunciation?: boolean;
}

export function PolishSpeedSwapper({
  presets,
  showPronunciation = true,
}: PolishSpeedSwapperProps) {
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [selectedSlotIdx, setSelectedSlotIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const activePreset = presets[selectedPresetIdx] || presets[0];
  const activeSlot = activePreset.slots[selectedSlotIdx] || activePreset.slots[0];

  const fullSentencePl = useMemo(
    () => `${activePreset.headPl} ${activeSlot.pl}`,
    [activePreset.headPl, activeSlot.pl]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullSentencePl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-5">
      {/* Preset Tabs */}
      <div className="flex flex-wrap gap-2">
        {presets.map((preset, idx) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => {
              setSelectedPresetIdx(idx);
              setSelectedSlotIdx(0);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              selectedPresetIdx === idx
                ? "bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/25"
                : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
            }`}
          >
            {preset.title}
          </button>
        ))}
      </div>

      {/* Interactive Drill Card */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-b from-rose-950/30 to-slate-950/85 border border-rose-500/30 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 border-b border-white/10 pb-3 gap-2">
          <span className="font-mono text-rose-400 font-semibold uppercase tracking-wider">
            {activePreset.category}
          </span>
          <span className="text-slate-300 italic">{activePreset.ruleNote}</span>
        </div>

        {/* Assembled Live Sentence */}
        <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
            Готовая польская фраза (Проговорите вслух!):
          </span>
          <div className="text-lg sm:text-2xl font-bold text-white tracking-tight leading-relaxed">
            <span className="text-rose-400 underline decoration-rose-500/50 underline-offset-4">
              {activePreset.headPl}
            </span>{" "}
            <span className="text-emerald-300">{activeSlot.pl}</span>
          </div>

          {showPronunciation && (
            <div className="text-xs sm:text-sm font-mono text-amber-300">
              🗣️ [{activePreset.headPronRu} {activeSlot.pronRu}]
            </div>
          )}

          <div className="text-xs sm:text-sm text-slate-300">
            {activePreset.headRu} {activeSlot.ru}
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            <SpeakButton text={fullSentencePl} lang="pl" size="md" />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium border border-white/10 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Скопировано</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Скопировать фразу</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Swappable Slots */}
        <div className="space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
            Нажмите на любой вариант окончания, чтобы подставить:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {activePreset.slots.map((slot, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedSlotIdx(idx)}
                className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                  selectedSlotIdx === idx
                    ? "bg-rose-500/20 border-rose-400/60 text-white"
                    : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]"
                }`}
              >
                <div className="text-xs sm:text-sm font-semibold">+ {slot.pl}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{slot.ru}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
