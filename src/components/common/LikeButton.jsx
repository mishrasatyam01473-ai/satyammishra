import { useSyncExternalStore } from 'react';

const INITIAL_LIKES = 102;
const STORAGE_KEY = 'satyam_portfolio_liked_v1';
const LIKE_EVENT = 'satyam-portfolio-like-change';

function subscribe(callback) {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (e) => {
    if (!e.key || e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(LIKE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(LIKE_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

/**
 * Fixed top-right portfolio like counter limited to one active like per visitor.
 */
export default function LikeButton() {
  const liked = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const count = INITIAL_LIKES + (liked ? 1 : 0);

  const handleToggle = () => {
    const next = !liked;
    try {
      if (next) {
        window.localStorage.setItem(STORAGE_KEY, '1');
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    window.dispatchEvent(new Event(LIKE_EVENT));
  };

  return (
    <button
      type="button"
      className={`like-widget ${liked ? 'is-liked' : ''}`}
      onClick={handleToggle}
      aria-pressed={liked}
      aria-label={
        liked
          ? `Unlike Satyam Mishra's portfolio (${count} likes)`
          : `Like Satyam Mishra's portfolio (${count} likes)`
      }
      title={liked ? 'Liked (click to remove your like)' : 'Like this portfolio'}
    >
      <svg
        className="like-heart-icon"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill={liked ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
      </svg>
      <span className="like-count">{count}</span>
    </button>
  );
}
