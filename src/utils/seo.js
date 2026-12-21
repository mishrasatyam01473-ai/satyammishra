/**
 * Shared SEO metadata helpers used by both client runtime and SSR prerendering.
 */
export const BASE_URL = 'https://mishrasatyam.vercel.app';
export const HOME_TITLE = 'Satyam Mishra | React & Full-Stack Developer in Mumbai';
export const HOME_DESCRIPTION =
  'Explore the portfolio of Satyam Mishra, a Full Stack Developer from India specializing in React.js, JavaScript, Node.js, Express.js and MongoDB. Discover projects, skills and experience.';
export const OG_HOME_TITLE = 'Satyam Mishra | React & Full-Stack Developer';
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
