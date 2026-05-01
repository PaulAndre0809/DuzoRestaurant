import './Contact.css'

export default function Contact() {
  return (
    <div className="contact-page">
      {/* Hero */}
      <div className="contact-hero">
        <div className="contact-hero-bg" />
        <div className="contact-hero-overlay" />
        <div className="contact-hero-content">
          <p className="section-label" style={{color:'var(--gold-light)'}}>Let's Connect</p>
          <h1>Contact Us</h1>
          <p>
            Welcome to our Contact Us section! Feel free to reach out to us anytime and
            we'll get back to you as soon as possible. Your thoughts are important to us,
            and we look forward to connecting with you!
          </p>
        </div>
      </div>

      {/* Team Photo */}
      <div className="team-photo-section">
        <div className="team-photo-wrap">
          <img
            src="https://static.wixstatic.com/media/6e5a41_9bedbeab8c5346a09c7c747a11c67d5c~mv2.gif"
            alt="Duzo Team"
          />
        </div>
      </div>

      {/* Info Grid */}
      <section className="contact-info-section">
        <div className="contact-info-grid">
          {/* Address */}
          <div className="contact-info-card">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <h3>Address</h3>
            <p>Ground floor, City Center - R001</p>
            <p>Muwaileh Commercial - Al Zahia</p>
            <p>Sharjah, UAE</p>
          </div>

          {/* Phone */}
          <div className="contact-info-card">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14z"/>
              </svg>
            </div>
            <h3>Phone</h3>
            <p><a href="tel:0507934666">050 793 4666</a></p>
          </div>

          {/* Email */}
          <div className="contact-info-card">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <h3>Email</h3>
            <p><a href="mailto:duzo.sharjah@gmail.com">duzo.sharjah@gmail.com</a></p>
          </div>

          {/* Social */}
          <div className="contact-info-card">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/>
                <path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/>
              </svg>
            </div>
            <h3>Social Media</h3>
            <div className="contact-socials">
              <a href="https://www.tiktok.com/@duzo.taste.of.asia" target="_blank" rel="noreferrer" className="social-link tiktok">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.77 1.52V6.79a4.85 4.85 0 01-1-.1z"/></svg>
                TikTok
              </a>
              <a href="https://www.facebook.com/duzotasteofasia" target="_blank" rel="noreferrer" className="social-link facebook">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                Facebook
              </a>
              <a href="https://www.instagram.com/duzotasteofasia" target="_blank" rel="noreferrer" className="social-link instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                Instagram
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="contact-info-card wide">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <h3>Opening Hours</h3>
            <div className="hours-grid">
              <div className="hours-row"><span>Monday – Wednesday</span><span>9:00 AM – 10:00 PM</span></div>
              <div className="hours-row"><span>Thursday</span><span>9:00 AM – 12:00 AM</span></div>
              <div className="hours-row"><span>Friday</span><span>9:00 AM – 12:00 AM</span></div>
              <div className="hours-row"><span>Saturday</span><span>9:00 AM – 12:00 AM</span></div>
              <div className="hours-row"><span>Sunday</span><span>9:00 AM – 12:00 AM</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="map-section">
        <iframe
          title="Duzo Restaurant Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.5!2d55.4694!3d25.3206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f58e6b6a3b3a7%3A0x3c9e0a7b3e6a3b7a!2sDuzo%20-%20Taste%20of%20Asia!5e0!3m2!1sen!2sae!4v1619000000000!5m2!1sen!2sae"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  )
}
