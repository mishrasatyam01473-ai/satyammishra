import { useEffect, useRef, useState } from 'react';
import { navigateOnClick } from '../../utils/navigation';

const NAV_ITEMS = [
  { id: 'hero', label: 'home' },
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'contact', label: 'contact' },
];

/**
 * Sticky top navigation with cached-layout scroll progress bar and active section indicator.
 */
export default function Navbar({ isProjectPage = false, onNavigate }) {
  const [activeId, setActiveId] = useState(isProjectPage ? 'projects' : 'hero');
  const progressFillRef = useRef(null);
  const maxScrollRef = useRef(0);

  useEffect(() => {
    let rafId = 0;

    const measureMaxScroll = () => {
      maxScrollRef.current = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const updateProgress = () => {
      rafId = 0;
      const fill = progressFillRef.current;
      if (!fill) return;
      const maxScroll = maxScrollRef.current;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    const onResize = () => {
      measureMaxScroll();
      onScroll();
    };

    measureMaxScroll();
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let resizeObserver = null;
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(document.documentElement);
    }

    if (isProjectPage) {
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        resizeObserver?.disconnect();
        cancelAnimationFrame(rafId);
      };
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
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [isProjectPage]);

  const currentActive = isProjectPage ? 'projects' : activeId;

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true">
        <div ref={progressFillRef} className="scroll-progress-fill" />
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
                onClick={(e) => navigateOnClick(e, onNavigate, href)}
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
