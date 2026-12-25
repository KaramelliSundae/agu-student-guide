import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Lang, User } from './types';
import { getT } from './data/translations';
import { api, getStoredToken, setStoredToken } from './lib/api';
import { ActiveView, Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PersonalityQuiz } from './components/PersonalityQuiz';
import { ReelsFeed } from './components/ReelsFeed';
import { FacultyExplorer } from './components/FacultyExplorer';
import { AGU_REELS } from './data/reelsData';
import { DiscussionSection } from './components/DiscussionSection';
import { AboutSection } from './components/AboutSection';
import { AuthModal } from './components/AuthModal';
import { PageLoader } from './components/PageLoader';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('agu_guide_lang');
    return saved === 'en' ? 'en' : 'tr';
  });
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [user, setUser] = useState<User | null>(null);
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'login' | 'register' }>({
    open: false,
    mode: 'login',
  });
  const [deptSelection, setDeptSelection] = useState<{
    facultyId: string;
    departmentId: string;
    interviewId?: string;
    nonce: number;
  } | null>(null);

  const t = getT(lang);

  useEffect(() => {
    localStorage.setItem('agu_guide_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!getStoredToken()) return;
    api
      .me()
      .then((res) => setUser(res.user))
      .catch(() => {
        setStoredToken(null);
        setUser(null);
      });
  }, []);

  const handleLogout = async () => {
    await api.logout();
    setUser(null);
  };

  const openAuth = (mode: 'login' | 'register') => {
    setAuthModal({ open: true, mode });
  };

  const scrollToQuiz = () => {
    if (activeView !== 'home' && activeView !== 'quiz') {
      setActiveView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById('personality-quiz-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDeptFromQuiz = (
    facultyId: string,
    departmentId: string,
    interviewId?: string
  ) => {
    setDeptSelection((prev) => ({
      facultyId,
      departmentId,
      interviewId,
      nonce: (prev?.nonce || 0) + 1,
    }));
    if (activeView !== 'home' && activeView !== 'faculties') {
      setActiveView('faculties');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      const el = document.getElementById('faculties-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const scrollToFaculties = () => {
    if (activeView !== 'home' && activeView !== 'faculties') {
      setActiveView('faculties');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById('faculties-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFB]">
      <PageLoader lang={lang} />
      <Navbar
        lang={lang}
        onLangChange={setLang}
        activeView={activeView}
        onViewChange={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        user={user}
        onOpenAuth={openAuth}
        onLogout={handleLogout}
      />

      <main key={activeView} className="animate-view-in flex-1">
        {activeView === 'home' && (
          <>
            <HeroSection
              lang={lang}
              onQuizClick={scrollToQuiz}
              onExploreClick={scrollToFaculties}
              onForumClick={() => {
                setActiveView('forum');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <PersonalityQuiz lang={lang} onSelectDepartment={handleSelectDeptFromQuiz} />
            <ReelsFeed
              lang={lang}
              reels={AGU_REELS}
              compactHome
              onViewAllReels={() => {
                setActiveView('reels');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenFullInterview={handleSelectDeptFromQuiz}
            />
            <FacultyExplorer
              lang={lang}
              user={user}
              onRequireAuth={openAuth}
              externalSelection={deptSelection}
            />
            <AboutSection lang={lang} />
          </>
        )}

        {activeView === 'quiz' && (
          <PersonalityQuiz lang={lang} onSelectDepartment={handleSelectDeptFromQuiz} />
        )}

        {activeView === 'reels' && (
          <ReelsFeed
            lang={lang}
            reels={AGU_REELS}
            onOpenFullInterview={handleSelectDeptFromQuiz}
          />
        )}

        {activeView === 'faculties' && (
          <FacultyExplorer
            lang={lang}
            user={user}
            onRequireAuth={openAuth}
            externalSelection={deptSelection}
          />
        )}

        {activeView === 'forum' && (
          <DiscussionSection lang={lang} user={user} onRequireAuth={openAuth} isHub />
        )}

        {activeView === 'about' && <AboutSection lang={lang} />}
      </main>

      <footer className="border-t border-slate-200/80 bg-[#0F1E36] text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <img
              src="./assets/agu-logo-white.svg"
              alt="Abdullah Gül Üniversitesi"
              className="h-9 w-auto object-contain opacity-95"
            />
            <div className="hidden h-7 w-px bg-white/15 sm:block" />
            <p className="max-w-lg leading-relaxed text-slate-300/90">
              {t.footer.disclaimer}
            </p>
          </div>
          <a
            href="https://w3.agu.edu.tr/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-semibold text-white transition-colors hover:border-[#9E121A] hover:bg-[#9E121A]"
          >
            <span>{t.footer.officialLink}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      <AuthModal
        key={`${authModal.open}-${authModal.mode}`}
        isOpen={authModal.open}
        initialMode={authModal.mode}
        lang={lang}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onSuccess={(u) => setUser(u)}
      />
    </div>
  );
}

export default App;
