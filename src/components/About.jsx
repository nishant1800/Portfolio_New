export default function About({ about }) {
  if (!about) return null;

  return (
    <section id="about" className="page-section">
      <div className="container" id="dossier">
        <div className="section-line-head">
          <span className="section-num mono">01. ABOUT ME</span>
          <span className="section-rule" />
        </div>

        <div className="about-layout">
          <div>
            <h2 className="about-headline">{about.headline}</h2>
            <div className="about-paragraphs">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="core-tech-label mono">&lt;/&gt; CORE TECHNOLOGIES &amp; SKILLS</div>
            <div className="core-tech-grid">
              {about.coreTech.map((tech) => (
                <span key={tech} className="core-chip mono">
                  <span className="tri">▸</span> {tech}
                </span>
              ))}
            </div>
          </div>

          <aside className="care-card">
            <h3 className="care-title">What I Care About</h3>
            <ul className="care-list">
              {about.careAbout.map((item) => (
                <li key={item}>
                  <span className="care-check">
                    <svg
                      viewBox="0 0 24 24"
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}