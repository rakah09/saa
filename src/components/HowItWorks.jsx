import React from 'react'
import { Bot, Code, Send, BarChart3 } from 'lucide-react'
import './HowItWorks.css'

const HowItWorks = () => {
  const steps = [
    {
      icon: <Bot size={48} />,
      title: 'Start with Telegram',
      description: 'Use our Telegram bot to create your account and get your API credentials instantly.'
    },
    {
      icon: <Code size={48} />,
      title: 'Integrate API',
      description: 'Add our simple REST API endpoints to your application to send OTP requests.'
    },
    {
      icon: <Send size={48} />,
      title: 'Send OTPs',
      description: 'We deliver OTP codes to your users via Telegram messages quickly and reliably.'
    },
    {
      icon: <BarChart3 size={48} />,
      title: 'Track Usage',
      description: 'Monitor your OTP usage and delivery statistics through your account.'
    }
  ]

  return (
    <section id="how-it-works" className="how-it-works section gradient-bg-light">
      <div className="container">
        <h2 className="section-title" style={{color: 'white'}}>How It Works</h2>
        <p className="section-subtitle" style={{color: 'rgba(255,255,255,0.9)'}}>
          Simple integration process that gets you started in minutes
        </p>
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card fade-in-up">
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks