import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content fade-in">
            <h1 className="hero-title">Predict Customer Churn Before It Happens</h1>
            <p className="hero-subtitle">
              Leverage AI-powered analytics to identify at-risk customers and implement
              data-driven retention strategies that boost revenue and customer loyalty.
            </p>
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                Get Started Free
              </Link>
              <Link to="/features" className="btn btn-outline btn-large">
                Learn More
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <h3>95%</h3>
                <p>Prediction Accuracy</p>
              </div>
              <div className="stat">
                <h3>40%</h3>
                <p>Churn Reduction</p>
              </div>
              <div className="stat">
                <h3>$2M+</h3>
                <p>Revenue Saved</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            <div className="step card">
              <div className="step-number">1</div>
              <h3>Add Customer Data</h3>
              <p>Import or manually enter customer information including demographics, usage patterns, and transaction history.</p>
            </div>
            <div className="step card">
              <div className="step-number">2</div>
              <h3>AI Analysis</h3>
              <p>Our advanced ML algorithms analyze customer behavior to predict churn probability and risk levels.</p>
            </div>
            <div className="step card">
              <div className="step-number">3</div>
              <h3>Get Insights</h3>
              <p>Receive personalized retention strategies and actionable recommendations for each customer segment.</p>
            </div>
            <div className="step card">
              <div className="step-number">4</div>
              <h3>Track Results</h3>
              <p>Monitor retention metrics, revenue impact, and campaign effectiveness through real-time dashboards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div className="container">
          <h2 className="section-title">Why Choose ChurnGuard?</h2>
          <div className="benefits-grid">
            <div className="benefit card">
              <div className="benefit-icon">📊</div>
              <h3>Data-Driven Decisions</h3>
              <p>Make informed decisions backed by AI-powered predictive analytics and real-time insights.</p>
            </div>
            <div className="benefit card">
              <div className="benefit-icon">💰</div>
              <h3>Increase Revenue</h3>
              <p>Reduce customer churn by 40% and protect millions in annual recurring revenue.</p>
            </div>
            <div className="benefit card">
              <div className="benefit-icon">🎯</div>
              <h3>Targeted Campaigns</h3>
              <p>Deploy personalized retention strategies tailored to each customer's risk profile.</p>
            </div>
            <div className="benefit card">
              <div className="benefit-icon">⚡</div>
              <h3>Real-Time Alerts</h3>
              <p>Get instant notifications when customers show signs of disengagement or churn risk.</p>
            </div>
            <div className="benefit card">
              <div className="benefit-icon">📈</div>
              <h3>Comprehensive Analytics</h3>
              <p>Visualize trends, patterns, and KPIs through interactive charts and custom reports.</p>
            </div>
            <div className="benefit card">
              <div className="benefit-icon">🔒</div>
              <h3>Enterprise Security</h3>
              <p>Bank-level encryption and compliance with GDPR, SOC 2, and industry standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="features-overview">
        <div className="container">
          <h2 className="section-title">Powerful Features</h2>
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <span>Customer Data Management</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <span>AI-Based Churn Prediction</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <span>Risk Classification (High/Medium/Low)</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <span>Automated Retention Strategies</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <span>Interactive Analytics Dashboard</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <span>Custom Reports & Exports</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial card">
              <p className="testimonial-text">
                "ChurnGuard helped us reduce customer churn by 45% in just 6 months.
                The AI predictions are incredibly accurate and actionable."
              </p>
              <div className="testimonial-author">
                <strong>Sarah Johnson</strong>
                <span>CEO, TechFlow Inc</span>
              </div>
            </div>
            <div className="testimonial card">
              <p className="testimonial-text">
                "The retention strategies suggested by ChurnGuard saved us over $1.5M
                in revenue. It's a game-changer for SaaS businesses."
              </p>
              <div className="testimonial-author">
                <strong>Michael Chen</strong>
                <span>VP of Customer Success, CloudScale</span>
              </div>
            </div>
            <div className="testimonial card">
              <p className="testimonial-text">
                "Easy to use, powerful analytics, and excellent ROI. ChurnGuard is now
                an essential part of our customer retention strategy."
              </p>
              <div className="testimonial-author">
                <strong>Emily Rodriguez</strong>
                <span>Head of Marketing, DataVault</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Reduce Churn and Boost Revenue?</h2>
          <p>Join hundreds of companies using ChurnGuard to retain more customers.</p>
          <Link to="/register" className="btn btn-primary btn-large">
            Start Free Trial
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
