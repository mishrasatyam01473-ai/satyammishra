import { useEffect, useState } from 'react';

/**
 * Minimalist loading curtain displaying "नमस्ते." followed by a staggered 4-column wipe.
 */
export default function IntroLoader({ onDone }) {
  const [wiping, setWiping] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const wipeTimer = setTimeout(() => setWiping(true), 800);
    const doneTimer = setTimeout(() => {
      setDismissed(true);
      onDone?.();
    }, 1500);

    return () => {
      clearTimeout(wipeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  if (dismissed) return null;

  return (
    <div
      className={`intro-loader ${wiping ? 'is-wiping' : ''}`}
      onClick={() => {
        setWiping(true);
        setTimeout(() => {
          setDismissed(true);
          onDone?.();
        }, 450);
      }}
      role="presentation"
      title="Click to skip intro"
    >
      <div className="intro-panel" style={{ '--delay': '0ms' }} />
      <div className="intro-panel" style={{ '--delay': '70ms' }} />
      <div className="intro-panel" style={{ '--delay': '140ms' }} />
      <div className="intro-panel" style={{ '--delay': '210ms' }} />
      <div className="intro-word-wrap">
        <span className="intro-word" lang="hi">
          नमस्ते.
        </span>
      </div>
    </div>
  );
}
