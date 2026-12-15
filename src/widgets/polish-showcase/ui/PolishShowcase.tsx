"use client";

import React, { useState } from "react";
import Link from "next/link";
import { POLISH_CHUNKS_DATA } from "@/entities/polish-chunk";
import { SpeakButton } from "@/features/speech-pronounce";

export function PolishShowcase() {
  const [chunkIndex, setChunkIndex] = useState(0);

  const sampleChunk = POLISH_CHUNKS_DATA[chunkIndex % POLISH_CHUNKS_DATA.length];

  const handleNextChunk = () => {
    setChunkIndex((prev) => (prev + 1) % POLISH_CHUNKS_DATA.length);
  };

  return (
    <section className="chunk-showcase-box max-w-4xl mx-auto !border-rose-500/25">
      <div className="showcase-header">
        <div>
          <span className="showcase-tag !text-rose-400">Польская фраза момента</span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Слушайте и повторяйте вслух прямо сейчас
          </h2>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleNextChunk}
            className="btn-secondary-glass text-xs py-2 px-3 flex items-center gap-1.5 cursor-pointer"
          >
            <span>🔄 Другая фраза</span>
          </button>
          <Link
            href="/polish/learn-chunks"
            className="btn-primary-glow text-xs py-2 px-3 !bg-gradient-to-r !from-rose-600 !to-red-500 !shadow-[0_0_24px_rgba(244,63,94,0.35)]"
          >
            Все {POLISH_CHUNKS_DATA.length} фраз →
          </Link>
        </div>
      </div>

      <div className="py-2">
        <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="module-badge !bg-rose-500/15 !text-rose-300 !border-rose-500/30">
              {sampleChunk.catName}
            </span>
            {sampleChunk.ukrBridge && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/25">
                🇺🇦 {sampleChunk.ukrBridge}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Озвучка (PL):</span>
            <SpeakButton text={sampleChunk.clean || sampleChunk.pl} lang="pl" size="sm" />
          </div>
        </div>

        <div className="chunk-headline">{sampleChunk.pl}</div>

        <div className="inline-flex items-center gap-2 text-sm font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-xl mb-3">
          <span>🗣️</span>
          <span>[{sampleChunk.pronRu}]</span>
        </div>

        <div className="chunk-meaning">«{sampleChunk.transRu}»</div>

        {/* Conversational Example Box */}
        <div className="chunk-quote-card">
          <div className="flex items-start justify-between gap-3">
            <div className="chunk-quote-en">&ldquo;{sampleChunk.exPl}&rdquo;</div>
            <SpeakButton text={sampleChunk.exPl} lang="pl" size="sm" className="shrink-0" />
          </div>
          <div className="text-xs font-mono text-amber-300/80 mt-1">
            [{sampleChunk.exPronRu}]
          </div>
          <div className="chunk-quote-ru mt-1">{sampleChunk.exRu}</div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400 pt-2 border-t border-white/5">
          <span>💡 {sampleChunk.note}</span>
          <span className="text-rose-400 font-semibold shrink-0">
            Ударение всегда на предпоследний слог
          </span>
        </div>
      </div>
    </section>
  );
}
