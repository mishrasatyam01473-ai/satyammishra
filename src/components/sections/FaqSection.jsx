import { useState } from 'react';

/**
 * Single-open interactive FAQ accordion aligned verbatim with FAQPage JSON-LD for AEO & GEO citability.
 */
export default function FaqSection({ faqs = [] }) {
  const [openKey, setOpenKey] = useState(() => (faqs[0] ? faqs[0].id || 0 : null));

  if (!faqs.length) return null;

  const toggleItem = (key) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <section id="faq" className="section-shell reveal-section">
      <div className="section-header">
        <h2 id="faq-heading" className="section-heading">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="editorial-rows faq-list">
        {faqs.map((item, idx) => {
          const itemKey = item.id || idx;
          const isOpen = openKey === itemKey;
          const panelId = `${item.id || `faq-${idx}`}-panel`;

          return (
            <article key={itemKey} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
              <h3 id={item.id} className="faq-question">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(itemKey)}
                >
                  <span>{item.question}</span>
                  <span className="faq-toggle-icon" aria-hidden="true">
                    +
                  </span>
                </button>
              </h3>
              <p
                id={panelId}
                className={`faq-answer ${isOpen ? '' : 'is-collapsed'}`}
                aria-hidden={!isOpen}
              >
                {item.answer}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
