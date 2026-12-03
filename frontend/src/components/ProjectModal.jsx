import { useEffect } from 'react';

/**
 * Clean modal for project notes and links.
 */
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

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
          <span className="mono-meta">{project.repoName}</span>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <h3 id="modal-title" className="modal-title">
          {project.title}
        </h3>
        <p className="modal-summary">{project.summary}</p>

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
          <a
            href={project.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="submit-btn"
          >
            source on github ↗
          </a>
          {project.homepage && (
            <a
              href={project.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-demo-btn"
            >
              live demo ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
