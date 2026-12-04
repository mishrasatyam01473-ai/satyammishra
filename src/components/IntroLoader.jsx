import { useEffect, useRef, useState } from 'react';

/**
 * Fast loading curtain displaying "नमस्ते." followed by a staggered 4-column wipe.
 */
export default function IntroLoader() {
  const [wiping, setWiping] = useState(false);
  const [dismissed, setDismissed] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const skipTimerRef = useRef(0);

  useEffect(() => {
    if (dismissed) return undefined;

    const wipeTimer = setTimeout(() => setWiping(true), 220);
    const doneTimer = setTimeout(() => setDismissed(true), 680);

    return () => {
      clearTimeout(wipeTimer);
      clearTimeout(doneTimer);
      clearTimeout(skipTimerRef.current);
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div
      className={`intro-loader ${wiping ? 'is-wiping' : ''}`}
      onClick={() => {
        if (wiping) return;
        setWiping(true);
        clearTimeout(skipTimerRef.current);
        skipTimerRef.current = setTimeout(() => setDismissed(true), 320);
      }}
      role="presentation"
      title="Click to skip intro"
    >
      <div className="intro-panel" style={{ '--delay': '0ms' }} />
      <div className="intro-panel" style={{ '--delay': '45ms' }} />
      <div className="intro-panel" style={{ '--delay': '90ms' }} />
      <div className="intro-panel" style={{ '--delay': '135ms' }} />
      <div className="intro-word-wrap">
        <span className="intro-word" lang="hi">
          नमस्ते.
        </span>
      </div>
    </div>
  );
}
