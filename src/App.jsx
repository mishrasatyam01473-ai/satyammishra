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
import SkillsSection from './components/SkillsSection';
import { portfolioData } from './data/portfolio';

const ProjectModal = lazy(() => import('./components/ProjectModal'));
const CURRENT_YEAR = new Date().getFullYear();
const BASE_URL = 'https://mishrasatyam.vercel.app';
const HOME_TITLE = 'Satyam Mishra | Full Stack Developer & React Developer';
const HOME_DESCRIPTION =
  "Explore Satyam Mishra's portfolio — Full Stack Developer in Vasai-Virar, Maharashtra specializing in React.js, JavaScript, Node.js, Express & MongoDB.";

function buildMetaDescription(project) {
  const stack = (project.stack || []).slice(0, 3).join(', ');
  const full = `${project.summary} Stack: ${stack}.`;
  if (full.length <= 156) return full;
  const trimmed = full.slice(0, 155);
  return `${trimmed.slice(0, trimmed.lastIndexOf(' '))}.`;
}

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

  // Keep client-side route metadata synchronized on SPA navigation
  useEffect(() => {
    const pageTitle = activeProject
      ? `${activeProject.title} — Satyam Mishra | Full Stack Developer`
      : HOME_TITLE;
    const pageDescription = activeProject
      ? buildMetaDescription(activeProject)
      : HOME_DESCRIPTION;
    const canonicalUrl = activeProject
      ? `${BASE_URL}/projects/${activeProject.slug}`
      : `${BASE_URL}/`;

    document.title = pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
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

  const relatedProjects = activeProject
    ? portfolioData.projects.filter((p) => p.slug && p.slug !== activeProject.slug).slice(0, 3)
    : [];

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
            © <time dateTime="2026-12-07" suppressHydrationWarning>{CURRENT_YEAR}</time>{' '}
            {portfolioData.profile.name}
          </span>
          <span>{portfolioData.profile.location}</span>
        </div>
      </footer>

      <BottomDock profile={portfolioData.profile} onNavigate={navigate} />
      <Suspense fallback={null}>
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </Suspense>
    </div>
  );
}
