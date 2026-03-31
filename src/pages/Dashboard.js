import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { reportsAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await reportsAPI.getReports();
      setReports(res.data.reports);
    } catch (error) {
      console.error('Failed to fetch reports:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  const summary = reports?.summary || {};

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header fade-in">
          <div>
            <h1>Welcome back, {user?.name}! 👋</h1>
            <p>Here's an overview of your customer retention metrics</p>
          </div>
          <Link to="/customers" className="btn btn-primary">
            + Add Customer
          </Link>
        </div>

        <div className="stats-grid fade-in">
          <div className="stat-card card">
            <div className="stat-header">
              <span className="stat-icon">👥</span>
              <h3>Total Customers</h3>
            </div>
            <p className="stat-value">{summary.totalCustomers || 0}</p>
            <p className="stat-label">Active customers in database</p>
          </div>

          <div className="stat-card card high-risk">
            <div className="stat-header">
              <span className="stat-icon">⚠️</span>
              <h3>High Risk</h3>
            </div>
            <p className="stat-value">{summary.highRisk || 0}</p>
            <p className="stat-label">Customers at high churn risk</p>
          </div>

          <div className="stat-card card medium-risk">
            <div className="stat-header">
              <span className="stat-icon">⚡</span>
              <h3>Medium Risk</h3>
            </div>
            <p className="stat-value">{summary.mediumRisk || 0}</p>
            <p className="stat-label">Customers at medium risk</p>
          </div>

          <div className="stat-card card low-risk">
            <div className="stat-header">
              <span className="stat-icon">✅</span>
              <h3>Low Risk</h3>
            </div>
            <p className="stat-value">{summary.lowRisk || 0}</p>
            <p className="stat-label">Customers at low risk</p>
          </div>
        </div>

        <div className="metrics-grid fade-in">
          <div className="metric-card card">
            <h3>📊 Average Churn Probability</h3>
            <p className="metric-value">
              {(summary.avgChurnProbability * 100).toFixed(1)}%
            </p>
          </div>

          <div className="metric-card card">
            <h3>💰 Total Monthly Revenue</h3>
            <p className="metric-value">
              ${summary.totalMonthlyRevenue?.toLocaleString() || '0'}
            </p>
          </div>

          <div className="metric-card card">
            <h3>🚨 At-Risk Revenue</h3>
            <p className="metric-value">
              ${summary.atRiskRevenue?.toLocaleString() || '0'}
            </p>
          </div>
        </div>

        <div className="quick-actions fade-in">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/customers" className="action-card card">
              <span className="action-icon">➕</span>
              <h3>Add Customer</h3>
              <p>Add new customer data</p>
            </Link>

            <Link to="/customers" className="action-card card">
              <span className="action-icon">🔍</span>
              <h3>View All Customers</h3>
              <p>Manage customer list</p>
            </Link>

            <Link to="/analytics" className="action-card card">
              <span className="action-icon">📊</span>
              <h3>Analytics</h3>
              <p>View detailed reports</p>
            </Link>

            <Link to="/customers?filter=High" className="action-card card">
              <span className="action-icon">⚠️</span>
              <h3>High Risk Customers</h3>
              <p>View at-risk customers</p>
            </Link>
          </div>
        </div>

        {summary.highRisk > 0 && (
          <div className="alert alert-error fade-in">
            <strong>⚠️ Attention Required:</strong> You have {summary.highRisk} high-risk customer(s).
            <Link to="/customers?filter=High"> View them now →</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
