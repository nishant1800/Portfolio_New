export default function Footer({ name }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© 2026 {name.toUpperCase()} — SYSTEM BUILD v1.0</span>
        <span>NOIDA, INDIA</span>
      </div>
    </footer>
  );
}
