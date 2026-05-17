import React from 'react'
import ReactDOM from 'react-dom/client'
import { MessageSquare, Zap, Shield, BarChart3, Clock } from 'lucide-react'
import './styles.css'

function App() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">RankReply</div>
          <a href="#pricing" className="nav-cta">Get RankReply Now</a>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <span className="eyebrow">AI-Powered Review Replies for Local Businesses</span>
          <h1>Reply to Every Google Review in Seconds — <span>While You Run Your Business</span></h1>
          <p className="hero-sub">
            RankReply uses AI to write and post professional responses to your Google reviews, 
            boosting your local SEO and saving you hours every week.
          </p>
          <div className="cta-group">
            <a href="#pricing" className="btn-primary">Get RankReply Now</a>
            <a href="#how-it-works" className="btn-secondary">See How It Works</a>
          </div>
          <p className="microcopy">14-day free trial. No credit card required.</p>
        </div>
      </section>

      {/* Problem */}
      <section className="section section-alt">
        <div className="container">
          <h2>Every Unanswered Review Is Costing You Customers</h2>
          <div className="problem-grid">
            <div className="problem-card">
              <p>Google prioritizes businesses that reply to reviews — silence hurts your ranking</p>
            </div>
            <div className="problem-card">
              <p>Writing thoughtful replies takes 10-15 minutes each — you don't have time</p>
            </div>
            <div className="problem-card">
              <p>Bad replies look worse than no replies — one wrong response can go viral</p>
            </div>
            <div className="problem-card">
              <p>Your competitors are replying faster and stealing your search visibility</p>
            </div>
            <div className="problem-card">
              <p>You're losing 5-10 hours a week on something that should be automatic</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="section">
        <div className="container">
          <h2>RankReply Handles Your Reviews — So You Handle Your Business</h2>
          <div className="solution-box">
            <p>
              RankReply connects to your Google Business Profile and checks for new reviews every hour. 
              When a review comes in, our AI writes a professional, keyword-optimized reply that matches 
              your brand voice. You approve it with one click — or let it post automatically. Your customers 
              feel heard. Google sees you're active. Your rankings improve.
            </p>
            <ul className="benefits-list">
              <li><strong>Save 5-10 hours per week</strong> — no more staring at blank reply boxes</li>
              <li><strong>Boost local SEO</strong> — active replies signal engagement to Google</li>
              <li><strong>Protect your reputation</strong> — every review gets a thoughtful, professional response</li>
              <li><strong>Never miss a review</strong> — hourly checks catch reviews within minutes</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section section-alt">
        <div className="container">
          <h2>Everything You Need to Dominate Local Search</h2>
          <p className="section-intro">Powerful features designed specifically for busy local business owners</p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><MessageSquare size={24} /></div>
              <h3>AI Reply Generator</h3>
              <p>Writes professional, SEO-optimized replies to every review in your brand voice</p>
              <div className="feature-benefit">Every review boosts your local search ranking</div>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Shield size={24} /></div>
              <h3>One-Click Approval</h3>
              <p>Review AI suggestions and approve or edit before posting — or auto-post</p>
              <div className="feature-benefit">Stay in control without the time drain</div>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Clock size={24} /></div>
              <h3>Hourly Review Monitoring</h3>
              <p>Checks your Google Business Profile every hour for new reviews</p>
              <div className="feature-benefit">Catch and respond within minutes, not days</div>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Zap size={24} /></div>
              <h3>Tone Customization</h3>
              <p>Choose Professional, Friendly, Apologetic, or Brief reply styles</p>
              <div className="feature-benefit">Match your brand voice consistently</div>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><BarChart3 size={24} /></div>
              <h3>Reply Analytics</h3>
              <p>Track reply rate, average response time, and review volume</p>
              <div className="feature-benefit">See exactly how your engagement improves</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section">
        <div className="container">
          <h2>Get Started in 4 Simple Steps</h2>
          <p className="section-intro">From signup to your first AI reply in under 5 minutes</p>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Connect</h3>
              <p>Link your Google Business Profile in 60 seconds</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Set Your Tone</h3>
              <p>Choose Professional, Friendly, Apologetic, or Brief</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Review & Approve</h3>
              <p>AI suggests replies — approve with one click or auto-post</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Watch Rankings Rise</h3>
              <p>Track reply rate and response time in your dashboard</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section section-alt">
        <div className="container">
          <h2>Simple Pricing That Pays for Itself</h2>
          <p className="section-intro">At $49/month, RankReply pays for itself if it brings you just one new customer</p>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Starter</h3>
              <div className="price">$49<span>/month</span></div>
              <p>Single location<br/>Up to 50 reviews/month</p>
              <a href="#" className="btn-primary">Start Free Trial</a>
            </div>
            <div className="pricing-card featured">
              <h3>Pro</h3>
              <div className="price">$99<span>/month</span></div>
              <p>Multi-location<br/>Unlimited reviews<br/>Priority support</p>
              <a href="#" className="btn-primary">Start Free Trial</a>
            </div>
            <div className="pricing-card">
              <h3>Agency</h3>
              <div className="price">$197<span>/month</span></div>
              <p>White-label<br/>Manage client accounts<br/>Team access</p>
              <a href="#" className="btn-primary">Start Free Trial</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Does this work with multiple locations?</h3>
              <p>Yes — upgrade to Pro ($99/mo) for multi-location management. Starter covers one location.</p>
            </div>
            <div className="faq-item">
              <h3>Will replies sound robotic?</h3>
              <p>No — our AI adapts to your chosen tone and includes business-specific details. They read like you wrote them.</p>
            </div>
            <div className="faq-item">
              <h3>How fast are replies posted?</h3>
              <p>We check for new reviews every hour. Most replies are live within minutes of approval.</p>
            </div>
            <div className="faq-item">
              <h3>Can I edit the AI reply before it posts?</h3>
              <p>Yes — you approve every reply before it goes live. Or enable auto-post once you're comfortable.</p>
            </div>
            <div className="faq-item">
              <h3>What if I want to cancel?</h3>
              <p>Cancel anytime — no contracts, no setup fees. Your replies stay on Google even after cancellation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <h2>Stop Losing Customers to Unanswered Reviews</h2>
          <p>Join hundreds of local businesses using RankReply to boost their Google rankings — automatically.</p>
          <a href="#pricing" className="btn-primary">Get RankReply Now</a>
          <p className="microcopy">14-day free trial. No credit card required. Cancel anytime.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2026 RankReply. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)