/**
 * Concise editorial FAQ section aligned verbatim with FAQPage JSON-LD for AEO & GEO citability.
 */
export default function FaqSection({ faqs = [] }) {
  if (!faqs.length) return null;

  return (
    <section id="faq" className="section-shell reveal-section">
      <div className="section-header">
        <h2 id="faq-heading" className="section-heading">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="editorial-rows faq-list">
        {faqs.map((item, idx) => (
          <details key={item.id || idx} className="faq-item" open={idx === 0}>
            <summary className="faq-question-row">
              <h3 id={item.id} className="faq-question">
                {item.question}
              </h3>
              <span className="faq-toggle-icon" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="faq-answer">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
