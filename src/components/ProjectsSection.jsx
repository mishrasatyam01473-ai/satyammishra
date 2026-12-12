import { useEffect, useMemo, useRef, useState } from 'react';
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
 * Interactive filterable project explorer with search, category tabs,
 * clickable stack chips, and cursor spotlight illumination.
 */
export default function ProjectsSection({
  projects,
  onSelectProject,
  onNavigate,
  query,
  onQueryChange,
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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

  const handleTechClick = (tech) => {
    const cleaned = tech.replace(/\(.*?\)/g, '').replace('.js', '').trim();
    if (query.trim().toLowerCase() === cleaned.toLowerCase()) {
      onQueryChange('');
    } else {
      onQueryChange(cleaned);
    }
  };

  return (
    <section id="projects" className="section-shell reveal-section">
      <div className="section-header section-header-split">
        <div>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="mono-meta section-count-meta">
            Showing {filtered.length} of {projects.length} builds · click any tag or card to inspect
          </p>
        </div>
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

        <div className="project-search-wrap">
          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Filter by stack or title..."
            aria-label="Filter projects by technology or title"
            className="project-search-input"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className="project-search-clear"
              aria-label="Clear search filter"
            >
              ✕
            </button>
          ) : (
            <kbd className="project-search-kbd" aria-hidden="true">/</kbd>
          )}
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
          {filtered.map((project, index) => {
            const codeUrl = safeHttpUrl(project.htmlUrl);
            const liveUrl = safeHttpUrl(project.homepage);
            const isSpotlight = activeFilter === 'all' && !query.trim() && index === 0;
            return (
              <article
                key={project.id || project.repoName}
                className={`repo-card spotlight-card ${isSpotlight ? 'is-featured-wide' : ''}`}
                onMouseMove={handleCardSpotlight}
              >
                <div className="repo-card-top">
                  <div className="repo-title-group">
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
                    {liveUrl && <span className="repo-live-badge">live</span>}
                  </div>
                  <span className="mono-meta">
                    {project.year} · {project.language || 'Web'}
                  </span>
                </div>

                <p className="repo-summary">{project.summary}</p>

                <div className="tag-row">
                  {(project.stack || []).slice(0, 6).map((tech) => {
                    const cleaned = tech.replace(/\(.*?\)/g, '').replace('.js', '').trim().toLowerCase();
                    const isMatched = Boolean(query.trim()) && cleaned.includes(query.trim().toLowerCase());
                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => handleTechClick(tech)}
                        className={`tech-chip tech-chip-btn ${isMatched ? 'is-active' : ''}`}
                        title={`Filter builds using ${tech}`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>

                <div className="repo-actions">
                  <button
                    type="button"
                    className="repo-link-btn"
                    onClick={() => onSelectProject(project)}
                  >
                    quick inspect
                  </button>
                  {project.slug && (
                    <a
                      href={`/projects/${project.slug}`}
                      className="repo-link-btn"
                      onClick={(e) => {
                        if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        onNavigate(`/projects/${project.slug}`);
                      }}
                    >
                      case study →
                    </a>
                  )}
                  {codeUrl && (
                    <a
                      href={codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-link-btn"
                    >
                      github ↗
                    </a>
                  )}
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-link-btn accent"
                    >
                      live ↗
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
