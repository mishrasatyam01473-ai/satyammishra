import { useEffect, useRef } from 'react';
import { navigateOnClick } from '../../utils/navigation';
import { safeHttpUrl } from '../../utils/safeUrl';

/**
 * Interactive project quick-inspect modal with problem/architecture notes and case-study link.
 */
export default function ProjectModal({ project, onClose, onNavigate }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const prevFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (prevFocused instanceof HTMLElement) {
        prevFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const repoUrl = safeHttpUrl(project.htmlUrl);
  const demoUrl = safeHttpUrl(project.homepage);

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top">
          <span className="mono-meta">
            {project.year} · {project.repoName}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <h3 id="modal-title" className="modal-title">
          {project.title}
        </h3>
        <p className="modal-summary">{project.summary}</p>

        {project.problem && (
          <div className="modal-section-note">
            <span className="mono-meta">Problem</span>
            <p>{project.problem}</p>
          </div>
        )}

        {project.architecture && (
          <div className="modal-section-note">
            <span className="mono-meta">Architecture</span>
            <p>{project.architecture}</p>
          </div>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <ul className="modal-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <div className="tag-row">
          {(project.stack || []).map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="modal-footer">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="submit-btn"
            >
              source on github ↗
            </a>
          )}
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-demo-btn"
            >
              live demo ↗
            </a>
          )}
          {project.slug && (
            <a
              href={`/projects/${project.slug}`}
              className="modal-case-btn"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0 && onNavigate) {
                  onClose();
                }
                navigateOnClick(e, onNavigate, `/projects/${project.slug}`);
              }}
            >
              full case study →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
