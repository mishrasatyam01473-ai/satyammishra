/**
 * Interactive editorial rows for technical skills.
 * Clicking a skill pill filters matching GitHub projects above.
 */
export default function SkillsSection({ skills = [], onSelectSkill }) {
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
              {(group.items || []).map((item) => (
                <button
                  key={item}
                  type="button"
                  className="stack-pill"
                  onClick={() => onSelectSkill?.(item)}
                  title={`Filter projects using ${item}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
