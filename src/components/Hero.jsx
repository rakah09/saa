import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero gradient-bg">
      <div className="container">
        <div className="hero-content fade-in-up">
          <h1>Secure OTP Delivery via Telegram</h1>
          <p className="hero-subtitle">
            Reliable and secure OTP authentication service. 
            Deliver verification codes instantly through Telegram with high reliability.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">Fast</div>
              <div className="stat-label">Delivery</div>
            </div>
            <div className="stat">
              <div className="stat-number">Secure</div>
              <div className="stat-label">Encryption</div>
            </div>
            <div className="stat">
              <div className="stat-number">Easy</div>
              <div className="stat-label">Integration</div>
            </div>
          </div>
          <div className="hero-actions">
            <a 
              href="https://t.me/YourBotUsername" 
              className="cta-button primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started Free
            </a>
            <a href="#features" className="cta-button outline">
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero