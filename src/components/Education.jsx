export default function Education({ education }) {
  return (
    <section id="education" className="page-section">
      <div className="container">
        <div className="section-line-head">
          <span className="section-num mono">05. EDUCATION</span>
          <span className="section-rule" />
        </div>

        <div className="edu-grid">
          {education.map((edu) => (
            <div key={`${edu.degree}-${edu.institution}`} className="edu-card">
              <div className="edu-badge">
                <span className="edu-icon">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </span>
                <span>{edu.category || 'Education'}</span>
              </div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <p className="edu-field">{edu.field}</p>
              <p className="edu-inst">{edu.institution}</p>
              <span className="edu-meta mono">{edu.meta}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
