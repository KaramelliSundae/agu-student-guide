import { ArrowRight, Compass, MessageSquare, Play } from 'lucide-react';
import { Lang } from '../types';
import { getT } from '../data/translations';
import { HERO_YOUTUBE_ID } from '../data/aguData';

interface HeroSectionProps {
  lang: Lang;
  onQuizClick: () => void;
  onExploreClick: () => void;
  onForumClick: () => void;
}

export function HeroSection({ lang, onQuizClick, onExploreClick, onForumClick }: HeroSectionProps) {
  const t = getT(lang);

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
      {/* Subtle architectural background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1B365D 1px, transparent 1px), linear-gradient(to bottom, #1B365D 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#9E121A]/20 bg-[#9E121A]/5 px-3 py-1 text-xs font-semibold text-[#7E0E15]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9E121A]" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0F1E36] sm:text-4xl lg:text-[44px]">
              {t.hero.titleStart}{' '}
              <span className="text-[#9E121A]">{t.hero.titleHighlight}</span>{' '}
              {t.hero.titleEnd}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={onQuizClick}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#88619A] to-[#33A474] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-105"
              >
                <Compass className="h-4 w-4" />
                <span>{t.hero.ctaQuiz}</span>
              </button>
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 rounded-full bg-[#1B365D] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#132847]"
              >
                <span>{t.hero.ctaExplore}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onForumClick}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0F1E36] transition-all hover:border-slate-300 hover:bg-slate-50"
              >
                <MessageSquare className="h-4 w-4 text-[#9E121A]" />
                <span>{t.hero.ctaForum}</span>
              </button>
            </div>
          </div>

          {/* Right Featured Video */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-[#0F1E36] shadow-xl shadow-[#1B365D]/10">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0F1E36] px-4 py-2.5 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <img
                    src="./assets/agu-emblem-white.svg"
                    alt="AGÜ"
                    className="h-4 w-4 object-contain opacity-90"
                  />
                  <span className="font-medium text-white">{t.hero.videoLabel}</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#9E121A]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-200">
                  <Play className="h-2.5 w-2.5 fill-current" />
                  HD · YouTube
                </span>
              </div>
              <div className="relative isolate z-0 aspect-video w-full overflow-hidden bg-black">
                <iframe
                  className="block h-full w-full border-0"
                  src={`https://www.youtube.com/embed/${HERO_YOUTUBE_ID}?rel=0&modestbranding=1`}
                  title="Abdullah Gül Üniversitesi Tanıtım Videosu"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Stats Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-4">
          {t.hero.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-display text-2xl font-extrabold text-[#1B365D] sm:text-3xl">
                {stat.value}
              </span>
              <span className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
