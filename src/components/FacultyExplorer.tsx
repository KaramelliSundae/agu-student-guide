import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Clock,
  CheckCircle2,
  BookOpen,
  Sparkles,
  ChevronRight,
  ChevronDown,
  FileText,
  Globe,
  Mic,
} from 'lucide-react';
import { Lang, User } from '../types';
import { DEPARTMENTS, FACULTIES, INTERVIEWS } from '../data/aguData';
import { VIDEO_CHAPTERS } from '../data/videoChapters';
import { getT } from '../data/translations';
import { DiscussionSection } from './DiscussionSection';

interface FacultyExplorerProps {
  lang: Lang;
  user: User | null;
  onRequireAuth: (mode: 'login' | 'register') => void;
  externalSelection?: {
    facultyId: string;
    departmentId: string;
    interviewId?: string;
    nonce: number;
  } | null;
}

function parseTimeToSeconds(timeStr: string): number {
  const parts = timeStr.split(':').map((n) => Number(n) || 0);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

export function FacultyExplorer({
  lang,
  user,
  onRequireAuth,
  externalSelection,
}: FacultyExplorerProps) {
  const t = getT(lang);
  const [selectedFacultyId, setSelectedFacultyId] = useState<string>(
    externalSelection?.facultyId || FACULTIES[0].id
  );

  const facultyDepartments = useMemo(
    () => DEPARTMENTS.filter((d) => d.facultyId === selectedFacultyId),
    [selectedFacultyId]
  );

  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string>(
    externalSelection?.departmentId || DEPARTMENTS[0].id
  );

  const deptInterviews = useMemo(
    () => INTERVIEWS.filter((i) => i.departmentId === selectedDepartmentId),
    [selectedDepartmentId]
  );

  const [selectedInterviewId, setSelectedInterviewId] = useState<string>(
    externalSelection?.interviewId ||
      INTERVIEWS.find((i) => i.departmentId === (externalSelection?.departmentId || DEPARTMENTS[0].id))?.id ||
      INTERVIEWS[0].id
  );
  const [activeChapterTime, setActiveChapterTime] = useState<string | null>(null);
  const [seekState, setSeekState] = useState<{ seconds: number; nonce: number } | null>(null);
  const [transcriptOpen, setTranscriptOpen] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!externalSelection) return;
    setSelectedFacultyId(externalSelection.facultyId);
    setSelectedDepartmentId(externalSelection.departmentId);
    if (externalSelection.interviewId) {
      setSelectedInterviewId(externalSelection.interviewId);
    } else {
      const firstInterview = INTERVIEWS.find(
        (i) => i.departmentId === externalSelection.departmentId
      );
      if (firstInterview) setSelectedInterviewId(firstInterview.id);
    }
    setActiveChapterTime(null);
    setSeekState(null);
    setTranscriptOpen(false);
  }, [externalSelection]);

  const activeFaculty =
    FACULTIES.find((f) => f.id === selectedFacultyId) || FACULTIES[0];
  const activeDepartment =
    DEPARTMENTS.find((d) => d.id === selectedDepartmentId) || facultyDepartments[0];
  const activeInterview =
    deptInterviews.find((i) => i.id === selectedInterviewId) || deptInterviews[0];
  const activeChapters = activeInterview
    ? (activeInterview.youtubeId ? VIDEO_CHAPTERS[activeInterview.youtubeId] : undefined) ||
      activeInterview.chapters
    : [];

  const resetSeek = () => {
    setActiveChapterTime(null);
    setSeekState(null);
    setTranscriptOpen(false);
  };

  const handleSelectFaculty = (facultyId: string) => {
    setSelectedFacultyId(facultyId);
    resetSeek();
    const firstDept = DEPARTMENTS.find((d) => d.facultyId === facultyId);
    if (firstDept) {
      setSelectedDepartmentId(firstDept.id);
      const firstInterview = INTERVIEWS.find((i) => i.departmentId === firstDept.id);
      if (firstInterview) setSelectedInterviewId(firstInterview.id);
    }
  };

  const handleSelectDepartment = (deptId: string) => {
    setSelectedDepartmentId(deptId);
    resetSeek();
    const firstInterview = INTERVIEWS.find((i) => i.departmentId === deptId);
    if (firstInterview) setSelectedInterviewId(firstInterview.id);
  };

  const handleSelectInterview = (interviewId: string) => {
    setSelectedInterviewId(interviewId);
    resetSeek();
  };

  const handleJumpToChapter = (time: string, exactSeconds?: number) => {
    const seconds = exactSeconds !== undefined ? exactSeconds : parseTimeToSeconds(time);
    setActiveChapterTime(time);
    if (activeInterview?.localVideoUrl && videoRef.current) {
      videoRef.current.currentTime = seconds;
      void videoRef.current.play();
    } else if (activeInterview?.localAudioUrl && audioRef.current) {
      audioRef.current.currentTime = seconds;
      void audioRef.current.play();
    } else {
      setSeekState((prev) => ({ seconds, nonce: (prev?.nonce || 0) + 1 }));
    }
  };

  return (
    <section id="faculties-section" className="bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#9E121A]">
          {t.explore.sectionEyebrow}
        </span>
        <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0F1E36] sm:text-3xl">
          {t.explore.sectionTitle}
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          {t.explore.sectionSubtitle}
        </p>
      </div>

      {/* Step 1: Faculty Selector Pills */}
      <div className="mt-7 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {FACULTIES.map((fac) => {
          const active = fac.id === selectedFacultyId;
          const deptCount = DEPARTMENTS.filter((d) => d.facultyId === fac.id).length;
          return (
            <button
              key={fac.id}
              onClick={() => handleSelectFaculty(fac.id)}
              className={`group flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ${
                active
                  ? 'border-[#1B365D] bg-[#1B365D] text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-[#0F1E36]'
              }`}
            >
              <span>{fac.shortName[lang]}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  active
                    ? 'bg-white/15 text-white'
                    : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200/70'
                }`}
              >
                {deptCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Faculty Intro & Step 2: Department Cards */}
      <div className="mt-5 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-1 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F1E36]">
              {activeFaculty.name[lang]}
            </h3>
            <p className="text-xs text-slate-500 sm:text-sm">
              {activeFaculty.description[lang]}
            </p>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {t.explore.departmentsLabel} ({facultyDepartments.length})
          </span>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {facultyDepartments.map((dept) => {
            const active = dept.id === activeDepartment.id;
            const interviewCount = INTERVIEWS.filter(
              (i) => i.departmentId === dept.id
            ).length;
            return (
              <button
                key={dept.id}
                onClick={() => handleSelectDepartment(dept.id)}
                className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-[#9E121A] bg-[#9E121A]/[0.03] ring-1 ring-[#9E121A]/20'
                    : 'border-slate-200/90 bg-slate-50/40 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        active
                          ? 'bg-[#9E121A] text-white'
                          : 'bg-slate-200/70 text-slate-600'
                      }`}
                    >
                      {dept.code}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <Play className="h-3 w-3 text-[#9E121A]" />
                      {interviewCount} {t.explore.interviewsCount}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-sm font-bold text-[#0F1E36]">
                    {dept.name[lang]}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {dept.tagline[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Professor Interview Studio + Live Q&A Underneath */}
      {activeInterview && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Main Column: Video + Details + Q&A */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              {/* Video / Audio Player */}
              {activeInterview.localVideoUrl ? (
                <div className="relative isolate z-0 flex w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#0B1528] via-[#0F1E36] to-[#0B1528] py-4 sm:py-5">
                  <video
                    ref={videoRef}
                    key={activeInterview.id}
                    src={activeInterview.localVideoUrl}
                    poster={activeInterview.posterUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className={
                      activeInterview.isVertical
                        ? 'max-h-[560px] aspect-[9/16] rounded-xl bg-black shadow-2xl ring-1 ring-white/10'
                        : 'aspect-video w-full max-w-full bg-black'
                    }
                  >
                    {activeInterview.captionsUrl && (
                      <track
                        kind="subtitles"
                        src={activeInterview.captionsUrl}
                        srcLang="tr"
                        label="Türkçe"
                      />
                    )}
                  </video>
                </div>
              ) : activeInterview.localAudioUrl ? (
                <div className="relative isolate z-0 overflow-hidden bg-gradient-to-br from-[#0B1528] via-[#1B365D] to-[#0F1E36] px-6 py-8 text-white sm:px-8 sm:py-10">
                  <img
                    src="./assets/agu-emblem-white.svg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 -right-6 h-44 w-44 opacity-[0.06]"
                  />
                  <div className="relative flex flex-col gap-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#9E121A] shadow-lg shadow-[#9E121A]/30 ring-1 ring-white/15">
                        <Mic className="h-7 w-7 text-white" />
                      </div>
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-red-200 ring-1 ring-white/15">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#9E121A]" />
                          {lang === 'tr' ? 'Sesli Röportaj · Podcast Kaydı' : 'Audio Interview · Podcast'}
                        </span>
                        <h4 className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                          {activeInterview.professorName}
                        </h4>
                        <p className="text-xs text-slate-300">
                          {activeInterview.professorTitle[lang]}
                        </p>
                      </div>
                    </div>
                    <audio
                      ref={audioRef}
                      key={activeInterview.id}
                      src={activeInterview.localAudioUrl}
                      controls
                      preload="metadata"
                      className="w-full rounded-xl"
                    />
                    <p className="text-[11px] text-slate-300/80">
                      {lang === 'tr'
                        ? 'Sağdaki soru başlıklarına veya aşağıdaki transkript satırlarına tıklayarak doğrudan o saniyeye geçebilirsiniz.'
                        : 'Click any chapter question on the right or transcript line below to jump straight to that moment.'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative isolate z-0 aspect-video w-full overflow-hidden bg-[#0F1E36]">
                  <iframe
                    key={`${activeInterview.id}-${seekState?.nonce ?? 0}`}
                    className="block h-full w-full border-0"
                    src={`https://www.youtube.com/embed/${activeInterview.youtubeId}?rel=0&modestbranding=1${
                      seekState ? `&start=${seekState.seconds}&autoplay=1` : ''
                    }`}
                    title={activeInterview.title[lang]}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              )}

              {/* Interview Metadata */}
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#9E121A]/10 px-2.5 py-0.5 font-semibold text-[#7E0E15]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9E121A]" />
                    {t.explore.watchingNow}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600">
                    <Clock className="h-3 w-3" />
                    {activeInterview.duration}
                  </span>
                  {activeInterview.isPlaceholder && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-medium text-amber-700 ring-1 ring-amber-200/70">
                      <Sparkles className="h-3 w-3" />
                      {t.explore.placeholderBadge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#0F1E36] sm:text-2xl">
                  {activeInterview.title[lang]}
                </h3>

                {/* Professor Info Bar */}
                <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B365D] font-display text-xs font-bold text-white">
                    {activeDepartment.code}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[#0F1E36]">
                      {activeInterview.professorName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {activeInterview.professorTitle[lang]} ·{' '}
                      <span className="text-slate-600">
                        {activeInterview.researchFocus[lang]}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {activeInterview.summary[lang]}
                </p>

                {/* Topic Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeInterview.topics.map((topic) => (
                    <span
                      key={topic.en}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      #{topic[lang]}
                    </span>
                  ))}
                </div>

                {/* Interactive Transcript Accordion */}
                {activeInterview.transcript && activeInterview.transcript.length > 0 && (
                  <div className="mt-5 overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50/60">
                    <button
                      type="button"
                      onClick={() => setTranscriptOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-slate-100/70"
                    >
                      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                        <FileText className="h-3.5 w-3.5 text-[#9E121A]" />
                        {lang === 'tr'
                          ? `Röportaj Transkripti (${activeInterview.transcript.length} satır)`
                          : `Interview Transcript (${activeInterview.transcript.length} lines)`}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 transition-transform ${
                          transcriptOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {transcriptOpen && (
                      <div className="max-h-72 space-y-1 overflow-y-auto border-t border-slate-200/80 bg-white p-3">
                        {activeInterview.transcript.map((line, idx) => (
                          <button
                            key={`${line.time}-${idx}`}
                            type="button"
                            onClick={() => handleJumpToChapter(line.time, line.seconds)}
                            className="group flex w-full items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-slate-50"
                          >
                            <span className="mt-0.5 shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#1B365D] group-hover:bg-[#9E121A] group-hover:text-white">
                              {line.time}
                            </span>
                            <span className="leading-relaxed text-slate-700 group-hover:text-[#0F1E36]">
                              {line.text}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Q&A Directly Underneath the Interview */}
            <DiscussionSection
              lang={lang}
              user={user}
              onRequireAuth={onRequireAuth}
              scopedFacultyId={activeFaculty.id}
              scopedDepartmentId={activeDepartment.id}
              scopedInterviewId={activeInterview.id}
            />
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Interactive Questions / Chapters Card */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  <BookOpen className="h-3.5 w-3.5 text-[#9E121A]" />
                  <span>{t.explore.chaptersTitle}</span>
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                  {activeChapters.length}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">{t.explore.chaptersHint}</p>
              <div className="mt-3.5 max-h-[380px] space-y-1.5 overflow-y-auto pr-0.5">
                {activeChapters.map((ch) => {
                  const isActive = activeChapterTime === ch.time;
                  return (
                    <button
                      key={`${ch.time}-${ch.label.en}`}
                      type="button"
                      onClick={() => handleJumpToChapter(ch.time)}
                      className={`group flex w-full items-start justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${
                        isActive
                          ? 'border-[#9E121A]/40 bg-[#9E121A]/[0.06] ring-1 ring-[#9E121A]/15'
                          : 'border-slate-100 bg-slate-50/70 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isActive
                              ? 'bg-[#9E121A] text-white'
                              : 'bg-white text-slate-400 ring-1 ring-slate-200 group-hover:bg-[#9E121A] group-hover:text-white group-hover:ring-[#9E121A]'
                          }`}
                        >
                          <Play className="h-2 w-2 fill-current" />
                        </span>
                        <span
                          className={`leading-snug font-medium ${
                            isActive ? 'text-[#9E121A] font-semibold' : 'text-[#0F1E36]'
                          }`}
                        >
                          {ch.label[lang]}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                          isActive
                            ? 'bg-[#9E121A] text-white'
                            : 'bg-white text-[#1B365D] ring-1 ring-slate-200/80 group-hover:ring-[#9E121A]/30'
                        }`}
                      >
                        {ch.time}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Other Interviews in this Department */}
            {deptInterviews.length > 1 && (
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t.explore.otherInterviews}
                </h4>
                <div className="mt-3 space-y-2.5">
                  {deptInterviews.map((item) => {
                    const isCurrent = item.id === activeInterview.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectInterview(item.id)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                          isCurrent
                            ? 'border-[#1B365D] bg-[#1B365D]/[0.04]'
                            : 'border-slate-200/80 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                            isCurrent
                              ? 'bg-[#9E121A] text-white'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="line-clamp-2 text-xs font-bold text-[#0F1E36]">
                            {item.title[lang]}
                          </div>
                          <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                            <span>{item.professorName}</span>
                            <span>{item.duration}</span>
                          </div>
                        </div>
                        <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-300" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Department Highlights */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-[#1B365D] p-5 text-white">
              <img
                src="./assets/agu-emblem-white.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-4 h-32 w-32 opacity-[0.07]"
              />
              <div className="relative flex items-center justify-between">
                <span className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-bold">
                  {activeDepartment.code}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-200">
                  <Globe className="h-3.5 w-3.5 text-[#9E121A]" />
                  {activeDepartment.language[lang]}
                </span>
              </div>
              <h4 className="mt-3 font-display text-base font-bold">
                {activeDepartment.name[lang]}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {activeDepartment.tagline[lang]}
              </p>
              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {activeDepartment.highlights.map((h) => (
                  <li key={h.en} className="flex items-center gap-2 text-xs text-slate-100">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#9E121A]" />
                    <span>{h[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}
      </div>
    </section>
  );
}
