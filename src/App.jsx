import { lazy, Suspense, useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import AboutSection from './components/AboutSection';
import AmbientBackground from './components/AmbientBackground';
import BottomDock from './components/BottomDock';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import Hero from './components/Hero';
import IntroLoader from './components/IntroLoader';
import Navbar from './components/Navbar';
import ProjectDetailPage from './components/ProjectDetailPage';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import { portfolioData } from './data/portfolio';
import {
  BASE_URL,
  buildProjectDescription,
  buildProjectTitle,
  HOME_DESCRIPTION,
  HOME_TITLE,
  OG_HOME_DESCRIPTION,
  OG_HOME_TITLE,
} from './utils/seo';

const ProjectModal = lazy(() => import('./components/ProjectModal'));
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

const THEME_STORAGE_KEY = 'portfolio-theme';

function subscribeTheme(callback) {
  window.addEventListener('storage', callback);
  window.addEventListener('portfolio:theme-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('portfolio:theme-change', callback);
  };
}

function getThemeSnapshot() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'sunlight' ? 'sunlight' : 'dark';
  } catch {
    return 'dark';
  }
}

function getServerThemeSnapshot() {
  return 'dark';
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
  const [projectQuery, setProjectQuery] = useState('');
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

  const activeProject = getProjectFromPath(pathname);

  useEffect(() => {
    if (theme === 'sunlight') {
      document.documentElement.dataset.theme = 'sunlight';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#fdf6df');
    } else {
      delete document.documentElement.dataset.theme;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#141519');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === 'sunlight' ? 'dark' : 'sunlight';
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event('portfolio:theme-change'));
  }, [theme]);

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

  // Keep client-side route metadata synchronized on SPA navigation
  useEffect(() => {
    const pageTitle = activeProject ? buildProjectTitle(activeProject) : HOME_TITLE;
    const pageDescription = activeProject
      ? buildProjectDescription(activeProject)
      : HOME_DESCRIPTION;
    const ogTitle = activeProject ? pageTitle : OG_HOME_TITLE;
    const ogDescription = activeProject ? pageDescription : OG_HOME_DESCRIPTION;
    const ogType = activeProject ? 'article' : 'website';
    const canonicalUrl = activeProject
      ? `${BASE_URL}/projects/${activeProject.slug}`
      : `${BASE_URL}/`;

    document.title = pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:type"]')?.setAttribute('content', ogType);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', ogTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', ogDescription);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', ogTitle);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', ogDescription);
  }, [activeProject]);

  // Progressive reveal on scroll: sections stay visible (opacity: 1) for crawlers and non-JS
  useEffect(() => {
    if (activeProject) return undefined;
    const nodes = Array.from(document.querySelectorAll('.reveal-section'));
    const viewH = window.innerHeight || 800;
    for (const el of nodes) {
      if (el.getBoundingClientRect().top < viewH * 0.95) {
        el.classList.add('is-visible');
      }
    }
    document.documentElement.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    for (const el of nodes) {
      if (!el.classList.contains('is-visible')) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [activeProject]);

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
          <>
            <Hero
              profile={portfolioData.profile}
              projectCount={portfolioData.projects.length}
              liveCount={portfolioData.projects.filter((p) => Boolean(p.homepage)).length}
              onExplore={navigate}
            />
            <AboutSection profile={portfolioData.profile} />
            <ExperienceSection experience={portfolioData.experience} />
            <ProjectsSection
              projects={portfolioData.projects}
              onSelectProject={setSelectedProject}
              onNavigate={navigate}
              query={projectQuery}
              onQueryChange={setProjectQuery}
            />
            <SkillsSection
              skills={portfolioData.skills}
              onSelectSkill={handleSelectSkill}
              activeQuery={projectQuery}
            />
            <EducationSection education={portfolioData.education} />
            <ContactSection profile={portfolioData.profile} />
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>
            © <time dateTime="2026-12-10" suppressHydrationWarning>{CURRENT_YEAR}</time>{' '}
            {portfolioData.profile.name}
          </span>
          <span>{portfolioData.profile.location}</span>
        </div>
      </footer>

      <BottomDock
        profile={portfolioData.profile}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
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
