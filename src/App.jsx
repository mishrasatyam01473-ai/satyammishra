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

const FOOTER_LINKS = [
  { href: '/#hero', label: 'Top' },
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#education', label: 'Education' },
  { href: '/#contact', label: 'Contact' },
];

export default function App({ initialPath }) {
  const [pathname, setPathname] = useState(() =>
    initialPath !== undefined
      ? normalizePath(initialPath)
      : typeof window !== 'undefined'
        ? normalizePath(window.location.pathname)
        : '/'
  );
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectQuery, setProjectQuery] = useState('');

  const activeProject = getProjectFromPath(pathname);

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

  useRevealSections(!activeProject);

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
      <SEO activeProject={activeProject} />
      <StructuredData activeProject={activeProject} />
      <AmbientBackground />
      <IntroLoader />
      <Navbar isProjectPage={Boolean(activeProject)} onNavigate={navigate} />

      <main className="main-content">
        {activeProject ? (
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
            {portfolioData.profile.name}
          </span>
          <nav className="footer-links" aria-label="Footer navigation">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigate(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
            <a href="/Satyam_Mishra_Resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
            <a href="/sitemap.xml">Sitemap</a>
          </nav>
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
