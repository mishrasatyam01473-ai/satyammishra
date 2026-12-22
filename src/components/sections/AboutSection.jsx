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
        <h2 id="about-heading" className="section-heading">About Satyam Mishra</h2>
      </div>

      <div className="editorial-rows">
        <div className="exp-row">
          <div className="exp-date">{profile.location}</div>
          <div className="exp-body">
            <p className="exp-summary about-lead">{profile.about}</p>

            <ul className="about-highlights-grid">
              <li className="about-mini-card">
                <span className="mono-meta">Currently</span>
                <p>
                  <a
                    href="/#experience"
                    className="inline-section-link"
                    onClick={(e) => handleInternalLink(e, '/#experience')}
                  >
                    Product Developer @ Qinso &amp; Developer @ BROTOCOL
                  </a>
                </p>
              </li>
              <li className="about-mini-card">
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
              </li>
              <li className="about-mini-card">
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
              </li>
            </ul>

            <table className="editorial-table" aria-label="Developer profile summary">
              <thead>
                <tr>
                  <th scope="col">Focus Area</th>
                  <th scope="col">Core Technologies</th>
                  <th scope="col">Verified Milestone</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Full-Stack Web</td>
                  <td>React.js, Next.js, Node.js, Express, MongoDB</td>
                  <td>+35% workflow efficiency at Qinso (NDA)</td>
                </tr>
                <tr>
                  <td>Software Agency</td>
                  <td>Smart NFC/QR, Hospitality Tech &amp; Web Systems</td>
                  <td>
                    Developer at{' '}
                    <a
                      href="https://www.brotocol.co.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-section-link"
                    >
                      BROTOCOL ↗
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>QA Automation</td>
                  <td>Java 17, Selenium WebDriver, TestNG, Maven</td>
                  <td>9 automated CrowdFunding test suites</td>
                </tr>
                <tr>
                  <td>Education</td>
                  <td>B.Sc. IT · Software Engineering &amp; Databases</td>
                  <td>9.42 CGPA · 1st Prize, AI Chaos Control</td>
                </tr>
              </tbody>
            </table>

            <div className="about-workflow-block">
              <h3 id="how-satyam-builds" className="exp-role">
                How Satyam Mishra builds full-stack web apps
              </h3>
              <ol className="exp-sublist exp-ordered-list">
                <li>Design clean data models, REST API contracts, and user flows before writing UI code.</li>
                <li>Build responsive React or Next.js components backed by tested Node.js, Express, and MongoDB endpoints.</li>
                <li>Verify performance, accessibility, and browser flows with Selenium or Lighthouse before deploying on Vercel.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
