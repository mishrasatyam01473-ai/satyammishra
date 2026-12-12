import { useMemo, useState } from 'react';
import { safeHttpUrl } from '../utils/safeUrl';

const FILTERS = [
  { key: 'all', label: 'all' },
  { key: 'web', label: 'web' },
  { key: 'fullstack', label: 'full-stack' },
  { key: 'ai', label: 'python & ai' },
  { key: 'live', label: 'live' },
];

let spotlightRaf = 0;
function handleCardSpotlight(e) {
  const card = e.currentTarget;
  const { clientX, clientY } = e;
  if (spotlightRaf) return;
  spotlightRaf = requestAnimationFrame(() => {
    spotlightRaf = 0;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${clientX - rect.left}px`);
    card.style.setProperty('--my', `${clientY - rect.top}px`);
  });
}

/**
 * Filterable GitHub repository grid with coral filter capsule & cursor spotlight.
 */
export default function ProjectsSection({
  projects,
  onSelectProject,
  onNavigate,
  query,
  onQueryChange,
}) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((proj) => {
      const matchesFilter =
        activeFilter === 'all'
          ? true
          : activeFilter === 'live'
            ? Boolean(proj.homepage)
            : proj.category === activeFilter;

      if (!matchesFilter) return false;
      if (!q) return true;

      const haystack = `${proj.title} ${proj.repoName} ${proj.summary} ${(proj.stack || []).join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, activeFilter, query]);

  return (
    <section id="projects" className="section-shell reveal-section">
      <div className="section-header">
        <h2 className="section-heading">Featured Projects</h2>
      </div>

      <div className="filter-toolbar">
        <div className="filter-capsule" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={activeFilter === f.key}
              className={`filter-pill ${activeFilter === f.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>Nothing matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="text-btn"
            onClick={() => {
              setActiveFilter('all');
              onQueryChange('');
            }}
          >
            clear filters
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filtered.map((project) => {
            const codeUrl = safeHttpUrl(project.htmlUrl);
            const liveUrl = safeHttpUrl(project.homepage);
            return (
              <article
                key={project.id || project.repoName}
                className="repo-card spotlight-card"
                onMouseMove={handleCardSpotlight}
              >
                <div className="repo-card-top">
                  <h3 className="repo-title">
                    {project.slug ? (
                      <a
                        href={`/projects/${project.slug}`}
                        onClick={(e) => {
                          if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                          e.preventDefault();
                          onNavigate(`/projects/${project.slug}`);
                        }}
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <span className="mono-meta">
                    {project.stars > 0 ? `★ ${project.stars} · ` : ''}
                    {project.language || 'Web'}
                  </span>
                </div>

                <p className="repo-summary">{project.summary}</p>

                <div className="tag-row">
                  {(project.stack || []).slice(0, 6).map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="repo-actions">
                  <button
                    type="button"
                    className="repo-link-btn"
                    onClick={() => onSelectProject(project)}
                  >
                    notes
                  </button>
                  {codeUrl && (
                    <a
                      href={codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-link-btn"
                    >
                      {project.repoName} ↗
                    </a>
                  )}
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-link-btn accent"
                    >
                      {project.title} live ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
