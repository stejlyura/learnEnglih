"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { POLISH_CHUNKS_DATA, PolishChunkCategory } from "@/entities/polish-chunk";
import {
  PolishFilterBar,
  PolishTrainerMode,
  PolishFlashcardDeck,
  PolishQuickQuiz,
} from "@/features/polish-trainer";
import { PolishChunkCard } from "@/widgets/polish-chunk-card";

export default function PolishLearnChunksPage() {
  const [currentCategory, setCurrentCategory] = useState<PolishChunkCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [mode, setMode] = useState<PolishTrainerMode>("list");
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredChunks = useMemo(() => {
    return POLISH_CHUNKS_DATA.filter((chunk) => {
      if (currentCategory !== "all" && chunk.cat !== currentCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          chunk.pl.toLowerCase().includes(query) ||
          chunk.pronRu.toLowerCase().includes(query) ||
          chunk.transRu.toLowerCase().includes(query) ||
          chunk.exPl.toLowerCase().includes(query) ||
          chunk.exRu.toLowerCase().includes(query) ||
          chunk.note.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [currentCategory, searchQuery]);

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="main-wrapper">
      {/* Page Header */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="hero-pill !border-rose-500/35 !bg-rose-500/10 !text-rose-200">
            <span className="hero-pill-dot !bg-rose-400" />
            <span>🇵🇱 Интерактивная база &amp; тренажер • {POLISH_CHUNKS_DATA.length} чанков</span>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500/20 to-amber-500/20 hover:from-rose-600 hover:to-amber-600 text-white border border-rose-500/40 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shadow-lg cursor-pointer"
          >
            <span>📖 Как учить польский с нуля</span>
          </button>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          База &amp; Тренажер Польских Чанков (0 → Разговорный)
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-3xl leading-relaxed">
          Все нужные фразы для магазина, кафе, знакомства, обычного общения, транспорта и быта. С русской транскрипцией с ударением, украинскими мостиками и озвучкой <strong className="text-white">pl-PL</strong>.
        </p>

        {/* Lifehacks Quick Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/35 via-rose-950/25 to-slate-900 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-start sm:items-center gap-3">
            <span className="p-2 rounded-xl bg-amber-500/20 text-amber-300 text-lg shrink-0">
              🚀
            </span>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                <span>Совсем с нуля? Начните с Лайфхаков Укр/Ру → PL</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold">
                  12 мин
                </span>
              </div>
              <div className="text-xs text-slate-300 mt-0.5">
                Как читать польские буквы, 50 слов-близнецов с украинским, 28 ложных друзей и правило Pan/Pani.
              </div>
            </div>
          </div>

          <Link
            href="/polish/lifehacks"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-all shadow-md shrink-0 self-start sm:self-auto"
          >
            <span>Открыть лайфхаки</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      {/* Filter and Mode Controls */}
      <PolishFilterBar
        currentCategory={currentCategory}
        onSelectCategory={setCurrentCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        mode={mode}
        onModeChange={setMode}
        showPronunciation={showPronunciation}
        onTogglePronunciation={() => setShowPronunciation((prev) => !prev)}
        totalCount={filteredChunks.length}
      />

      {/* Mode Views */}
      {mode === "list" && (
        <div>
          {filteredChunks.length === 0 ? (
            <div className="text-center py-20 bg-slate-900/60 rounded-3xl border border-white/10">
              <p className="text-slate-400 text-base">Ничего не найдено по вашему запросу.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentCategory("all");
                }}
                className="mt-3 text-rose-400 hover:underline text-xs font-semibold cursor-pointer"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="chunks-grid">
              {filteredChunks.map((chunk) => (
                <PolishChunkCard
                  key={chunk.id}
                  chunk={chunk}
                  showPronunciation={showPronunciation}
                  isBookmarked={bookmarkedIds.has(chunk.id)}
                  onToggleBookmark={handleToggleBookmark}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {mode === "flashcards" && (
        <div className="py-6">
          <PolishFlashcardDeck
            chunks={filteredChunks}
            showPronunciation={showPronunciation}
          />
        </div>
      )}

      {mode === "quiz" && (
        <div className="py-6">
          <PolishQuickQuiz
            chunks={filteredChunks}
            showPronunciation={showPronunciation}
          />
        </div>
      )}

      {/* How to Study Polish Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-[#0E1524] border border-rose-500/40 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-rose-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
              aria-label="Закрыть"
            >
              ✕
            </button>

            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider font-extrabold text-rose-400 block mb-1">
                Быстрый старт с нуля
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Как заговорить по-польски через чанки за 7 дней
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-black/30 border border-white/10 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-3 text-white font-bold text-base mb-2">
                  <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span>Слушайте озвучку 🔊 и повторяйте с ударением на предпоследний слог</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-0">
                  В польском 99% слов имеют ударение на предпоследний слог (<em>По-ПРО-шэ, Джен-КУ-е, Пше-ПРА-шам</em>). Сначала читайте с включенной русской транскрипцией, затем выключайте её для проверки.
                </p>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-3 text-white font-bold text-base mb-2">
                  <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span>Учите по 1 ситуации за раз — и сразу применяйте в жизни</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-0">
                  День 1–2: категория <strong>«Магазин &amp; Касса»</strong> + <strong>«Спасение новичка»</strong>. Сходите в Żabka или Biedronka и реально скажите <em>«Dzień dobry, płacę kartą, bez paragonu, miłego dnia!»</em>.
                </p>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-3 text-white font-bold text-base mb-2">
                  <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span>Закрепляйте в Карточках и Квизе по 10 минут в день</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-0">
                  Переключайтесь в режим <strong>🎴 Карточки</strong>: видите русскую фразу → произносите польскую вслух → переворачиваете и сверяете с озвучкой. Через неделю базовые блоки будут вылетать автоматически!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="mt-6 w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl transition-colors cursor-pointer text-sm"
            >
              Понятно, поехали тренироваться!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
