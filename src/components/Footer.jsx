import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🔐</span>
              ShankyAff
            </div>
            <p className="footer-description">
              Secure, reliable OTP delivery service via Telegram API. 
              Trusted by developers worldwide.
            </p>
          </div>

          <div className="footer-section">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <a href="https://t.me/YourSupportBot" target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
            <a href="mailto:support@shankyaff.com">Email</a>
            <a href="/docs">API Documentation</a>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/refund">Refund Policy</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 ShankyAff. All rights reserved.</p>
          <div className="footer-links">
            <span>Made with ❤️ for developers</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer