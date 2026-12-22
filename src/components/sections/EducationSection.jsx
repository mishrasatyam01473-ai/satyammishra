/**
 * Clean editorial rows for education.
 */
export default function EducationSection({ education = [], onNavigate }) {
  const handleInternalLink = (e, to) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <section id="education" className="section-shell reveal-section">
      <div className="section-header section-header-split">
        <h2 id="education-heading" className="section-heading">Education</h2>
        <div className="section-action-links">
          <a
            href="/#experience"
            className="inline-section-link mono-meta"
            onClick={(e) => handleInternalLink(e, '/#experience')}
          >
            view work &amp; teaching ↑
          </a>
        </div>
      </div>

      <div className="editorial-rows">
        {education.map((item) => (
          <div key={item.degree} className="exp-row">
            <div className="exp-date">{item.period}</div>
            <div className="exp-body">
              <div className="exp-role">{item.degree}</div>
              <p className="edu-inst">{item.institution}</p>
              {item.detail && <p className="exp-summary">{item.detail}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
