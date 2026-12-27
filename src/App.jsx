import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const GreenTrackCaseStudyPage = lazy(() => import('./pages/GreenTrackCaseStudyPage'));
const ResearchPage = lazy(() => import('./pages/ResearchPage'));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogArticlePage = lazy(() => import('./pages/BlogArticlePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[60vh] bg-[#101010] flex items-center justify-center pt-[72px]">
      <p className="text-xs uppercase tracking-[0.24em] text-[#8E8D85]">Loading…</p>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="min-h-[70vh] bg-[#101010] text-[#F4F3EE] pt-[120px] pb-24 px-6 flex flex-col items-center justify-center text-center space-y-5">
      <p className="text-[11px] uppercase tracking-[0.24em] text-[#9AA082]">404</p>
      <h1 className="font-display text-4xl font-light">Page not found.</h1>
      <p className="text-sm text-[#A6A59E] max-w-md">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-2 inline-block bg-[#F4F3EE] text-[#101010] px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-[#101010] text-[#F4F3EE]">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/greentrack" element={<GreenTrackCaseStudyPage />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/certifications" element={<CertificationsPage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogArticlePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
