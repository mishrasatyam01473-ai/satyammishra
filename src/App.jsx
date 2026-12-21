import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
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
import SEO from './components/SEO';
import SkillsSection from './components/SkillsSection';
import StructuredData from './components/StructuredData';
import { portfolioData } from './data/portfolio';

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
