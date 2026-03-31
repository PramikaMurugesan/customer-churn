import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <div className="features-page">
      <section className="features-hero">
        <div className="container">
          <h1 className="fade-in">Platform Features</h1>
          <p className="fade-in">Everything you need to predict churn and retain customers</p>
        </div>
      </section>

      <section className="features-content">
        <div className="container">
          <div className="feature-detail">
            <div className="feature-detail-icon">👥</div>
            <div className="feature-detail-content">
              <h2>Customer Data Management</h2>
              <p>
                Easily import, organize, and manage customer information in one centralized platform.
                Track demographics, subscription details, usage patterns, and transaction history.
              </p>
              <ul>
                <li>✓ Bulk import from CSV or Excel</li>
                <li>✓ Manual customer entry and editing</li>
                <li>✓ Advanced search and filtering</li>
                <li>✓ Customer segmentation</li>
                <li>✓ Data validation and quality checks</li>
              </ul>
            </div>
          </div>

          <div className="feature-detail reverse">
            <div className="feature-detail-icon">🤖</div>
            <div className="feature-detail-content">
              <h2>AI-Based Churn Prediction</h2>
              <p>
                Our machine learning algorithms analyze customer behavior patterns to predict churn
                probability with 95% accuracy. Get predictions in real-time or run batch analysis.
              </p>
              <ul>
                <li>✓ Advanced ML prediction models</li>
                <li>✓ Real-time churn probability calculation</li>
                <li>✓ Batch prediction for all customers</li>
                <li>✓ Historical trend analysis</li>
                <li>✓ Confidence scores and explanations</li>
              </ul>
            </div>
          </div>

          <div className="feature-detail">
            <div className="feature-detail-icon">🎯</div>
            <div className="feature-detail-content">
              <h2>Risk Classification</h2>
              <p>
                Customers are automatically classified into High, Medium, and Low risk categories
                based on their churn probability, allowing you to prioritize retention efforts.
              </p>
              <ul>
                <li>✓ Three-tier risk classification system</li>
                <li>✓ Dynamic risk score updates</li>
                <li>✓ Risk level filtering and sorting</li>
                <li>✓ Historical risk tracking</li>
                <li>✓ Custom risk threshold settings</li>
              </ul>
            </div>
          </div>

          <div className="feature-detail reverse">
            <div className="feature-detail-icon">💡</div>
            <div className="feature-detail-content">
              <h2>Retention Strategy Suggestions</h2>
              <p>
                Get personalized, AI-generated retention strategies tailored to each customer's
                risk level and profile. From discounts to loyalty programs, we've got you covered.
              </p>
              <ul>
                <li>✓ High Risk: Premium discounts and priority support</li>
                <li>✓ Medium Risk: Free upgrades and feature unlocks</li>
                <li>✓ Low Risk: Loyalty points and thank-you campaigns</li>
                <li>✓ Custom strategy templates</li>
                <li>✓ A/B testing for campaign optimization</li>
              </ul>
            </div>
          </div>

          <div className="feature-detail">
            <div className="feature-detail-icon">📊</div>
            <div className="feature-detail-content">
              <h2>Analytics & Reports</h2>
              <p>
                Visualize churn trends, track retention metrics, and measure campaign effectiveness
                through interactive dashboards and comprehensive reports.
              </p>
              <ul>
                <li>✓ Real-time analytics dashboard</li>
                <li>✓ Interactive charts (Pie, Bar, Line, Radar)</li>
                <li>✓ Customer segmentation analysis</li>
                <li>✓ Revenue impact calculations</li>
                <li>✓ Export reports to PDF/CSV</li>
                <li>✓ Scheduled email reports</li>
              </ul>
            </div>
          </div>

          <div className="feature-detail reverse">
            <div className="feature-detail-icon">🔔</div>
            <div className="feature-detail-content">
              <h2>Smart Alerts & Notifications</h2>
              <p>
                Never miss a churn risk again. Get instant alerts when customers show signs of
                disengagement or when their risk level changes.
              </p>
              <ul>
                <li>✓ Real-time risk level changes</li>
                <li>✓ High-risk customer alerts</li>
                <li>✓ Email and SMS notifications</li>
                <li>✓ Custom alert rules</li>
                <li>✓ Team collaboration tools</li>
              </ul>
            </div>
          </div>

          <div className="feature-detail">
            <div className="feature-detail-icon">🔐</div>
            <div className="feature-detail-content">
              <h2>Security & Compliance</h2>
              <p>
                Enterprise-grade security with end-to-end encryption, role-based access control,
                and compliance with GDPR, SOC 2, and other industry standards.
              </p>
              <ul>
                <li>✓ AES-256 encryption at rest and in transit</li>
                <li>✓ JWT-based authentication</li>
                <li>✓ Role-based access control (RBAC)</li>
                <li>✓ GDPR compliance</li>
                <li>✓ Regular security audits</li>
                <li>✓ Data backup and recovery</li>
              </ul>
            </div>
          </div>

          <div className="feature-detail reverse">
            <div className="feature-detail-icon">🚀</div>
            <div className="feature-detail-content">
              <h2>Easy Integration</h2>
              <p>
                Connect ChurnGuard with your existing tools and workflows. REST API, webhooks,
                and native integrations with popular platforms.
              </p>
              <ul>
                <li>✓ RESTful API</li>
                <li>✓ Webhook support</li>
                <li>✓ CRM integrations (Salesforce, HubSpot)</li>
                <li>✓ Payment platforms (Stripe, PayPal)</li>
                <li>✓ Marketing automation tools</li>
                <li>✓ Comprehensive API documentation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="features-cta">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join hundreds of companies using ChurnGuard to reduce churn and boost revenue.</p>
          <a href="/register" className="btn btn-primary btn-large">
            Start Free Trial
          </a>
        </div>
      </section>
    </div>
  );
};

export default Features;
