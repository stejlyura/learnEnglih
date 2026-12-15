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
  EVERYDAY_TALK_SCENARIOS,
  EVERYDAY_TALK_DRILLS,
  POLISH_CHUNKS_DATA,
} from "@/entities/polish-chunk";
import { ArrowRight } from "lucide-react";

const TOC_ITEMS: readonly ToCItem[] = [
  { id: "tone", title: "01. Дружеский vs Вежливый стиль (На «ты» vs Pan/Pani)" },
  { id: "scenarios", title: "02. 4 диалога: знакомство, small talk, планы, спасение" },
  { id: "chunks", title: "03. Все чанки общения, реакций и спасения (48 фраз)" },
  { id: "speed-drill", title: "04. Speed-Swapper: конструктор живого диалога" },
] as const;

export default function PolishEverydayTalkPage() {
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [chunkFilter, setChunkFilter] = useState<"all" | "social" | "reactions" | "survival">("all");

  const talkChunks = useMemo(() => {
    return POLISH_CHUNKS_DATA.filter((item) => {
      if (chunkFilter === "all") {
        return item.cat === "social" || item.cat === "reactions" || item.cat === "survival";
      }
      return item.cat === chunkFilter;
    });
  }, [chunkFilter]);

  return (
    <EditorialLayout
      title="Живое Общение, Знакомство и Small Talk"
      badge="Разговор 💬"
      badgeColor="emerald"
      readTime="12 мин"
      metaCategory="Польский для жизни • Практика №2"
      lead="Как естественно познакомиться, пообщаться с соседом, коллегой или новым знакомым на обычные темы — и не впасть в ступор, если поляк заговорил слишком быстро."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-8">
        <div className="space-y-16">
          {/* Quick Pronunciation Toggle */}
          <div className="flex items-center justify-between flex-wrap gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-xs text-slate-300">
              Переключатель русской транскрипции для всех диалогов и карточек на странице:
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

          {/* SECTION 01: REGISTER SWITCH */}
          <section id="tone" className="scroll-mt-24 space-y-5">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-sm font-bold">
                01
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Дружеский стиль (на «ты») vs Официальный (Pan / Pani)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Быстрая шпаргалка, чтобы всегда попадать в правильный тон с первой секунды.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  👋 С друзьями, ровесниками, коллегами (на «ты»)
                </div>
                <div className="space-y-2 text-xs">
                  {[
                    { pl: "Cześć! / Hej!", pron: "Чэщьчь! / Хэй!", ru: "Привет!" },
                    { pl: "Co słychać? / Jak leci?", pron: "Цо суы́хачь? / Як ле́чи?", ru: "Как дела?" },
                    { pl: "Dzięki! / Spoko!", pron: "Дже́нки! / Спо́ко!", ru: "Спасибо! / Не вопрос!" },
                    { pl: "Na razie! / Trzymaj się!", pron: "На ра́же! / Тшы́май ще!", ru: "Пока! / Держись!" },
                  ].map((row, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-black/35 border border-white/5"
                    >
                      <div>
                        <div className="font-bold text-white">{row.pl}</div>
                        {showPronunciation && (
                          <div className="font-mono text-amber-300 text-[11px]">[{row.pron}]</div>
                        )}
                        <div className="text-slate-400">{row.ru}</div>
                      </div>
                      <SpeakButton text={row.pl} lang="pl" size="sm" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  🎩 С незнакомцами, старшими, в сервисах (Pan / Pani)
                </div>
                <div className="space-y-2 text-xs">
                  {[
                    { pl: "Dzień dobry / Dobry wieczór", pron: "Джень до́бры / До́бры ве́чур", ru: "Добрый день / вечер" },
                    { pl: "Przepraszam, mam pytanie", pron: "Пшепра́шам, мам пыта́не", ru: "Извините, у меня вопрос" },
                    { pl: "Dziękuję bardzo! / Proszę bardzo", pron: "Дженку́е ба́рдзо! / Про́шэ ба́рдзо", ru: "Большое спасибо / Пожалуйста" },
                    { pl: "Do widzenia! Miłego dnia!", pron: "До видзэ́ня! Миуэ́го дня!", ru: "До свидания! Хорошего дня!" },
                  ].map((row, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-black/35 border border-white/5"
                    >
                      <div>
                        <div className="font-bold text-white">{row.pl}</div>
                        {showPronunciation && (
                          <div className="font-mono text-amber-300 text-[11px]">[{row.pron}]</div>
                        )}
                        <div className="text-slate-400">{row.ru}</div>
                      </div>
                      <SpeakButton text={row.pl} lang="pl" size="sm" />
                    </div>
                  ))}
                </div>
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
                  4 живых диалога: знакомство, small talk, планы и спасение новичка
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Готовые разговорные связки, которые сразу создают теплый, естественный контакт.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {EVERYDAY_TALK_SCENARIOS.map((scenario) => (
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
                <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 font-mono text-sm font-bold">
                  03
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    Чанки общения, реакций и спасения ({talkChunks.length})
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Фильтруйте по теме, слушайте произношение и повторяйте вслух.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", label: "Все (48)" },
                    { id: "social", label: "💬 Small Talk" },
                    { id: "reactions", label: "🔥 Реакции" },
                    { id: "survival", label: "🆘 Спасение" },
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
              {talkChunks.map((chunk) => (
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
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-sm font-bold">
                04
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Speed-Swapper: тренажер живого диалога
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Подставляйте разные окончания и доводите фразы до автоматизма.
                </p>
              </div>
            </div>

            <PolishSpeedSwapper
              presets={EVERYDAY_TALK_DRILLS}
              showPronunciation={showPronunciation}
            />

            {/* Next Section CTA */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-sky-950/35 via-slate-900 to-slate-900 border border-sky-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-white">
                  Следующий шаг — город, транспорт, курьер, аптека и ужонд
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Все практические фразы + шпаргалка по цифрам, этажам и дням недели.
                </div>
              </div>
              <Link
                href="/polish/city-and-life"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-colors shrink-0 self-start sm:self-auto"
              >
                <span>🏙️ Город & Быт</span>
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
