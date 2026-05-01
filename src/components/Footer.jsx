import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col footer-brand">
          <img
            src="https://static.wixstatic.com/media/6e5a41_fbb98a61ebd9415d8ef354dd95d519eb~mv2.jpg/v1/fill/w_102,h_100,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Duzo%20Logo%20black(Jpeg).jpg"
            alt="Duzo"
            className="footer-logo"
          />
          <p className="footer-tagline">Taste of Asia</p>
          <div className="footer-social">
            <a href="https://www.tiktok.com/@duzo.taste.of.asia" target="_blank" rel="noreferrer" aria-label="TikTok">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.77 1.52V6.79a4.85 4.85 0 01-1-.1z"/></svg>
            </a>
            <a href="https://www.facebook.com/duzotasteofasia" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a href="https://www.instagram.com/duzotasteofasia" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <nav className="footer-nav">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/contact">Contact Us</Link>
          </nav>
        </div>

        <div className="footer-col">
          <h4>Location</h4>
          <p>Ground floor, City Center - R001</p>
          <p>Muwaileh Commercial - Al Zahia</p>
          <p>Sharjah, UAE</p>
          <p className="footer-phone">050 793 4666</p>
          <p className="footer-email">duzo.sharjah@gmail.com</p>
        </div>

        <div className="footer-col">
          <h4>Hours</h4>
          <div className="footer-hours">
            <div><span>Mon – Wed</span><span>9am – 10pm</span></div>
            <div><span>Thursday</span><span>9am – 12am</span></div>
            <div><span>Friday</span><span>9am – 12am</span></div>
            <div><span>Saturday</span><span>9am – 12am</span></div>
            <div><span>Sunday</span><span>9am – 12am</span></div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-divider"></div>
        <p>© 2026 Duzo Restaurant. All rights reserved.</p>
      </div>
    </footer>
  )
}
