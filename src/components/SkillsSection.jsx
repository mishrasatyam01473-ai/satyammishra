/**
 * Interactive editorial rows for technical skills.
 * Clicking a skill pill filters matching builds above and highlights the active filter.
 */
export default function SkillsSection({ skills = [], onSelectSkill, activeQuery = '' }) {
  const normalizedActive = activeQuery.trim().toLowerCase();

  return (
    <section id="skills" className="section-shell reveal-section">
      <div className="section-header">
        <h2 className="section-heading">Technical Skills</h2>
      </div>

      <div className="editorial-rows">
        {skills.map((group) => (
          <div key={group.group} className="spec-row">
            <div className="spec-label">{group.group}</div>
            <div className="spec-pills">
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
