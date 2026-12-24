import { useEffect, useRef } from 'react';
import {
  buildHomepageStructuredData,
  buildPrivacyStructuredData,
  buildProjectStructuredData,
} from '../../utils/seo';

/**
 * Updates JSON-LD structured data during client-side navigation while leaving
 * build-time HTML in index.html and scripts/prerender.mjs untouched at startup.
 */
export default function StructuredData({ activeProject = null, isPrivacyPage = false }) {
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const existing = document.querySelectorAll('head script[type="application/ld+json"]');
    if (existing.length === 0) return;

    const graphSchema = isPrivacyPage
      ? buildPrivacyStructuredData()
      : activeProject
        ? buildProjectStructuredData(activeProject)
        : buildHomepageStructuredData();

    for (const node of existing) node.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(graphSchema);
    document.head.appendChild(script);
  }, [activeProject, isPrivacyPage]);

  return null;
}
