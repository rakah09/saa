import React from 'react'
import { Zap, Shield, Settings, MessageCircle, DollarSign, Rocket } from 'lucide-react'
import './Features.css'

const Features = () => {
  const features = [
    {
      icon: <Zap size={48} />,
      title: 'Fast Delivery',
      description: 'Quick OTP code delivery through Telegram with simple API integration.'
    },
    {
      icon: <Shield size={48} />,
      title: 'Secure',
      description: 'Secure OTP delivery system built on Telegram\'s reliable infrastructure.'
    },
    {
      icon: <Settings size={48} />,
      title: 'Easy Integration',
      description: 'Simple REST API with clear documentation and straightforward implementation.'
    },
    {
      icon: <MessageCircle size={48} />,
      title: 'Telegram Based',
      description: 'Leverage Telegram\'s robust messaging platform for reliable OTP delivery.'
    },
    {
      icon: <DollarSign size={48} />,
      title: 'Affordable Pricing',
      description: 'Transparent pricing with pay-as-you-go options and no hidden costs.'
    },
    {
      icon: <Rocket size={48} />,
      title: 'Simple Setup',
      description: 'Get started quickly with minimal configuration and instant account creation.'
    }
  ]

  return (
    <section id="features" className="features section">
      <div className="container">
        <h2 className="section-title">Why Choose Our OTP Service?</h2>
        <p className="section-subtitle">
          A straightforward OTP delivery solution that just works.
        </p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card fade-in-up">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features