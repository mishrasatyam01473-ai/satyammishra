import { useEffect } from 'react';
import {
  BASE_URL,
  buildProjectDescription,
  buildProjectTitle,
  HOME_DESCRIPTION,
  HOME_TITLE,
  OG_HOME_DESCRIPTION,
  OG_HOME_TITLE,
} from '../../utils/seo';

/**
 * Synchronizes document title, meta description, canonical URL, Open Graph,
 * and Twitter/X tags cleanly during client-side route navigation.
 * Initial static HTML tags are baked into index.html and scripts/prerender.mjs.
 */
export default function SEO({ activeProject = null }) {
  useEffect(() => {
    const pageTitle = activeProject ? buildProjectTitle(activeProject) : HOME_TITLE;
    const pageDescription = activeProject
      ? buildProjectDescription(activeProject)
      : HOME_DESCRIPTION;
    const ogTitle = activeProject ? pageTitle : OG_HOME_TITLE;
    const ogDescription = activeProject ? pageDescription : OG_HOME_DESCRIPTION;
    const ogType = activeProject ? 'article' : 'website';
    const canonicalUrl = activeProject
      ? `${BASE_URL}/projects/${activeProject.slug}`
      : `${BASE_URL}/`;

    document.title = pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('link[rel="alternate"][hreflang="en-IN"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('link[rel="alternate"][hreflang="x-default"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:type"]')?.setAttribute('content', ogType);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', ogTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', ogDescription);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', ogTitle);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', ogDescription);
  }, [activeProject]);

  return null;
}
