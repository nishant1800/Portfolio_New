import { useEffect } from 'react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose}>
          CLOSE ✕
        </button>
        <div className="modal-label mono">MISSION BRIEFING — {project.tag}</div>
        <h3 className="modal-title">{project.name}</h3>

        <div className="modal-block">
          <h4>Objective</h4>
          <p>{project.objective}</p>
        </div>

        <div className="modal-block">
          <h4>Stack</h4>
          <div className="modal-stack">
            {project.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>

        <div className="modal-block">
          <h4>Features</h4>
          <ul>
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <div className="modal-block">
          <h4>Build</h4>
          <p>{project.build}</p>
        </div>

        <div className="modal-links">
          {project.links?.github && (
            <a
              className="btn btn-primary"
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
          )}
          {project.links?.live && (
            <a
              className="btn btn-ghost"
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
