/**
 * Editorial About section introducing Satyam Mishra's background and focus.
 */
export default function AboutSection({ profile }) {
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
                <p>Product Developer @ Qinso (E-Billing &amp; GeoMapping)</p>
              </div>
              <div className="about-mini-card">
                <span className="mono-meta">Core Stack</span>
                <p>React.js, Next.js, Node.js, Express, MongoDB &amp; Python</p>
              </div>
              <div className="about-mini-card">
                <span className="mono-meta">Foundation</span>
                <p>B.Sc. IT @ AVC College · 2+ yrs teaching Maths &amp; Science</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
