/**
 * Interactive editorial rows for technical skills.
 * Clicking a skill pill filters matching builds above and highlights the active filter.
 */
export default function SkillsSection({ skills = [], onSelectSkill, activeQuery = '', onNavigate }) {
  const normalizedActive = activeQuery.trim().toLowerCase();

  const handleInternalLink = (e, to) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <section id="skills" className="section-shell reveal-section">
      <div className="section-header section-header-split">
        <h2 id="skills-heading" className="section-heading">Technical Skills</h2>
        <div className="section-action-links">
          <a
            href="/#projects"
            className="inline-section-link mono-meta"
            onClick={(e) => handleInternalLink(e, '/#projects')}
          >
            filter projects by stack ↑
          </a>
        </div>
      </div>

      <dl className="editorial-rows">
        {skills.map((group) => (
          <div key={group.group} className="spec-row">
            <dt className="spec-label">{group.group}</dt>
            <dd className="spec-pills">
              {(group.items || []).map((item) => {
                const normalizedItem = item.replace(/\(.*?\)/g, '').replace('.js', '').trim().toLowerCase();
                const isActive = Boolean(normalizedActive) && normalizedItem === normalizedActive;
                return (
                  <button
                    key={item}
                    type="button"
                    className={`stack-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => onSelectSkill?.(item)}
                    title={`Filter projects using ${item}`}
                  >
                    {item}
                  </button>
                );
              })}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
