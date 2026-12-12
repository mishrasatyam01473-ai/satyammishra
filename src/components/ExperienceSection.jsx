/**
 * Editorial hairline timeline for work and teaching experience.
 */
export default function ExperienceSection({ experience = [] }) {
  if (!experience.length) return null;

  return (
    <section id="experience" className="section-shell reveal-section">
      <div className="section-header">
        <h2 className="section-heading">My Development Journey</h2>
      </div>

      <div className="editorial-rows timeline-rows">
        {experience.map((item, idx) => (
          <article key={`${item.company}-${item.role}`} className="exp-row timeline-row">
            <div className="exp-date">
              <span className={`timeline-dot ${idx === 0 ? 'is-live' : ''}`} aria-hidden="true" />
              <span>{item.period}</span>
            </div>
            <div className="exp-body">
              <h3 className="exp-role">
                {item.role} <span className="exp-company">· {item.company}</span>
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
    </section>
  );
}
