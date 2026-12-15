"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { EditorialLayout } from "@/shared/ui";
import { TableOfContents, ToCItem } from "@/widgets/table-of-contents";
import { PolishScenarioCard } from "@/widgets/polish-showcase";
import { PolishChunkCard } from "@/widgets/polish-chunk-card";
import { PolishSpeedSwapper } from "@/features/polish-trainer";
import { SpeakButton } from "@/features/speech-pronounce";
import {
  CITY_LIFE_SCENARIOS,
  CITY_LIFE_DRILLS,
  POLISH_CHUNKS_DATA,
  POLISH_SURVIVAL_NUMBERS,
  POLISH_WEEKDAYS,
} from "@/entities/polish-chunk";
import { ArrowRight } from "lucide-react";

const TOC_ITEMS: readonly ToCItem[] = [
  { id: "cheatsheet", title: "01. Памятка выживания: этажи, цифры, дни недели, двери" },
  { id: "scenarios", title: "02. 4 диалога: транспорт, курьер, аптека, ужонд" },
  { id: "chunks", title: "03. Все чанки города, быта и конструкторов [X] (42 фразы)" },
  { id: "speed-drill", title: "04. Speed-Swapper: звонки, навигация и аптека" },
] as const;

export default function PolishCityAndLifePage() {
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [chunkFilter, setChunkFilter] = useState<"all" | "city" | "life" | "frames">("all");

  const cityLifeChunks = useMemo(() => {
    return POLISH_CHUNKS_DATA.filter((item) => {
      if (chunkFilter === "all") {
        return item.cat === "city" || item.cat === "life" || item.cat === "frames";
      }
      return item.cat === chunkFilter;
    });
  }, [chunkFilter]);

  return (
    <EditorialLayout
      title="Город, Транспорт, Быт, Врач и Ужонд"
      badge="Жизнь в PL 🏙️"
      badgeColor="secondary"
      readTime="10 мин"
      metaCategory="Польский для жизни • Практика №3"
      lead="Как доехать куда нужно, принять звонок курьера, купить лекарство в аптеке, арендовать квартиру и спокойно решить вопросы в банке или ужонде."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-8">
        <div className="space-y-16">
          {/* Quick Pronunciation Toggle */}
          <div className="flex items-center justify-between flex-wrap gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-xs text-slate-300">
              Переключатель русской транскрипции для всех блоков на странице:
            </span>
            <button
              type="button"
              onClick={() => setShowPronunciation((prev) => !prev)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                showPronunciation
                  ? "bg-amber-500/15 text-amber-300 border-amber-500/40"
                  : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
              }`}
            >
              🗣️ Транскрипция: {showPronunciation ? "ВКЛ" : "ВЫКЛ"}
            </button>
          </div>

          {/* SECTION 01: SURVIVAL CHEATSHEET */}
          <section id="cheatsheet" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-300 font-mono text-sm font-bold">
                01
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Памятка выживания: этажи, вывески, цифры и дни недели
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Мелочи польского быта, на которых спотыкается каждый первый новичок.
                </p>
              </div>
            </div>

            {/* Floors & Doors Quick Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-rose-300">
                  🏢 Этажи в Польше (Сдвиг на 1!)
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li>
                    • <strong className="text-white">Parter</strong> [па́ртэр] = наш <strong>1-й этаж</strong>
                  </li>
                  <li>
                    • <strong className="text-white">Pierwsze piętro (1)</strong> = наш <strong>2-й этаж</strong>
                  </li>
                  <li>
                    • <strong className="text-white">Drugie piętro (2)</strong> = наш <strong>3-й этаж</strong>
                  </li>
                  <li>
                    • <strong className="text-white">Klatka</strong> [кля́тка] = подъезд •{" "}
                    <strong className="text-white">Winda</strong> = лифт
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  🚪 Важные таблички в городе
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li>
                    • <strong className="text-white">PCHAĆ</strong> [пхачь] = от себя (толкать) •{" "}
                    <strong className="text-white">CIĄGNĄĆ</strong> [чо́нгнончь] = на себя
                  </li>
                  <li>
                    • <strong className="text-white">OTWARTE / ZAMKNIĘTE</strong> = Открыто / Закрыто
                  </li>
                  <li>
                    • <strong className="text-white">NA ŻĄDANIE</strong> = остановка по требованию (кнопка STOP!)
                  </li>
                  <li>
                    • <strong className="text-white">112</strong> = единый экстренный номер (скорая/полиция)
                  </li>
                </ul>
              </div>
            </div>

            {/* Numbers Grid */}
            <div className="p-5 rounded-2xl bg-white/[0.025] border border-white/10 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-sm font-bold text-white">
                  🔢 Цифры для цен, этажей, кодов и автобусов (złoty / grosz)
                </h3>
                <span className="text-[11px] font-mono text-slate-400">
                  1 złoty (зуо́ты) = 100 groszy (гро́шы)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {POLISH_SURVIVAL_NUMBERS.map((item) => (
                  <div
                    key={item.num}
                    className="p-2.5 rounded-xl bg-black/35 border border-white/5 flex items-center justify-between gap-1"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-rose-400 font-bold">
                        {item.num}
                      </div>
                      <div className="text-xs font-bold text-white truncate">{item.pl}</div>
                      {showPronunciation && (
                        <div className="text-[10px] font-mono text-amber-300 truncate">
                          [{item.pronRu}]
                        </div>
                      )}
                    </div>
                    <SpeakButton text={item.pl} lang="pl" size="sm" className="shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Weekdays Grid */}
            <div className="p-5 rounded-2xl bg-white/[0.025] border border-white/10 space-y-3">
              <h3 className="text-sm font-bold text-white">📅 Дни недели</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {POLISH_WEEKDAYS.map((day) => (
                  <div
                    key={day.pl}
                    className="p-2.5 rounded-xl bg-black/35 border border-white/5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] text-slate-400">{day.ru}</span>
                      <SpeakButton text={day.pl} lang="pl" size="sm" />
                    </div>
                    <div className="text-xs font-bold text-white">{day.pl}</div>
                    {showPronunciation && (
                      <div className="text-[10px] font-mono text-amber-300">[{day.pronRu}]</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 02: SCENARIOS */}
          <section id="scenarios" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 font-mono text-sm font-bold">
                02
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  4 реальных диалога: транспорт, курьер, аптека и ужонд
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Сценарии, с которыми вы точно столкнетесь в первую же неделю в Польше.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {CITY_LIFE_SCENARIOS.map((scenario) => (
                <PolishScenarioCard
                  key={scenario.id}
                  scenario={scenario}
                  showPronunciation={showPronunciation}
                />
              ))}
            </div>
          </section>

          {/* SECTION 03: CHUNKS CATALOG */}
          <section id="chunks" className="scroll-mt-24 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-sm font-bold">
                  03
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    Чанки города, быта и конструкторов ({cityLifeChunks.length})
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Выбирайте нужную категорию, слушайте озвучку pl-PL и запоминайте готовыми блоками.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", label: "Все (42)" },
                    { id: "city", label: "🚌 Город" },
                    { id: "life", label: "🏠 Быт & Врач" },
                    { id: "frames", label: "🧩 Конструкторы [X]" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setChunkFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      chunkFilter === tab.id
                        ? "bg-rose-600 text-white border-rose-500"
                        : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cityLifeChunks.map((chunk) => (
                <PolishChunkCard
                  key={chunk.id}
                  chunk={chunk}
                  showPronunciation={showPronunciation}
                />
              ))}
            </div>
          </section>

          {/* SECTION 04: SPEED SWAPPER */}
          <section id="speed-drill" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-300 font-mono text-sm font-bold">
                04
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Speed-Swapper: звонки, навигация и аптека
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Соберите нужную бытовую фразу за 2 секунды и прослушайте эталонное звучание.
                </p>
              </div>
            </div>

            <PolishSpeedSwapper
              presets={CITY_LIFE_DRILLS}
              showPronunciation={showPronunciation}
            />

            {/* Trainer CTA */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-950/45 via-slate-900 to-slate-900 border border-rose-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-white">
                  Закрепите все {POLISH_CHUNKS_DATA.length} фраз в интерактивном тренажере!
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Карточки для запоминания, быстрый квиз, поиск по всем 8 категориям и озвучка pl-PL.
                </div>
              </div>
              <Link
                href="/polish/learn-chunks"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors shrink-0 self-start sm:self-auto"
              >
                <span>⚡ Открыть тренажер PL</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <TableOfContents items={TOC_ITEMS} />
        </aside>
      </div>
    </EditorialLayout>
  );
}
