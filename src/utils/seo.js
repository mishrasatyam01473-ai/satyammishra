import { PROFILE_CONFIG, VERIFIED_SAME_AS } from '../config/profile.js';
import { portfolioData } from '../data/portfolio.js';

/**
 * Shared SEO metadata and structured data helpers used by runtime and SSR prerendering.
 */
export const BASE_URL = 'https://mishrasatyam.vercel.app';
export const HOME_TITLE = 'Satyam Mishra | React & Full Stack Developer Portfolio';
export const HOME_DESCRIPTION =
  'Satyam Mishra is a React & Full Stack MERN Developer in Mumbai, Maharashtra. Explore Next.js, Node.js, Express, MongoDB projects and BROTOCOL work.';
export const OG_HOME_TITLE = 'Satyam Mishra | React & Full Stack Developer Portfolio';
export const OG_HOME_DESCRIPTION =
  'Satyam Mishra is a React & Full Stack MERN Developer in Mumbai, Maharashtra. Explore Next.js, Node.js, Express, MongoDB projects and BROTOCOL work.';
export const PRIVACY_TITLE = 'Privacy Policy — Satyam Mishra | Portfolio';
export const PRIVACY_DESCRIPTION =
  'Privacy policy for Satyam Mishra’s portfolio describing Formspree contact-form handling, zero tracking cookies, and data deletion requests.';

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
  const websiteId = `${BASE_URL}/#website`;
  const profilePageId = `${BASE_URL}/#profilepage`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'Satyam Mishra',
        alternateName: ['Satyam Mishra Portfolio', 'mishrasatyam.vercel.app'],
        url: `${BASE_URL}/`,
        description: HOME_DESCRIPTION,
        inLanguage: 'en-IN',
        publisher: { '@id': personId },
        sameAs: VERIFIED_SAME_AS,
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${BASE_URL}/?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: `${BASE_URL}/`,
        name: HOME_TITLE,
        inLanguage: 'en-IN',
        isPartOf: { '@id': websiteId },
        dateCreated: '2026-12-03T00:00:00+05:30',
        dateModified: '2026-12-22T00:00:00+05:30',
        mainEntity: { '@id': personId },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.hero-headline', '.hero-bio', '#about .about-lead'],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/#faq`,
        mainEntity: (portfolioData.faqs || []).map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: PROFILE_CONFIG.name,
        givenName: 'Satyam',
        familyName: 'Mishra',
        url: `${BASE_URL}/`,
        mainEntityOfPage: { '@id': profilePageId },
        image: `${BASE_URL}${PROFILE_CONFIG.avatar}`,
        jobTitle: PROFILE_CONFIG.jobTitle,
        knowsLanguage: ['English', 'Hindi'],
        description:
          'Satyam Mishra — React Developer, Full-Stack MERN Developer, Software Engineer, and Web Developer in Vasai, Virar (Vasai-Virar), Mumbai, Maharashtra, India. Developer at BROTOCOL, Product Developer at Quasar Innovative Solutions (Qinso), and B.Sc. IT student at Annasaheb Vartak College.',
        worksFor: [
          {
            '@type': 'Organization',
            '@id': `${PROFILE_CONFIG.organization.url}#organization`,
            name: PROFILE_CONFIG.organization.name,
            url: PROFILE_CONFIG.organization.url,
            description: PROFILE_CONFIG.organization.description,
            areaServed: ['Vasai-Virar', 'Mumbai', 'Maharashtra', 'India'],
          },
          {
            '@type': 'Organization',
            name: 'Quasar Innovative Solutions (Qinso)',
          },
        ],
        homeLocation: {
          '@type': 'Place',
          name: 'Virar East, Vasai-Virar, Mumbai, Maharashtra, India',
        },
        workLocation: {
          '@type': 'Place',
          name: 'Mumbai, Vasai-Virar, Maharashtra, India',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Annasaheb Vartak College (AVC College), Vasai · University of Mumbai',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Vasai-Virar (Virar East), Mumbai',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        knowsAbout: [
          'React.js',
          'Next.js',
          'Vite',
          'JavaScript',
          'MERN Stack',
          'Node.js',
          'Express.js',
          'MongoDB',
          'Mongoose',
          'MySQL',
          'SQL',
          'Java',
          'Python',
          'React Native',
          'Expo',
          'Tailwind CSS',
          'HTML5',
          'CSS3',
          'REST API Design',
          'Role-Based Access Control (RBAC)',
          'Razorpay API',
          'Selenium WebDriver',
          'TestNG',
          'Maven',
          'Dynamic NFC & QR Systems',
          'Website Performance Optimization',
          'Full-Stack Web Development',
          'QA Automation',
        ],
        sameAs: VERIFIED_SAME_AS,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Satyam Mishra — React & Full Stack Developer Portfolio',
            item: `${BASE_URL}/#hero`,
          },
        ],
      },
    ],
  };
}

/**
 * Builds route-specific JSON-LD graphs (SoftwareSourceCode, BreadcrumbList) for project pages.
 */
export function buildProjectStructuredData(project) {
  const canonicalUrl = `${BASE_URL}/projects/${project.slug}`;
  const description = buildProjectDescription(project);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode',
        name: project.title,
        description,
        url: canonicalUrl,
        ...(project.htmlUrl ? { codeRepository: project.htmlUrl } : {}),
        programmingLanguage: project.stack || [],
        author: {
          '@type': 'Person',
          name: PROFILE_CONFIG.name,
          url: `${BASE_URL}/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${BASE_URL}/#projects` },
          { '@type': 'ListItem', position: 3, name: project.title, item: canonicalUrl },
        ],
      },
    ],
  };
}

/**
 * Builds JSON-LD WebPage + BreadcrumbList schema for /privacy.
 */
export function buildPrivacyStructuredData() {
  const canonicalUrl = `${BASE_URL}/privacy`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: PRIVACY_TITLE,
        description: PRIVACY_DESCRIPTION,
        dateModified: '2026-12-22T00:00:00+05:30',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: canonicalUrl },
        ],
      },
    ],
  };
}
