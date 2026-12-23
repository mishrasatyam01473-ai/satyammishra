import { safeHttpUrl } from '../utils/safeUrl';

/**
 * Dedicated indexable project case-study page rendered at /projects/<slug>.
 */
export default function ProjectDetailPage({ project, otherProjects = [], onNavigate }) {
  const codeUrl = safeHttpUrl(project.htmlUrl);
  const liveUrl = safeHttpUrl(project.homepage);

  const handleInternalLink = (e, to) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <article className="project-detail-shell">
      <nav aria-label="Breadcrumb" className="breadcrumb-nav project-breadcrumb">
        <a href="/" onClick={(e) => handleInternalLink(e, '/')}>
          Home
        </a>
        <span className="breadcrumb-sep" aria-hidden="true">/</span>
        <a href="/#projects" onClick={(e) => handleInternalLink(e, '/#projects')}>
          Projects
        </a>
        <span className="breadcrumb-sep" aria-hidden="true">/</span>
        <span aria-current="page">{project.title}</span>
      </nav>

      <header className="project-detail-hero">
        <p className="mono-meta">
          {project.year} · {project.language || 'Web'} · {project.repoName}
        </p>
        <h1 className="project-detail-title">{project.title}</h1>
        <p className="project-detail-lead">{project.summary}</p>

        <div className="modal-footer">
          {codeUrl && (
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="submit-btn"
            >
              source on github ↗
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-demo-btn"
            >
              live demo ↗
            </a>
          )}
          <a
            href="/#projects"
            className="repo-link-btn"
            onClick={(e) => handleInternalLink(e, '/#projects')}
          >
            ← all projects
          </a>
        </div>
      </header>

      {project.problem && (
        <section className="section-shell project-detail-block">
          <div className="section-header">
            <h2 className="section-heading">Problem &amp; Purpose</h2>
          </div>
          <p className="exp-summary">{project.problem}</p>
        </section>
      )}

      {project.architecture && (
        <section className="section-shell project-detail-block">
          <div className="section-header">
            <h2 className="section-heading">Architecture &amp; Implementation</h2>
          </div>
          <p className="exp-summary">{project.architecture}</p>
        </section>
      )}

      {project.highlights && project.highlights.length > 0 && (
        <section className="section-shell project-detail-block">
          <div className="section-header">
            <h2 className="section-heading">Key Features</h2>
          </div>
          <ul className="exp-sublist project-feature-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="section-shell project-detail-block">
        <div className="section-header">
          <h2 className="section-heading">Technologies Used</h2>
        </div>
        <div className="tag-row">
          {(project.stack || []).map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>
      </section>

      <section className="section-shell project-detail-block">
        <div className="section-header">
          <h2 className="section-heading">Built by Satyam Mishra</h2>
        </div>
        <p className="exp-summary">
          Developed by{' '}
          <a
            href="/#about"
            className="project-inline-link"
            onClick={(e) => handleInternalLink(e, '/#about')}
          >
            Satyam Mishra
          </a>{' '}
          (React &amp; Full-Stack MERN Developer in Vasai-Virar, Mumbai, Maharashtra) as part of
          an engineering portfolio featuring{' '}
          <a
            href="/#skills"
            className="project-inline-link"
            onClick={(e) => handleInternalLink(e, '/#skills')}
          >
            React.js, Next.js, JavaScript, Node.js, Express, MongoDB, and Python
          </a>{' '}
          plus{' '}
          <a
            href="/#experience"
            className="project-inline-link"
            onClick={(e) => handleInternalLink(e, '/#experience')}
          >
            BROTOCOL and Qinso production work
          </a>
          . For hiring or freelance inquiries,{' '}
          <a
            href="/#contact"
            className="project-inline-link"
            onClick={(e) => handleInternalLink(e, '/#contact')}
          >
            reach out directly
          </a>
          .
        </p>
      </section>

      {otherProjects.length > 0 && (
        <section className="section-shell project-detail-block">
          <div className="section-header">
            <h2 className="section-heading">More Featured Projects</h2>
          </div>
          <div className="editorial-rows">
            {otherProjects.map((item) => (
              <div key={item.slug} className="exp-row">
                <div className="exp-date">{item.year}</div>
                <div className="exp-body">
                  <h3 className="exp-role">
                    <a
                      href={`/projects/${item.slug}`}
                      className="project-inline-link"
                      onClick={(e) => handleInternalLink(e, `/projects/${item.slug}`)}
                    >
                      {item.title} →
                    </a>
                  </h3>
                  <p className="exp-summary">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
