import React from 'react'
import './LegalPages.css'

const RefundPolicy = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-header">
          <h1>Refund Policy</h1>
          <p className="last-updated">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="legal-content">
          <section className="legal-section">
            <h2>1. Refund Eligibility</h2>
            <p>We offer refunds under specific circumstances:</p>
            <ul>
              <li><strong>Service Issues:</strong> If our service is completely unavailable for more than 24 hours</li>
              <li><strong>Billing Errors:</strong> Incorrect charges or duplicate payments</li>
              <li><strong>Subscription Cancellation:</strong> Unused portion of annual plans (pro-rated)</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>2. Non-Refundable Items</h2>
            <p>The following are generally non-refundable:</p>
            <ul>
              <li>Used OTPs from your monthly allocation</li>
              <li>Additional OTP purchases (pay-as-you-go)</li>
              <li>Monthly subscription fees after 3 days of billing cycle</li>
              <li>Service setup fees (if applicable)</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Refund Process</h2>
            <p>To request a refund:</p>
            <ul>
              <li>Contact us via Telegram: @YourSupportBot within 7 days of issue</li>
              <li>Provide your Telegram ID and transaction details</li>
              <li>Explain the reason for refund request</li>
              <li>Allow 5-7 business days for processing</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Refund Deductions</h2>
            <p>Approved refunds may be subject to deductions:</p>
            <ul>
              <li><strong>Payment Processing Fees:</strong> 2.9% + $0.30 per transaction</li>
              <li><strong>Used OTPs:</strong> $0.001 per delivered OTP</li>
              <li><strong>Service Usage:</strong> Pro-rated for used service period</li>
            </ul>
            <div className="refund-example">
              <h4>Refund Calculation Example:</h4>
              <p>If you paid $25 for monthly plan and used 2,000 OTPs, your refund would be:</p>
              <p><strong>$25 - (2,000 × $0.001) - payment fees = $22.70 refund</strong></p>
            </div>
          </section>

          <section className="legal-section">
            <h2>5. Annual Subscription Refunds</h2>
            <p>For annual subscriptions:</p>
            <ul>
              <li>Refunds are pro-rated based on unused months</li>
              <li>Must request within 30 days of purchase</li>
              <li>Deductions apply for used OTPs and payment fees</li>
              <li>After 30 days, no refunds for annual plans</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>6. Additional OTP Purchases</h2>
            <p>Additional OTPs purchased beyond your plan allocation:</p>
            <ul>
              <li>Are non-refundable once purchased</li>
              <li>Expire after 12 months of inactivity</li>
              <li>Cannot be transferred between accounts</li>
              <li>Usage is final and non-refundable</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>7. Service Credit Option</h2>
            <p>Instead of monetary refund, you may choose service credit:</p>
            <ul>
              <li>No deductions for payment processing fees</li>
              <li>Credit applied immediately to your account</li>
              <li>Can be used for future subscriptions or OTP purchases</li>
              <li>Never expires while your account is active</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>8. Disputed Charges</h2>
            <p>If you dispute a charge with your payment provider:</p>
            <ul>
              <li>Your account will be immediately suspended</li>
              <li>We will provide evidence of service delivery</li>
              <li>Chargeback fees ($15-25) will be added to your account</li>
              <li>Future service may require prepayment</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>9. Refund Timeframe</h2>
            <p>Refund processing times:</p>
            <ul>
              <li>Approval decision: 2-3 business days</li>
              <li>Payment processing: 5-10 business days</li>
              <li>Service credits: Applied within 24 hours</li>
              <li>International payments: Additional 3-5 days</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>10. Policy Changes</h2>
            <p>We may update this refund policy. Changes apply to future purchases only.</p>
          </section>

          <section className="legal-section">
            <h2>11. Contact for Refunds</h2>
            <p>For refund requests or questions:</p>
            <ul>
              <li>Telegram: @YourSupportBot</li>
              <li>Email: refunds@yourdomain.com</li>
              <li>Include: Telegram ID, transaction date, and reason</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

export default RefundPolicy