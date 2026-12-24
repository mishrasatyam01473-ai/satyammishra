/**
 * Shared client-side navigation helper that preserves modified/middle clicks and external opens.
 */
export function navigateOnClick(event, onNavigate, target) {
  if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  onNavigate(target);
}

/**
 * Normalizes a skill or stack label for project search filtering.
 */
export function normalizeTechToken(value = '') {
  return String(value).replace(/\(.*?\)/g, '').replace('.js', '').trim();
}
