import { navigateOnClick } from '../../utils/navigation';

/**
 * Floating bottom dock.
 */
export default function BottomDock({ profile, onNavigate }) {
  return (
    <div className="bottom-dock-wrap" aria-label="Quick dock">
      <div className="bottom-dock">
        <a href="/" className="dock-item" onClick={(e) => navigateOnClick(e, onNavigate, '/')}>
          top
        </a>
        <a href="/#projects" className="dock-item" onClick={(e) => navigateOnClick(e, onNavigate, '/#projects')}>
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
          rel="me noopener noreferrer"
          className="dock-item"
        >
          github ↗
        </a>
        <a
          href="/#contact"
          className="dock-item dock-accent"
          onClick={(e) => navigateOnClick(e, onNavigate, '/#contact')}
        >
          get in touch
        </a>
      </div>
    </div>
  );
}
