import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import AboutSection from './components/AboutSection';
import AmbientBackground from './components/AmbientBackground';
import BottomDock from './components/BottomDock';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import FloatingOrb from './components/FloatingOrb';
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
const BLUEPRINT_DURATION_MS = 4000;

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
  const [projectQuery, setProjectQuery] = useState('');
  const [themeMode, setThemeMode] = useState('obsidian');
  const effectTimerRef = useRef(0);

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

  const runWaveTransition = useCallback((nextMode, x, y) => {
    const applyTheme = () => {
      if (nextMode === 'obsidian') {
        delete document.documentElement.dataset.theme;
      } else {
        document.documentElement.dataset.theme = nextMode;
      }
      setThemeMode(nextMode);
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof document.startViewTransition === 'function' && !reduceMotion) {
      const originX = typeof x === 'number' ? x : window.innerWidth - 40;
      const originY = typeof y === 'number' ? y : window.innerHeight - 108;
      const maxRadius = Math.hypot(
        Math.max(originX, window.innerWidth - originX),
        Math.max(originY, window.innerHeight - originY)
      );
      const transition = document.startViewTransition(() => {
        flushSync(applyTheme);
      });
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${originX}px ${originY}px)`,
              `circle(${maxRadius}px at ${originX}px ${originY}px)`,
            ],
          },
          {
            duration: 560,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
    } else {
      applyTheme();
    }
  }, []);

  const toggleBlueprintEffect = useCallback(
    (originX, originY, getCurrentCenter) => {
      clearTimeout(effectTimerRef.current);
      const nextMode = themeMode === 'blueprint' ? 'obsidian' : 'blueprint';
      runWaveTransition(nextMode, originX, originY);

      if (nextMode === 'blueprint') {
        effectTimerRef.current = setTimeout(() => {
          const center = typeof getCurrentCenter === 'function' ? getCurrentCenter() : { x: originX, y: originY };
          runWaveTransition('obsidian', center.x, center.y);
          window.dispatchEvent(
            new CustomEvent('portfolio:orb-pulse', {
              detail: { x: center.x, y: center.y, active: false },
            })
          );
        }, BLUEPRINT_DURATION_MS);
      }

      return nextMode;
    },
    [runWaveTransition, themeMode]
  );

  useEffect(() => () => clearTimeout(effectTimerRef.current), []);

  return (
    <div className={`app-shell mode-${themeMode}`}>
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
            <Hero profile={portfolioData.profile} />
            <AboutSection profile={portfolioData.profile} />
            <ExperienceSection experience={portfolioData.experience} />
            <ProjectsSection
              projects={portfolioData.projects}
              onSelectProject={setSelectedProject}
              onNavigate={navigate}
              query={projectQuery}
              onQueryChange={setProjectQuery}
            />
            <SkillsSection skills={portfolioData.skills} onSelectSkill={handleSelectSkill} />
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

      <BottomDock profile={portfolioData.profile} onNavigate={navigate} />
      <FloatingOrb themeMode={themeMode} onToggleEffect={toggleBlueprintEffect} />
      <Suspense fallback={null}>
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </Suspense>
    </div>
  );
}
