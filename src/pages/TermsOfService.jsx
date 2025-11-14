import React from 'react'
import './LegalPages.css'

const TermsOfService = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-header">
          <h1>Terms of Service</h1>
          <p className="last-updated">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="legal-content">
          <section className="legal-section">
            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using ShankyAff OTP Delivery Service, you accept and agree to be bound by these Terms of Service.</p>
          </section>

          <section className="legal-section">
            <h2>2. Service Description</h2>
            <p>ShankyAff provides OTP (One-Time Password) delivery services via Telegram API. Our service includes:</p>
            <ul>
              <li>OTP message delivery through Telegram</li>
              <li>API access for integration with your applications</li>
              <li>Usage analytics and delivery tracking</li>
              <li>Customer support via Telegram</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Account Registration</h2>
            <p>To use our services, you must:</p>
            <ul>
              <li>Be at least 18 years old</li>
              <li>Provide accurate registration information</li>
              <li>Maintain security of your API credentials</li>
              <li>Notify us immediately of any unauthorized use</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Acceptable Use</h2>
            <p>You agree not to use our service for:</p>
            <ul>
              <li>Spam or unsolicited messages</li>
              <li>Fraudulent or illegal activities</li>
              <li>Harassment or abuse</li>
              <li>Violation of Telegram's Terms of Service</li>
              <li>Any activity that could harm our service or reputation</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>5. Subscription & Billing</h2>
            <p>Our subscription terms:</p>
            <ul>
              <li>Plans are billed monthly or annually in advance</li>
              <li>Additional OTPs are charged at $0.001 per OTP</li>
              <li>All fees are non-refundable except as specified in Refund Policy</li>
              <li>We may change pricing with 30 days notice</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>6. Service Availability</h2>
            <p>We strive for high availability but do not guarantee:</p>
            <ul>
              <li>100% uptime or uninterrupted service</li>
              <li>Specific delivery timeframes</li>
              <li>Compatibility with all systems</li>
            </ul>
            <p>We are not liable for service interruptions beyond our control.</p>
          </section>

          <section className="legal-section">
            <h2>7. Intellectual Property</h2>
            <p>All intellectual property rights in our service remain our property. You may not:</p>
            <ul>
              <li>Reverse engineer or copy our technology</li>
              <li>Use our branding without permission</li>
              <li>Resell our services without authorization</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>8. Termination</h2>
            <p>We may suspend or terminate your account for:</p>
            <ul>
              <li>Violation of these terms</li>
              <li>Non-payment of fees</li>
              <li>Illegal or abusive activities</li>
              <li>At our discretion with 30 days notice</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>9. Limitation of Liability</h2>
            <p>Our liability is limited to the maximum extent permitted by law:</p>
            <ul>
              <li>We are not liable for indirect or consequential damages</li>
              <li>Total liability is limited to fees paid in the last 6 months</li>
              <li>We are not liable for third-party service issues</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>10. Governing Law</h2>
            <p>These terms are governed by the laws of [Your Country/State]. Any disputes shall be resolved in the courts of [Your Jurisdiction].</p>
          </section>

          <section className="legal-section">
            <h2>11. Changes to Terms</h2>
            <p>We may update these terms periodically. Continued use after changes constitutes acceptance.</p>
          </section>

          <section className="legal-section">
            <h2>12. Contact Information</h2>
            <p>For questions about these terms:</p>
            <ul>
              <li>Telegram: @YourSupportBot</li>
              <li>Email: legal@yourdomain.com</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

export default TermsOfService