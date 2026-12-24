import { useEffect, useState } from 'react';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { Lang, User, UserRole } from '../types';
import { getT } from '../data/translations';
import { api, setStoredToken } from '../lib/api';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  lang: Lang;
  onClose: () => void;
  onSuccess: (user: User) => void;
}

export function AuthModal({
  isOpen,
  initialMode,
  lang,
  onClose,
  onSuccess,
}: AuthModalProps) {
  const t = getT(lang);
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('prospective');
  const [department, setDepartment] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const translateError = (code: string) => {
    const map = t.auth.errors as Record<string, string>;
    return map[code] || t.auth.errors.GENERIC;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res =
        mode === 'login'
          ? await api.login(email, password)
          : await api.register({ name, email, password, role, department });
      setStoredToken(res.token);
      onSuccess(res.user);
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'GENERIC';
      setError(translateError(msg));
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setMode('login');
    setEmail('demo@agu.edu.tr');
    setPassword('agu2026');
    setError(null);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E36]/40 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-gradient-to-r from-[#1B365D] via-[#9E121A] to-[#9E121A]" />

        <div className="p-6 sm:p-7">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Segmented Switch */}
          <div className="mb-6 inline-flex rounded-full border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                mode === 'login'
                  ? 'bg-white text-[#0F1E36] shadow-xs ring-1 ring-slate-200'
                  : 'text-slate-500 hover:text-[#0F1E36]'
              }`}
            >
              {t.auth.signIn}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                mode === 'register'
                  ? 'bg-white text-[#0F1E36] shadow-xs ring-1 ring-slate-200'
                  : 'text-slate-500 hover:text-[#0F1E36]'
              }`}
            >
              {t.auth.register}
            </button>
          </div>

          <h2 className="font-display text-xl font-bold text-[#0F1E36]">
            {mode === 'login' ? t.auth.modalTitleLogin : t.auth.modalTitleRegister}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {mode === 'login' ? t.auth.modalSubLogin : t.auth.modalSubRegister}
          </p>

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            {mode === 'register' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t.auth.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.auth.namePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#1B365D] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {t.auth.emailLabel}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#1B365D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {t.auth.passwordLabel}
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.auth.passwordPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#1B365D] focus:bg-white focus:outline-none"
              />
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {t.auth.roleLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['prospective', 'student', 'alumni'] as UserRole[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`rounded-xl border px-2 py-2 text-xs font-medium transition-all ${
                          role === r
                            ? 'border-[#1B365D] bg-[#1B365D]/5 text-[#1B365D] font-semibold'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {t.auth.roles[r]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.auth.departmentLabel}
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder={t.auth.departmentPlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#1B365D] focus:bg-white focus:outline-none"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#9E121A] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#7E0E15] disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{mode === 'login' ? t.auth.submitLogin : t.auth.submitRegister}</span>
            </button>
          </form>

          {/* Demo account helper */}
          <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs">
            <div className="text-slate-600">
              <span className="block font-medium text-slate-700">{t.auth.demoHint}</span>
              <code className="text-[11px] text-slate-500">demo@agu.edu.tr · agu2026</code>
            </div>
            <button
              type="button"
              onClick={fillDemo}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-[#1B365D] transition-colors hover:border-[#1B365D]/30 hover:bg-[#1B365D]/5"
            >
              <Sparkles className="h-3 w-3 text-[#9E121A]" />
              <span>{t.auth.useDemo}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
