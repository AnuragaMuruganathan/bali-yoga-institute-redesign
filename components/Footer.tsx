export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="/" aria-label="Bali Yoga Institute home"><img src="/images/logo-240.webp" width="96" height="64" alt="Bali Yoga Institute" className="footer-logo" /></a>
          <p>© {new Date().getFullYear()} Bali Yoga Institute</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="/#courses">Courses</a>
          <a href="/#student-life">Student life</a>
          <a href="/#resources">Resources</a>
          <a href="/contact-us">Contact</a>
          <a href="/privacy-policy">Privacy</a>
          <a href="/terms-conditions">Terms</a>
          <a href="/refund-policy">Refunds</a>
        </nav>
        <div className="footer-action">
          <p>Practice, learn and grow in Bali.</p>
          <a href="/book-now" className="button button-light button-small">Book your training</a>
        </div>
      </div>
    </footer>
  );
}
