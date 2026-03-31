import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1 className="fade-in">About ChurnGuard</h1>
          <p className="fade-in">Empowering businesses to retain customers and maximize lifetime value</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="content-section">
            <h2>What is Customer Churn?</h2>
            <p>
              Customer churn, also known as customer attrition, occurs when customers stop doing
              business with a company. In subscription-based businesses, churn is one of the most
              critical metrics that directly impacts revenue and growth.
            </p>
            <p>
              The cost of acquiring new customers is 5-25 times higher than retaining existing ones.
              That's why predicting and preventing churn is essential for sustainable business growth.
            </p>
          </div>

          <div className="content-section">
            <h2>Why Retention Matters</h2>
            <div className="stats-grid">
              <div className="stat-card card">
                <h3>5-25x</h3>
                <p>Higher cost to acquire new customers vs retain existing</p>
              </div>
              <div className="stat-card card">
                <h3>65%</h3>
                <p>Of revenue comes from existing customers</p>
              </div>
              <div className="stat-card card">
                <h3>25-95%</h3>
                <p>Profit increase from 5% improvement in retention</p>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>How ChurnGuard Works</h2>
            <p>
              ChurnGuard uses advanced machine learning algorithms to analyze customer behavior
              patterns, transaction history, engagement metrics, and demographic data to predict
              which customers are most likely to churn.
            </p>
            <div className="process-list">
              <div className="process-item">
                <div className="process-icon">🔍</div>
                <div className="process-content">
                  <h3>Data Collection</h3>
                  <p>Gather customer demographics, usage patterns, and transaction history</p>
                </div>
              </div>
              <div className="process-item">
                <div className="process-icon">🤖</div>
                <div className="process-content">
                  <h3>AI Analysis</h3>
                  <p>Machine learning models analyze patterns and calculate churn probability</p>
                </div>
              </div>
              <div className="process-item">
                <div className="process-icon">🎯</div>
                <div className="process-content">
                  <h3>Risk Classification</h3>
                  <p>Customers are classified into High, Medium, or Low risk categories</p>
                </div>
              </div>
              <div className="process-item">
                <div className="process-icon">💡</div>
                <div className="process-content">
                  <h3>Retention Strategies</h3>
                  <p>Personalized recommendations to retain at-risk customers</p>
                </div>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>Our Mission</h2>
            <p>
              At ChurnGuard, we believe that every business deserves access to enterprise-grade
              customer retention tools. Our mission is to democratize AI-powered churn prediction
              and make it accessible to businesses of all sizes.
            </p>
            <p>
              We're committed to helping companies build lasting relationships with their customers,
              reduce revenue loss, and achieve sustainable growth through data-driven insights.
            </p>
          </div>

          <div className="content-section">
            <h2>Key Benefits</h2>
            <div className="benefits-list">
              <div className="benefit-box card">
                <h4>📊 Predictive Analytics</h4>
                <p>Identify at-risk customers before they leave with 95% accuracy</p>
              </div>
              <div className="benefit-box card">
                <h4>💰 Revenue Protection</h4>
                <p>Prevent revenue loss and increase customer lifetime value</p>
              </div>
              <div className="benefit-box card">
                <h4>🎯 Targeted Interventions</h4>
                <p>Deploy personalized retention campaigns based on risk levels</p>
              </div>
              <div className="benefit-box card">
                <h4>📈 Real-Time Insights</h4>
                <p>Monitor trends and track retention metrics in real-time</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
