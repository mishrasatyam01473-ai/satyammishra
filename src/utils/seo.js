/**
 * Shared SEO metadata helpers used by both client runtime and SSR prerendering.
 */
export const BASE_URL = 'https://mishrasatyam.vercel.app';
export const HOME_TITLE = 'Satyam Mishra | Full Stack Developer & React Developer';
export const HOME_DESCRIPTION =
  "Explore Satyam Mishra's portfolio — Full Stack Developer in Vasai-Virar, Maharashtra specializing in React.js, JavaScript, Node.js, Express & MongoDB.";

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
