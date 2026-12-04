import { lazy, Suspense, useEffect, useState } from 'react';
import AmbientBackground from './components/AmbientBackground';
import BottomDock from './components/BottomDock';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import Hero from './components/Hero';
import IntroLoader from './components/IntroLoader';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import { portfolioData } from './data/portfolio';

const ProjectModal = lazy(() => import('./components/ProjectModal'));
const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectQuery, setProjectQuery] = useState('');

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
        <Hero profile={portfolioData.profile} />
        <ExperienceSection experience={portfolioData.experience} />
        <ProjectsSection
          projects={portfolioData.projects}
          onSelectProject={setSelectedProject}
          query={projectQuery}
          onQueryChange={setProjectQuery}
        />
        <SkillsSection skills={portfolioData.skills} onSelectSkill={handleSelectSkill} />
        <EducationSection education={portfolioData.education} />
        <ContactSection profile={portfolioData.profile} />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span suppressHydrationWarning>
            © {CURRENT_YEAR} {portfolioData.profile.name}
          </span>
          <span>{portfolioData.profile.location}</span>
        </div>
      </footer>

      <BottomDock profile={portfolioData.profile} />
      <Suspense fallback={null}>
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </Suspense>
    </div>
  );
}
