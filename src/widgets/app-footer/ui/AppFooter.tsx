"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ENGLISH_NAV_ITEMS, POLISH_NAV_ITEMS } from "@/shared/config";
import { openPwaInstallModal } from "@/features/pwa";

export function AppFooter() {
  const pathname = usePathname();

  // Keep root language selector `/` ultra clean
  if (pathname === "/") {
    return null;
  }

  const isPolish = pathname.startsWith("/polish");
  const navItems = isPolish ? POLISH_NAV_ITEMS : ENGLISH_NAV_ITEMS;

  return (
    <footer
      className="w-full mt-auto border-t border-white/10 bg-slate-950/80 backdrop-blur-md pt-12 pb-16"
      style={{ paddingBottom: "max(64px, calc(64px + env(safe-area-inset-bottom, 0px)))" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div
                className={
                  isPolish
                    ? "w-7 h-7 rounded-lg bg-gradient-to-tr from-rose-600 to-red-400 flex items-center justify-center text-white text-xs font-bold"
                    : "w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center text-white text-xs font-bold"
                }
              >
                {isPolish ? "PL" : "EN"}
              </div>
              <span className="font-bold text-white tracking-tight">Fluency Architecture</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mb-4">
              {isPolish
                ? "Практическая система разговорного польского с нуля для украино- и русскоязычных: готовые чанки, транскрипция, озвучка pl-PL и лайфхаки для жизни в Польше."
                : "Интерактивная система беглого разговорного английского без зависаний и зубрежки правил. Переход от уровня B2 к свободному C1 через лексические чанки."}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={openPwaInstallModal}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>📱 Установить PWA</span>
              </button>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/15 text-xs font-semibold transition-colors"
              >
                <span>🌐 Сменить язык</span>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
              {isPolish ? "Разделы польского курса" : "Ключевые модули"}
            </h4>
            <ul className="space-y-2 text-xs">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={
                      isPolish
                        ? "text-slate-400 hover:text-rose-400 transition-colors"
                        : "text-slate-400 hover:text-cyan-400 transition-colors"
                    }
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
              Принципы методики
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {isPolish ? (
                <>
                  <li>• Опора на родство украинского и русского языков</li>
                  <li>• Готовые бытовые фразы-блоки вместо зубрежки падежей</li>
                  <li>• Железное ударение на предпоследний слог + озвучка pl-PL</li>
                  <li>• Защита от ложных друзей переводчика и культурных ошибок</li>
                </>
              ) : (
                <>
                  <li>• Лексический подход Майкла Льюиса (Lexical Approach)</li>
                  <li>• Разговорные формулы вместо книжного синтаксиса</li>
                  <li>• Модель 4 сбалансированных потоков Пола Нейшна</li>
                  <li>• Автоматизм вместо пословного перевода в голове</li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            {isPolish
              ? "Разговорный польский с нуля для магазина, жизни и общения."
              : "Разговорный английский для жизни, путешествий и общения."}
          </span>
          <span>🇬🇧 English • 🇵🇱 Polski • PWA Offline Ready</span>
        </div>
      </div>
    </footer>
  );
}
