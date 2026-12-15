"use client";

import React, { useState } from "react";
import { PolishChunkItem } from "@/entities/polish-chunk";
import { SpeakButton } from "@/features/speech-pronounce";
import { cn } from "@/shared/lib";

interface PolishChunkCardProps {
  readonly chunk: PolishChunkItem;
  readonly showPronunciation?: boolean;
  readonly isBookmarked?: boolean;
  readonly onToggleBookmark?: (id: string) => void;
  readonly className?: string;
}

export function PolishChunkCard({
  chunk,
  showPronunciation = true,
  isBookmarked = false,
  onToggleBookmark,
  className,
}: PolishChunkCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(chunk.clean || chunk.pl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className={cn("single-chunk-card hover:!border-rose-500/40", className)}>
      <div>
        {/* Header: Badge & Quick Actions */}
        <div className="chunk-card-meta">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="module-badge !bg-rose-500/15 !text-rose-300 !border-rose-500/30">
              {chunk.catName}
            </span>
            {chunk.ukrBridge && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/25">
                🇺🇦 {chunk.ukrBridge}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <SpeakButton text={chunk.clean || chunk.pl} lang="pl" size="sm" />
            <button
              type="button"
              onClick={handleCopy}
              title="Скопировать фразу"
              aria-label="Скопировать польскую фразу"
              className="w-7 h-7 inline-flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 text-xs transition-colors cursor-pointer"
            >
              {copied ? (
                <span className="text-emerald-400 font-bold text-[10px]">✓</span>
              ) : (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              )}
            </button>
            {onToggleBookmark && (
              <button
                type="button"
                onClick={() => onToggleBookmark(chunk.id)}
                title={isBookmarked ? "Удалить из сохраненных" : "Сохранить в избранное"}
                aria-label={isBookmarked ? "Удалить из избранного" : "Сохранить в избранное"}
                className={cn(
                  "w-7 h-7 inline-flex items-center justify-center rounded-lg border text-xs transition-colors cursor-pointer",
                  isBookmarked
                    ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                    : "bg-white/5 text-slate-400 hover:text-white border-white/10 hover:bg-white/10"
                )}
              >
                ★
              </button>
            )}
          </div>
        </div>

        {/* Polish Chunk */}
        <h3 className="chunk-item-title">{chunk.pl}</h3>

        {/* Cyrillic Pronunciation */}
        {showPronunciation && (
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300/95 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg mb-2.5">
            <span className="opacity-70">🗣️</span>
            <span>[{chunk.pronRu}]</span>
          </div>
        )}

        {/* Russian Translation */}
        <div className="chunk-item-trans">{chunk.transRu}</div>

        {/* Real-life Dialogue Example */}
        <div className="chunk-item-ex-box">
          <div className="flex items-start justify-between gap-2">
            <div className="chunk-item-ex-en !text-rose-100">
              &ldquo;{chunk.exPl}&rdquo;
            </div>
            <SpeakButton text={chunk.exPl} lang="pl" size="sm" className="shrink-0" />
          </div>
          {showPronunciation && (
            <div className="text-[11px] font-mono text-amber-300/80 mt-1">
              [{chunk.exPronRu}]
            </div>
          )}
          <div className="chunk-item-ex-ru mt-1">{chunk.exRu}</div>
        </div>
      </div>

      {/* Note / Lifehack */}
      {chunk.note && (
        <div className="chunk-item-note">
          <span>💡</span>
          <span>{chunk.note}</span>
        </div>
      )}
    </div>
  );
}
