/**
 * Floating bottom dock.
 */
export default function BottomDock({ profile, onNavigate }) {
  const handleNav = (e, to) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <div className="bottom-dock-wrap" aria-label="Quick dock">
      <div className="bottom-dock">
        <a href="/" className="dock-item" onClick={(e) => handleNav(e, '/')}>
          top
        </a>
        <a href="/#projects" className="dock-item" onClick={(e) => handleNav(e, '/#projects')}>
          work
        </a>
        <a
          href="/Satyam_Mishra_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="dock-item"
          title="Open Resume PDF"
        >
          resume pdf ↗
        </a>
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-item"
        >
          github profile ↗
        </a>
        <a
          href="/#contact"
          className="dock-item dock-accent"
          onClick={(e) => handleNav(e, '/#contact')}
        >
          get in touch
        </a>
      </div>
    </div>
  );
}
