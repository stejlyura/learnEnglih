"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { EditorialLayout, QuoteCallout } from "@/shared/ui";
import { TableOfContents, ToCItem } from "@/widgets/table-of-contents";
import { PolishScenarioCard } from "@/widgets/polish-showcase";
import { PolishChunkCard } from "@/widgets/polish-chunk-card";
import { PolishSpeedSwapper } from "@/features/polish-trainer";
import { SpeakButton } from "@/features/speech-pronounce";
import {
  CASHIER_DECODER,
  SHOP_CAFE_SCENARIOS,
  SHOP_CAFE_DRILLS,
  POLISH_CHUNKS_DATA,
} from "@/entities/polish-chunk";
import { ArrowRight } from "lucide-react";

const TOC_ITEMS: readonly ToCItem[] = [
  { id: "cashier", title: "01. Расшифровка скороговорки кассира (Biedronka / Żabka)" },
  { id: "scenarios", title: "02. 4 готовых сценария: касса, пекарня, кафе, одежда" },
  { id: "chunks", title: "03. Все чанки для магазина и кафе (34 фразы)" },
  { id: "speed-drill", title: "04. Speed-Swapper: тренажер заказа и покупок" },
] as const;

export default function PolishShopAndCafePage() {
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [chunkFilter, setChunkFilter] = useState<"all" | "shop" | "cafe">("all");

  const shopCafeChunks = useMemo(() => {
    return POLISH_CHUNKS_DATA.filter((item) => {
      if (chunkFilter === "shop") return item.cat === "shop";
      if (chunkFilter === "cafe") return item.cat === "cafe";
      return item.cat === "shop" || item.cat === "cafe";
    });
  }, [chunkFilter]);

  return (
    <EditorialLayout
      title="Магазин, Рынок, Кафе и Еда"
      badge="Выживание 🛒"
      badgeColor="primary"
      readTime="10 мин"
      metaCategory="Польский для жизни • Практика №1"
      lead="Всё, что нужно, чтобы без стресса сходить в Biedronka, Żabka, Lidl, пекарню, на рынок или в кофейню. Расшифровка быстрых вопросов кассира, пошаговые диалоги и тренажер подстановки."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-8">
        <div className="space-y-16">
          {/* Quick Pronunciation Toggle */}
          <div className="flex items-center justify-between flex-wrap gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-xs text-slate-300">
              Новичку удобно с русской транскрипцией — потом её можно выключить для проверки.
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

          {/* SECTION 01: CASHIER DECODER */}
          <section id="cashier" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 font-mono text-sm font-bold">
                01
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Расшифровка скороговорки кассира (Biedronka / Żabka / Lidl)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Кассиры задают ровно 6 шаблонных вопросов в быстром темпе. Узнаете их — и касса перестанет пугать навсегда!
                </p>
              </div>
            </div>

            <QuoteCallout cite="Лайфхак для первого похода в магазин">
              На кассе в Польше вас не экзаменуют! Поздоровайтесь (<strong>Dzień dobry!</strong>), на вопросы про карту/пакет/чек спокойно отвечайте готовым блоком, а в конце скажите <strong>«Dziękuję, miłego dnia!»</strong> — и всё пройдет идеально.
            </QuoteCallout>

            <div className="space-y-3">
              {CASHIER_DECODER.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl bg-white/[0.025] border border-white/10 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-bold">
                        Кассир говорит быстро:
                      </span>
                      <div className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                        «{item.cashierPl}»
                      </div>
                      {showPronunciation && (
                        <div className="text-xs font-mono text-amber-300">
                          [{item.cashierPronRu}]
                        </div>
                      )}
                      <div className="text-xs text-slate-300 mt-1">→ {item.meansRu}</div>
                    </div>
                    <SpeakButton text={item.cashierPl} lang="pl" size="sm" className="shrink-0" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/5 text-xs">
                    <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/25 flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-emerald-400 block mb-0.5">
                          ✅ Если ДА:
                        </span>
                        <div className="font-bold text-white">{item.answerYesPl}</div>
                        {showPronunciation && (
                          <div className="font-mono text-amber-300/85 text-[11px]">
                            [{item.answerYesPronRu}]
                          </div>
                        )}
                      </div>
                      <SpeakButton text={item.answerYesPl} lang="pl" size="sm" className="shrink-0" />
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/70 border border-white/10 flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                          ➖ Если НЕТ:
                        </span>
                        <div className="font-bold text-white">{item.answerNoPl}</div>
                        {showPronunciation && (
                          <div className="font-mono text-amber-300/85 text-[11px]">
                            [{item.answerNoPronRu}]
                          </div>
                        )}
                      </div>
                      <SpeakButton text={item.answerNoPl} lang="pl" size="sm" className="shrink-0" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 02: SCENARIOS */}
          <section id="scenarios" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 font-mono text-sm font-bold">
                02
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  4 живых сценария: от кассы до ресторана и примерочной
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Прослушайте каждый диалог и проговорите вслух зеленые реплики («Вы»).
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {SHOP_CAFE_SCENARIOS.map((scenario) => (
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
                    Готовые чанки для магазина и кафе ({shopCafeChunks.length})
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Нажимайте 🔊 для озвучки на польском и сохраняйте любимые в тренажере.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: "all", label: "Все (34)" },
                    { id: "shop", label: "🛒 Магазин" },
                    { id: "cafe", label: "☕ Кафе" },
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
              {shopCafeChunks.map((chunk) => (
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
              <div className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 font-mono text-sm font-bold">
                04
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Speed-Swapper: тренажер подстановки для покупок и кафе
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Соберите 20 реальных фраз на базе 4 опорных каркасов и проговорите их вслух.
                </p>
              </div>
            </div>

            <PolishSpeedSwapper
              presets={SHOP_CAFE_DRILLS}
              showPronunciation={showPronunciation}
            />

            {/* Next Section CTA */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/35 via-slate-900 to-slate-900 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-white">
                  Дальше — обычное общение и Small Talk!
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Как познакомиться, поддержать разговор про погоду, планы и работу, и естественно реагировать по-польски.
                </div>
              </div>
              <Link
                href="/polish/everyday-talk"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shrink-0 self-start sm:self-auto"
              >
                <span>💬 Живое общение</span>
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
