import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { MessageSquare, Zap, Shield, BarChart3, Clock, Star, CheckCircle, ArrowRight, ChevronDown, Play, Users, TrendingUp, Award } from 'lucide-react'
import './styles.css'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <div>
      {/* Header */}
      <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
        <div className="container">
          <div className="logo">
            <div className="logo-icon">R</div>
            RankReply
          </div>
          <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`}>
            <button onClick={() => scrollTo('features')}>Features</button>
            <button onClick={() => scrollTo('how-it-works')}>How It Works</button>
            <button onClick={() => scrollTo('pricing')}>Pricing</button>
            <button onClick={() => scrollTo('faq')}>FAQ</button>
          </nav>
          <div className="header-actions">
            <a href="#pricing" className="nav-cta">Get RankReply Now</a>
            <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-grid"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <span className="eyebrow">
              <Zap size={14} /> AI-Powered Review Replies for Local Businesses
            </span>
            <h1>
              Reply to Every Google Review in <span className="gradient-text">Seconds</span> — While You Run Your Business
            </h1>
            <p className="hero-sub">
              RankReply uses AI to write and post professional responses to your Google reviews, 
              boosting your local SEO and saving you hours every week.
            </p>
            <div className="cta-group">
              <a href="#pricing" className="btn-primary">
                Get RankReply Now <ArrowRight size={18} />
              </a>
              <button onClick={() => scrollTo('how-it-works')} className="btn-secondary">
                <Play size={16} /> See How It Works
              </button>
            </div>
            <div className="hero-trust">
              <div className="trust-stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />)}
              </div>
              <span>Trusted by 500+ local businesses</span>
              <span className="divider">|</span>
              <span>4.9/5 rating</span>
            </div>
            <p className="microcopy">
              <CheckCircle size={14} /> 14-day free trial. No credit card required. Cancel anytime.
            </p>
          </div>
          
          {/* Hero Visual */}
          <div className="hero-visual">
            <div className="dashboard-mockup">
              <div className="mockup-header">
                <div className="mockup-dots">
                  <span></span><span></span><span></span>
                </div>
                <span className="mockup-title">RankReply Dashboard</span>
              </div>
              <div className="mockup-body">
                <div className="mockup-review">
                  <div className="review-stars">★★★★★</div>
                  <p className="review-text">"Amazing service! The team was professional and quick..."</p>
                  <div className="review-author">— Sarah M., Restaurant Owner</div>
                </div>
                <div className="mockup-reply">
                  <div className="reply-label">AI-Generated Reply:</div>
                  <p>"Thank you Sarah! We're thrilled you enjoyed your experience..."</p>
                  <div className="reply-actions">
                    <span className="reply-approved"><CheckCircle size={14} /> Approved & Posted</span>
                    <span className="reply-time">2 min ago</span>
                  </div>
                </div>
                <div className="mockup-stats">
                  <div className="stat">
                    <div className="stat-value">98%</div>
                    <div className="stat-label">Reply Rate</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">4.2h</div>
                    <div className="stat-label">Avg Response</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">+23%</div>
                    <div className="stat-label">SEO Boost</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="social-proof">
        <div className="container">
          <p>Trusted by local businesses across every industry</p>
          <div className="proof-grid">
            <div className="proof-item"><Users size={20} /> 500+ Active Businesses</div>
            <div className="proof-item"><MessageSquare size={20} /> 50,000+ Replies Sent</div>
            <div className="proof-item"><TrendingUp size={20} /> 23% Avg SEO Improvement</div>
            <div className="proof-item"><Award size={20} /> 4.9/5 Customer Rating</div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">The Problem</span>
            <h2>Every Unanswered Review Is Costing You Customers</h2>
            <p className="section-intro">Your competitors are replying to every review. If you're not, you're losing search visibility — and revenue.</p>
          </div>
          <div className="problem-grid">
            <div className="problem-card">
              <div className="problem-icon">📉</div>
              <h3>Lower Search Rankings</h3>
              <p>Google prioritizes businesses that actively engage with reviews. Silence hurts your local SEO.</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">⏰</div>
              <h3>Hours Wasted Weekly</h3>
              <p>Writing thoughtful replies takes 10-15 minutes each. That's 5-10 hours a week you don't have.</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">😬</div>
              <h3>Reputation Risk</h3>
              <p>One bad reply can go viral. Generic responses make customers feel ignored.</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">🏃</div>
              <h3>Competitors Win</h3>
              <p>They're replying faster, looking more engaged, and stealing your search visibility.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">The Solution</span>
            <h2>RankReply Handles Your Reviews — So You Handle Your Business</h2>
          </div>
          <div className="solution-box">
            <p className="solution-lead">
              RankReply connects to your Google Business Profile and checks for new reviews every hour. 
              When a review comes in, our AI writes a professional, keyword-optimized reply that matches 
              your brand voice. You approve it with one click — or let it post automatically.
            </p>
            <div className="solution-divider"></div>
            <div className="benefits-grid">
              <div className="benefit-item">
                <div className="benefit-icon"><Clock size={24} /></div>
                <h4>Save 5-10 Hours Per Week</h4>
                <p>No more staring at blank reply boxes</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon"><TrendingUp size={24} /></div>
                <h4>Boost Local SEO</h4>
                <p>Active replies signal engagement to Google</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon"><Shield size={24} /></div>
                <h4>Protect Your Reputation</h4>
                <p>Every review gets a thoughtful, professional response</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon"><Zap size={24} /></div>
                <h4>Never Miss a Review</h4>
                <p>Hourly checks catch reviews within minutes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Features</span>
            <h2>Everything You Need to Dominate Local Search</h2>
            <p className="section-intro">Powerful features designed specifically for busy local business owners</p>
          </div>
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
          <div className="section-header">
            <span className="section-tag">How It Works</span>
            <h2>Get Started in 4 Simple Steps</h2>
            <p className="section-intro">From signup to your first AI reply in under 5 minutes</p>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Connect</h3>
                <p>Link your Google Business Profile in 60 seconds</p>
              </div>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Set Your Tone</h3>
                <p>Choose Professional, Friendly, Apologetic, or Brief</p>
              </div>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Review & Approve</h3>
                <p>AI suggests replies — approve with one click or auto-post</p>
              </div>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Watch Rankings Rise</h3>
                <p>Track reply rate and response time in your dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonuses */}
      <section className="section bonuses-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Free Bonuses</span>
            <h2>Everything You Get With RankReply</h2>
            <p className="section-intro">Join today and get these exclusive bonuses — free with your subscription</p>
          </div>
          <div className="bonuses-grid">
            <div className="bonus-card">
              <div className="bonus-badge">$97 VALUE</div>
              <div className="bonus-icon">📍</div>
              <h3>Google Business Profile Optimization Guide</h3>
              <p>The exact checklist we use to optimize GMB profiles for maximum local search visibility. Includes category selection, photo strategy, and posting schedule.</p>
            </div>
            <div className="bonus-card">
              <div className="bonus-badge">$67 VALUE</div>
              <div className="bonus-icon">💬</div>
              <h3>Review Reply Swipe File</h3>
              <p>50 proven reply templates for every scenario — 5-star praise, 3-star mixed, 1-star complaints, and competitor mentions. Just customize and send.</p>
            </div>
            <div className="bonus-card">
              <div className="bonus-badge">$47 VALUE</div>
              <div className="bonus-icon">📊</div>
              <h3>Monthly SEO Report Template</h3>
              <p>White-label report template to show clients exactly how review replies are improving their local SEO. Perfect for agencies.</p>
            </div>
          </div>
          <div className="bonuses-total">
            <div className="total-box">
              <span className="total-label">Total Bonus Value:</span>
              <span className="total-value">$211</span>
              <span className="total-free">FREE with your subscription</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section testimonial-section">
        <div className="container">
          <div className="testimonial">
            <div className="testimonial-stars">★★★★★</div>
            <blockquote>
              "I was spending 2 hours every Sunday replying to reviews. RankReply cut that to 5 minutes. 
              My local search ranking jumped from #8 to #3 in 6 weeks."
            </blockquote>
            <div className="testimonial-author">
              <div className="author-avatar">M</div>
              <div className="author-info">
                <div className="author-name">Mike Torres</div>
                <div className="author-title">Owner, Torres Roofing</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Pricing</span>
            <h2>Simple Pricing That Pays for Itself</h2>
            <p className="section-intro">At $49/month, RankReply pays for itself if it brings you just one new customer</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Starter</h3>
              <div className="price">$49<span>/month</span></div>
              <p className="pricing-desc">Perfect for single-location businesses</p>
              <ul className="pricing-features">
                <li><CheckCircle size={16} /> 1 Location</li>
                <li><CheckCircle size={16} /> Up to 50 reviews/month</li>
                <li><CheckCircle size={16} /> AI reply generation</li>
                <li><CheckCircle size={16} /> Email notifications</li>
                <li><CheckCircle size={16} /> Basic analytics</li>
              </ul>
              <a href="#" className="btn-secondary">Start Free Trial</a>
            </div>
            <div className="pricing-card featured">
              <div className="featured-badge">MOST POPULAR</div>
              <h3>Pro</h3>
              <div className="price">$99<span>/month</span></div>
              <p className="pricing-desc">For growing businesses with multiple locations</p>
              <ul className="pricing-features">
                <li><CheckCircle size={16} /> Up to 5 Locations</li>
                <li><CheckCircle size={16} /> Unlimited reviews</li>
                <li><CheckCircle size={16} /> AI reply generation</li>
                <li><CheckCircle size={16} /> Priority support</li>
                <li><CheckCircle size={16} /> Advanced analytics</li>
                <li><CheckCircle size={16} /> Custom tone profiles</li>
              </ul>
              <a href="#" className="btn-primary">Start Free Trial</a>
            </div>
            <div className="pricing-card">
              <h3>Agency</h3>
              <div className="price">$197<span>/month</span></div>
              <p className="pricing-desc">For marketing agencies managing clients</p>
              <ul className="pricing-features">
                <li><CheckCircle size={16} /> Unlimited locations</li>
                <li><CheckCircle size={16} /> White-label dashboard</li>
                <li><CheckCircle size={16} /> Client management</li>
                <li><CheckCircle size={16} /> Team access</li>
                <li><CheckCircle size={16} /> API access</li>
                <li><CheckCircle size={16} /> Dedicated support</li>
              </ul>
              <a href="#" className="btn-secondary">Contact Sales</a>
            </div>
          </div>
          <div className="pricing-guarantee">
            <Shield size={20} />
            <span>14-day free trial · No credit card required · Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            <div className="faq-item">
              <h3><ChevronDown size={18} /> Does this work with multiple locations?</h3>
              <p>Yes — upgrade to Pro ($99/mo) for multi-location management. Starter covers one location.</p>
            </div>
            <div className="faq-item">
              <h3><ChevronDown size={18} /> Will replies sound robotic?</h3>
              <p>No — our AI adapts to your chosen tone and includes business-specific details. They read like you wrote them.</p>
            </div>
            <div className="faq-item">
              <h3><ChevronDown size={18} /> How fast are replies posted?</h3>
              <p>We check for new reviews every hour. Most replies are live within minutes of approval.</p>
            </div>
            <div className="faq-item">
              <h3><ChevronDown size={18} /> Can I edit the AI reply before it posts?</h3>
              <p>Yes — you approve every reply before it goes live. Or enable auto-post once you're comfortable.</p>
            </div>
            <div className="faq-item">
              <h3><ChevronDown size={18} /> What if I want to cancel?</h3>
              <p>Cancel anytime — no contracts, no setup fees. Your replies stay on Google even after cancellation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <div className="final-cta-content">
            <h2>Stop Losing Customers to Unanswered Reviews</h2>
            <p>Join 500+ local businesses using RankReply to boost their Google rankings — automatically.</p>
            <a href="#pricing" className="btn-primary btn-large">
              Get RankReply Now <ArrowRight size={20} />
            </a>
            <div className="final-cta-trust">
              <CheckCircle size={16} />
              <span>14-day free trial · No credit card · Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo">
                <div className="logo-icon">R</div>
                RankReply
              </div>
              <p>AI-powered review replies for local businesses</p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>Product</h4>
                <button onClick={() => scrollTo('features')}>Features</button>
                <button onClick={() => scrollTo('pricing')}>Pricing</button>
                <button onClick={() => scrollTo('how-it-works')}>How It Works</button>
              </div>
              <div className="footer-col">
                <h4>Company</h4>
                <button>About</button>
                <button>Blog</button>
                <button>Contact</button>
              </div>
              <div className="footer-col">
                <h4>Legal</h4>
                <button>Privacy</button>
                <button>Terms</button>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 RankReply. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)