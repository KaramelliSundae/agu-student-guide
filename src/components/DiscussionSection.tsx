import { useEffect, useState, useCallback } from 'react';
import {
  ArrowUp,
  MessageCircle,
  Search,
  Send,
  ChevronDown,
  ChevronUp,
  Lock,
  Loader2,
  Plus,
} from 'lucide-react';
import { Lang, Question, User, UserRole } from '../types';
import { getT } from '../data/translations';
import { DEPARTMENTS, FACULTIES } from '../data/aguData';
import { api } from '../lib/api';

interface DiscussionSectionProps {
  lang: Lang;
  user: User | null;
  onRequireAuth: (mode: 'login' | 'register') => void;
  /** When provided, scopes the discussion to a specific faculty/department/interview */
  scopedFacultyId?: string;
  scopedDepartmentId?: string;
  scopedInterviewId?: string;
  /** True when rendered as the standalone Q&A Hub page */
  isHub?: boolean;
}

export function DiscussionSection({
  lang,
  user,
  onRequireAuth,
  scopedFacultyId,
  scopedDepartmentId,
  scopedInterviewId,
  isHub = false,
}: DiscussionSectionProps) {
  const t = getT(lang);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<'latest' | 'top' | 'answered'>('latest');
  const [search, setSearch] = useState('');

  // Hub filters (when not scoped)
  const [filterFaculty, setFilterFaculty] = useState<string>('all');
  const [filterDepartment, setFilterDepartment] = useState<string>('all');

  // Composer state
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [composerFaculty, setComposerFaculty] = useState(scopedFacultyId || FACULTIES[0].id);
  const [composerDepartment, setComposerDepartment] = useState(
    scopedDepartmentId || DEPARTMENTS[0].id
  );
  const [submitting, setSubmitting] = useState(false);

  // Expanded threads & reply inputs
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyingId, setReplyingId] = useState<string | null>(null);

  useEffect(() => {
    if (scopedFacultyId) setComposerFaculty(scopedFacultyId);
    if (scopedDepartmentId) setComposerDepartment(scopedDepartmentId);
  }, [scopedFacultyId, scopedDepartmentId]);

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getQuestions({
        facultyId: scopedFacultyId || (filterFaculty !== 'all' ? filterFaculty : undefined),
        departmentId:
          scopedDepartmentId || (filterDepartment !== 'all' ? filterDepartment : undefined),
        sort,
        q: search.trim() || undefined,
      });
      setQuestions(res.questions);
      // Auto-expand first question if scoped and has replies
      if (res.questions.length > 0 && scopedDepartmentId) {
        setExpandedIds((prev) => ({ ...prev, [res.questions[0].id]: true }));
      }
    } catch {
      // Keep current list on transient error
    } finally {
      setLoading(false);
    }
  }, [scopedFacultyId, scopedDepartmentId, filterFaculty, filterDepartment, sort, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchQuestions();
    }, search ? 200 : 0);
    return () => clearTimeout(timer);
  }, [fetchQuestions, search, user?.id]);

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onRequireAuth('login');
      return;
    }
    if (!title.trim() || !body.trim()) return;
    setSubmitting(true);
    try {
      const targetFaculty = scopedFacultyId || composerFaculty;
      const targetDept = scopedDepartmentId || composerDepartment;
      const res = await api.createQuestion({
        facultyId: targetFaculty,
        departmentId: targetDept,
        interviewId: scopedInterviewId || null,
        title: title.trim(),
        body: body.trim(),
      });
      setQuestions((prev) => [res.question, ...prev]);
      setTitle('');
      setBody('');
      setComposerOpen(false);
      setExpandedIds((prev) => ({ ...prev, [res.question.id]: true }));
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleUpvote = async (questionId: string) => {
    if (!user) {
      onRequireAuth('login');
      return;
    }
    try {
      const res = await api.toggleUpvote(questionId);
      setQuestions((prev) => prev.map((q) => (q.id === questionId ? res.question : q)));
    } catch {
      // ignore
    }
  };

  const handleReplySubmit = async (e: React.FormEvent, questionId: string) => {
    e.preventDefault();
    if (!user) {
      onRequireAuth('login');
      return;
    }
    const draft = (replyDrafts[questionId] || '').trim();
    if (!draft) return;
    setReplyingId(questionId);
    try {
      const res = await api.addReply(questionId, draft);
      setQuestions((prev) => prev.map((q) => (q.id === questionId ? res.question : q)));
      setReplyDrafts((prev) => ({ ...prev, [questionId]: '' }));
    } finally {
      setReplyingId(null);
    }
  };

  const formatTime = (iso: string) => {
    const diffMs = Date.now() - new Date(iso).getTime();
    const hours = Math.floor(diffMs / 3600000);
    if (hours < 1) return t.qa.justNow;
    if (hours < 24) return `${hours} ${t.qa.hoursAgo}`;
    const days = Math.floor(hours / 24);
    return `${days} ${t.qa.daysAgo}`;
  };

  const roleBadgeClass = (role: UserRole) => {
    if (role === 'student') return 'bg-[#1B365D]/10 text-[#1B365D]';
    if (role === 'alumni') return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70';
    return 'bg-[#9E121A]/8 text-[#7E0E15]';
  };

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

  const getDepartmentName = (deptId: string) => {
    const dept = DEPARTMENTS.find((d) => d.id === deptId);
    return dept ? dept.name[lang] : deptId;
  };

  const availableComposerDepts = DEPARTMENTS.filter((d) => d.facultyId === composerFaculty);
  const availableFilterDepts =
    filterFaculty === 'all'
      ? DEPARTMENTS
      : DEPARTMENTS.filter((d) => d.facultyId === filterFaculty);

  return (
    <div className={isHub ? 'mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8' : 'mt-8'}>
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          {isHub && (
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9E121A]">
              {t.qa.hubEyebrow}
            </span>
          )}
          <h3
            className={`font-display font-bold text-[#0F1E36] ${
              isHub ? 'mt-1 text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
            }`}
          >
            {isHub ? t.qa.hubTitle : t.qa.titleForInterview}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {isHub ? t.qa.hubSubtitle : t.qa.subtitleForInterview}
          </p>
        </div>

        {!composerOpen && (
          <button
            onClick={() => {
              if (!user) {
                onRequireAuth('login');
              } else {
                setComposerOpen(true);
              }
            }}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[#9E121A] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#7E0E15] sm:self-auto"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t.qa.askButton}</span>
          </button>
        )}
      </div>

      {/* Inline Modern Composer */}
      {composerOpen && (
        <form
          onSubmit={handleCreateQuestion}
          className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
        >
          {isHub && (
            <div className="mb-3 grid gap-2.5 sm:grid-cols-2">
              <select
                value={composerFaculty}
                onChange={(e) => {
                  const facId = e.target.value;
                  setComposerFaculty(facId);
                  const firstDept = DEPARTMENTS.find((d) => d.facultyId === facId);
                  if (firstDept) setComposerDepartment(firstDept.id);
                }}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-[#0F1E36] focus:border-[#1B365D] focus:bg-white focus:outline-none"
              >
                {FACULTIES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name[lang]}
                  </option>
                ))}
              </select>
              <select
                value={composerDepartment}
                onChange={(e) => setComposerDepartment(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-[#0F1E36] focus:border-[#1B365D] focus:bg-white focus:outline-none"
              >
                {availableComposerDepts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name[lang]}
                  </option>
                ))}
              </select>
            </div>
          )}

          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.qa.askPlaceholderTitle}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm font-medium text-[#0F1E36] placeholder:text-slate-400 focus:border-[#1B365D] focus:bg-white focus:outline-none"
          />
          <textarea
            rows={3}
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={t.qa.askPlaceholderBody}
            className="mt-2.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#1B365D] focus:bg-white focus:outline-none"
          />
          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            >
              {lang === 'tr' ? 'Vazgeç' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1B365D] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#132847] disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>{t.qa.askButton}</span>
            </button>
          </div>
        </form>
      )}

      {/* Subtle Sign-in Banner when logged out */}
      {!user && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <Lock className="h-3.5 w-3.5 text-slate-400" />
            <span>{t.qa.signInToAsk}</span>
          </div>
          <button
            onClick={() => onRequireAuth('login')}
            className="font-semibold text-[#9E121A] hover:underline"
          >
            {t.qa.signInPromptAction} →
          </button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['latest', 'top', 'answered'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                sort === s
                  ? 'bg-[#1B365D] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F1E36]'
              }`}
            >
              {s === 'latest'
                ? t.qa.sortLatest
                : s === 'top'
                  ? t.qa.sortTop
                  : t.qa.sortAnswered}
            </button>
          ))}

          {isHub && (
            <>
              <select
                value={filterFaculty}
                onChange={(e) => {
                  setFilterFaculty(e.target.value);
                  setFilterDepartment('all');
                }}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-[#1B365D] focus:outline-none"
              >
                <option value="all">{t.qa.allFaculties}</option>
                {FACULTIES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.shortName[lang]}
                  </option>
                ))}
              </select>

              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-[#1B365D] focus:outline-none"
              >
                <option value="all">{t.qa.allDepartments}</option>
                {availableFilterDepts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name[lang]}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>

        <div className="relative w-full sm:w-60">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.qa.searchPlaceholder}
            className="w-full rounded-full border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-[#0F1E36] placeholder:text-slate-400 focus:border-[#1B365D] focus:outline-none"
          />
        </div>
      </div>

      {/* Question List */}
      <div className="mt-4 space-y-3">
        {loading ? (
          <div className="flex items-center justify-center rounded-2xl border border-slate-200/80 bg-white py-12 text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : questions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center">
            <MessageCircle className="mx-auto h-7 w-7 text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-[#0F1E36]">{t.qa.emptyStateTitle}</p>
            <p className="mt-1 text-xs text-slate-500">{t.qa.emptyStateSub}</p>
          </div>
        ) : (
          questions.map((q) => {
            const isExpanded = !!expandedIds[q.id];
            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-4 transition-all hover:border-slate-300 sm:p-5"
              >
                <div className="flex gap-3.5">
                  {/* Upvote Pill */}
                  <button
                    onClick={() => handleToggleUpvote(q.id)}
                    className={`flex h-12 w-10 shrink-0 flex-col items-center justify-center rounded-xl border text-xs font-bold transition-all ${
                      q.hasUpvoted
                        ? 'border-[#9E121A]/30 bg-[#9E121A]/8 text-[#9E121A]'
                        : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-slate-300 hover:bg-white'
                    }`}
                    aria-label="Upvote"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                    <span>{q.upvoteCount}</span>
                  </button>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-[#1B365D]">
                          {getInitials(q.author.name)}
                        </span>
                        <span className="font-semibold text-[#0F1E36]">{q.author.name}</span>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${roleBadgeClass(
                          q.author.role
                        )}`}
                      >
                        {t.auth.roles[q.author.role]}
                      </span>
                      {isHub && (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                          {getDepartmentName(q.departmentId)}
                        </span>
                      )}
                      <span className="text-slate-400">· {formatTime(q.createdAt)}</span>
                    </div>

                    <h4 className="mt-2 font-display text-sm font-bold text-[#0F1E36] sm:text-base">
                      {q.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{q.body}</p>

                    {/* Footer Toggle */}
                    <div className="mt-3 flex items-center gap-4">
                      <button
                        onClick={() =>
                          setExpandedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-[#1B365D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>
                          {q.replies.length} {t.qa.replies}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Threaded Replies */}
                    {isExpanded && (
                      <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                        {q.replies.length === 0 ? (
                          <p className="text-xs italic text-slate-400">{t.qa.noReplies}</p>
                        ) : (
                          q.replies.map((r) => (
                            <div
                              key={r.id}
                              className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
                            >
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="font-semibold text-[#0F1E36]">
                                  {r.author.name}
                                </span>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${roleBadgeClass(
                                    r.author.role
                                  )}`}
                                >
                                  {t.auth.roles[r.author.role]}
                                </span>
                                <span className="text-slate-400">
                                  · {formatTime(r.createdAt)}
                                </span>
                              </div>
                              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                                {r.body}
                              </p>
                            </div>
                          ))
                        )}

                        {/* Inline Reply Form */}
                        <form
                          onSubmit={(e) => handleReplySubmit(e, q.id)}
                          className="flex items-center gap-2 pt-1"
                        >
                          <input
                            type="text"
                            value={replyDrafts[q.id] || ''}
                            onFocus={() => {
                              if (!user) onRequireAuth('login');
                            }}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                            }
                            placeholder={t.qa.replyPlaceholder}
                            className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs text-[#0F1E36] placeholder:text-slate-400 focus:border-[#1B365D] focus:outline-none"
                          />
                          <button
                            type="submit"
                            disabled={replyingId === q.id || !(replyDrafts[q.id] || '').trim()}
                            className="inline-flex items-center gap-1 rounded-full bg-[#1B365D] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#132847] disabled:opacity-40"
                          >
                            {replyingId === q.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Send className="h-3 w-3" />
                            )}
                            <span>{t.qa.replyButton}</span>
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
