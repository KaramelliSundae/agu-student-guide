import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Info,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Lang } from '../types';
import { DEPARTMENTS, FACULTIES, INTERVIEWS } from '../data/aguData';
import {
  calculateRiasecResult,
  RIASEC_DIMENSIONS,
  RIASEC_META,
  RIASEC_ORDER,
  RIASEC_QUESTIONS,
  RiasecCode,
  RiasecScoreEntry,
} from '../data/riasecQuiz';

interface PersonalityQuizProps {
  lang: Lang;
  onSelectDepartment: (facultyId: string, departmentId: string) => void;
}

/** Clean geometric SVG radar chart for the 6 RIASEC dimensions */
function RiasecHexagonChart({
  scores,
  lang,
  accent,
}: {
  scores: RiasecScoreEntry[];
  lang: Lang;
  accent: string;
}) {
  const cx = 140;
  const cy = 140;
  const maxR = 92;

  const getPoint = (idx: number, ratio: number) => {
    const angle = (Math.PI / 3) * idx - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const rings = [0.25, 0.5, 0.75, 1];
  const scoreMap = Object.fromEntries(scores.map((s) => [s.code, s.pct])) as Record<
    RiasecCode,
    number
  >;
  const dataPoints = RIASEC_ORDER.map((code, i) => {
    const r = Math.max(0.14, (scoreMap[code] ?? 0) / 100);
    return getPoint(i, r);
  });
  const polygonStr = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 280 280" className="mx-auto h-60 w-60 select-none">
      {rings.map((ring) => {
        const pts = RIASEC_ORDER.map((_, i) => {
          const p = getPoint(i, ring);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        }).join(' ');
        return (
          <polygon
            key={ring}
            points={pts}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={ring === 1 ? 1.4 : 1}
            strokeDasharray={ring === 1 ? undefined : '3 3'}
          />
        );
      })}

      {RIASEC_ORDER.map((code, i) => {
        const p = getPoint(i, 1);
        return (
          <line key={code} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#E2E8F0" strokeWidth={1} />
        );
      })}

      <polygon
        points={polygonStr}
        fill={accent}
        fillOpacity={0.2}
        stroke={accent}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />

      {RIASEC_ORDER.map((code, i) => {
        const dp = dataPoints[i];
        const lp = getPoint(i, 1.24);
        const dim = RIASEC_DIMENSIONS[code];
        return (
          <g key={code}>
            <circle cx={dp.x} cy={dp.y} r={5} fill={dim.accent} stroke="#FFFFFF" strokeWidth={2} />
            <text
              x={lp.x}
              y={lp.y - 4}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-[#0F1E36] text-[11px] font-extrabold"
            >
              {code} · {dim.name[lang]}
            </text>
            <text
              x={lp.x}
              y={lp.y + 10}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-500 text-[10px] font-bold"
            >
              %{scoreMap[code]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const SCALE_OPTIONS = [
  {
    value: 1,
    sizeClass: 'h-12 w-12 sm:h-14 sm:w-14',
    borderColor: '#88619A',
    fillColor: '#88619A',
    hoverBg: 'hover:bg-[#88619A]/12',
  },
  {
    value: 2,
    sizeClass: 'h-10 w-10 sm:h-11 sm:w-11',
    borderColor: '#88619A',
    fillColor: '#88619A',
    hoverBg: 'hover:bg-[#88619A]/12',
  },
  {
    value: 3,
    sizeClass: 'h-8 w-8 sm:h-9 sm:w-9',
    borderColor: '#94A3B8',
    fillColor: '#64748B',
    hoverBg: 'hover:bg-slate-200/70',
  },
  {
    value: 4,
    sizeClass: 'h-10 w-10 sm:h-11 sm:w-11',
    borderColor: '#33A474',
    fillColor: '#33A474',
    hoverBg: 'hover:bg-[#33A474]/12',
  },
  {
    value: 5,
    sizeClass: 'h-12 w-12 sm:h-14 sm:w-14',
    borderColor: '#33A474',
    fillColor: '#33A474',
    hoverBg: 'hover:bg-[#33A474]/12',
  },
];

export function PersonalityQuiz({ lang, onSelectDepartment }: PersonalityQuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const autoAdvanceTimer = useRef<number | null>(null);

  const totalQuestions = RIASEC_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);
  const currentQuestion = RIASEC_QUESTIONS[currentIdx];
  const isAllComplete = answeredCount === totalQuestions;

  const result = useMemo(
    () => (showResults ? calculateRiasecResult(answers) : null),
    [answers, showResults]
  );

  const clearAutoTimer = () => {
    if (autoAdvanceTimer.current !== null) {
      window.clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }
  };

  useEffect(() => () => clearAutoTimer(), []);

  const goNext = useCallback(() => {
    clearAutoTimer();
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((i) => i + 1);
    } else if (Object.keys(answers).length === totalQuestions) {
      setShowResults(true);
    }
  }, [answers, currentIdx, totalQuestions]);

  const goPrev = useCallback(() => {
    clearAutoTimer();
    if (currentIdx > 0) {
      setCurrentIdx((i) => i - 1);
    }
  }, [currentIdx]);

  const handleAnswer = useCallback(
    (questionId: number, value: number) => {
      clearAutoTimer();
      const nextAnswers = { ...answers, [questionId]: value };
      setAnswers(nextAnswers);

      autoAdvanceTimer.current = window.setTimeout(() => {
        if (currentIdx < totalQuestions - 1) {
          setCurrentIdx((i) => Math.min(totalQuestions - 1, i + 1));
        } else {
          const firstMissing = RIASEC_QUESTIONS.findIndex(
            (q) => nextAnswers[q.id] === undefined
          );
          if (firstMissing === -1) {
            setShowResults(true);
          } else {
            setCurrentIdx(firstMissing);
          }
        }
      }, 240);
    },
    [answers, currentIdx, totalQuestions]
  );

  // Desktop keyboard shortcuts: ONLY active when no modal is open and quiz is in viewport
  useEffect(() => {
    if (showResults) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (document.querySelector('[role="dialog"]')) return;
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 80 || rect.top > window.innerHeight * 0.85) return;
      }
      if (e.key >= '1' && e.key <= '5') {
        handleAnswer(currentQuestion.id, Number(e.key));
      } else if (e.key === 'ArrowRight') {
        if (answers[currentQuestion.id] !== undefined) goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [answers, currentQuestion.id, goNext, goPrev, handleAnswer, showResults]);

  const handleReset = () => {
    clearAutoTimer();
    setAnswers({});
    setCurrentIdx(0);
    setShowResults(false);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="personality-quiz-section"
      className="border-b border-slate-200/70 bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Unified Section Header (matches Hero, Reels & FacultyExplorer) */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9E121A]">
              <Compass className="h-3.5 w-3.5" />
              {RIASEC_META.eyebrow[lang]}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0F1E36] sm:text-3xl">
              {RIASEC_META.title[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {RIASEC_META.introText[lang]}
            </p>
          </div>

          {/* Compact 6-Archetype Character Strip */}
          <div className="flex shrink-0 items-center gap-2">
            {RIASEC_ORDER.map((code) => {
              const dim = RIASEC_DIMENSIONS[code];
              const isActive =
                result
                  ? result.top1.code === code || result.top2.code === code
                  : currentQuestion.dimension === code;
              return (
                <div
                  key={code}
                  title={`${code} · ${dim.name[lang]}`}
                  style={{
                    backgroundColor: dim.bgSoft,
                    borderColor: isActive ? dim.accent : dim.borderSoft,
                  }}
                  className={`h-12 w-12 overflow-hidden rounded-xl border p-0.5 transition-all duration-300 ${
                    isActive ? 'scale-105 shadow-xs ring-2 ring-black/5' : 'opacity-70'
                  }`}
                >
                  <img
                    src={dim.image}
                    alt={dim.name[lang]}
                    className="h-full w-full rounded-lg object-cover"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Unified Card Frame */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
          {/* Slim Live Progress Bar + Clickable Question Segments */}
          {!showResults && (
            <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-4 sm:px-8">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#9E121A]" />
                  {lang === 'tr'
                    ? `Soru ${currentIdx + 1} / ${totalQuestions}`
                    : `Question ${currentIdx + 1} of ${totalQuestions}`}
                </span>
                <span className="font-mono text-[#1B365D]">
                  {answeredCount}/{totalQuestions} (%{progressPct})
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-1.5">
                {RIASEC_QUESTIONS.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined;
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        clearAutoTimer();
                        setCurrentIdx(idx);
                      }}
                      title={`${lang === 'tr' ? 'Soru' : 'Q'} ${q.id}`}
                      className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? 'bg-[#9E121A] scale-y-125'
                          : isAnswered
                            ? 'bg-[#33A474]'
                            : 'bg-slate-200 hover:bg-slate-300'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          )}

        {/* HORIZONTAL SLIDING CARD DECK */}
        {!showResults ? (
          <div className="relative px-4 py-6 sm:px-8 sm:py-8">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translate3d(-${currentIdx * 100}%, 0, 0)` }}
              >
                {RIASEC_QUESTIONS.map((q, idx) => {
                  const selected = answers[q.id];
                  const dim = RIASEC_DIMENSIONS[q.dimension];
                  return (
                    <div key={q.id} className="w-full shrink-0 px-1">
                      <div
                        style={{ borderColor: dim.borderSoft }}
                        className="grid items-center gap-6 overflow-hidden rounded-3xl border bg-white shadow-xs md:grid-cols-12"
                      >
                        {/* Left Visual Art Column (Desktop 16Personalities Card Vibe) */}
                        <div
                          style={{ backgroundColor: dim.bgSoft }}
                          className="flex flex-col items-center justify-center p-6 text-center md:col-span-4 md:min-h-[340px]"
                        >
                          <div className="relative h-36 w-36 overflow-hidden rounded-3xl bg-white p-2 shadow-md ring-1 ring-black/5 sm:h-44 sm:w-44">
                            <img
                              src={dim.image}
                              alt=""
                              aria-hidden="true"
                              className="h-full w-full rounded-2xl object-contain"
                            />
                            <span
                              style={{ backgroundColor: dim.accent }}
                              className="absolute right-2.5 top-2.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white shadow-xs"
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                          <p className="mt-4 max-w-[200px] text-[11px] font-medium leading-relaxed text-slate-600">
                            {lang === 'tr'
                              ? 'Bir seçenek işaretlediğinde sonraki karta otomatik geçilir.'
                              : 'Selecting an option automatically slides to the next card.'}
                          </p>
                        </div>

                        {/* Right Interactive Statement & 16Personalities Circle Scale */}
                        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8 md:min-h-[340px]">
                          <div>
                            <div className="flex items-center justify-between text-xs">
                              <span
                                style={{ backgroundColor: dim.bgSoft, color: dim.accent }}
                                className="rounded-full px-3 py-1 font-bold"
                              >
                                {lang === 'tr'
                                  ? `İfade ${q.id} / ${totalQuestions}`
                                  : `Statement ${q.id} of ${totalQuestions}`}
                              </span>
                              <span className="hidden font-mono text-[11px] text-slate-400 md:inline">
                                {lang === 'tr' ? 'Klavye: 1–5 veya ← →' : 'Keys: 1–5 or ← →'}
                              </span>
                            </div>

                            <h3 className="mt-5 font-display text-lg font-extrabold leading-snug text-[#0F1E36] sm:text-2xl">
                              {q.text[lang]}
                            </h3>
                          </div>

                          {/* 16Personalities Graduated 5-Circle Scale */}
                          <div className="mt-8">
                            <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
                              <span className="order-2 text-center text-xs font-bold uppercase tracking-wide text-[#88619A] sm:order-1 sm:text-right">
                                {RIASEC_META.scaleLabels[1][lang]}
                              </span>

                              <div
                                className="order-1 flex items-center justify-center gap-3 sm:order-2 sm:gap-4"
                                role="radiogroup"
                                aria-label={q.text[lang]}
                              >
                                {SCALE_OPTIONS.map((opt) => {
                                  const isChecked = selected === opt.value;
                                  return (
                                    <button
                                      key={opt.value}
                                      type="button"
                                      role="radio"
                                      aria-checked={isChecked}
                                      title={`${opt.value} — ${RIASEC_META.scaleLabels[opt.value][lang]}`}
                                      onClick={() => handleAnswer(q.id, opt.value)}
                                      style={{
                                        borderColor: opt.borderColor,
                                        backgroundColor: isChecked ? opt.fillColor : 'transparent',
                                      }}
                                      className={`flex items-center justify-center rounded-full border-[2.5px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${opt.sizeClass} ${opt.hoverBg} ${
                                        isChecked ? 'scale-110 shadow-md' : 'hover:scale-105'
                                      }`}
                                    >
                                      {isChecked && (
                                        <Check className="h-5 w-5 stroke-[3] text-white" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>

                              <span className="order-3 text-center text-xs font-bold uppercase tracking-wide text-[#33A474] sm:text-left">
                                {RIASEC_META.scaleLabels[5][lang]}
                              </span>
                            </div>

                            <div className="mt-3 flex h-5 justify-center">
                              {selected !== undefined ? (
                                <span className="rounded-full bg-slate-100 px-3 py-0.5 text-[11px] font-semibold text-slate-600">
                                  {selected}/5 · {RIASEC_META.scaleLabels[selected][lang]}
                                </span>
                              ) : (
                                <span className="text-[11px] text-slate-400">
                                  {lang === 'tr'
                                    ? 'Sana en yakın daireyi seç'
                                    : 'Pick the circle that fits you best'}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Horizontal Deck Navigation Bar */}
            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIdx === 0}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{lang === 'tr' ? 'Önceki Kart' : 'Prev Card'}</span>
              </button>

              {isAllComplete ? (
                <button
                  type="button"
                  onClick={() => setShowResults(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#88619A] to-[#33A474] px-7 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:brightness-105"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{lang === 'tr' ? 'Sonucumu Gör' : 'See My Matches'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={
                    currentIdx === totalQuestions - 1 ||
                    answers[currentQuestion.id] === undefined
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B365D] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#132847] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span>{lang === 'tr' ? 'Sonraki Kart' : 'Next Card'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* RESULTS VIEW */
          result && (
            <div className="px-5 py-8 sm:px-8 sm:py-9">
              {/* Primary Archetype Result Hero Card */}
              <div
                style={{
                  backgroundColor: RIASEC_DIMENSIONS[result.top1.code].bgSoft,
                  borderColor: RIASEC_DIMENSIONS[result.top1.code].borderSoft,
                }}
                className="overflow-hidden rounded-3xl border p-6 sm:p-7"
              >
                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="flex justify-center md:col-span-4">
                    <div className="relative flex h-48 w-48 items-center justify-center rounded-3xl bg-white p-3 shadow-lg ring-1 ring-black/5 sm:h-56 sm:w-56">
                      <img
                        src={RIASEC_DIMENSIONS[result.top1.code].image}
                        alt={RIASEC_DIMENSIONS[result.top1.code].name[lang]}
                        className="h-full w-full object-contain"
                      />
                      <span
                        style={{ backgroundColor: RIASEC_DIMENSIONS[result.top1.code].accent }}
                        className="absolute -bottom-3 rounded-full px-4 py-1 font-display text-xs font-extrabold tracking-wider text-white shadow-md"
                      >
                        {lang === 'tr'
                          ? `PROFİL: ${result.profileCode}`
                          : `PROFILE: ${result.profileCode}`}
                      </span>
                    </div>
                  </div>

                  <div className="text-center md:col-span-8 md:text-left">
                    <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                      <span
                        style={{ backgroundColor: RIASEC_DIMENSIONS[result.top1.code].accent }}
                        className="rounded-full px-3 py-1 text-xs font-bold text-white"
                      >
                        1. {RIASEC_DIMENSIONS[result.top1.code].name[lang]} (%{result.top1.pct})
                      </span>
                      <span
                        style={{ backgroundColor: RIASEC_DIMENSIONS[result.top2.code].accent }}
                        className="rounded-full px-3 py-1 text-xs font-bold text-white"
                      >
                        2. {RIASEC_DIMENSIONS[result.top2.code].name[lang]} (%{result.top2.pct})
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-extrabold text-[#0F1E36] sm:text-3xl">
                      {RIASEC_DIMENSIONS[result.top1.code].archetypeTitle[lang]} &{' '}
                      {RIASEC_DIMENSIONS[result.top2.code].archetypeTitle[lang]}
                    </h3>

                    {result.isBalancedTie && (
                      <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white/80 px-3 py-1 text-xs font-semibold text-[#1B365D]">
                        <Sparkles className="h-3.5 w-3.5 text-[#D4941F]" />
                        {lang === 'tr'
                          ? `İlgi alanların ${result.tiedCodes.join(' ve ')} boyutlarında dengeli dağılıyor!`
                          : `Your interests are balanced across ${result.tiedCodes.join(' & ')} dimensions!`}
                      </div>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                      {RIASEC_DIMENSIONS[result.top1.code].summary[lang]}{' '}
                      {RIASEC_DIMENSIONS[result.top2.code].summary[lang]}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                      <div className="flex items-center gap-2.5 rounded-2xl bg-white/85 px-3.5 py-2 shadow-2xs ring-1 ring-black/5">
                        <img
                          src={RIASEC_DIMENSIONS[result.top2.code].image}
                          alt={RIASEC_DIMENSIONS[result.top2.code].name[lang]}
                          className="h-10 w-10 rounded-lg object-contain"
                        />
                        <div className="text-left">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            {lang === 'tr' ? 'İkincil Güçlü Yön' : 'Secondary Archetype'}
                          </div>
                          <div className="text-xs font-bold text-[#0F1E36]">
                            {RIASEC_DIMENSIONS[result.top2.code].name[lang]} ·{' '}
                            {RIASEC_DIMENSIONS[result.top2.code].archetypeTitle[lang]}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>{lang === 'tr' ? 'Testi Tekrar Çöz' : 'Retake Quiz'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts Grid */}
              <div className="mt-7 grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 lg:col-span-7">
                  <h4 className="font-display text-base font-bold text-[#0F1E36]">
                    {lang === 'tr' ? 'RIASEC İlgi Profili Dağılımın' : 'Your RIASEC Interest Breakdown'}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    {lang === 'tr'
                      ? 'Her boyut kendi soru ortalamasına göre %0–100 ölçeğinde normalize edilmiştir.'
                      : 'Each dimension is normalized to 0–100% from its question average.'}
                  </p>

                  <div className="mt-5 space-y-3.5">
                    {[...result.scores]
                      .sort((a, b) => b.pct - a.pct)
                      .map((entry) => {
                        const dim = RIASEC_DIMENSIONS[entry.code];
                        return (
                          <div key={entry.code}>
                            <div className="flex items-center justify-between text-xs font-bold">
                              <span className="flex items-center gap-2 text-[#0F1E36]">
                                <span
                                  style={{ backgroundColor: dim.accent }}
                                  className="inline-flex h-5 w-5 items-center justify-center rounded-md text-[11px] font-extrabold text-white"
                                >
                                  {entry.code}
                                </span>
                                <span>{dim.name[lang]}</span>
                                <span className="font-normal text-slate-400">
                                  ({dim.archetypeTitle[lang]})
                                </span>
                              </span>
                              <span style={{ color: dim.accent }} className="font-mono">
                                %{entry.pct} · {entry.avg}/5
                              </span>
                            </div>
                            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                              <div
                                style={{
                                  width: `${Math.max(5, entry.pct)}%`,
                                  backgroundColor: dim.accent,
                                }}
                                className="h-full rounded-full transition-all duration-700 ease-out"
                              />
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 lg:col-span-5">
                  <h4 className="font-display text-sm font-bold text-[#0F1E36]">
                    {lang === 'tr' ? 'RIASEC Altıgen Haritan' : 'Your RIASEC Hexagon Map'}
                  </h4>
                  <RiasecHexagonChart
                    scores={result.scores}
                    lang={lang}
                    accent={RIASEC_DIMENSIONS[result.top1.code].accent}
                  />
                </div>
              </div>

              {/* Recommended AGÜ Departments */}
              <div className="mt-7">
                <h4 className="font-display text-lg font-extrabold text-[#0F1E36]">
                  {lang === 'tr'
                    ? 'Sana En Uyumlu AGÜ Bölümleri ve Röportajları'
                    : 'Top Matching AGÜ Departments & Interviews'}
                </h4>
                <p className="mt-0.5 text-xs text-slate-500">
                  {lang === 'tr'
                    ? 'İlgini çeken bölüme tıklayarak doğrudan röportaj ve soru-cevap alanına geçebilirsin.'
                    : 'Click any department to jump directly to its interviews and Q&A.'}
                </p>

                <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {result.recommendedDepartments.map((rec, idx) => {
                    const dept = DEPARTMENTS.find((d) => d.id === rec.departmentId);
                    if (!dept) return null;
                    const faculty = FACULTIES.find((f) => f.id === dept.facultyId);
                    const interviewCount = INTERVIEWS.filter(
                      (i) => i.departmentId === dept.id
                    ).length;
                    const primaryAccent = RIASEC_DIMENSIONS[rec.matchedCodes[0]].accent;

                    return (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => onSelectDepartment(dept.facultyId, dept.id)}
                        className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#9E121A]/50 hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              style={{ backgroundColor: primaryAccent }}
                              className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-white"
                            >
                              {idx === 0
                                ? lang === 'tr'
                                  ? `★ %${rec.matchPct} En Yüksek Uyum`
                                  : `★ ${rec.matchPct}% Top Match`
                                : `%${rec.matchPct} ${lang === 'tr' ? 'Uyum' : 'Match'}`}
                            </span>
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                              {dept.code}
                            </span>
                          </div>

                          <h5 className="mt-3 font-display text-base font-bold text-[#0F1E36] group-hover:text-[#9E121A]">
                            {dept.name[lang]}
                          </h5>
                          {faculty && (
                            <div className="mt-0.5 text-[11px] font-medium text-slate-400">
                              {faculty.name[lang]}
                            </div>
                          )}
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                            {dept.tagline[lang]}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                          <div className="flex gap-1">
                            {rec.matchedCodes.map((c) => (
                              <span
                                key={c}
                                style={{
                                  backgroundColor: RIASEC_DIMENSIONS[c].bgSoft,
                                  color: RIASEC_DIMENSIONS[c].accent,
                                }}
                                className="rounded-md px-2 py-0.5 text-[10px] font-bold"
                              >
                                {RIASEC_DIMENSIONS[c].name[lang]}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#9E121A]">
                            <Play className="h-3 w-3 fill-current" />
                            {interviewCount} {lang === 'tr' ? 'Röportajı İzle' : 'Watch'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 px-5 py-4 text-xs leading-relaxed text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1B365D]" />
                <p>
                  <strong className="font-semibold text-[#0F1E36]">
                    {lang === 'tr' ? 'Bilgilendirme: ' : 'Note: '}
                  </strong>
                  {RIASEC_META.resultDisclaimerText[lang]}
                </p>
              </div>
            </div>
          )
        )}
        </div>
      </div>
    </section>
  );
}
