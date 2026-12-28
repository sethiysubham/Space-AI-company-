import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { PageLoader } from './components/PageLoader.tsx';
import { ProjectDetailModal } from './components/ProjectDetailModal.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { ResearchPage } from './pages/ResearchPage.tsx';
import { ProjectsPage } from './pages/ProjectsPage.tsx';
import { TechnologyPage } from './pages/TechnologyPage.tsx';
import { CareersPage } from './pages/CareersPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import type { ProjectConcept, RoutePath } from './data/siteContent.ts';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Space Robotech Services – Space AI & Robotics R&D',
  '/about': 'About – Space Robotech Services',
  '/services': 'Services – Space Robotech Services',
  '/research': 'Research & Innovation – Space Robotech Services',
  '/projects': 'Projects Portfolio – Space Robotech Services',
  '/technology': 'Technology Stack – Space Robotech Services',
  '/careers': 'Careers – Space Robotech Services',
  '/contact': 'Contact – Space Robotech Services',
  '/privacy': 'Privacy Policy – Space Robotech Services',
  '/terms': 'Terms & Conditions – Space Robotech Services',
};

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  return rawPath.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );
  const [selectedProject, setSelectedProject] = useState<ProjectConcept | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.title =
      PAGE_TITLES[currentPath] || 'Page Not Found – Space Robotech Services';
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((path: RoutePath) => {
    const target = normalizePath(path);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProject={setSelectedProject}
          />
        );
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case '/research':
        return <ResearchPage onNavigate={handleNavigate} />;
      case '/projects':
        return <ProjectsPage onSelectProject={setSelectedProject} />;
      case '/technology':
        return <TechnologyPage />;
      case '/careers':
        return <CareersPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy':
        return <LegalPage type="privacy" />;
      case '/terms':
        return <LegalPage type="terms" />;
      default:
        return <NotFoundPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#050811] text-slate-100">
        <PageLoader visible={loading} />
        <Navbar currentPath={currentPath} onNavigate={handleNavigate} />
        <main className="flex-1">{renderPage()}</main>
        <Footer onNavigate={handleNavigate} />
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={handleNavigate}
        />
      </div>
    </MotionConfig>
  );
}
