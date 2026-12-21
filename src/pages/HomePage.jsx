import AboutSection from '../components/sections/AboutSection';
import ContactSection from '../components/sections/ContactSection';
import EducationSection from '../components/sections/EducationSection';
import ExperienceSection from '../components/sections/ExperienceSection';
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
      <AboutSection profile={portfolioData.profile} />
      <ExperienceSection experience={portfolioData.experience} />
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
      />
      <EducationSection education={portfolioData.education} />
      <ContactSection profile={portfolioData.profile} />
    </>
  );
}
