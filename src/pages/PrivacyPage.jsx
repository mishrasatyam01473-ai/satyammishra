/**
 * Minimal privacy notice page at /privacy covering contact form data handling and zero-tracking policy.
 */
export default function PrivacyPage({ profile, onNavigate }) {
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
        <span className="breadcrumb-sep" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Privacy Policy</span>
      </nav>

      <header className="project-detail-hero">
        <p className="mono-meta">
          Updated <time dateTime="2026-12-22">22 Dec 2026</time> · {profile.name}
        </p>
        <h1 className="project-detail-title">Privacy Policy</h1>
        <p className="project-detail-lead">
          This portfolio website respects visitor privacy. It operates without third-party
          advertising cookies, behavioral tracking pixels, or analytics scripts.
        </p>
      </header>

      <section className="section-shell project-detail-block">
        <div className="section-header">
          <h2 id="privacy-contact-data" className="section-heading">
            Contact Form Submissions
          </h2>
        </div>
        <p className="exp-summary">
          When you submit an inquiry through the contact form, your name, phone number, email
          address, subject, and message are transmitted over HTTPS via Formspree solely to respond to
          your message. Submitted details are never sold, rented, or shared with third-party data
          brokers.
        </p>
      </section>

      <section className="section-shell project-detail-block">
        <div className="section-header">
          <h2 id="privacy-requests" className="section-heading">
            Data Deletion &amp; Contact
          </h2>
        </div>
        <p className="exp-summary">
          You may request deletion or correction of any prior message sent through this portfolio by
          emailing{' '}
          <a href={`mailto:${profile.email}`} className="project-inline-link">
            {profile.email}
          </a>
          . You can also return to the{' '}
          <a
            href="/#contact"
            className="project-inline-link"
            onClick={(e) => handleInternalLink(e, '/#contact')}
          >
            contact section
          </a>{' '}
          or{' '}
          <a
            href="/"
            className="project-inline-link"
            onClick={(e) => handleInternalLink(e, '/')}
          >
            portfolio homepage
          </a>
          .
        </p>
      </section>

      <section className="section-shell project-detail-block">
        <div className="section-header">
          <h2 id="terms" className="section-heading">
            Terms of Use
          </h2>
        </div>
        <p className="exp-summary">
          All open-source code linked from this portfolio remains governed by its respective GitHub
          repository license. Client and employer case-study summaries (including Qinso NDA modules)
          omit proprietary logic and are provided for informational and portfolio review purposes
          only.
        </p>
      </section>
    </article>
  );
}
