import { useState } from 'react';

export default function Skills({
  skillCategories,
  skillUsage,
  projects,
  specialLookup,
  onSelectProject,
}) {
  const [activeCatId, setActiveCatId] = useState(skillCategories[0]?.id || '');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const activeCategory = skillCategories.find((c) => c.id === activeCatId) || skillCategories[0];
  const projectMap = Object.fromEntries(projects.map((p) => [p.id, p]));
  const usageIds = selectedSkill ? skillUsage[selectedSkill] || [] : [];

  return (
    <section id="skills" className="page-section">
      <div className="container">
        <div className="section-line-head">
          <span className="section-num mono">04. SKILLS</span>
          <span className="section-rule" />
        </div>

        <div className="section-head">
          <div>
            <h2 className="section-title">Skill Tree</h2>
            <p className="section-sub">
              Select a category, then a node, to see where it&apos;s actually been used.
            </p>
          </div>
        </div>

        <div className="loadout-layout">
          <div className="loadout-cats">
            {skillCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`loadout-cat ${c.id === activeCategory?.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveCatId(c.id);
                  setSelectedSkill(null);
                }}
              >
                {c.label}{' '}
                <span className="count mono">{String(c.items.length).padStart(2, '0')}</span>
              </button>
            ))}
          </div>

          <div className="loadout-panel">
            <div className="node-grid">
              {activeCategory?.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`skill-node ${selectedSkill === item ? 'active' : ''}`}
                  onClick={() => setSelectedSkill(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="skill-detail">
              {!selectedSkill ? (
                <>
                  <div className="label mono">SELECT A NODE</div>
                  <div className="empty">Click any technology to see which builds it powered.</div>
                </>
              ) : (
                <>
                  <div className="label mono">{selectedSkill.toUpperCase()} — USED IN</div>
                  {usageIds.length === 0 ? (
                    <div className="empty">
                      Core competency — not tied to a single showcased build.
                    </div>
                  ) : (
                    <div className="used-in">
                      {usageIds.map((id) => {
                        if (projectMap[id]) {
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => onSelectProject(projectMap[id])}
                            >
                              {projectMap[id].name}
                            </button>
                          );
                        }
                        if (specialLookup?.[id]) {
                          return (
                            <a key={id} href="#experience">
                              {specialLookup[id].name}
                            </a>
                          );
                        }
                        return null;
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
