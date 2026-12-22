import AboutSection from '../components/sections/AboutSection';
import ContactSection from '../components/sections/ContactSection';
import EducationSection from '../components/sections/EducationSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import FaqSection from '../components/sections/FaqSection';
import Hero from '../components/sections/Hero';
import ProjectsSection from '../components/sections/ProjectsSection';
import SkillsSection from '../components/sections/SkillsSection';

/**
 * Primary portfolio landing page assembling all editorial sections cleanly.
 */
export default function HomePage({
  portfolioData,
  projectQuery,
  onQueryChange,
  onSelectProject,
  onSelectSkill,
  onNavigate,
}) {
  return (
    <>
      <Hero
        profile={portfolioData.profile}
        projectCount={portfolioData.projects.length}
        liveCount={portfolioData.projects.filter((p) => Boolean(p.homepage)).length}
        onExplore={onNavigate}
      />
      <AboutSection profile={portfolioData.profile} onNavigate={onNavigate} />
      <ExperienceSection experience={portfolioData.experience} onNavigate={onNavigate} />
      <ProjectsSection
        projects={portfolioData.projects}
        onSelectProject={onSelectProject}
        onNavigate={onNavigate}
        query={projectQuery}
        onQueryChange={onQueryChange}
      />
      <SkillsSection
        skills={portfolioData.skills}
        onSelectSkill={onSelectSkill}
        activeQuery={projectQuery}
        onNavigate={onNavigate}
      />
      <EducationSection education={portfolioData.education} onNavigate={onNavigate} />
      <FaqSection faqs={portfolioData.faqs} />
      <ContactSection profile={portfolioData.profile} onNavigate={onNavigate} />
    </>
  );
}
