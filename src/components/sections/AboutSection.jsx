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

            <p className="exp-summary about-definition">
              Full-stack MERN development is a modern web architecture combining React interfaces
              with Node.js, Express, and MongoDB APIs. Alongside this stack, BROTOCOL is a
              Maharashtra software agency building NFC review cards, QR dining software, and custom
              business tools.
            </p>

            <nav aria-label="Portfolio sections" className="about-jump-nav">
              <span className="mono-meta">Jump to:</span>
              <a href="#experience" className="inline-section-link" onClick={(e) => handleInternalLink(e, '/#experience')}>Experience</a>
              <a href="#projects" className="inline-section-link" onClick={(e) => handleInternalLink(e, '/#projects')}>Projects</a>
              <a href="#skills" className="inline-section-link" onClick={(e) => handleInternalLink(e, '/#skills')}>Skills</a>
              <a href="#education" className="inline-section-link" onClick={(e) => handleInternalLink(e, '/#education')}>Education</a>
              <a href="#faq" className="inline-section-link" onClick={(e) => handleInternalLink(e, '/#faq')}>FAQ</a>
              <a href="#contact" className="inline-section-link" onClick={(e) => handleInternalLink(e, '/#contact')}>Contact</a>
            </nav>

            <ul className="about-highlights-grid">
              <li className="about-mini-card">
                <span className="mono-meta">Currently</span>
                <div className="about-mini-value">
                  <a
                    href="/#experience"
                    className="inline-section-link"
                    onClick={(e) => handleInternalLink(e, '/#experience')}
                  >
                    Product Developer @ Qinso &amp; Developer @ BROTOCOL
                  </a>
                </div>
              </li>
              <li className="about-mini-card">
                <span className="mono-meta">Core Stack</span>
                <div className="about-mini-value">
                  <a
                    href="/#skills"
                    className="inline-section-link"
                    onClick={(e) => handleInternalLink(e, '/#skills')}
                  >
                    React.js, Next.js, Node.js, Express, MongoDB &amp; Python
                  </a>
                </div>
              </li>
              <li className="about-mini-card">
                <span className="mono-meta">Foundation</span>
                <div className="about-mini-value">
                  <a
                    href="/#education"
                    className="inline-section-link"
                    onClick={(e) => handleInternalLink(e, '/#education')}
                  >
                    B.Sc. IT (9.42 CGPA) · 2+ yrs teaching Maths &amp; Science
                  </a>
                </div>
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
              <h3 id="how-to-build-web-apps" className="exp-role">
                How to build fast React and Node.js web apps
              </h3>
              <ol className="exp-sublist exp-ordered-list">
                <li>Design clear database schemas, REST endpoints, and user flows before coding UI screens.</li>
                <li>Build responsive React or Next.js views backed by clean Express and MongoDB services.</li>
                <li>Test browser flows, speed, and accessibility with Selenium and Lighthouse before shipping to Vercel.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
