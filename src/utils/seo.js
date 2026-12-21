import { PROFILE_CONFIG, VERIFIED_SAME_AS } from '../config/profile.js';

/**
 * Shared SEO metadata and structured data helpers used by runtime and SSR prerendering.
 */
export const BASE_URL = 'https://mishrasatyam.vercel.app';
export const HOME_TITLE = 'Satyam Mishra | Full Stack Developer Portfolio';
export const HOME_DESCRIPTION =
  'Explore the portfolio of Satyam Mishra, a Full Stack Developer from India specializing in React.js, JavaScript, Node.js, Express.js and MongoDB. Discover projects, skills and experience.';
export const OG_HOME_TITLE = 'Satyam Mishra | Full Stack Developer Portfolio';
export const OG_HOME_DESCRIPTION =
  "Explore Satyam Mishra's portfolio, development projects, technical skills, and expertise in React.js, JavaScript, Node.js, Express.js, and MongoDB.";

/**
 * Generates a unique, non-repetitive page title for an individual project route.
 */
export function buildProjectTitle(project) {
  return `${project.title} — Satyam Mishra | Portfolio`;
}

/**
 * Builds a concise project meta description capped at 156 characters without trailing punctuation artifacts.
 */
export function buildProjectDescription(project) {
  const stack = (project.stack || []).slice(0, 3).join(', ');
  const full = `${project.summary} Stack: ${stack}.`;
  if (full.length <= 156) return full;
  const trimmed = full.slice(0, 155);
  const cleanCut = trimmed.slice(0, trimmed.lastIndexOf(' ')).replace(/[,;:\s]+$/, '');
  return `${cleanCut}.`;
}

/**
 * Builds canonical homepage JSON-LD graphs (WebSite, ProfilePage, Person, BreadcrumbList).
 */
export function buildHomepageStructuredData() {
  const personId = `${BASE_URL}/#person`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: 'Satyam Mishra Portfolio',
      url: `${BASE_URL}/`,
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${BASE_URL}/#profilepage`,
      url: `${BASE_URL}/`,
      name: HOME_TITLE,
      dateCreated: '2026-12-03T00:00:00+05:30',
      dateModified: '2026-12-21T00:00:00+05:30',
      mainEntity: { '@id': personId },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': personId,
      name: PROFILE_CONFIG.name,
      url: `${BASE_URL}/`,
      image: `${BASE_URL}${PROFILE_CONFIG.avatar}`,
      jobTitle: PROFILE_CONFIG.jobTitle,
      description:
        'Full Stack Developer, React Developer, and Web Developer in Mumbai, India. Product Developer at Quasar Innovative Solutions (Qinso).',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      knowsAbout: [
        'React.js',
        'Next.js',
        'JavaScript',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Java',
        'Python',
        'REST API Design',
        'Full-Stack Web Development',
      ],
      sameAs: VERIFIED_SAME_AS,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${BASE_URL}/#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Satyam Mishra — Full Stack Developer Portfolio',
          item: `${BASE_URL}/#hero`,
        },
      ],
    },
  ];
}

/**
 * Builds route-specific JSON-LD graphs (SoftwareSourceCode, BreadcrumbList) for project pages.
 */
export function buildProjectStructuredData(project) {
  const canonicalUrl = `${BASE_URL}/projects/${project.slug}`;
  const description = buildProjectDescription(project);

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: project.title,
      description,
      url: canonicalUrl,
      codeRepository: project.htmlUrl,
      programmingLanguage: project.stack || [],
      author: {
        '@type': 'Person',
        name: PROFILE_CONFIG.name,
        url: `${BASE_URL}/`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${BASE_URL}/#projects` },
        { '@type': 'ListItem', position: 3, name: project.title, item: canonicalUrl },
      ],
    },
  ];
}
