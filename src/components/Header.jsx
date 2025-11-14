import React, { useState } from 'react'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <span className="logo-icon">🔐</span>
            ZyroAuth
          </div>
          
          <div className={`nav-links ${isMenuOpen ? 'nav-links-active' : ''}`}>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="nav-actions">
            <a 
              href="https://t.me/YourBotUsername" 
              className="cta-button secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Free
            </a>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header