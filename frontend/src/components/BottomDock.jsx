/**
 * Floating bottom dock.
 */
export default function BottomDock({ profile }) {
  return (
    <div className="bottom-dock-wrap" aria-label="Quick dock">
      <div className="bottom-dock">
        <a href="#hero" className="dock-item">
          top
        </a>
        <a href="#projects" className="dock-item">
          projects
        </a>
        <a
          href={`${import.meta.env.BASE_URL}Satyam_Mishra_Resume.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-item"
          title="Open Resume PDF"
        >
          resume ↗
        </a>
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-item"
        >
          github ↗
        </a>
        <a href="#contact" className="dock-item dock-accent">
          contact
        </a>
      </div>
    </div>
  );
}
