"use client";

import React from "react";
import { PolishChunkCategory } from "@/entities/polish-chunk";
import { ChunkResponsiveSelector, ChunkSelectorItem } from "@/shared/ui";
import { cn } from "@/shared/lib";

export type PolishTrainerMode = "list" | "flashcards" | "quiz";

interface PolishFilterBarProps {
  readonly currentCategory: PolishChunkCategory | "all";
  readonly onSelectCategory: (cat: PolishChunkCategory | "all") => void;
  readonly searchQuery: string;
  readonly onSearchChange: (q: string) => void;
  readonly mode: PolishTrainerMode;
  readonly onModeChange: (m: PolishTrainerMode) => void;
  readonly showPronunciation: boolean;
  readonly onTogglePronunciation: () => void;
  readonly totalCount: number;
}

const POLISH_CATEGORY_ITEMS: readonly ChunkSelectorItem[] = [
  { id: "all", label: "Все категории", icon: "✨" },
  { id: "shop", label: "Магазин & Касса", icon: "🛒" },
  { id: "cafe", label: "Кафе & Еда", icon: "☕" },
  { id: "social", label: "Знакомство & Small Talk", icon: "💬" },
  { id: "reactions", label: "Живые реакции", icon: "🔥" },
  { id: "city", label: "Город & Транспорт", icon: "🚌" },
  { id: "life", label: "Быт, Жилье & Врач", icon: "🏠" },
  { id: "survival", label: "Спасение новичка", icon: "🆘" },
  { id: "frames", label: "Конструкторы [X]", icon: "🧩" },
] as const;

export function PolishFilterBar({
  currentCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  mode,
  onModeChange,
  showPronunciation,
  onTogglePronunciation,
  totalCount,
}: PolishFilterBarProps) {
  return (
    <div className="controls-box">
      {/* Top Controls: Search Bar, Pronunciation Toggle & Mode Switcher */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 mb-4">
        {/* Search */}
        <div className="search-input-wrap max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск: poproszę, пакет, счет, касса, сколько..."
            className="search-input"
          />
          <span className="search-icon">🔍</span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white cursor-pointer"
              aria-label="Очистить поиск"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Pronunciation Toggle */}
          <button
            type="button"
            onClick={onTogglePronunciation}
            className={cn(
              "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer",
              showPronunciation
                ? "bg-amber-500/15 text-amber-300 border-amber-500/40"
                : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
            )}
          >
            <span>🗣️</span>
            <span>Транскрипция: {showPronunciation ? "ВКЛ" : "ВЫКЛ"}</span>
          </button>

          {/* Mode Selector Tabs */}
          <div className="flex items-center gap-1 bg-black/40 p-1.5 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => onModeChange("list")}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                mode === "list"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              📋 Список ({totalCount})
            </button>
            <button
              type="button"
              onClick={() => onModeChange("flashcards")}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                mode === "flashcards"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              🎴 Карточки
            </button>
            <button
              type="button"
              onClick={() => onModeChange("quiz")}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                mode === "quiz"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              ⚡ Квиз
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Category Selector */}
      <ChunkResponsiveSelector
        items={POLISH_CATEGORY_ITEMS}
        activeId={currentCategory}
        onSelect={(id) => onSelectCategory(id as PolishChunkCategory | "all")}
        title="Категории польских чанков"
      />
    </div>
  );
}
