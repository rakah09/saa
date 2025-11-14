import React from 'react'
import './Pricing.css'

const Pricing = () => {
  const plans = [
    {
      name: 'Pro Monthly',
      price: '$19.95',
      period: 'per month',
      description: 'Perfect for growing startups and established applications',
      features: [
        '50,000 OTPs included monthly',
        'Additional OTPs: $0.0005 each',
        'Basic usage analytics',
        'Reliable delivery service',
        'Telegram support',
        'Full API access',
        'Buy extra OTPs anytime'
      ],
      featured: false
    },
    {
      name: 'Pro Yearly',
      price: '$199',
      period: 'per year',
      description: 'Best value - save 17% with yearly billing',
      features: [
        '600,000 OTPs included yearly',
        'Additional OTPs: $0.0004 each',
        'Basic usage analytics',
        'Reliable delivery service',
        'Priority Telegram support',
        'Full API access',
        'Buy extra OTPs anytime',
        'Volume discount on overage'
      ],
      featured: true
    }
  ]

  return (
    <section id="pricing" className="pricing section">
      <div className="container">
        <h2 className="section-title">Simple, Transparent Pricing</h2>
        <p className="section-subtitle">
          No hidden fees. All plans include OTP delivery service. Need more? Buy additional OTPs anytime.
        </p>
        
        <div className="pricing-notice">
          <p>💡 <strong>Flexible Usage:</strong> Run out of OTPs? Purchase additional OTPs at competitive rates!</p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`pricing-card ${plan.featured ? 'featured' : ''}`}
            >
              {plan.featured && <div className="popular-badge">Most Popular</div>}
              <h3>{plan.name}</h3>
              <div className="price">
                <span className="price-amount">{plan.price}</span>
                <span className="price-period">{plan.period}</span>
              </div>
              <p className="plan-description">{plan.description}</p>
              <ul className="features-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
              <a 
                href="https://t.me/YourBotUsername" 
                className={`cta-button ${plan.featured ? 'primary' : 'secondary'}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started
              </a>
            </div>
          ))}
        </div>

        <div className="additional-otp-info">
          <h3>Volume Discounts Available</h3>
          <p>
            Get better rates as you grow! Contact us for custom enterprise pricing for high-volume needs.
          </p>
          <div className="pricing-comparison">
            <div className="comparison-item">
              <strong>Monthly Plan:</strong> $19.95 for 50K OTPs + $0.0005/additional
            </div>
            <div className="comparison-item">
              <strong>Yearly Plan:</strong> $199 for 600K OTPs + $0.0004/additional (Best Value)
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing