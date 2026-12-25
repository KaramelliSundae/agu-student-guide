import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LogOut, MessageSquare, GraduationCap, Home, Compass, Film, Info, User as UserIcon } from 'lucide-react';
import { Lang, User } from '../types';
import { getT } from '../data/translations';

export type ActiveView = 'home' | 'quiz' | 'reels' | 'faculties' | 'forum' | 'about';

interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  user: User | null;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
}

export function Navbar({
  lang,
  onLangChange,
  activeView,
  onViewChange,
  user,
  onOpenAuth,
  onLogout,
}: NavbarProps) {
  const t = getT(lang);

  const navItems: { id: ActiveView; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'quiz', label: t.nav.quiz, icon: Compass },
    { id: 'reels', label: t.nav.reels, icon: Film },
    { id: 'faculties', label: t.nav.faculties, icon: GraduationCap },
    { id: 'forum', label: t.nav.forum, icon: MessageSquare },
    { id: 'about', label: t.nav.about, icon: Info },
  ];

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navRef = useRef<HTMLElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = buttonRefs.current[activeView];
      if (!btn) return;
      setPillStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        ready: true,
      });
    };

    updatePill();

    const observer = new ResizeObserver(updatePill);
    if (navRef.current) observer.observe(navRef.current);
    window.addEventListener('resize', updatePill);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePill);
    };
  }, [activeView, lang]);

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
        scrolled
          ? 'border-b border-[#7E0E15]/60 bg-[#9E121A]/[0.97] shadow-lg shadow-[#9E121A]/15 backdrop-blur-md'
          : 'border-b border-transparent bg-white/75 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => onViewChange('home')}
          className="group flex shrink-0 items-center gap-2.5 justify-self-start text-left focus:outline-none"
        >
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-lg p-1.5 transition-all duration-300 group-hover:scale-[1.03] ${
              scrolled ? 'bg-white/15 ring-1 ring-white/25' : 'bg-[#9E121A] shadow-xs'
            }`}
          >
            <img
              src="./assets/agu-emblem-white.svg"
              alt="Abdullah Gül Üniversitesi"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="hidden whitespace-nowrap lg:block">
            <div className="flex items-center gap-1.5">
              <span
                className={`font-display text-sm font-extrabold tracking-tight transition-colors duration-300 ${
                  scrolled ? 'text-white' : 'text-[#0F1E36]'
                }`}
              >
                AGÜ
              </span>
              <span className={scrolled ? 'text-white/40' : 'text-slate-300'}>/</span>
              <span
                className={`text-xs font-medium transition-colors duration-300 ${
                  scrolled ? 'text-white/85' : 'text-slate-600'
                }`}
              >
                {t.brandSub}
              </span>
            </div>
          </div>
        </button>

        {/* Center Liquid Glass Navigation Switcher */}
        <nav
          ref={navRef}
          className={`relative flex shrink-0 items-center gap-0.5 justify-self-center rounded-full border p-0.5 transition-all duration-300 ${
            scrolled
              ? 'liquid-glass-track-on-red border-white/20'
              : 'liquid-glass-track border-slate-200/90'
          }`}
        >
          {/* Sliding Liquid Glass Indicator */}
          {pillStyle.ready && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0.5 top-0.5 left-0 rounded-full ${
                scrolled ? 'liquid-glass-pill-on-red' : 'liquid-glass-pill'
              }`}
              style={{
                width: `${pillStyle.width}px`,
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
              }}
            />
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  buttonRefs.current[item.id] = el;
                }}
                onClick={() => onViewChange(item.id)}
                className={`relative z-10 flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 sm:px-3.5 sm:text-[13px] ${
                  scrolled
                    ? active
                      ? 'text-[#9E121A]'
                      : 'text-white/85 hover:text-white'
                    : active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-[#9E121A]'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 transition-colors duration-200 ${
                    scrolled
                      ? active
                        ? 'text-[#9E121A]'
                        : 'text-white/70'
                      : active
                        ? 'text-white'
                        : 'text-slate-400'
                  }`}
                />
                <span className={active ? 'inline' : 'hidden sm:inline'}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2 justify-self-end">
          {/* TR / EN Liquid Glass Switcher */}
          <div
            className={`relative grid grid-cols-2 items-center rounded-full border p-0.5 text-xs font-semibold transition-all duration-300 ${
              scrolled
                ? 'liquid-glass-track-on-red border-white/20'
                : 'liquid-glass-track border-slate-200/90'
            }`}
            role="group"
            aria-label="Language selector"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0.5 top-0.5 left-0.5 w-[calc(50%-2px)] rounded-full ${
                scrolled ? 'liquid-glass-pill-on-red' : 'liquid-glass-pill'
              }`}
              style={{
                transform: `translate3d(${lang === 'en' ? '100%' : '0%'}, 0, 0)`,
              }}
            />
            <button
              onClick={() => onLangChange('tr')}
              className={`relative z-10 rounded-full px-2.5 py-1 transition-colors duration-200 ${
                scrolled
                  ? lang === 'tr'
                    ? 'text-[#9E121A]'
                    : 'text-white/80 hover:text-white'
                  : lang === 'tr'
                    ? 'text-white'
                    : 'text-slate-500 hover:text-[#9E121A]'
              }`}
            >
              TR
            </button>
            <button
              onClick={() => onLangChange('en')}
              className={`relative z-10 rounded-full px-2.5 py-1 transition-colors duration-200 ${
                scrolled
                  ? lang === 'en'
                    ? 'text-[#9E121A]'
                    : 'text-white/80 hover:text-white'
                  : lang === 'en'
                    ? 'text-white'
                    : 'text-slate-500 hover:text-[#9E121A]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Auth Controls */}
          {user ? (
            <div className="flex shrink-0 items-center gap-1.5">
              <div
                className={`flex items-center gap-2 whitespace-nowrap rounded-full border py-0.5 pl-1 pr-2.5 transition-all duration-300 ${
                  scrolled
                    ? 'border-white/20 bg-white/12 text-white'
                    : 'border-slate-200 bg-white text-[#0F1E36]'
                }`}
              >
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                    scrolled ? 'bg-white text-[#9E121A]' : 'bg-[#1B365D] text-white'
                  }`}
                >
                  {getInitials(user.name)}
                </div>
                <div className="hidden items-center leading-none xl:flex">
                  <span
                    className={`text-xs font-semibold ${
                      scrolled ? 'text-white' : 'text-[#0F1E36]'
                    }`}
                  >
                    {user.name}
                  </span>
                </div>
              </div>
              <button
                onClick={onLogout}
                title={t.auth.signOut}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  scrolled
                    ? 'border-white/20 bg-white/10 text-white hover:bg-white hover:text-[#9E121A]'
                    : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-[#9E121A]'
                }`}
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onOpenAuth('login')}
                className={`hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors sm:inline-flex ${
                  scrolled
                    ? 'text-white/90 hover:bg-white/12 hover:text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#0F1E36]'
                }`}
              >
                {t.auth.signIn}
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold shadow-xs transition-all sm:text-sm ${
                  scrolled
                    ? 'bg-white text-[#9E121A] hover:bg-white/90'
                    : 'bg-[#9E121A] text-white hover:bg-[#7E0E15]'
                }`}
              >
                <UserIcon className="h-3.5 w-3.5 sm:hidden" />
                <span>{t.auth.register}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
