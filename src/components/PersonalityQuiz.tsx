import { useMemo, useRef, useState } from 'react';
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

const QUESTIONS_PER_PAGE = 5;
const TOTAL_PAGES = Math.ceil(RIASEC_QUESTIONS.length / QUESTIONS_PER_PAGE);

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
  const scoreMap = Object.fromEntries(scores.map((s) => [s.code, s.pct])) as Record<RiasecCode, number>;
  const dataPoints = RIASEC_ORDER.map((code, i) => {
    const r = Math.max(0.14, (scoreMap[code] ?? 0) / 100);
    return getPoint(i, r);
  });
  const polygonStr = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 280 280" className="mx-auto h-64 w-64 select-none">
      {/* Concentric hexagons */}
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

      {/* Spokes */}
      {RIASEC_ORDER.map((code, i) => {
        const p = getPoint(i, 1);
        return (
          <line
            key={code}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="#E2E8F0"
            strokeWidth={1}
          />
        );
      })}

      {/* User RIASEC polygon */}
      <polygon
        points={polygonStr}
        fill={accent}
        fillOpacity={0.2}
        stroke={accent}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />

      {/* Vertex dots & labels */}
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

export function PersonalityQuiz({ lang, onSelectDepartment }: PersonalityQuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [page, setPage] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = RIASEC_QUESTIONS.length;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const pageQuestions = useMemo(
    () => RIASEC_QUESTIONS.slice(page * QUESTIONS_PER_PAGE, (page + 1) * QUESTIONS_PER_PAGE),
    [page]
  );

  const isCurrentPageComplete = pageQuestions.every((q) => answers[q.id] !== undefined);
  const isAllComplete = answeredCount === totalQuestions;

  const result = useMemo(
    () => (showResults ? calculateRiasecResult(answers) : null),
    [answers, showResults]
  );

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const scrollToTopOfQuiz = () => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNextPage = () => {
    if (page < TOTAL_PAGES - 1) {
      setPage((p) => p + 1);
      scrollToTopOfQuiz();
    } else if (isAllComplete) {
      setShowResults(true);
      scrollToTopOfQuiz();
    }
  };

  const handlePrevPage = () => {
    if (page > 0) {
      setPage((p) => p - 1);
      scrollToTopOfQuiz();
    }
  };

  const handleReset = () => {
    setAnswers({});
    setPage(0);
    setShowResults(false);
    scrollToTopOfQuiz();
  };

  // 16Personalities iconic graduated circle button styles (1=Purple Disagree -> 3=Neutral -> 5=Green Agree)
  const scaleOptions = [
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

  return (
    <section
      ref={sectionRef}
      id="personality-quiz-section"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* 16Personalities-Inspired Header & 6 Archetype Character Strip */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
        <div className="bg-gradient-to-br from-[#F4EFF7] via-[#FFFFFF] to-[#ECF7F1] px-6 pb-8 pt-8 sm:px-10 sm:pt-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#88619A]/25 bg-white/90 px-3.5 py-1 text-xs font-bold text-[#6E4980] shadow-2xs">
              <Compass className="h-3.5 w-3.5 text-[#33A474]" />
              {RIASEC_META.eyebrow[lang]}
            </span>

            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#0F1E36] sm:text-4xl">
              {RIASEC_META.title[lang]}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {RIASEC_META.introText[lang]}
            </p>
          </div>

          {/* 6 RIASEC Character Archetype Cards (16Personalities-style visual showcase) */}
          <div className="mt-8 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3">
            {RIASEC_ORDER.map((code) => {
              const dim = RIASEC_DIMENSIONS[code];
              const isHighlighted =
                result && (result.top1.code === code || result.top2.code === code);
              return (
                <div
                  key={code}
                  style={{
                    backgroundColor: dim.bgSoft,
                    borderColor: isHighlighted ? dim.accent : dim.borderSoft,
                  }}
                  className={`group flex flex-col items-center rounded-2xl border p-2.5 text-center transition-all duration-300 ${
                    isHighlighted ? 'scale-[1.03] shadow-md ring-2 ring-offset-1' : 'hover:-translate-y-0.5'
                  }`}
                >
                  <div className="h-16 w-16 overflow-hidden rounded-xl bg-white/70 p-1 sm:h-20 sm:w-20">
                    <img
                      src={dim.image}
                      alt={dim.name[lang]}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <span
                    style={{ color: dim.accent }}
                    className="mt-2 font-display text-xs font-extrabold tracking-tight"
                  >
                    {code} · {dim.name[lang]}
                  </span>
                  <span className="mt-0.5 line-clamp-1 text-[10px] font-medium text-slate-500">
                    {dim.archetypeTitle[lang]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sticky-feel Progress Bar */}
        {!showResults && (
          <div className="border-y border-slate-100 bg-slate-50/80 px-6 py-4 sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#88619A]" />
                {lang === 'tr'
                  ? `Adım ${page + 1} / ${TOTAL_PAGES} · ${answeredCount}/${totalQuestions} soru yanıtlandı`
                  : `Step ${page + 1} of ${TOTAL_PAGES} · ${answeredCount}/${totalQuestions} answered`}
              </span>
              <span className="font-mono text-[#33A474]">%{progressPct}</span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#88619A] via-[#4298B4] to-[#33A474] transition-all duration-500 ease-out"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>
            <p className="mt-2.5 text-center text-xs text-slate-500">
              {RIASEC_META.howToHint[lang]}
            </p>
          </div>
        )}

        {/* QUESTIONS VIEW */}
        {!showResults ? (
          <div className="px-4 py-6 sm:px-10 sm:py-8">
            <div className="divide-y divide-slate-100">
              {pageQuestions.map((q) => {
                const selected = answers[q.id];
                const dim = RIASEC_DIMENSIONS[q.dimension];
                return (
                  <div
                    key={q.id}
                    className={`py-7 transition-opacity duration-200 ${
                      selected !== undefined ? 'opacity-100' : 'opacity-100'
                    }`}
                  >
                    <div className="mx-auto max-w-2xl text-center">
                      <span
                        style={{ backgroundColor: dim.bgSoft, color: dim.accent }}
                        className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      >
                        {lang === 'tr' ? `Soru ${q.id}` : `Question ${q.id}`}
                      </span>
                      <p className="mt-2.5 font-display text-base font-bold leading-snug text-[#0F1E36] sm:text-lg">
                        {q.text[lang]}
                      </p>
                    </div>

                    {/* 16Personalities 5-Circle Graduated Likert Scale */}
                    <div className="mx-auto mt-6 flex max-w-xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
                      <span className="order-2 text-xs font-bold uppercase tracking-wide text-[#88619A] sm:order-1 sm:w-28 sm:text-right">
                        {RIASEC_META.scaleLabels[1][lang]}
                      </span>

                      <div
                        className="order-1 flex items-center justify-center gap-3 sm:order-2 sm:gap-4"
                        role="radiogroup"
                        aria-label={q.text[lang]}
                      >
                        {scaleOptions.map((opt) => {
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
                                isChecked ? 'scale-105 shadow-md' : 'hover:scale-105'
                              }`}
                            >
                              {isChecked && <Check className="h-5 w-5 stroke-[3] text-white" />}
                            </button>
                          );
                        })}
                      </div>

                      <span className="order-3 text-xs font-bold uppercase tracking-wide text-[#33A474] sm:w-28 sm:text-left">
                        {RIASEC_META.scaleLabels[5][lang]}
                      </span>
                    </div>

                    {/* Selected label feedback pill */}
                    <div className="mt-3 flex h-5 justify-center">
                      {selected !== undefined && (
                        <span className="text-[11px] font-semibold text-slate-500">
                          {selected}/5 · {RIASEC_META.scaleLabels[selected][lang]}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
              <button
                type="button"
                onClick={handlePrevPage}
                disabled={page === 0}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{lang === 'tr' ? 'Önceki' : 'Previous'}</span>
              </button>

              {!isCurrentPageComplete && (
                <span className="text-xs font-medium text-slate-400">
                  {lang === 'tr'
                    ? 'Devam etmek için bu sayfadaki soruları yanıtla'
                    : 'Answer all statements on this page to continue'}
                </span>
              )}

              <button
                type="button"
                onClick={handleNextPage}
                disabled={!isCurrentPageComplete}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#88619A] to-[#33A474] px-7 py-3 text-sm font-bold text-white shadow-md transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>
                  {page < TOTAL_PAGES - 1
                    ? lang === 'tr'
                      ? 'Sonraki Adım'
                      : 'Next Step'
                    : lang === 'tr'
                      ? 'Sonucumu Gör'
                      : 'See My Matches'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          /* RESULTS VIEW */
          result && (
            <div className="px-5 py-8 sm:px-10 sm:py-10">
              {/* Primary Archetype Result Hero Card */}
              <div
                style={{
                  backgroundColor: RIASEC_DIMENSIONS[result.top1.code].bgSoft,
                  borderColor: RIASEC_DIMENSIONS[result.top1.code].borderSoft,
                }}
                className="overflow-hidden rounded-3xl border p-6 sm:p-8"
              >
                <div className="grid items-center gap-6 md:grid-cols-12">
                  {/* Character Illustration */}
                  <div className="flex justify-center md:col-span-4">
                    <div className="relative flex h-52 w-52 items-center justify-center rounded-3xl bg-white p-3 shadow-lg ring-1 ring-black/5 sm:h-60 sm:w-60">
                      <img
                        src={RIASEC_DIMENSIONS[result.top1.code].image}
                        alt={RIASEC_DIMENSIONS[result.top1.code].name[lang]}
                        className="h-full w-full object-contain"
                      />
                      <span
                        style={{ backgroundColor: RIASEC_DIMENSIONS[result.top1.code].accent }}
                        className="absolute -bottom-3 rounded-full px-4 py-1 font-display text-xs font-extrabold tracking-wider text-white shadow-md"
                      >
                        {lang === 'tr' ? `PROFİL: ${result.profileCode}` : `PROFILE: ${result.profileCode}`}
                      </span>
                    </div>
                  </div>

                  {/* Result Summary Copy */}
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

              {/* Charts Grid: 6 Trait Bars + RIASEC Hexagon Chart */}
              <div className="mt-8 grid gap-6 lg:grid-cols-12">
                {/* 16Personalities-style Horizontal Trait Bars */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 lg:col-span-7">
                  <h4 className="font-display text-base font-bold text-[#0F1E36]">
                    {lang === 'tr' ? 'RIASEC İlgi Profili Dağılımın' : 'Your RIASEC Interest Breakdown'}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    {lang === 'tr'
                      ? 'Her boyut kendi soru ortalamasına göre %0–100 ölçeğinde normalize edilmiştir.'
                      : 'Each dimension is normalized to 0–100% from its question average.'}
                  </p>

                  <div className="mt-5 space-y-4">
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
                            <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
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

                {/* Hexagon Radar Visual */}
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

              {/* Recommended AGÜ Departments & Interviews */}
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <div>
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
                  </div>
                </div>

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
                            {interviewCount}{' '}
                            {lang === 'tr' ? 'Röportajı İzle' : 'Watch'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ethical Disclaimer Box */}
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 px-5 py-4 text-xs leading-relaxed text-slate-600">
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
    </section>
  );
}
