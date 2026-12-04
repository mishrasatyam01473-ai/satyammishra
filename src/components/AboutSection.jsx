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
          </div>
        </div>
      </div>
    </section>
  );
}
