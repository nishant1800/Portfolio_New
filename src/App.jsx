import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { PORTFOLIO_DATA } from './data/portfolioData.js';

const LOADER_STEPS = [
  'INITIALIZING PROFILE',
  'LOADING SYSTEM',
  'LOADING SKILLS',
  'LOADING PROJECTS',
  'SYSTEM READY',
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [loaderDone, setLoaderDone] = useState(false);
  const [loaderStep, setLoaderStep] = useState(LOADER_STEPS[0]);
  const [loaderPct, setLoaderPct] = useState(0);

  const canvasRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < LOADER_STEPS.length) {
        setLoaderStep(LOADER_STEPS[i]);
        setLoaderPct(((i + 1) / LOADER_STEPS.length) * 100);
        i += 1;
      } else {
        clearInterval(timer);
        setTimeout(() => setLoaderDone(true), 200);
      }
    }, 220);

    return () => clearInterval(timer);
  }, []);

  // Scroll progress bar
  useEffect(() => {
    function onScroll() {
      if (!progressRef.current) return;
      const h = document.documentElement;
      const denom = h.scrollHeight - h.clientHeight;
      const pct = denom > 0 ? (h.scrollTop / denom) * 100 : 0;
      progressRef.current.style.width = `${pct}%`;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Custom cursor
  useEffect(() => {
    const isTouch = window.matchMedia('(hover:none), (max-width:900px)').matches;
    if (isTouch) {
      document.body.classList.add('no-custom-cursor');
      return undefined;
    }

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let rafId = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
      }
    };

    const anim = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      }
      rafId = requestAnimationFrame(anim);
    };

    const onOver = (e) => {
      if (e.target.closest('a, button, .skill-node, .mission-card')) {
        ringRef.current?.classList.add('active');
      }
    };
    const onOut = (e) => {
      if (e.target.closest('a, button, .skill-node, .mission-card')) {
        ringRef.current?.classList.remove('active');
      }
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    rafId = requestAnimationFrame(anim);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  // Firefly particles canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const palette = ['#34e17a', '#9dffc2', '#caff5c'];
    const count = window.innerWidth < 700 ? 24 : 46;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let rafId = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);

    const makeSprite = (color) => {
      const s = 30;
      const c = document.createElement('canvas');
      c.width = c.height = s;
      const cx = c.getContext('2d');
      const g = cx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      g.addColorStop(0, color);
      g.addColorStop(0.35, color);
      g.addColorStop(1, 'transparent');
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2);
      cx.fill();
      return c;
    };
    const sprites = palette.map(makeSprite);

    const flies = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 1.4,
      baseO: Math.random() * 0.35 + 0.25,
      phase: Math.random() * Math.PI * 2,
      flicker: Math.random() * 0.012 + 0.006,
      angle: Math.random() * Math.PI * 2,
      turn: (Math.random() - 0.5) * 0.02,
      speed: Math.random() * 0.18 + 0.05,
      sprite: sprites[i % sprites.length],
    }));

    let t = 0;
    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, w, h);
      flies.forEach((p) => {
        p.angle += p.turn;
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed * 0.6;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        const flicker = (Math.sin(t * p.flicker + p.phase) + 1) / 2;
        const alpha = p.baseO * (0.35 + flicker * 0.65);
        const size = p.r * (5 + flicker * 2);

        ctx.globalAlpha = alpha;
        ctx.drawImage(p.sprite, p.x - size / 2, p.y - size / 2, size, size);
      });
      ctx.globalAlpha = 1;
      if (!reduced) rafId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <div id="scroll-progress" ref={progressRef} />
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />

      <div id="loader" className={loaderDone ? 'done' : ''}>
        <div className="mark">
          <svg viewBox="0 0 100 100" fill="none">
            <path
              d="M29 72V28L71 72V28"
              stroke="#34e17a"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="71" cy="28" r="6.5" fill="#caff5c" />
          </svg>
        </div>
        <div className="loader-text mono">{loaderStep}</div>
        <div className="loader-bar">
          <span style={{ width: `${loaderPct}%`, transition: 'width 0.22s ease' }} />
        </div>
      </div>

      <canvas id="particles" ref={canvasRef} />

      <div className="butterflies" aria-hidden="true">
        <div className="butterfly b1">
          <svg viewBox="0 0 40 30">
            <g className="wings">
              <path d="M18 15 C6 2, 0 4, 2 14 C4 22, 14 20, 18 15Z" fill="var(--accent)" />
              <path d="M22 15 C34 2, 40 4, 38 14 C36 22, 26 20, 22 15Z" fill="var(--accent2)" />
            </g>
            <line x1="19" y1="9" x2="21" y2="21" stroke="#eafff2" strokeWidth="1.4" />
          </svg>
        </div>
        <div className="butterfly b2">
          <svg viewBox="0 0 40 30">
            <g className="wings">
              <path d="M18 15 C6 2, 0 4, 2 14 C4 22, 14 20, 18 15Z" fill="var(--gold)" />
              <path d="M22 15 C34 2, 40 4, 38 14 C36 22, 26 20, 22 15Z" fill="var(--accent)" />
            </g>
            <line x1="19" y1="9" x2="21" y2="21" stroke="#eafff2" strokeWidth="1.4" />
          </svg>
        </div>
        <div className="butterfly b3">
          <svg viewBox="0 0 40 30">
            <g className="wings">
              <path d="M18 15 C6 2, 0 4, 2 14 C4 22, 14 20, 18 15Z" fill="var(--accent2)" />
              <path d="M22 15 C34 2, 40 4, 38 14 C36 22, 26 20, 22 15Z" fill="var(--gold)" />
            </g>
            <line x1="19" y1="9" x2="21" y2="21" stroke="#eafff2" strokeWidth="1.4" />
          </svg>
        </div>
      </div>

      <div className="bg-layer bg-base" />
      <div className="bg-aurora" />
      <div className="bg-layer bg-grid" />

      <Navbar brand={PORTFOLIO_DATA.profile.brand} />

      <main>
        <Hero profile={PORTFOLIO_DATA.profile} />
        <About about={PORTFOLIO_DATA.profile.about} />
        <Projects projects={PORTFOLIO_DATA.projects} onSelectProject={setSelectedProject} />
        <Experience experience={PORTFOLIO_DATA.experience} />
        <Skills
          skillCategories={PORTFOLIO_DATA.skillCategories}
          skillUsage={PORTFOLIO_DATA.skillUsage}
          projects={PORTFOLIO_DATA.projects}
          specialLookup={PORTFOLIO_DATA.specialLookup}
          onSelectProject={setSelectedProject}
        />
        <Education education={PORTFOLIO_DATA.education} />
        <Contact contact={PORTFOLIO_DATA.profile.contact} />
      </main>

      <Footer name={PORTFOLIO_DATA.profile.name} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
