import React from 'react'
import './LegalPages.css'

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-header">
          <h1>Privacy Policy</h1>
          <p className="last-updated">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="legal-content">
          <section className="legal-section">
            <h2>1. Information We Collect</h2>
            <p>We collect minimal information necessary to provide our OTP delivery service:</p>
            <ul>
              <li><strong>Basic Account Information:</strong> Telegram ID, username, and display name</li>
              <li><strong>Service Usage Data:</strong> OTP delivery logs, API usage statistics</li>
              <li><strong>Billing Information:</strong> Subscription plan details and payment history</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>2. How We Use Your Information</h2>
            <p>We use collected information solely for:</p>
            <ul>
              <li>Providing and maintaining OTP delivery services</li>
              <li>Processing payments and managing subscriptions</li>
              <li>Improving service reliability and performance</li>
              <li>Communicating important service updates</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Data Protection & Encryption</h2>
            <p>We take your privacy seriously:</p>
            <ul>
              <li>All sensitive data is stored in encrypted format</li>
              <li>We do not store OTP message content after delivery</li>
              <li>We do not log or store recipient personal information</li>
              <li>Regular security audits and updates</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Data Sharing & Third Parties</h2>
            <p>We do not sell, trade, or rent your personal information:</p>
            <ul>
              <li>We only share data with essential service providers (payment processors)</li>
              <li>We comply with legal requests when required by law</li>
              <li>Aggregate, anonymized data may be used for analytics</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>5. Data Retention & Deletion</h2>
            <p>You have control over your data:</p>
            <ul>
              <li>OTP delivery logs are retained for 30 days for troubleshooting</li>
              <li>Account data is retained while your account is active</li>
              <li>You can request permanent data deletion at any time</li>
              <li>Deleted data is permanently removed from our systems</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Export your data in machine-readable format</li>
              <li>Object to processing of your data</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>7. Data Deletion Requests</h2>
            <p>To request permanent deletion of your data:</p>
            <ul>
              <li>Contact us via Telegram: @YourSupportBot</li>
              <li>Include your Telegram ID for verification</li>
              <li>Deletion is processed within 7 business days</li>
              <li>We'll confirm completion via Telegram</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>8. Changes to This Policy</h2>
            <p>We may update this policy periodically. Continued use of our services after changes constitutes acceptance of the updated policy.</p>
          </section>

          <section className="legal-section">
            <h2>9. Contact Us</h2>
            <p>For privacy-related questions or data deletion requests:</p>
            <ul>
              <li>Telegram: @YourSupportBot</li>
              <li>Email: privacy@yourdomain.com</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy