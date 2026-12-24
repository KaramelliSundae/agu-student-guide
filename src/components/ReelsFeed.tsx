import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Film,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  X,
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
  compactHome?: boolean;
  onViewAllReels?: () => void;
}

function fmtSec(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ReelsFeed({
  lang,
  reels,
  onOpenFullInterview,
  compactHome = false,
  onViewAllReels,
}: ReelsFeedProps) {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [muted, setMuted] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('ALL');

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const stageRef = useRef<HTMLDivElement | null>(null);
  const wheelLockUntil = useRef<number>(0);
  const lastWheelTime = useRef<number>(0);
  const wheelAccum = useRef<number>(0);
  const touchStartY = useRef<number | null>(null);

  const deptCodes = ['ALL', ...Array.from(new Set(reels.map((r) => r.departmentCode)))];
  const filteredReels =
    selectedDeptFilter === 'ALL'
      ? reels
      : reels.filter((r) => r.departmentCode === selectedDeptFilter);
  const visibleShelfReels = compactHome ? filteredReels.slice(0, 6) : filteredReels;

  const openReelAt = (reelId: string) => {
    const idx = reels.findIndex((r) => r.id === reelId);
    setActiveIndex(idx >= 0 ? idx : 0);
    setIsPaused(false);
    setCurrentTime(0);
    setDuration(0);
    setIsModalOpen(true);
  };

  const closeModal = useCallback(() => {
    Object.values(videoRefs.current).forEach((v) => {
      if (v) {
        v.pause();
      }
    });
    setIsModalOpen(false);
  }, []);

  const goToIndex = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(reels.length - 1, nextIdx));
      setActiveIndex((prev) => {
        if (prev === clamped) return prev;
        setIsPaused(false);
        setCurrentTime(0);
        setDuration(0);
        return clamped;
      });
    },
    [reels.length]
  );

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen]);

  // Separate effect 1: Switch active video cleanly ONLY when modal opens or activeIndex changes
  useEffect(() => {
    if (!isModalOpen) return;
    reels.forEach((r, idx) => {
      const vid = videoRefs.current[r.id];
      if (!vid) return;
      if (idx === activeIndex) {
        vid.muted = muted;
        vid.currentTime = 0;
        setCurrentTime(0);
        setDuration(Number.isFinite(vid.duration) ? vid.duration : 0);
        vid.play().catch(() => {
          vid.muted = true;
          setMuted(true);
          vid.play().catch(() => {});
        });
      } else {
        vid.pause();
        if (vid.currentTime !== 0) vid.currentTime = 0;
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, isModalOpen, reels]);

  // Separate effect 2: Sync muted state without restarting or resetting playback
  useEffect(() => {
    if (!isModalOpen) return;
    const activeId = reels[activeIndex]?.id;
    const vid = activeId ? videoRefs.current[activeId] : null;
    if (vid) vid.muted = muted;
  }, [activeIndex, isModalOpen, muted, reels]);

  // Separate effect 3: Sync pause/play without resetting currentTime
  useEffect(() => {
    if (!isModalOpen) return;
    const activeId = reels[activeIndex]?.id;
    const vid = activeId ? videoRefs.current[activeId] : null;
    if (!vid) return;
    if (isPaused) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [activeIndex, isModalOpen, isPaused, reels]);

  // Keyboard shortcuts inside fullscreen Shorts viewer
  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        goToIndex(activeIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        goToIndex(activeIndex - 1);
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((p) => !p);
      } else if (e.key.toLowerCase() === 'm') {
        setMuted((m) => !m);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const vid = videoRefs.current[reels[activeIndex]?.id];
        if (vid) {
          const next = Math.min(vid.duration || 0, vid.currentTime + 5);
          vid.currentTime = next;
          setCurrentTime(next);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const vid = videoRefs.current[reels[activeIndex]?.id];
        if (vid) {
          const next = Math.max(0, vid.currentTime - 5);
          vid.currentTime = next;
          setCurrentTime(next);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeModal, goToIndex, isModalOpen, reels]);

  // Deterministic non-passive wheel listener: stops browser rubber-banding & advances EXACTLY 1 clip per gesture
  useEffect(() => {
    if (!isModalOpen) return;
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      const dt = now - lastWheelTime.current;
      lastWheelTime.current = now;

      if (now < wheelLockUntil.current) {
        wheelAccum.current = 0;
        return;
      }

      // Reset accumulator on pause between gestures
      if (dt > 140) {
        wheelAccum.current = 0;
      }

      wheelAccum.current += e.deltaY;
      // Ignore tiny decaying macOS trackpad inertia tails (|deltaY| < 14)
      if (Math.abs(wheelAccum.current) >= 40 && Math.abs(e.deltaY) >= 14) {
        const dir = wheelAccum.current > 0 ? 1 : -1;
        wheelAccum.current = 0;
        wheelLockUntil.current = now + 620;
        setActiveIndex((prev) => {
          const next = Math.max(0, Math.min(reels.length - 1, prev + dir));
          if (next !== prev) {
            setIsPaused(false);
            setCurrentTime(0);
            setDuration(0);
          }
          return next;
        });
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [isModalOpen, reels.length]);

  // Touch swipe handler for mobile vertical swiping
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    // Ignore touches starting on the range scrubber
    if ((e.target as HTMLElement).tagName === 'INPUT') {
      touchStartY.current = null;
      return;
    }
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartY.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const delta = touchStartY.current - endY;
    touchStartY.current = null;
    if (Math.abs(delta) >= 48) {
      goToIndex(activeIndex + (delta > 0 ? 1 : -1));
    }
  };

  const handleSeek = (reelId: string, newTime: number) => {
    const vid = videoRefs.current[reelId];
    if (!vid) return;
    vid.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleSkip = (reelId: string, delta: number) => {
    const vid = videoRefs.current[reelId];
    if (!vid) return;
    const maxD = Number.isFinite(vid.duration) ? vid.duration : 0;
    const next = Math.max(0, Math.min(maxD, vid.currentTime + delta));
    vid.currentTime = next;
    setCurrentTime(next);
  };

  const activeReel = reels[activeIndex] || reels[0];

  return (
    <section id="reels-section" className="border-b border-slate-200/70 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Unified Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9E121A]">
              <Film className="h-3.5 w-3.5" />
              {lang === 'tr' ? 'AGÜ Reels · Kısa Soru-Cevap Kesitleri' : 'AGÜ Reels · Short Q&A Clips'}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0F1E36] sm:text-3xl">
              {lang === 'tr'
                ? 'AGÜ’yü 45 Saniyelik Kesitlerle Keşfet'
                : 'Explore AGÜ in 45-Second Shorts'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {lang === 'tr'
                ? 'Bir videoya tıkla — YouTube Shorts tarzı tam ekran dikey akışta kaydırarak izle, istediğin saniyeye atla.'
                : 'Click any clip to launch the fullscreen YouTube Shorts-style vertical feed with scrubbing.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!compactHome &&
              deptCodes.map((code) => {
                const active = selectedDeptFilter === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setSelectedDeptFilter(code)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'border-[#1B365D] bg-[#1B365D] text-white shadow-2xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F1E36]'
                    }`}
                  >
                    {code === 'ALL'
                      ? lang === 'tr'
                        ? `Tümü (${reels.length})`
                        : `All (${reels.length})`
                      : code}
                  </button>
                );
              })}

            {compactHome && onViewAllReels && (
              <button
                type="button"
                onClick={onViewAllReels}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F1E36] transition-all hover:border-[#9E121A] hover:text-[#9E121A]"
              >
                <span>
                  {lang === 'tr'
                    ? `Tüm ${reels.length} Kesiti Gör`
                    : `View All ${reels.length} Shorts`}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* YouTube Shorts-Style Clean Poster Card Grid */}
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {visibleShelfReels.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => openReelAt(reel.id)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#9E121A]/50 hover:shadow-lg"
            >
              <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#0F1E36]">
                {reel.posterUrl && (
                  <img
                    src={reel.posterUrl}
                    alt={reel.question[lang]}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      reel.isVertical ? 'object-cover object-top' : 'object-contain bg-[#0B1528]'
                    }`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25" />

                <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1">
                  <span className="rounded-md bg-[#9E121A] px-2 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
                    {reel.departmentCode}
                  </span>
                  <span className="rounded-md bg-black/65 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-xs">
                    {reel.duration}
                  </span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#9E121A] shadow-lg backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:bg-[#9E121A] group-hover:text-white">
                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                  </span>
                </div>

                <div className="absolute inset-x-2.5 bottom-2.5">
                  <div className="truncate text-[11px] font-bold text-white drop-shadow-xs">
                    {reel.speakerName}
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-3">
                <h3 className="line-clamp-3 font-display text-xs font-bold leading-snug text-[#0F1E36] group-hover:text-[#9E121A]">
                  {reel.question[lang]}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* FULLSCREEN YOUTUBE SHORTS-STYLE VERTICAL SLIDE PLAYER (ZERO SCROLL-SNAP BUGS) */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[70] flex bg-[#090D16]/96 text-white backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="AGÜ Reels Shorts Player"
        >
          {/* Top Bar */}
          <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-3.5 sm:px-6">
            <div className="pointer-events-auto flex items-center gap-2.5">
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition-colors hover:bg-white/25"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="hidden items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md sm:flex">
                <Film className="h-3.5 w-3.5 text-[#FFD43B]" />
                <span>AGÜ Reels</span>
                <span className="text-white/40">·</span>
                <span className="font-mono text-white/90">
                  {activeIndex + 1} / {reels.length}
                </span>
              </div>
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
              >
                {muted ? (
                  <VolumeX className="h-4 w-4 text-red-300" />
                ) : (
                  <Volume2 className="h-4 w-4 text-emerald-300" />
                )}
                <span className="hidden sm:inline">
                  {muted
                    ? lang === 'tr'
                      ? 'Sesi Aç'
                      : 'Unmute'
                    : lang === 'tr'
                      ? 'Ses Açık'
                      : 'Sound On'}
                </span>
              </button>
            </div>
          </div>

          <div className="flex h-full w-full">
            {/* Deterministic Vertical Sliding Viewport */}
            <div
              ref={stageRef}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative h-full flex-1 overflow-hidden select-none"
            >
              <div
                className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{ transform: `translate3d(0, -${activeIndex * 100}%, 0)` }}
              >
                {reels.map((reel, idx) => {
                  const isCurrent = idx === activeIndex;
                  const shouldRenderMedia = Math.abs(idx - activeIndex) <= 1;
                  const progressMax = isCurrent && duration > 0 ? duration : 46;
                  const progressVal = isCurrent ? Math.min(currentTime, progressMax) : 0;

                  return (
                    <div
                      key={reel.id}
                      className="flex h-full w-full items-center justify-center px-2 pb-4 pt-16 sm:px-6 sm:py-5"
                    >
                      <div className="relative flex h-full max-h-[860px] w-full max-w-[450px] flex-col overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/15">
                        {/* Full Uncropped Video Area */}
                        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
                          {shouldRenderMedia ? (
                            <video
                              ref={(el) => {
                                videoRefs.current[reel.id] = el;
                              }}
                              src={reel.videoUrl}
                              poster={reel.posterUrl}
                              playsInline
                              loop
                              muted={muted}
                              preload={isCurrent ? 'auto' : 'metadata'}
                              onClick={() => setIsPaused((p) => !p)}
                              onTimeUpdate={(e) => {
                                if (idx === activeIndex) {
                                  setCurrentTime(e.currentTarget.currentTime);
                                }
                              }}
                              onLoadedMetadata={(e) => {
                                if (idx === activeIndex) {
                                  setDuration(e.currentTarget.duration);
                                }
                              }}
                              className="h-full w-full cursor-pointer object-contain"
                            />
                          ) : (
                            reel.posterUrl && (
                              <img
                                src={reel.posterUrl}
                                alt={reel.question[lang]}
                                className="h-full w-full object-contain opacity-60"
                              />
                            )
                          )}

                          {isCurrent && isPaused && (
                            <button
                              type="button"
                              onClick={() => setIsPaused(false)}
                              className="absolute z-20 flex h-16 w-16 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition-transform hover:scale-105"
                            >
                              <Play className="h-7 w-7 translate-x-0.5 fill-current" />
                            </button>
                          )}
                        </div>

                        {/* Dedicated Bottom Scrubber & Controls Bar */}
                        <div className="shrink-0 border-t border-white/10 bg-[#0F172A] px-3.5 pb-3 pt-2.5">
                          <div className="flex items-center gap-2.5">
                            <span className="w-10 font-mono text-[11px] font-semibold text-slate-300">
                              {fmtSec(progressVal)}
                            </span>
                            <input
                              type="range"
                              min={0}
                              max={progressMax}
                              step={0.1}
                              value={progressVal}
                              onChange={(e) => handleSeek(reel.id, Number(e.target.value))}
                              aria-label="Seek video"
                              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/20 accent-[#E63946]"
                            />
                            <span className="w-10 text-right font-mono text-[11px] font-semibold text-slate-400">
                              {duration > 0 && isCurrent ? fmtSec(duration) : reel.duration}
                            </span>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setIsPaused((p) => !p)}
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                                title={isPaused ? 'Play' : 'Pause'}
                              >
                                {isPaused ? (
                                  <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" />
                                ) : (
                                  <Pause className="h-3.5 w-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSkip(reel.id, -5)}
                                className="flex h-8 items-center gap-0.5 rounded-full bg-white/10 px-2.5 text-[11px] font-bold text-slate-200 transition-colors hover:bg-white/20"
                                title="-5s"
                              >
                                <RotateCcw className="h-3 w-3" />
                                <span>5</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSkip(reel.id, 5)}
                                className="flex h-8 items-center gap-0.5 rounded-full bg-white/10 px-2.5 text-[11px] font-bold text-slate-200 transition-colors hover:bg-white/20"
                                title="+5s"
                              >
                                <span>5</span>
                                <RotateCw className="h-3 w-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                closeModal();
                                onOpenFullInterview(
                                  reel.facultyId,
                                  reel.departmentId,
                                  reel.interviewId
                                );
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#0F1E36] transition-colors hover:bg-[#FFD43B]"
                            >
                              <span>{lang === 'tr' ? 'Tam Röportaj' : 'Full Video'}</span>
                              <ExternalLink className="h-3 w-3" />
                            </button>
                          </div>

                          {/* Mobile-only compact title */}
                          <div className="mt-2 border-t border-white/10 pt-2 lg:hidden">
                            <p className="line-clamp-2 text-xs font-semibold text-white">
                              {reel.question[lang]}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Floating Up / Down YouTube Shorts Buttons (Fixed beside active card) */}
              <div className="pointer-events-auto absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 sm:flex">
                <button
                  type="button"
                  onClick={() => goToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous Short"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition-all hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-25"
                >
                  <ArrowUp className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goToIndex(activeIndex + 1)}
                  disabled={activeIndex === reels.length - 1}
                  aria-label="Next Short"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition-all hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-25"
                >
                  <ArrowDown className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Desktop Right Sidebar: Active Clip Info + Quick-Jump Shorts Queue */}
            <aside className="hidden h-full w-[380px] shrink-0 flex-col border-l border-white/10 bg-[#0D1322] p-6 pt-16 lg:flex">
              {activeReel && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#9E121A] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                      {activeReel.departmentCode}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {activeIndex + 1} / {reels.length}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold leading-snug text-white">
                    {activeReel.question[lang]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {activeReel.hook[lang]}
                  </p>
                  <div className="mt-3 border-t border-white/10 pt-3">
                    <div className="text-xs font-bold text-white">{activeReel.speakerName}</div>
                    <div className="text-[11px] text-slate-400">
                      {activeReel.speakerRole[lang]}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      closeModal();
                      onOpenFullInterview(
                        activeReel.facultyId,
                        activeReel.departmentId,
                        activeReel.interviewId
                      );
                    }}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-xs font-bold text-[#0F1E36] transition-colors hover:bg-[#FFD43B]"
                  >
                    <span>
                      {lang === 'tr'
                        ? 'Tam Röportajı ve Transkripti Aç'
                        : 'Open Full Interview & Transcript'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <div className="mt-5 flex min-h-0 flex-1 flex-col">
                <div className="mb-2.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <span>
                    {lang === 'tr' ? 'Tüm Kesitler (Tıkla & Atla)' : 'All Shorts (Click to Jump)'}
                  </span>
                  <span className="font-mono text-slate-500">↑ ↓ / Space</span>
                </div>
                <div className="no-scrollbar flex-1 space-y-1.5 overflow-y-auto pr-1">
                  {reels.map((r, i) => {
                    const current = i === activeIndex;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => goToIndex(i)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                          current
                            ? 'border-[#FFD43B]/60 bg-white/10'
                            : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.07]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                            current ? 'bg-[#FFD43B] text-[#0F1E36]' : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {i + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="line-clamp-2 text-xs font-semibold text-white">
                            {r.question[lang]}
                          </div>
                          <div className="mt-0.5 flex items-center justify-between text-[10px] text-slate-400">
                            <span className="truncate">{r.speakerName}</span>
                            <span className="font-mono">{r.duration}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}
    </section>
  );
}
