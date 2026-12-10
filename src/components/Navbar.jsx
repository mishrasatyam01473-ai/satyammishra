import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'hero', label: 'home' },
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'contact', label: 'contact' },
];

/**
 * Sticky top navigation with scroll-progress bar and active section indicator.
 */
export default function Navbar({ isProjectPage = false, onNavigate }) {
  const [activeId, setActiveId] = useState(isProjectPage ? 'projects' : 'hero');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setProgress(pct);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (isProjectPage) {
      return () => window.removeEventListener('scroll', onScroll);
    }

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    for (const sec of sections) observer.observe(sec);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [isProjectPage]);

  const currentActive = isProjectPage ? 'projects' : activeId;

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true">
        <div className="scroll-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <header className="top-nav">
        <nav aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const href = item.id === 'hero' ? '/' : `/#${item.id}`;
            return (
              <a
                key={item.id}
                href={href}
                className={`nav-link ${currentActive === item.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate(href);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </header>
    </>
  );
}
