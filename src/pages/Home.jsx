import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const reviews = [
  {
    name: 'Naziha C.',
    text: '"The place is super clean, the music zen, Kay served us she was excellent very welcoming the food was excellent deserves a Michelin star."'
  },
  {
    name: 'Abdullah S.',
    text: '"Absolutely the best Asian fusion restaurant I\'ve ever visited! Having tried many Asian spots, I can confidently say this place stands out for its exceptional food quality and variety. Whether it\'s Japanese, Korean or Thai every dish was bursting with authentic flavors and prepared to perfection. The service was top-notch - attentive and friendly. A truly 5-star experience."'
  },
  {
    name: 'Kamil M.',
    text: '"One of the best restaurant in Sharjah I tried so far. The atmosphere, food and service is fantastic. Also the crew is very accommodating specially Kay."'
  },
  {
    name: 'Amol K.',
    text: '"We had a wonderful experience at Duzo - Taste of Asia. A special thanks to Chu, who was incredibly warm and took the time to explain the available vegetarian options in detail. The food was flavorful, beautifully presented and tasted fresh and authentic. Highly recommended for anyone who loves genuine Asian flavors!"'
  },
  {
    name: 'Abu A.',
    text: '"Very good quality and the service is excellent."'
  }
]

const heroImages = [
  'https://static.wixstatic.com/media/6e5a41_814312011e5a450ebec556e3f995cec6~mv2.png/v1/fill/w_600,h_400,al_c,q_85/6e5a41_814312011e5a450ebec556e3f995cec6~mv2.png',
  'https://static.wixstatic.com/media/6e5a41_2f7dd668b37b4b858e71161ac9facdf1~mv2.png/v1/fill/w_600,h_400,al_c,q_85/6e5a41_2f7dd668b37b4b858e71161ac9facdf1~mv2.png',
  'https://static.wixstatic.com/media/6e5a41_06971dbb156b48bca58cc868a351c4b1~mv2.png/v1/fill/w_600,h_400,al_c,q_85/6e5a41_06971dbb156b48bca58cc868a351c4b1~mv2.png',
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [reviewIdx, setReviewIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrentSlide(s => (s + 1) % heroImages.length), 4000)
    return () => clearInterval(t)
  }, [])

  const nextReview = () => setReviewIdx(i => (i + 1) % reviews.length)
  const prevReview = () => setReviewIdx(i => (i - 1 + reviews.length) % reviews.length)

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-slider">
          {heroImages.map((img, i) => (
            <div key={i} className={`hero-slide ${i === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${img})` }} />
          ))}
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">Authentic Asian Cuisine · Sharjah, UAE</p>
          <h1>
            <span>Taste</span>
            <span className="hero-of">of</span>
            <span>Asia</span>
          </h1>
          <p className="hero-sub">
            From fresh sushi rolls to teppanyaki delicacies — Japan, Thailand, Korea and beyond,
            under one roof in the heart of the city.
          </p>
          <div className="hero-cta">
            <Link to="/menu" className="btn-primary">Explore Menu</Link>
            <a href="https://www.talabat.com/uae/duzo-restaurant--taste-of-asia" target="_blank" rel="noreferrer" className="btn-outline">Order on Talabat</a>
          </div>
          <div className="hero-dots">
            {heroImages.map((_, i) => (
              <button key={i} className={i === currentSlide ? 'active' : ''} onClick={() => setCurrentSlide(i)} aria-label={`Slide ${i+1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Deal Banner */}
      <div className="deal-banner">
        <div className="deal-marquee-wrap">
          <div className="deal-marquee">
            {Array(20).fill('✦ Special Deal').map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>
        <div className="deal-content">
          <p>Enjoy <strong>15% off</strong> on all orders via</p>
          <a href="https://www.talabat.com/uae/duzo-restaurant--taste-of-asia" target="_blank" rel="noreferrer" className="talabat-link">
            <span className="talabat-logo">talabat</span>
            <span className="deal-cta">Order Here →</span>
          </a>
        </div>
      </div>

      {/* Welcome */}
      <section className="welcome-section">
        <div className="welcome-inner">
          <div className="welcome-text">
            <p className="section-label">Welcome to Duzo</p>
            <div className="section-divider-left"></div>
            <h2>The Premier Destination for Authentic Asian Cuisine in Sharjah</h2>
            <p>
              From fresh sushi rolls to teppanyaki delicacies, we bring together the best flavors
              of Japan, Thailand, Korea, and Asia under one roof. Experience a culinary journey
              where fresh ingredients, bold flavors, and artful presentation meet exceptional hospitality.
            </p>
            <p>
              Located in City Centre – Al Zahia, Duzo offers a modern and inviting dining atmosphere perfect for family meals, group gatherings, or romantic dinners.Enjoy authentic Asian flavors right in the heart of the city!
            </p>
            <Link to="/about" className="btn-text">Our Story →</Link>
          </div>
          <div className="welcome-image">
            <img
              src="https://static.wixstatic.com/media/6e5a41_9bedbeab8c5346a09c7c747a11c67d5c~mv2.gif"
              alt="Duzo Restaurant"
            />
            <div className="welcome-image-accent"></div>
          </div>
        </div>
      </section>

      {/* Cuisine pillars */}
      <section className="pillars-section">
        <p className="section-label center">Our Cuisine</p>
        <div className="section-divider"></div>
        <div className="pillars-grid">
          {[
            { icon: '🍣', title: 'Japanese', desc: 'Sushi, sashimi, ramen & robata — crafted with precision and passion.' },
            { icon: '🌶️', title: 'Korean', desc: 'Bold kimchi, gochujang wings, bibimbap and the finest Korean flavors.' },
            { icon: '🍜', title: 'Thai', desc: 'Fragrant pad thai, tom yum and the vibrant spices of Southeast Asia.' },
          ].map(p => (
            <div key={p.title} className="pillar-card">
              <span className="pillar-icon">{p.icon}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="reviews-section">
        <div className="reviews-inner">
          <p className="section-label center">What Our Guests Say</p>
          <div className="section-divider"></div>
          <div className="review-carousel">
            <button className="review-arrow left" onClick={prevReview}>‹</button>
            <div className="review-card">
              <div className="review-quote">❝</div>
              <p className="review-text">{reviews[reviewIdx].text}</p>
              <p className="review-name">— {reviews[reviewIdx].name}</p>
            </div>
            <button className="review-arrow right" onClick={nextReview}>›</button>
          </div>
          <div className="review-dots">
            {reviews.map((_, i) => (
              <button key={i} className={i === reviewIdx ? 'active' : ''} onClick={() => setReviewIdx(i)} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="cta-strip">
        <div className="cta-strip-bg" style={{ backgroundImage: `url(https://static.wixstatic.com/media/6e5a41_c7aacf4ceeef4ffd9ca4227b377caa44~mv2.png/v1/fill/w_800,h_300,al_c,q_85/6e5a41_c7aacf4ceeef4ffd9ca4227b377caa44~mv2.png)` }} />
        <div className="cta-strip-overlay" />
        <div className="cta-strip-content">
          <h2>Ready to Experience the Taste of Asia?</h2>
          <p>City Centre – Al Zahia, Sharjah · 050 793 4666</p>
          <Link to="/menu" className="btn-primary large">View Full Menu</Link>
        </div>
      </section>
    </div>
  )
}
