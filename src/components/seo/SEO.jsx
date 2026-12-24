import { useEffect, useRef } from 'react';
import {
  BASE_URL,
  buildProjectDescription,
  buildProjectTitle,
  HOME_DESCRIPTION,
  HOME_TITLE,
  PRIVACY_DESCRIPTION,
  PRIVACY_TITLE,
} from '../../utils/seo';

/**
 * Synchronizes document metadata during client-side route transitions.
 * Initial static HTML tags are baked into index.html and scripts/prerender.mjs.
 */
export default function SEO({ activeProject = null, isPrivacyPage = false }) {
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const pageTitle = isPrivacyPage
      ? PRIVACY_TITLE
      : activeProject
        ? buildProjectTitle(activeProject)
        : HOME_TITLE;
    const pageDescription = isPrivacyPage
      ? PRIVACY_DESCRIPTION
      : activeProject
        ? buildProjectDescription(activeProject)
        : HOME_DESCRIPTION;
    const ogType = activeProject ? 'article' : 'website';
    const canonicalUrl = isPrivacyPage
      ? `${BASE_URL}/privacy`
      : activeProject
        ? `${BASE_URL}/projects/${activeProject.slug}`
        : `${BASE_URL}/`;

    document.title = pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('link[rel="alternate"][hreflang="en-IN"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('link[rel="alternate"][hreflang="x-default"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:type"]')?.setAttribute('content', ogType);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', pageDescription);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', pageTitle);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', pageDescription);
  }, [activeProject, isPrivacyPage]);

  return null;
}
