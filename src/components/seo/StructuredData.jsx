import { useEffect } from 'react';
import { buildHomepageStructuredData, buildProjectStructuredData } from '../../utils/seo';

/**
 * Ensures client-side route navigation stays aligned with route-specific JSON-LD schemas,
 * while build-time HTML in index.html and scripts/prerender.mjs provides crawlable initial scripts.
 */
export default function StructuredData({ activeProject = null }) {
  useEffect(() => {
    const graphSchema = activeProject
      ? buildProjectStructuredData(activeProject)
      : buildHomepageStructuredData();
    const existing = document.querySelectorAll('head script[type="application/ld+json"]');
    if (existing.length === 0) return;

    // Keep static build-time graph intact unless route changed dynamically on the client
    if (!activeProject && existing.length === 1) return;

    for (const node of existing) node.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(graphSchema);
    document.head.appendChild(script);
  }, [activeProject]);

  return null;
}
