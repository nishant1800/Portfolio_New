import { RESUME_DOWNLOAD_URL } from '../data/portfolioData.js';

export default function Hero({ profile }) {
  return (
    <section id="hero" className="page-section">
      <div className="container hero-grid">
        <div>
          <div className="status-line">
            <span className="dot" />
            <span>SYSTEM STATUS: {profile.status}</span>
          </div>

          <h1 className="hero-name">{profile.name}</h1>
          <div className="hero-title">{profile.title}</div>
          <p className="hero-statement">{profile.statement}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a
              href={'https://drive.google.com/file/d/1EIC2-bzNM15k5VW-jBYqg6Qec7zqz54x/view?usp=sharing'}
              download="Nishant_Ranjan_Resume.pdf"
              className="btn btn-ghost"
            >
              Download Resume
            </a>
          </div>

          <div className="hero-meta">
            {profile.metrics.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                {m.label}
              </div>
            ))}
          </div>
        </div>

        <div className="profile-panel">
          <div className="photo-card">
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />
            <img className="photo-img" src="/assets/profile.jpg" alt={profile.name} />
          </div>
          <div className="profile-meta-row">
            <span>
              LOCATION <strong>Noida, India</strong>
            </span>
            <span>
              FOCUS <strong>Data Science</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}