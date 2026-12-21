import { useEffect } from 'react';
import { buildHomepageStructuredData, buildProjectStructuredData } from '../../utils/seo';

/**
 * Ensures client-side route navigation stays aligned with route-specific JSON-LD schemas,
 * while build-time HTML in index.html and scripts/prerender.mjs provides crawlable initial scripts.
 */
export default function StructuredData({ activeProject = null }) {
  useEffect(() => {
    const schemas = activeProject
      ? buildProjectStructuredData(activeProject)
      : buildHomepageStructuredData();
    const existing = document.querySelectorAll('head script[type="application/ld+json"]');
    if (existing.length === 0) return;

    // Keep static build-time tags intact unless route changed dynamically on the client
    if (!activeProject && existing.length === schemas.length) return;

    for (const node of existing) node.remove();
    for (const schema of schemas) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [activeProject]);

  return null;
}
