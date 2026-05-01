import { Link } from 'react-router-dom'
import './About.css'

export default function About() {
  return (
    <div className="about">
      {/* Header */}
      <div className="about-hero">
        <div className="about-hero-bg" style={{ backgroundImage: `url(https://static.wixstatic.com/media/6e5a41_c7aacf4ceeef4ffd9ca4227b377caa44~mv2.png/v1/fill/w_1200,h_500,al_c,q_85/6e5a41_c7aacf4ceeef4ffd9ca4227b377caa44~mv2.png)` }} />
        <div className="about-hero-overlay" />
        <div className="about-hero-content">
          <p className="section-label" style={{color:'var(--gold-light)'}}>Our Story</p>
          <h1>Duzo Taste of Asia</h1>
          <p>Bringing Authentic Asian Flavors to Sharjah</p>
        </div>
      </div>

      {/* Story */}
      <section className="about-story">
        <div className="about-story-inner">
          <div className="about-story-text">
            <p className="section-label">Who We Are</p>
            <div className="section-divider-left"></div>
            <h2>A Story Rooted in Passion, Culture & Tradition</h2>
            <p>
              In the heart of Sharjah, Duzo Taste of Asia has carved a unique space in the culinary scene,
              offering an authentic journey through the rich and diverse flavors of Asia. What sets Duzo apart
              is not just the food, but the story behind it — a story rooted in passion, culture, and a love
              for sharing traditions.
            </p>
            <p>
              The founders of Duzo grew up surrounded by Asian culinary practices, from the meticulous craft
              of Japanese sushi to the vibrant, aromatic dishes of Southeast Asia. Inspired by these experiences,
              they dreamed of bringing a piece of this world to the United Arab Emirates, creating a dining
              experience that captures both the authenticity of the cuisine and the warmth of home.
            </p>
            <p>
              What started as a simple vision to share family recipes quickly evolved into a full restaurant
              concept. The founders' goal was clear: to provide guests not only with delicious food, but also
              a welcoming atmosphere that reflects the hospitality and cultural richness of Asia.
            </p>
            <p>
              Beyond sushi, Duzo brings together a diverse selection of Asian specialties, allowing diners to
              explore flavors from across the continent. Every dish tells a story of culinary craftsmanship and
              cultural heritage. With its combination of authentic flavors, warm hospitality, and carefully
              curated menu, Duzo Taste of Asia has become more than a restaurant — it's a destination for
              those seeking a memorable dining experience in Sharjah.
            </p>
          </div>
          <div className="about-story-image">
            <img
              src="https://static.wixstatic.com/media/6e5a41_f5a5299592f14ef680f5a97ea6e80db2~mv2.jpg/v1/fill/w_600,h_400,al_c,q_80/6e5a41_f5a5299592f14ef680f5a97ea6e80db2~mv2.jpg"
              alt="Tuna Tataki"
            />
            <div className="about-story-accent"></div>
          </div>
        </div>
      </section>

      {/* Why return */}
      <section className="about-why">
        <div className="about-why-inner">
          <p className="section-label center">Why Guests Keep Returning</p>
          <div className="section-divider"></div>
          <h2>Unwavering Commitment to Quality & Authenticity</h2>
          <p className="about-why-lead">
            Duzo emphasizes freshness, authenticity, and a memorable dining experience.
            Guests notice the attention to detail in every dish — from the careful selection of
            ingredients to the artful presentation — creating a sense of trust and satisfaction
            with every visit.
          </p>
          <div className="why-cards">
            {[
              {
                icon: '🌿',
                title: '100% Fresh Ingredients',
                desc: 'At the heart of every dish are 100% fresh, organic ingredients. The freshness and quality of each ingredient shine through in every bite.'
              },
              {
                icon: '🍽️',
                title: 'Artful Presentation',
                desc: 'Every plate is thoughtfully prepared, telling a story that reflects both heritage and contemporary flair.'
              },
              {
                icon: '🤝',
                title: 'Warm Hospitality',
                desc: 'Our commitment to quality and genuine hospitality has built a loyal customer base that continues to grow.'
              },
              {
                icon: '🌏',
                title: 'Cultural Authenticity',
                desc: 'The menu is a harmonious blend of classic Asian traditions and modern culinary creativity.'
              },
            ].map(w => (
              <div key={w.title} className="why-card">
                <span className="why-icon">{w.icon}</span>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="signature-section">
        <p className="section-label center">From Our Kitchen</p>
        <div className="section-divider"></div>
        <h2>Our Signature Dishes</h2>
        <div className="signature-grid">
          {[
            { name: 'Torched Ebi Nigiri', img: 'https://static.wixstatic.com/media/6e5a41_814312011e5a450ebec556e3f995cec6~mv2.png/v1/fill/w_400,h_267,al_c,q_85/6e5a41_814312011e5a450ebec556e3f995cec6~mv2.png' },
            { name: 'Shokado Bento Box', img: 'https://static.wixstatic.com/media/6e5a41_2f7dd668b37b4b858e71161ac9facdf1~mv2.png/v1/fill/w_400,h_267,al_c,q_85/6e5a41_2f7dd668b37b4b858e71161ac9facdf1~mv2.png' },
            { name: 'Crispy California Maki', img: 'https://static.wixstatic.com/media/6e5a41_06971dbb156b48bca58cc868a351c4b1~mv2.png/v1/fill/w_400,h_267,al_c,q_85/6e5a41_06971dbb156b48bca58cc868a351c4b1~mv2.png' },
            { name: 'Sesame Beef Tenderloin', img: 'https://static.wixstatic.com/media/6e5a41_5e531b91310747bf97c97efd0bfeec26~mv2.jpg/v1/fill/w_400,h_267,al_c,q_80/6e5a41_5e531b91310747bf97c97efd0bfeec26~mv2.jpg' },
          ].map(d => (
            <div key={d.name} className="signature-item">
              <div className="signature-img-wrap">
                <img src={d.img} alt={d.name} />
              </div>
              <p>{d.name}</p>
            </div>
          ))}
        </div>
        <Link to="/menu" className="btn-primary">View Full Menu</Link>
      </section>
    </div>
  )
}
