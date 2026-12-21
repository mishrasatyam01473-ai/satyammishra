import { useEffect } from 'react';

/**
 * Progressively enhances `.reveal-section` elements with IntersectionObserver
 * while leaving initial DOM sections visible for crawlers and non-JS clients.
 */
export function useRevealSections(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;

    const nodes = Array.from(document.querySelectorAll('.reveal-section'));
    const viewH = window.innerHeight || 800;
    for (const el of nodes) {
      if (el.getBoundingClientRect().top < viewH * 0.95) {
        el.classList.add('is-visible');
      }
    }
    document.documentElement.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    for (const el of nodes) {
      if (!el.classList.contains('is-visible')) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [enabled]);
}
