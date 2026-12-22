export default function Experience({ experience }) {
  return (
    <section id="experience" className="page-section">
      <div className="container">
        <div className="section-line-head">
          <span className="section-num mono">03. EXPERIENCE</span>
          <span className="section-rule" />
        </div>

        <div className="section-head">
          <div>
            <h2 className="section-title">Work Experience</h2>
            <p className="section-sub">Roles and contributions, in order.</p>
          </div>
        </div>

        <div className="exp-list">
          {experience.map((e) => (
            <div key={`${e.company}-${e.role}`} className="exp-item">
              <div className="exp-level mono">{e.level}</div>
              <div>
                <div className="exp-head">
                  <div className="exp-role">{e.role}</div>
                  <div className="exp-date mono">{e.date}</div>
                </div>
                <div className="exp-company">{e.company}</div>
                <ul className="exp-points">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="exp-stack">
                  {e.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
