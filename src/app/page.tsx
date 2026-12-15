import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ENGLISH_NAV_ITEMS, POLISH_NAV_ITEMS } from "@/shared/config";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-10 overflow-hidden">
      {/* Subtle Dual Ambient Glows */}
      <div className="glow-wrapper" aria-hidden="true">
        <div className="glow-bg glow-top-left" />
        <div
          className="glow-bg glow-bottom-right"
          style={{ background: "#F43F5E" }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[740px] flex flex-col items-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 mb-6 sm:mb-8">
          Выберите язык
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 w-full">
          {/* Square 1: English */}
          <Link
            href="/english"
            className="group relative aspect-square rounded-[28px] p-7 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-indigo-950/60 via-slate-900/90 to-slate-950 border border-indigo-500/30 hover:border-cyan-400/70 shadow-2xl shadow-black/60 hover:shadow-indigo-500/20 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-indigo-500/15 blur-3xl group-hover:bg-cyan-500/25 transition-colors duration-300"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between">
              <span
                className="text-5xl sm:text-6xl leading-none select-none"
                aria-hidden="true"
              >
                🇬🇧
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider bg-indigo-500/20 text-cyan-300 border border-indigo-400/30">
                EN
              </span>
            </div>

            <div className="relative space-y-2 my-auto pt-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                Английский
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-indigo-300">
                English • B2 → C1
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Лексические чанки, времена, связки и беглая разговорная речь
              </p>
            </div>

            <div className="relative pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-slate-300">
              <span>{ENGLISH_NAV_ITEMS.length} разделов • 100+ фраз</span>
              <span className="inline-flex items-center gap-1 text-cyan-300 group-hover:translate-x-1 transition-transform">
                <span>Открыть</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Square 2: Polish */}
          <Link
            href="/polish"
            className="group relative aspect-square rounded-[28px] p-7 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-rose-950/60 via-slate-900/90 to-slate-950 border border-rose-500/30 hover:border-rose-400/80 shadow-2xl shadow-black/60 hover:shadow-rose-500/20 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-rose-500/15 blur-3xl group-hover:bg-rose-400/25 transition-colors duration-300"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between">
              <span
                className="text-5xl sm:text-6xl leading-none select-none"
                aria-hidden="true"
              >
                🇵🇱
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider bg-rose-500/20 text-rose-200 border border-rose-400/35">
                PL
              </span>
            </div>

            <div className="relative space-y-2 my-auto pt-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-rose-200 transition-colors">
                Польский
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-rose-300">
                Polski • С нуля до общения
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Магазин, кафе, обычные темы, быт и лайфхаки для укр/ру язычных
              </p>
            </div>

            <div className="relative pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-slate-300">
              <span>{POLISH_NAV_ITEMS.length} разделов • 120+ фраз</span>
              <span className="inline-flex items-center gap-1 text-rose-300 group-hover:translate-x-1 transition-transform">
                <span>Открыть</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
