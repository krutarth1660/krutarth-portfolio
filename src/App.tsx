import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { IntroSequence } from './components/intro/IntroSequence';
import { Navbar } from './components/portfolio/Navbar';
import { FrostedBackdrop } from './components/ui/FrostedBackdrop';
import { RESUME } from './data/resume';
import { ContactPage } from './pages/ContactPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { LanguagesPage } from './pages/LanguagesPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';

const INTRO_STORAGE_KEY = 'krutarth_intro_seen';
const CURRENT_YEAR = new Date().getFullYear();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return localStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const handleIntroFinish = () => {
    try {
      localStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors if blocked
    }
    setShowIntro(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <FrostedBackdrop intense={showIntro} />

      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroSequence key="intro-once" onFinish={handleIntroFinish} />
        ) : (
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen pb-16">
              <Navbar />
              <main className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/languages" element={<LanguagesPage />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <footer className="no-print mt-14 text-center text-xs text-slate-400">
                © {CURRENT_YEAR} {RESUME.shortName} · Built with React, TypeScript, Tailwind CSS &amp; Framer Motion
              </footer>
            </div>
          </BrowserRouter>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
