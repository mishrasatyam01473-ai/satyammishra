import { useEffect, useRef, useState } from 'react';

/**
 * Hero section with curved name arc, 3D hover-flip portrait,
 * interactive `npx satyam` terminal preview card, and quick-explore stats.
 */
export default function Hero({ profile, projectCount = 0, liveCount = 0, onExplore }) {
  const [copied, setCopied] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const copyTimerRef = useRef(0);
  const cliCommand = 'npx satyam';

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopied(true);
    clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-status-pill">
        <span className="status-dot" aria-hidden="true" />
        <span>Mumbai, India · Open to Full-Stack Roles &amp; Builds</span>
      </div>

      <div className="hero-avatar-stage">
        <div className="hero-avatar-glow" aria-hidden="true" />
        <svg className="hero-arc-svg" viewBox="0 0 340 175" aria-hidden="true">
          <defs>
            <path id="satyamNameArc" d="M 42,162 A 128,128 0 0,1 298,162" />
          </defs>
          <text className="hero-arc-text">
            <textPath href="#satyamNameArc" startOffset="50%" textAnchor="middle">
              SATYAM MISHRA
            </textPath>
          </text>
        </svg>

        <div
          className={`avatar-ring ${flipped ? 'is-flipped' : ''}`}
          tabIndex={0}
          role="button"
          aria-pressed={flipped}
          onClick={() => setFlipped((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((prev) => !prev);
            }
          }}
          aria-label="Hover or tap to flip between profile photo and avatar"
        >
          <div className="avatar-flip-inner">
            <div className="avatar-face avatar-front">
              <img
                src={profile.avatar || '/profile.webp'}
                alt="Satyam Mishra portrait"
                className="hero-portrait"
                width="156"
                height="156"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <div className="avatar-face avatar-back">
              <img
                src={profile.avatarHover || '/avatar.webp'}
                alt={`${profile.name} illustrated avatar`}
                className="hero-portrait hero-portrait-avatar"
                width="156"
                height="156"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="hero-cli-below">
        <div className="cli-pill-group">
          <button
            type="button"
            className="cli-badge"
            onClick={handleCopyCli}
            title="Click to copy npx satyam"
          >
            <span className="cli-prompt">%</span>
            <code>{cliCommand}</code>
            <span className="cli-copy-icon" aria-hidden="true">
              {copied ? 'copied ✓' : 'copy'}
            </span>
          </button>
          <button
            type="button"
            className={`cli-run-btn ${terminalOpen ? 'is-open' : ''}`}
            onClick={() => setTerminalOpen((prev) => !prev)}
            aria-expanded={terminalOpen}
            title="Preview terminal card"
          >
            {terminalOpen ? 'close ✕' : 'run ▸'}
          </button>
        </div>

        {terminalOpen && (
          <div className="hero-terminal-card" role="region" aria-label="Interactive terminal card preview">
            <div className="terminal-topbar">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="mono-meta">satyam@mumbai ~ npx satyam</span>
            </div>
            <div className="terminal-body">
              <p>
                <span className="term-key">Role</span> Product Developer @ <strong>Qinso</strong> (Sept 2026 – Present)
              </p>
              <p>
                <span className="term-key">Stack</span> React.js, Next.js, Node.js, Express, MongoDB, Python
              </p>
              <p>
                <span className="term-key">Featured</span> Qinso E-Billing &amp; GeoMapping · Dynamic NFC &amp; QR
              </p>
              <div className="terminal-actions">
                <a
                  href="/#projects"
                  onClick={(e) => {
                    if (!onExplore || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onExplore('/#projects');
                  }}
                >
                  browse projects →
                </a>
                <a
                  href="/#contact"
                  onClick={(e) => {
                    if (!onExplore || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onExplore('/#contact');
                  }}
                >
                  send message →
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <h1 className="hero-headline">
        {profile.headlinePrefix}{' '}
        <span className="instrument-serif hero-serif">{profile.headlineSerif}</span>
        <br />
        {profile.headlineSuffix}
      </h1>

      <p className="hero-bio">{profile.bio}</p>

      <div className="hero-metrics-strip" aria-label="Portfolio highlights">
        <a
          href="/#projects"
          className="metric-card"
          onClick={(e) => {
            if (!onExplore || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onExplore('/#projects');
          }}
        >
          <span className="metric-value">{projectCount}</span>
          <span className="metric-label">Shipped Projects</span>
        </a>
        <a
          href="/#projects"
          className="metric-card"
          onClick={(e) => {
            if (!onExplore || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onExplore('/#projects');
          }}
        >
          <span className="metric-value">{liveCount}</span>
          <span className="metric-label">Live Deployments</span>
        </a>
        <a
          href="/#experience"
          className="metric-card"
          onClick={(e) => {
            if (!onExplore || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onExplore('/#experience');
          }}
        >
          <span className="metric-value">+35%</span>
          <span className="metric-label">Workflow Speedup</span>
        </a>
        <a
          href="/#education"
          className="metric-card"
          onClick={(e) => {
            if (!onExplore || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onExplore('/#education');
          }}
        >
          <span className="metric-value">90%</span>
          <span className="metric-label">HSC · B.Sc. IT</span>
        </a>
      </div>
    </section>
  );
}
