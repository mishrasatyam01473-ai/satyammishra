import { useEffect, useState } from 'react';
import AmbientBackground from './components/AmbientBackground';
import BottomDock from './components/BottomDock';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import Hero from './components/Hero';
import IntroLoader from './components/IntroLoader';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import { fallbackPortfolio } from './data/fallbackPortfolio';

const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const [portfolio, setPortfolio] = useState(fallbackPortfolio);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectQuery, setProjectQuery] = useState('');

  useEffect(() => {
    const shouldFetchApi =
      import.meta.env.DEV ||
      import.meta.env.VITE_API_ENABLED === 'true' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    if (!shouldFetchApi) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/portfolio');
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && data?.projects?.length) {
          setPortfolio(data);
        }
      } catch {
        // Fallback data already loaded
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Gentle one-time reveal on scroll
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    for (const el of nodes) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSelectSkill = (skill) => {
    const normalized = skill.replace(/\(.*?\)/g, '').replace('.js', '').trim();
    setProjectQuery(normalized);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <AmbientBackground />
      <IntroLoader />
      <Navbar />

      <main className="main-content">
        <Hero profile={portfolio.profile} />
        <ExperienceSection experience={portfolio.experience} />
        <ProjectsSection
          projects={portfolio.projects}
          onSelectProject={setSelectedProject}
          query={projectQuery}
          onQueryChange={setProjectQuery}
        />
        <SkillsSection skills={portfolio.skills} onSelectSkill={handleSelectSkill} />
        <EducationSection education={portfolio.education} />
        <ContactSection profile={portfolio.profile} />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>
            © {CURRENT_YEAR} {portfolio.profile.name}
          </span>
          <span>Mumbai, India</span>
        </div>
      </footer>

      <BottomDock profile={portfolio.profile} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
