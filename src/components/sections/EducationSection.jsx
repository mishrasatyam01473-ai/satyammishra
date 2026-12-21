/**
 * Clean editorial rows for education.
 */
export default function EducationSection({ education = [] }) {
  return (
    <section id="education" className="section-shell reveal-section">
      <div className="section-header">
        <h2 className="section-heading">Education</h2>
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
