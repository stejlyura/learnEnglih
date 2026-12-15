"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { EditorialLayout, QuoteCallout, MethodCard } from "@/shared/ui";
import { TableOfContents, ToCItem } from "@/widgets/table-of-contents";
import { SpeakButton } from "@/features/speech-pronounce";
import {
  POLISH_SOUND_RULES,
  POLISH_SOUND_BRIDGES,
  POLISH_UKR_BRIDGES,
  POLISH_FALSE_FRIENDS,
  POLISH_GRAMMAR_HACKS,
} from "@/entities/polish-chunk";
import { Search, AlertTriangle, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

const TOC_ITEMS: readonly ToCItem[] = [
  { id: "reading", title: "01. Код чтения за 3 минуты (шипящие и диграфы)" },
  { id: "stress", title: "02. Железное правило ударения (99% слов)" },
  { id: "bridges", title: "03. Звуковые мосты Укр/Ру → Польский" },
  { id: "ukr-boost", title: "04. Украинский супербуст: 50 бесплатных слов + месяцы" },
  { id: "false-friends", title: "05. Мины: 28 ложных друзей переводчика" },
  { id: "pan-pani", title: "06. Правило вежливости Pan / Pani + чит-код без падежей" },
  { id: "grammar-hack", title: "07. Взлом грамматики за 2 минуты" },
] as const;

type UkrGroupFilter = "all" | "everyday" | "food" | "city" | "time" | "months";

export default function PolishLifehacksPage() {
  const [falseFriendSearch, setFalseFriendSearch] = useState("");
  const [ukrFilter, setUkrFilter] = useState<UkrGroupFilter>("all");

  const filteredFalseFriends = useMemo(() => {
    const q = falseFriendSearch.trim().toLowerCase();
    if (!q) return POLISH_FALSE_FRIENDS;
    return POLISH_FALSE_FRIENDS.filter(
      (item) =>
        item.pl.toLowerCase().includes(q) ||
        item.realMeaningRu.toLowerCase().includes(q) ||
        item.trapRu.toLowerCase().includes(q) ||
        item.correctWordPl.toLowerCase().includes(q)
    );
  }, [falseFriendSearch]);

  const filteredUkrBridges = useMemo(() => {
    if (ukrFilter === "all") return POLISH_UKR_BRIDGES;
    return POLISH_UKR_BRIDGES.filter((item) => item.group === ukrFilter);
  }, [ukrFilter]);

  return (
    <EditorialLayout
      title="Лайфхаки польского для укр-ру язычных (Старт с нуля)"
      badge="Старт 0 → 🚀"
      badgeColor="primary"
      readTime="12 мин"
      metaCategory="Польский с нуля • Быстрый взлом системы"
      lead="Вы не начинаете с пустого места. Этот раздел снимает главный шок от страшных букв вроде «przepraszam», включает вашу славянскую интуицию на максимум и защищает от 28 самых неловких ловушек."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-8">
        <div className="space-y-16">
          {/* SECTION 01: READING CODE */}
          <section id="reading" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 font-mono text-sm font-bold">
                01
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Код чтения за 3 минуты: не пугайтесь «sz, cz, rz, ł, ą, ę»
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Польский читается на 100% по правилам — без английского хаоса. Нажимайте 🔊 и слушайте живое звучание.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {POLISH_SOUND_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="p-5 rounded-2xl bg-white/[0.025] border border-white/10 hover:border-rose-500/35 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xl font-black text-rose-300 bg-rose-500/15 border border-rose-500/30 px-3 py-1 rounded-xl">
                      {rule.letters}
                    </span>
                    <span className="text-xs font-bold text-amber-300 text-right">
                      = {rule.soundRu}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{rule.rule}</p>

                  <div className="space-y-1.5 pt-2 border-t border-white/5">
                    {rule.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 text-xs bg-black/30 px-3 py-1.5 rounded-lg"
                      >
                        <div className="min-w-0">
                          <span className="font-bold text-white">{ex.pl}</span>{" "}
                          <span className="font-mono text-amber-300">[{ex.pronRu}]</span>{" "}
                          <span className="text-slate-400">— {ex.ru}</span>
                        </div>
                        <SpeakButton text={ex.pl} lang="pl" size="sm" className="shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 02: PENULTIMATE STRESS */}
          <section id="stress" className="scroll-mt-24 space-y-5">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 font-mono text-sm font-bold">
                02
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Железное правило ударения (снимает 80% акцента!)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  В польском не надо гадать, куда падает ударение — оно почти всегда фиксировано.
                </p>
              </div>
            </div>

            <QuoteCallout cite="Главный фонетический чит-код польского языка">
              В 99% польских слов ударение ВСЕГДА падает на <strong>ПРЕДПОСЛЕДНИЙ слог</strong>.
              Сдвиньте привычное русское ударение на предпоследний слог — и поляки сразу начнут понимать вас с полуслова!
            </QuoteCallout>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { pl: "dzię-KU-ję", wrong: "НЕ дже́нкуе", ru: "спасибо", clean: "dziękuję" },
                { pl: "prze-PRA-szam", wrong: "НЕ пшепраша́м", ru: "извините", clean: "przepraszam" },
                { pl: "mLE-ko", wrong: "НЕ млеко́", ru: "молоко", clean: "mleko" },
                { pl: "ma-GA-zyn", wrong: "НЕ магази́н", ru: "склад / журнал", clean: "magazyn" },
                { pl: "po-PRO-szę", wrong: "НЕ попрошэ́", ru: "пожалуйста", clean: "poproszę" },
                { pl: "war-SZA-wa", wrong: "как в русском!", ru: "Варшава", clean: "Warszawa" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/[0.025] border border-white/10 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-mono font-bold text-white text-sm">{item.pl}</div>
                    <div className="text-[11px] text-rose-300">{item.wrong}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{item.ru}</div>
                  </div>
                  <SpeakButton text={item.clean} lang="pl" size="sm" />
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 03: SOUND BRIDGES */}
          <section id="bridges" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-sm font-bold">
                03
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Звуковые мосты Укр/Ру → Польский (Угадываем сотни слов на лету)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Польский и украинский/русский разошлись по регулярным законам — зная 5 переходов, вы начинаете понимать вывески и речь без словаря.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {POLISH_SOUND_BRIDGES.map((bridge) => (
                <div
                  key={bridge.id}
                  className="p-5 rounded-2xl bg-white/[0.025] border border-white/10 space-y-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-white/10 text-slate-200">
                      {bridge.patternFrom}
                    </span>
                    <span className="text-rose-400 font-bold">→</span>
                    <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-rose-500/20 text-rose-200 border border-rose-500/30">
                      {bridge.patternTo}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300">{bridge.explanation}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
                    {bridge.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-black/35 border border-white/5 text-xs"
                      >
                        <div>
                          <div className="text-slate-400">{ex.ruUk} →</div>
                          <div className="font-bold text-white">
                            {ex.pl}{" "}
                            <span className="font-mono font-normal text-amber-300">
                              [{ex.pronRu}]
                            </span>
                          </div>
                        </div>
                        <SpeakButton text={ex.pl} lang="pl" size="sm" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 04: UKRAINIAN SUPERBOOST */}
          <section id="ukr-boost" className="scroll-mt-24 space-y-5">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 font-mono text-sm font-bold">
                04
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  🇺🇦 Украинский супербуст: 50 слов-близнецов + все 12 месяцев
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Если знаете украинский — эти слова у вас уже в памяти! Русский здесь отличается, а украинский и польский почти идентичны.
                </p>
              </div>
            </div>

            {/* Group Tabs */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: `Все (${POLISH_UKR_BRIDGES.length})` },
                  { id: "everyday", label: "Быт & Глаголы" },
                  { id: "food", label: "Еда" },
                  { id: "city", label: "Город" },
                  { id: "time", label: "Время" },
                  { id: "months", label: "📅 12 месяцев" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setUkrFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    ukrFilter === tab.id
                      ? "bg-amber-500/20 text-amber-200 border-amber-400/50"
                      : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {filteredUkrBridges.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-white/[0.025] border border-white/10 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-white text-sm flex items-center gap-1.5 flex-wrap">
                      <span>{item.pl}</span>
                      <span className="text-[11px] font-mono font-normal text-amber-300">
                        [{item.pronRu}]
                      </span>
                    </div>
                    <div className="text-xs text-emerald-300 mt-0.5">🇺🇦 {item.uk}</div>
                    <div className="text-[11px] text-slate-400">RU: {item.ru}</div>
                  </div>
                  <SpeakButton text={item.pl} lang="pl" size="sm" className="shrink-0" />
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 05: FALSE FRIENDS */}
          <section id="false-friends" className="scroll-mt-24 space-y-5">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 font-mono text-sm font-bold">
                05
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  💣 Мины: 28 ложных друзей переводчика (Учить обязательно!)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Слова, которые звучат знакомо, но значат совершенно другое. Запомните их один раз — и избежите всех неловких моментов.
                </p>
              </div>
            </div>

            {/* Search False Friends */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={falseFriendSearch}
                onChange={(e) => setFalseFriendSearch(e.target.value)}
                placeholder="Поиск ловушки: sklep, owoc, prosto, jutro, этаж, диван..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-rose-500 transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFalseFriends.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl bg-rose-950/15 border border-rose-500/25 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-lg font-extrabold text-white">{item.pl}</span>
                        <span className="text-xs font-mono text-amber-300">[{item.pronRu}]</span>
                      </div>
                      <div className="text-sm font-bold text-emerald-400 mt-0.5">
                        ✅ = {item.realMeaningRu}
                      </div>
                    </div>
                    <SpeakButton text={item.pl} lang="pl" size="sm" className="shrink-0" />
                  </div>

                  <div className="text-xs text-rose-200/90 flex items-start gap-1.5 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span>{item.trapRu}</span>
                  </div>

                  <div className="text-xs font-mono text-sky-300">{item.correctWordPl}</div>

                  <div className="pt-2 border-t border-white/5 flex items-start justify-between gap-2 text-xs">
                    <div>
                      <div className="text-white font-medium">&ldquo;{item.examplePl}&rdquo;</div>
                      <div className="text-slate-400">{item.exampleRu}</div>
                    </div>
                    <SpeakButton text={item.examplePl} lang="pl" size="sm" className="shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 06: PAN / PANI RULE */}
          <section id="pan-pani" className="scroll-mt-24 space-y-5">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-mono text-sm font-bold">
                06
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Главное правило вежливости: Pan / Pani (и чит-код без падежей!)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Почему незнакомым полякам нельзя говорить «Wy» («Вы») и как общаться вежливо с первого дня.
                </p>
              </div>
            </div>

            <MethodCard
              badge="Культурный код PL"
              title="Никогда не говорите незнакомцу «Wy» — в Польше общаются через Pan / Pani в 3-м лице"
              borderAccentColor="#f43f5e"
            >
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>
                  Обращение на «Вы» к одному человеку (<em>«Czy wiecie...»</em>) в Польше звучит грубо и отсылает к советской эпохе. К незнакомцам, кассирам, врачам и старшим обращаются в <strong>3-м лице</strong> через <strong>Pan</strong> (мужчине), <strong>Pani</strong> (женщине) или <strong>Państwo</strong> (группе):
                </p>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 font-mono text-xs space-y-1.5">
                  <div className="text-rose-400">❌ «Czy znacie, gdzie jest apteka?» (грубое «Вы»)</div>
                  <div className="text-emerald-400">
                    ✅ «Czy wie Pan / Pani, gdzie jest apteka?» (букв. «Знает ли Пан/Пани...»)
                  </div>
                </div>
              </div>
            </MethodCard>

            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>⚡ Чит-код для новичка: как быть на 100% вежливым и НЕ мучиться с Pan/Pani</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Используйте безличные конструкции или говорите от себя («Я»)! Они звучат идеально вежливо, абсолютно по-польски и не требуют думать о роде собеседника:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {[
                  { pl: "Poproszę [X]", pron: "Попро́шэ...", ru: "Дайте, пожалуйста..." },
                  { pl: "Czy można tutaj [инфинитив]?", pron: "Чы мо́жна ту́тай...", ru: "Можно ли здесь...?" },
                  { pl: "Czy mogę [инфинитив]?", pron: "Чы мо́гэ...", ru: "Могу ли я...?" },
                  { pl: "Przepraszam, gdzie jest [X]?", pron: "Пшепра́шам, гдзе ест...", ru: "Извините, где находится...?" },
                ].map((cheat, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-bold text-white">{cheat.pl}</div>
                      <div className="font-mono text-amber-300 text-[11px]">[{cheat.pron}]</div>
                      <div className="text-slate-400">{cheat.ru}</div>
                    </div>
                    <SpeakButton text={cheat.pl} lang="pl" size="sm" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 07: GRAMMAR HACK */}
          <section id="grammar-hack" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-sm font-bold">
                07
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Взлом грамматики за 2 минуты (Всё, что реально нужно на старте)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Настоящее, прошедшее, будущее и отрицание — 5 простых паттернов без учебника.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {POLISH_GRAMMAR_HACKS.map((hack) => (
                <div
                  key={hack.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white/[0.025] border border-white/10 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 font-mono text-xs font-bold flex items-center justify-center">
                        {hack.number}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white">{hack.title}</h3>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25 font-semibold">
                      {hack.badge}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-black/45 border border-white/10 font-mono text-xs text-rose-200">
                    {hack.formula}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {hack.explanation}
                  </p>

                  <div className="space-y-2 pt-1">
                    {hack.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 p-3 rounded-xl bg-black/30 border border-white/5 text-xs"
                      >
                        <div>
                          <div className="font-bold text-white">{ex.pl}</div>
                          <div className="font-mono text-amber-300 text-[11px]">[{ex.pronRu}]</div>
                          <div className="text-slate-400">{ex.ru}</div>
                        </div>
                        <SpeakButton text={ex.pl} lang="pl" size="sm" className="shrink-0" />
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-emerald-300 flex items-start gap-1.5 pt-2 border-t border-white/5">
                    <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{hack.tip}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Next Step Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-950/45 via-slate-900 to-slate-900 border border-rose-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-white">
                  База снята! Готовы к первому походу в магазин?
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Переходите к разделу «Магазин, Рынок и Кафе» — там полная расшифровка вопросов кассира и готовые диалоги.
                </div>
              </div>
              <Link
                href="/polish/shop-and-cafe"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors shrink-0 self-start sm:self-auto"
              >
                <span>🛒 Магазин & Кафе</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>

        {/* Sticky Sidebar ToC */}
        <aside className="hidden lg:block">
          <TableOfContents items={TOC_ITEMS} />
        </aside>
      </div>
    </EditorialLayout>
  );
}
