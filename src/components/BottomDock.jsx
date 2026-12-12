/**
 * Floating bottom dock with dark / sun-glow light mode toggle on the left of `top`.
 */
export default function BottomDock({ profile, onNavigate, theme = 'dark', onToggleTheme }) {
  const isLight = theme === 'sunlight';

  const handleNav = (e, to) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <div className="bottom-dock-wrap" aria-label="Quick dock">
      <div className="bottom-dock">
        <button
          type="button"
          className="dock-item dock-theme-btn"
          onClick={onToggleTheme}
          aria-pressed={isLight}
          aria-label={isLight ? 'Switch to dark mode' : 'Switch to sun-glow light mode'}
          title={isLight ? 'Switch to dark mode' : 'Switch to sun-glow light mode'}
        >
          {isLight ? (
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          )}
          <span>{isLight ? 'dark' : 'light'}</span>
        </button>
        <span className="dock-sep" aria-hidden="true" />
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
