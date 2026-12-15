import React from "react";
import Link from "next/link";
import { POLISH_NAV_ITEMS } from "@/shared/config";
import { POLISH_CHUNKS_DATA } from "@/entities/polish-chunk";
import { PolishShowcase } from "@/widgets/polish-showcase";

export default function PolishHomePage() {
  return (
    <>
      {/* Ambient Glows (Polish Crimson & Amber) */}
      <div className="glow-wrapper" aria-hidden="true">
        <div
          className="glow-bg glow-top-left"
          style={{ background: "#E11D48" }}
        />
        <div
          className="glow-bg glow-bottom-right"
          style={{ background: "#F59E0B" }}
        />
      </div>

      <div className="main-wrapper">
        {/* Hero Section */}
        <section className="hero-banner">
          <div className="hero-pill !border-rose-500/35 !bg-rose-500/10 !text-rose-200">
            <span className="hero-pill-dot !bg-rose-400" />
            <span>🇵🇱 Польский с нуля до живого общения • Для укр-ру язычных</span>
          </div>

          <h1 className="hero-title">
            Вы уже знаете половину польского.
            <br />
            <span className="!bg-gradient-to-r !from-rose-400 !via-red-300 !to-amber-300 !bg-clip-text !text-transparent">
              Заговорите готовыми чанками с первого дня.
            </span>
          </h1>

          <p className="hero-desc">
            Не зубрить 7 падежей и скучные учебники — а взять готовые разговорные блоки с русской транскрипцией, озвучкой <strong className="text-white">pl-PL</strong> и лайфхаками для украино- и русскоязычных. Хватит, чтобы уверенно сходить в Biedronka/Żabka, заказать кофе, поболтать на обычные темы и решить бытовые дела.
          </p>

          <div className="hero-btn-row">
            <Link
              href="/polish/lifehacks"
              className="btn-primary-glow !bg-gradient-to-r !from-rose-600 !to-red-500 !shadow-[0_0_30px_rgba(244,63,94,0.35)]"
            >
              <span>🚀 Начать с лайфхаков (Укр/Ру → PL)</span>
            </Link>
            <Link href="/polish/learn-chunks" className="btn-secondary-glass">
              <span>⚡ Тренажер ({POLISH_CHUNKS_DATA.length} фраз + озвучка)</span>
            </Link>
          </div>
        </section>

        {/* Interactive Widget: "Polish Chunk of the Moment" */}
        <PolishShowcase />

        {/* Curriculum Grid (5 Polish Modules) */}
        <section className="my-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
              Карта изучения польского ({POLISH_NAV_ITEMS.length} разделов)
            </h2>
            <p className="text-sm text-slate-400">
              Идите по порядку: сначала снимите страх чтения и ложных друзей, затем заберите готовые сценарии для магазина, общения и города.
            </p>
          </div>

          <div className="modules-grid">
            {POLISH_NAV_ITEMS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className="module-card hover:!border-rose-500/45"
              >
                <div>
                  <div className="module-top-row">
                    <span className="module-num !text-rose-400">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item.badge && (
                      <span className="module-badge !bg-rose-500/15 !text-rose-300 !border-rose-500/30">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="module-title">{item.title}</h3>
                  <p className="module-desc">{item.description}</p>
                </div>

                <div className="module-footer-row">
                  <span>{item.readTime ? `Чтение: ${item.readTime}` : "Интерактивный тренажер"}</span>
                  <span className="arrow !text-rose-400">Перейти →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Fast Start Strategy for UK/RU Speakers */}
        <section className="chunk-showcase-box max-w-4xl mx-auto my-16 !border-rose-500/20">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
            Почему у носителя украинского и русского есть огромная фора
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="text-amber-300 font-bold text-xs uppercase tracking-wider">
                  🇺🇦 Общие корни и украинский супербуст
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  До 70% польской лексики совпадает с украинской и русской: <em>dziękuję (дякую), cukier (цукор), szukać (шукати), rachunek (рахунок), pracować (працювати)</em>. Даже названия всех месяцев почти 1-в-1 совпадают с украинскими!
                </p>
              </div>
              <div className="text-xs text-amber-200 font-semibold pt-3 border-t border-amber-500/20">
                Главное — выучить 10 правил чтения и обойти 28 «ложных друзей» вроде sklep и owoc.
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  ⚡ 3 чанка-отмычки вместо грамматики
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Запомните связки <strong>Poproszę [X]</strong>, <strong>Chciałbym/Chciałabym [глагол]</strong> и <strong>Czy mogę [глагол]?</strong> — они вежливо закрывают 80% ситуаций в магазине, кафе, аптеке и городе вообще без спряжения падежей.
                </p>
              </div>
              <div className="text-xs text-emerald-300 font-semibold pt-3 border-t border-emerald-500/20">
                Результат: вы начинаете спокойно объясняться в Польше уже через 1–2 вечера.
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
