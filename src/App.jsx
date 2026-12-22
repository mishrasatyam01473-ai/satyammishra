import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import AmbientBackground from './components/common/AmbientBackground';
import IntroLoader from './components/common/IntroLoader';
import BottomDock from './components/layout/BottomDock';
import Navbar from './components/layout/Navbar';
import SEO from './components/seo/SEO';
import StructuredData from './components/seo/StructuredData';
import { portfolioData } from './data/portfolio';
import { useRevealSections } from './hooks/useRevealSections';
import HomePage from './pages/HomePage';
import PrivacyPage from './pages/PrivacyPage';
import ProjectDetailPage from './pages/ProjectDetailPage';

const ProjectModal = lazy(() => import('./components/projects/ProjectModal'));
const CURRENT_YEAR = new Date().getFullYear();

function normalizePath(rawPath = '/') {
  const clean = rawPath.split('#')[0].split('?')[0].replace(/\/+$/, '');
  return clean || '/';
}

function getProjectFromPath(pathname) {
  const match = normalizePath(pathname).match(/^\/projects\/([^/]+)$/);
  if (!match) return null;
  return portfolioData.projects.find((item) => item.slug === match[1]) || null;
}

export default function App({ initialPath }) {
  const [pathname, setPathname] = useState(() =>
    initialPath !== undefined
      ? normalizePath(initialPath)
      : typeof window !== 'undefined'
        ? normalizePath(window.location.pathname)
        : '/'
  );
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectQuery, setProjectQuery] = useState(() =>
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('q') || '' : ''
  );

  const currentPath = normalizePath(pathname);
  const isPrivacyPage = currentPath === '/privacy';
  const activeProject = getProjectFromPath(currentPath);

  const navigate = useCallback((target) => {
    if (typeof window === 'undefined') return;
    const [rawPath, hash] = target.split('#');
    const nextPath = normalizePath(rawPath || '/');
    const fullTarget = hash ? `${nextPath === '/' ? '' : nextPath}/#${hash}`.replace('//', '/') : nextPath;

    if (window.location.pathname !== nextPath || hash) {
      window.history.pushState({}, '', fullTarget);
    }
    setSelectedProject(null);
    setPathname(nextPath);

    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
      setSelectedProject(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useRevealSections(!activeProject && !isPrivacyPage);

  const handleSelectSkill = (skill) => {
    const normalized = skill.replace(/\(.*?\)/g, '').replace('.js', '').trim();
    setProjectQuery(normalized);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const relatedProjects = (() => {
    if (!activeProject) return [];
    const slugged = portfolioData.projects.filter((p) => p.slug);
    const idx = slugged.findIndex((p) => p.slug === activeProject.slug);
    if (idx === -1 || slugged.length <= 1) return [];
    return [1, 2, 3]
      .filter((offset) => offset < slugged.length)
      .map((offset) => slugged[(idx + offset) % slugged.length]);
  })();

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SEO activeProject={activeProject} isPrivacyPage={isPrivacyPage} />
      <StructuredData activeProject={activeProject} isPrivacyPage={isPrivacyPage} />
      <AmbientBackground />
      <IntroLoader />
      <Navbar isProjectPage={Boolean(activeProject) || isPrivacyPage} onNavigate={navigate} />

      <main id="main" className="main-content" tabIndex={-1}>
        {isPrivacyPage ? (
          <PrivacyPage profile={portfolioData.profile} onNavigate={navigate} />
        ) : activeProject ? (
          <ProjectDetailPage
            project={activeProject}
            otherProjects={relatedProjects}
            onNavigate={navigate}
          />
        ) : (
          <HomePage
            portfolioData={portfolioData}
            projectQuery={projectQuery}
            onQueryChange={setProjectQuery}
            onSelectProject={setSelectedProject}
            onSelectSkill={handleSelectSkill}
            onNavigate={navigate}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>
            © <time dateTime={String(CURRENT_YEAR)} suppressHydrationWarning>{CURRENT_YEAR}</time>{' '}
            {portfolioData.profile.name} · Updated <time dateTime="2026-12-22">Dec 2026</time>
          </span>
          <span>{portfolioData.profile.location}</span>
        </div>
      </footer>

      <BottomDock profile={portfolioData.profile} onNavigate={navigate} />
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onNavigate={navigate}
          />
        </Suspense>
      )}
    </div>
  );
}
