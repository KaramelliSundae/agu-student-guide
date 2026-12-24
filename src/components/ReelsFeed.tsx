import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Film,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Lang, LocalizedText } from '../types';

export interface ReelClip {
  id: string;
  videoUrl: string;
  posterUrl?: string;
  isVertical: boolean;
  duration: string;
  speakerName: string;
  speakerRole: LocalizedText;
  departmentCode: string;
  facultyId: string;
  departmentId: string;
  interviewId: string;
  question: LocalizedText;
  hook: LocalizedText;
}

interface ReelsFeedProps {
  lang: Lang;
  reels: ReelClip[];
  onOpenFullInterview: (facultyId: string, departmentId: string, interviewId: string) => void;
}

export function ReelsFeed({ lang, reels, onOpenFullInterview }: ReelsFeedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [muted, setMuted] = useState<boolean>(true);
  const [pausedMap, setPausedMap] = useState<Record<string, boolean>>({});

  const scrollToIndex = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(reels.length - 1, idx));
      const target = reels[clamped];
      if (!target) return;
      const el = itemRefs.current[target.id];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setActiveIndex(clamped);
    },
    [reels]
  );

  // Observe which reel is currently snapped into view
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { root, threshold: [0.6] }
    );

    reels.forEach((r) => {
      const el = itemRefs.current[r.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [reels]);

  // Autoplay active reel, pause others
  useEffect(() => {
    reels.forEach((r, idx) => {
      const vid = videoRefs.current[r.id];
      if (!vid) return;
      vid.muted = muted;
      if (idx === activeIndex) {
        if (!pausedMap[r.id]) {
          vid.play().catch(() => {
            // Browser blocked unmuted autoplay; fall back to muted
            vid.muted = true;
            setMuted(true);
            vid.play().catch(() => {});
          });
        }
      } else {
        vid.pause();
        vid.currentTime = 0;
      }
    });
  }, [activeIndex, muted, pausedMap, reels]);

  // Keyboard navigation (Up/Down)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        scrollToIndex(activeIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        scrollToIndex(activeIndex - 1);
      } else if (e.key.toLowerCase() === 'm') {
        setMuted((m) => !m);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, scrollToIndex]);

  const togglePlay = (id: string) => {
    const vid = videoRefs.current[id];
    if (!vid) return;
    if (vid.paused) {
      setPausedMap((prev) => ({ ...prev, [id]: false }));
      vid.play().catch(() => {});
    } else {
      setPausedMap((prev) => ({ ...prev, [id]: true }));
      vid.pause();
    }
  };

  return (
    <section id="reels-section" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9E121A]/10 px-3 py-1 text-xs font-bold text-[#9E121A]">
            <Film className="h-3.5 w-3.5" />
            {lang === 'tr' ? 'AGÜ Reels · Kısa Soru-Cevap Kesitleri' : 'AGÜ Reels · Bite-Sized Q&A Clips'}
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#0F1E36] sm:text-3xl">
            {lang === 'tr'
              ? 'Kaydırarak AGÜ’yü 45 Saniyede Keşfet'
              : 'Swipe Through AGÜ in 45-Second Clips'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {lang === 'tr'
              ? 'Yukarı/aşağı kaydırarak akademisyen ve doktora öğrencilerimizin en önemli cevaplarını izle; ilgini çeken röportajın tamamına tek tıkla geç.'
              : 'Swipe up or down to watch bite-sized answers from AGÜ faculty and PhD researchers, then jump straight into any full interview.'}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[#0F1E36]">
            {activeIndex + 1} / {reels.length}
          </span>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-[#0F1E36] transition-colors hover:bg-slate-50"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5 text-[#9E121A]" /> : <Volume2 className="h-3.5 w-3.5 text-[#33A474]" />}
            <span>{muted ? (lang === 'tr' ? 'Sesi Aç' : 'Unmute') : lang === 'tr' ? 'Ses Açık' : 'Sound On'}</span>
          </button>
        </div>
      </div>

      {/* Main Split: Vertical Swipeable Reels Stage + Desktop Clip Queue */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Swipeable Reels Phone Stage */}
        <div className="relative flex justify-center lg:col-span-7">
          <div className="relative flex items-center gap-4">
            <div
              ref={containerRef}
              className="no-scrollbar h-[74vh] max-h-[730px] min-h-[540px] w-[min(92vw,410px)] snap-y snap-mandatory overflow-y-scroll rounded-[28px] bg-[#0B1528] shadow-2xl ring-1 ring-slate-900/15"
            >
              {reels.map((reel, idx) => {
                const isPaused = Boolean(pausedMap[reel.id]);
                return (
                  <div
                    key={reel.id}
                    data-index={idx}
                    ref={(el) => {
                      itemRefs.current[reel.id] = el;
                    }}
                    className="relative flex h-full w-full snap-start snap-always items-center justify-center overflow-hidden bg-[#0B1528]"
                  >
                    {/* Video Element */}
                    <video
                      ref={(el) => {
                        videoRefs.current[reel.id] = el;
                      }}
                      src={reel.videoUrl}
                      poster={reel.posterUrl}
                      playsInline
                      loop
                      muted={muted}
                      preload={Math.abs(idx - activeIndex) <= 1 ? 'auto' : 'metadata'}
                      onClick={() => togglePlay(reel.id)}
                      className={
                        reel.isVertical
                          ? 'h-full w-full cursor-pointer object-cover'
                          : 'w-full cursor-pointer object-contain'
                      }
                    />

                    {/* Top-right Controls (Sound & Duration) */}
                    <div className="pointer-events-auto absolute right-3.5 top-3.5 z-20 flex flex-col items-end gap-2">
                      <span className="rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-md">
                        {reel.duration}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMuted((m) => !m);
                        }}
                        aria-label={muted ? 'Unmute' : 'Mute'}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-black/75"
                      >
                        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePlay(reel.id);
                        }}
                        aria-label={isPaused ? 'Play' : 'Pause'}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-black/75"
                      >
                        {isPaused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4" />}
                      </button>
                    </div>

                    {/* Center Play Indicator when Paused */}
                    {isPaused && (
                      <button
                        type="button"
                        onClick={() => togglePlay(reel.id)}
                        className="absolute z-20 flex h-16 w-16 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-transform hover:scale-105"
                      >
                        <Play className="h-7 w-7 translate-x-0.5 fill-current" />
                      </button>
                    )}

                    {/* Bottom Info & Deep-Link Gradient Card */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-4 pb-5 pt-16 text-white">
                      <div className="pointer-events-auto">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-[#9E121A] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                            {reel.departmentCode}
                          </span>
                          <span className="truncate text-xs font-semibold text-white/90">
                            {reel.speakerName}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-sm font-bold leading-snug text-white sm:text-base">
                          {reel.question[lang]}
                        </h3>

                        <p className="mt-1 line-clamp-2 text-xs text-slate-200/85">
                          {reel.hook[lang]}
                        </p>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenFullInterview(reel.facultyId, reel.departmentId, reel.interviewId);
                          }}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0F1E36] shadow-md transition-all hover:bg-[#FFD43B]"
                        >
                          <span>
                            {lang === 'tr' ? 'Tam Röportajı İzle' : 'Watch Full Interview'}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Vertical Arrow Navigation (Desktop) */}
            <div className="hidden flex-col gap-2.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous Reel"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] shadow-sm transition-all hover:border-[#9E121A] hover:text-[#9E121A] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex === reels.length - 1}
                aria-label="Next Reel"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] shadow-sm transition-all hover:border-[#9E121A] hover:text-[#9E121A] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowDown className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Reels Playlist Queue */}
        <aside className="rounded-2xl border border-slate-200/90 bg-white p-5 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display text-sm font-bold text-[#0F1E36]">
              {lang === 'tr' ? 'Kesit Listesi' : 'Highlight Clips'}
            </h3>
            <span className="text-[11px] font-semibold text-slate-400">
              {reels.length} {lang === 'tr' ? 'kesit' : 'clips'}
            </span>
          </div>

          <div className="mt-3 max-h-[610px] space-y-2 overflow-y-auto pr-1">
            {reels.map((reel, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                    isCurrent
                      ? 'border-[#9E121A] bg-[#9E121A]/[0.05] ring-1 ring-[#9E121A]/20'
                      : 'border-slate-100 bg-slate-50/60 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                      isCurrent ? 'bg-[#9E121A] text-white' : 'bg-white text-slate-500 ring-1 ring-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#1B365D]">
                        {reel.speakerName}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500">
                        {reel.duration}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs font-semibold text-[#0F1E36]">
                      {reel.question[lang]}
                    </p>
                    <span className="mt-1 inline-block text-[10px] font-medium text-slate-500">
                      {reel.departmentCode} · {reel.speakerRole[lang]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}
