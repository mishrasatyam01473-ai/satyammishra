import { PROFILE_CONFIG } from '../../config/profile';

function SocialIcon({ name }) {
  switch (name) {
    case 'email':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3.5 6.5 12 13l8.5-6.5" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'orcid':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2ZM8.3 7.6a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9Zm-.75 3.1h1.5v5.95h-1.5Zm3.15 0h2.7c2.3 0 3.7 1.4 3.7 2.98s-1.4 2.97-3.7 2.97H10.7Zm1.5 1.3v3.35h1.15c1.55 0 2.2-.75 2.2-1.67 0-.93-.65-1.68-2.2-1.68Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M21.327 8.566c0-4.339-2.843-5.61-2.843-5.61-1.433-.658-3.894-.935-6.451-.956h-.063c-2.557.021-5.016.298-6.45.956 0 0-2.843 1.272-2.843 5.61 0 .993-.019 2.181.012 3.441.103 4.243.778 8.425 4.701 9.463 1.809.479 3.362.579 4.612.51 2.268-.126 3.541-.809 3.541-.809l-.075-1.646s-1.621.511-3.441.449c-1.804-.062-3.707-.194-3.999-2.409a4.523 4.523 0 0 1-.04-.621s1.77.433 4.014.536c1.372.063 2.658-.08 3.965-.236 2.506-.299 4.688-1.843 4.962-3.254.434-2.223.398-5.424.398-5.424Zm-3.353 5.59h-2.081V9.057c0-1.075-.452-1.62-1.357-1.62-1 0-1.501.647-1.501 1.927v2.79h-2.069V9.364c0-1.28-.501-1.927-1.502-1.927-.905 0-1.357.546-1.357 1.62v5.099H6.026V8.903c0-1.074.273-1.927.823-2.558.566-.631 1.307-.955 2.228-.955 1.065 0 1.872.409 2.405 1.228l.518.869.519-.869c.533-.819 1.34-1.228 2.405-1.228.92 0 1.662.324 2.228.955.55.631.822 1.484.822 2.558v5.253Z" />
        </svg>
      );
  }
}

/**
 * Reusable accessible social and contact pill bar fed from centralized profile data.
 */
export default function SocialLinks({ profile = PROFILE_CONFIG, label = 'elsewhere' }) {
  const socials = profile.socials || PROFILE_CONFIG.socials;
  const email = profile.email ?? PROFILE_CONFIG.email;

  const socialItems = [
    { key: 'github', label: 'GitHub', ariaLabel: 'Satyam Mishra GitHub Profile', url: socials.github },
    { key: 'linkedin', label: 'LinkedIn', ariaLabel: 'Satyam Mishra LinkedIn Profile', url: socials.linkedin },
    { key: 'email', label: 'Email', ariaLabel: `Email ${profile.name}`, url: email ? `mailto:${email}` : '' },
    { key: 'x', label: 'X', ariaLabel: 'Satyam Mishra X Profile', url: socials.x },
    { key: 'instagram', label: 'Instagram', ariaLabel: 'Satyam Mishra Instagram Profile', url: socials.instagram },
    { key: 'mastodon', label: 'Mastodon', ariaLabel: 'Satyam Mishra Mastodon Profile', url: socials.mastodon },
    { key: 'orcid', label: 'ORCID', ariaLabel: 'Satyam Mishra ORCID Profile', url: socials.orcid },
  ].filter((item) => Boolean(item.url));

  return (
    <div className="social-bar" aria-label="Contact and social links">
      <span className="social-bar-label">{label}</span>
      <div className="social-pills-row">
        {socialItems.map((item) => (
          <a
            key={item.key}
            href={item.url}
            target={item.key === 'email' ? undefined : '_blank'}
            rel={item.key === 'email' ? undefined : 'me noopener noreferrer'}
            aria-label={item.ariaLabel}
            title={item.ariaLabel}
            className="social-pill"
          >
            <span className="social-icon-box">
              <SocialIcon name={item.key} />
            </span>
            <span>{item.label}</span>
            <span className="social-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
