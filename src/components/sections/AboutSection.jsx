/**
 * Editorial About section introducing Satyam Mishra's background and focus.
 */
export default function AboutSection({ profile, onNavigate }) {
  const handleInternalLink = (e, to) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <section id="about" className="section-shell reveal-section">
      <div className="section-header">
        <h2 className="section-heading">About Satyam Mishra</h2>
      </div>

      <div className="editorial-rows">
        <div className="exp-row">
          <div className="exp-date">{profile.location}</div>
          <div className="exp-body">
            <p className="exp-summary about-lead">{profile.about}</p>

            <div className="about-highlights-grid">
              <div className="about-mini-card">
                <span className="mono-meta">Currently</span>
                <p>
                  <a
                    href="/#experience"
                    className="inline-section-link"
                    onClick={(e) => handleInternalLink(e, '/#experience')}
                  >
                    Product Developer @ Quasar Innovative Solutions (Qinso)
                  </a>
                </p>
              </div>
              <div className="about-mini-card">
                <span className="mono-meta">Core Stack</span>
                <p>
                  <a
                    href="/#skills"
                    className="inline-section-link"
                    onClick={(e) => handleInternalLink(e, '/#skills')}
                  >
                    React.js, Next.js, Node.js, Express, MongoDB &amp; Python
                  </a>
                </p>
              </div>
              <div className="about-mini-card">
                <span className="mono-meta">Foundation</span>
                <p>
                  <a
                    href="/#education"
                    className="inline-section-link"
                    onClick={(e) => handleInternalLink(e, '/#education')}
                  >
                    B.Sc. IT (9.42 CGPA) · 2+ yrs teaching Maths &amp; Science
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
