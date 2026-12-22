import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#about', label: 'ABOUT' },
  { href: '#projects', label: 'PROJECTS' },
  { href: '#experience', label: 'EXPERIENCE' },
  { href: '#skills', label: 'SKILLS' },
  { href: '#education', label: 'EDUCATION' },
];

export default function Navbar({ brand = 'NISHANT.SYS' }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = [...NAV_LINKS, { href: '#contact' }]
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#hero" className="brand">
            <span className="dot" />
            {brand}
          </a>

          <nav className="primary-nav">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeId === item.href ? 'active' : ''}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="nav-cta">
            CONTACT
          </a>

          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <button type="button" className="close-menu" onClick={() => setMobileOpen(false)}>
          CLOSE ✕
        </button>
        {NAV_LINKS.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setMobileOpen(false)}>
          CONTACT
        </a>
      </div>
    </>
  );
}
