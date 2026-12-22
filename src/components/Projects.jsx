import { useEffect, useRef, useState } from 'react';

function missionVisual(accent, seed) {
  const rnd = (i) => (Math.sin(seed * i) + 1) / 2;
  const paths = Array.from({ length: 5 }, (_, i) => ({
    x1: 10 + rnd(i + 1) * 80,
    y1: 20 + rnd(i + 2) * 90,
    x2: 10 + rnd(i + 3) * 80,
    y2: 20 + rnd(i + 4) * 90,
  }));
  const nodes = Array.from({ length: 6 }, (_, i) => ({
    cx: 10 + rnd(i + 5) * 80,
    cy: 20 + rnd(i + 6) * 90,
    r: 1.6 + rnd(i + 7) * 1.6,
  }));

  return (
    <svg viewBox="0 0 100 130" preserveAspectRatio="none">
      <rect width="100" height="130" fill="none" />
      {paths.map((l, idx) => (
        <line
          key={`l-${idx}`}
          x1={l.x1}
          y1={l.y1}
          x2={l.x2}
          y2={l.y2}
          stroke={accent}
          strokeOpacity="0.35"
          strokeWidth="0.6"
        />
      ))}
      {nodes.map((n, idx) => (
        <circle
          key={`c-${idx}`}
          cx={n.cx}
          cy={n.cy}
          r={n.r}
          fill={accent}
          fillOpacity="0.85"
        />
      ))}
    </svg>
  );
}

export default function Projects({ projects, onSelectProject }) {
  const railRef = useRef(null);
  const progressRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    const progress = progressRef.current;
    if (!rail || !progress) return undefined;

    function updateProgress() {
      const max = rail.scrollWidth - rail.clientWidth;
      const pct = max > 0 ? rail.scrollLeft / max : 0;
      const trackWidth = rail.clientWidth
        ? Math.max(0.18, rail.clientWidth / rail.scrollWidth)
        : 0.33;
      const travel = (1 - trackWidth) * 100;
      progress.style.width = `${trackWidth * 100}%`;
      progress.style.transform = `translateX(${pct * travel}%)`;
    }

    rail.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();

    const isTouch = window.matchMedia('(hover:none), (max-width:900px)').matches;
    if (isTouch) {
      return () => {
        rail.removeEventListener('scroll', updateProgress);
        window.removeEventListener('resize', updateProgress);
      };
    }

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        rail.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    };

    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    const onMouseDown = (e) => {
      isDown = true;
      moved = false;
      setDragging(true);
      startX = e.pageX;
      startScroll = rail.scrollLeft;
    };

    const onMouseUp = () => {
      isDown = false;
      setDragging(false);
    };

    const onMouseMove = (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = startScroll - dx;
    };

    const onClickCapture = (e) => {
      if (moved) {
        e.stopPropagation();
        e.preventDefault();
      }
    };

    rail.addEventListener('wheel', onWheel, { passive: false });
    rail.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    rail.addEventListener('click', onClickCapture, true);

    return () => {
      rail.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      rail.removeEventListener('wheel', onWheel);
      rail.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      rail.removeEventListener('click', onClickCapture, true);
    };
  }, [projects]);

  return (
    <section id="projects" className="page-section">
      <div className="container">
        <div className="section-line-head">
          <span className="section-num mono">02. PROJECTS</span>
          <span className="section-rule" />
        </div>

        <div className="section-head">
          <div>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-sub">
              Selected work. Click a mission for the full briefing.
            </p>
          </div>
        </div>

        <div className="mission-rail-wrap">
          <div ref={railRef} className={`mission-grid ${dragging ? 'dragging' : ''}`}>
            {projects.map((p, i) => (
              <div
                key={p.id}
                className="mission-card-glow"
                style={{ '--card-accent': p.accent }}
              >
                <article className="mission-card" onClick={() => onSelectProject(p)}>
                  <span className="scan" aria-hidden="true" />
                  <div className="mission-visual">{missionVisual(p.accent, i + 3)}</div>
                  <div className="mission-top">
                    <span className="mission-badge mono">{p.tag}</span>
                    <span className="mission-status mono">{p.status}</span>
                  </div>
                  <div className="mission-name">{p.name}</div>
                  <p className="mission-desc">{p.desc}</p>
                  <div className="mission-stack">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="mission-open">
                    Open Briefing <span aria-hidden="true">→</span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="rail-hint">
          <span className="mono">Drag or scroll to explore →</span>
          <div className="rail-track">
            <span ref={progressRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
