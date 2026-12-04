import { useState } from 'react';

function resolveAsset(src, fallback) {
  const value = src || fallback;
  return value.startsWith('/') ? `${import.meta.env.BASE_URL}${value.slice(1)}` : value;
}

/**
 * Hero section with curved name arc, 3D hover-flip portrait,
 * and click-to-copy `npx satyam` badge.
 */
export default function Hero({ profile }) {
  const [copied, setCopied] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const cliCommand = 'npx satyam';

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-avatar-stage">
        <svg className="hero-arc-svg" viewBox="0 0 320 165" aria-hidden="true">
          <defs>
            <path id="satyamNameArc" d="M 46,152 A 114,114 0 0,1 274,152" />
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
                src={resolveAsset(profile.avatar, '/profile.jpg')}
                alt={profile.name}
                className="hero-portrait"
                width="136"
                height="136"
              />
            </div>
            <div className="avatar-face avatar-back">
              <img
                src={resolveAsset(profile.avatarHover, '/avatar.jpg')}
                alt={`${profile.name} avatar`}
                className="hero-portrait hero-portrait-avatar"
                width="136"
                height="136"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="hero-cli-below">
        <button
          type="button"
          className="cli-badge"
          onClick={handleCopyCli}
          title="Click to copy npx satyam"
        >
          <span className="cli-prompt">%</span>
          <code>{cliCommand}</code>
          <span className="cli-copy-icon" aria-hidden="true">
            {copied ? 'copied' : 'copy'}
          </span>
        </button>
      </div>

      <h1 className="hero-headline">
        {profile.headlinePrefix}{' '}
        <span className="instrument-serif hero-serif">{profile.headlineSerif}</span>
        <br />
        {profile.headlineSuffix}
      </h1>

      <p className="hero-bio">{profile.bio}</p>
    </section>
  );
}
