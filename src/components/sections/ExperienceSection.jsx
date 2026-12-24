/**
 * Editorial hairline timeline for work and teaching experience.
 */
export default function ExperienceSection({ experience = [], onNavigate }) {
  if (!experience.length) return null;

  const handleInternalLink = (e, to) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <section id="experience" className="section-shell reveal-section">
      <div className="section-header section-header-split">
        <h2 id="experience-heading" className="section-heading">My Development Journey</h2>
        <div className="section-action-links">
          <a
            href="/Satyam_Mishra_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-section-link mono-meta"
          >
            resume pdf ↗
          </a>
        </div>
      </div>

      <div className="editorial-rows timeline-rows">
        {experience.map((item) => (
          <article key={`${item.company}-${item.role}`} className="exp-row timeline-row">
            <div className="exp-date">
              <span className={`timeline-dot ${/present/i.test(item.period) ? 'is-live' : ''}`} aria-hidden="true" />
              <span>{item.period}</span>
            </div>
            <div className="exp-body">
              <h3 className="exp-role">
                {item.role}{' '}
                <span className="exp-company">
                  ·{' '}
                  {item.companyUrl ? (
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-section-link"
                    >
                      {item.company} ↗
                    </a>
                  ) : (
                    item.company
                  )}
                </span>
              </h3>
              <p className="exp-summary">{item.summary}</p>

              {item.projects && item.projects.length > 0 && (
                <ul className="exp-sublist">
                  {item.projects.map((proj) => (
                    <li key={proj.name}>
                      <strong>{proj.name}</strong> — {proj.description}
                    </li>
                  ))}
                </ul>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <ul className="exp-sublist">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="section-cross-links">
        <a
          href="/#projects"
          className="inline-section-link mono-meta"
          onClick={(e) => handleInternalLink(e, '/#projects')}
        >
          explore public projects →
        </a>
        <a
          href="/#contact"
          className="inline-section-link mono-meta"
          onClick={(e) => handleInternalLink(e, '/#contact')}
        >
          get in touch →
        </a>
      </div>
    </section>
  );
}
