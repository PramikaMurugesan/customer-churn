import React, { useState, useEffect } from 'react';
import { reportsAPI, predictionAPI } from '../services/api';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import './Analytics.css';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Analytics = () => {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);
  const [predicting, setPredicting] = useState(false);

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

  const handlePredictAll = async () => {
    if (window.confirm('Run churn prediction for all customers?')) {
      setPredicting(true);
      try {
        await predictionAPI.predictAll();
        fetchReports();
        alert('Batch prediction completed successfully!');
      } catch (error) {
        alert('Batch prediction failed');
      } finally {
        setPredicting(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="analytics-page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  const summary = reports?.summary || {};
  const riskDistribution = reports?.riskDistribution || {};
  const tenureTrend = reports?.tenureTrend || {};
  const contractDistribution = reports?.contractDistribution || {};

  // Pie Chart Data - Risk Distribution
  const pieChartData = {
    labels: riskDistribution.labels || [],
    datasets: [{
      label: 'Customers',
      data: riskDistribution.data || [],
      backgroundColor: [
        '#ef4444', // High Risk - Red
        '#f59e0b', // Medium Risk - Orange
        '#10b981', // Low Risk - Green
        '#9ca3af'  // Not Predicted - Gray
      ],
      borderWidth: 2,
      borderColor: '#ffffff'
    }]
  };

  // Bar Chart Data - Tenure Trend
  const barChartData = {
    labels: tenureTrend.labels || [],
    datasets: [{
      label: 'Number of Customers',
      data: tenureTrend.data || [],
      backgroundColor: '#2563eb',
      borderRadius: 8
    }]
  };

  // Bar Chart Data - Contract Distribution
  const contractChartData = {
    labels: contractDistribution.labels || [],
    datasets: [{
      label: 'Number of Customers',
      data: contractDistribution.data || [],
      backgroundColor: '#10b981',
      borderRadius: 8
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12
          }
        }
      }
    }
  };

  const barOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  };

  return (
    <div className="analytics-page">
      <div className="container">
        <div className="page-header fade-in">
          <div>
            <h1>Analytics & Reports</h1>
            <p>Comprehensive insights into customer churn patterns and trends</p>
          </div>
          <button
            onClick={handlePredictAll}
            className="btn btn-secondary"
            disabled={predicting}
          >
            {predicting ? '⏳ Predicting...' : '🔮 Predict All Customers'}
          </button>
        </div>

        {/* Summary Cards */}
        <div className="analytics-summary fade-in">
          <div className="summary-card card">
            <div className="summary-header">
              <span className="summary-icon">👥</span>
              <h3>Total Customers</h3>
            </div>
            <p className="summary-value">{summary.totalCustomers || 0}</p>
          </div>

          <div className="summary-card card">
            <div className="summary-header">
              <span className="summary-icon">⚠️</span>
              <h3>High Risk</h3>
            </div>
            <p className="summary-value" style={{ color: '#ef4444' }}>{summary.highRisk || 0}</p>
          </div>

          <div className="summary-card card">
            <div className="summary-header">
              <span className="summary-icon">⚡</span>
              <h3>Medium Risk</h3>
            </div>
            <p className="summary-value" style={{ color: '#f59e0b' }}>{summary.mediumRisk || 0}</p>
          </div>

          <div className="summary-card card">
            <div className="summary-header">
              <span className="summary-icon">✅</span>
              <h3>Low Risk</h3>
            </div>
            <p className="summary-value" style={{ color: '#10b981' }}>{summary.lowRisk || 0}</p>
          </div>
        </div>

        {/* Revenue Metrics */}
        <div className="revenue-metrics fade-in">
          <div className="metric-box card">
            <h3>💰 Total Monthly Revenue</h3>
            <p className="metric-value">${summary.totalMonthlyRevenue?.toLocaleString() || '0'}</p>
            <p className="metric-label">Total recurring monthly revenue</p>
          </div>

          <div className="metric-box card">
            <h3>🚨 At-Risk Revenue</h3>
            <p className="metric-value" style={{ color: '#ef4444' }}>
              ${summary.atRiskRevenue?.toLocaleString() || '0'}
            </p>
            <p className="metric-label">Revenue from high-risk customers</p>
          </div>

          <div className="metric-box card">
            <h3>📊 Average Churn Probability</h3>
            <p className="metric-value">
              {(summary.avgChurnProbability * 100).toFixed(1)}%
            </p>
            <p className="metric-label">Across all predicted customers</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="charts-grid fade-in">
          <div className="chart-container card">
            <h3>Risk Distribution</h3>
            <div className="chart-wrapper">
              <Pie data={pieChartData} options={chartOptions} />
            </div>
          </div>

          <div className="chart-container card">
            <h3>Customers by Tenure</h3>
            <div className="chart-wrapper">
              <Bar data={barChartData} options={barOptions} />
            </div>
          </div>

          <div className="chart-container card">
            <h3>Contract Type Distribution</h3>
            <div className="chart-wrapper">
              <Bar data={contractChartData} options={barOptions} />
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="insights-section fade-in">
          <div className="card">
            <h2>💡 Key Insights</h2>
            <ul className="insights-list">
              {summary.highRisk > 0 && (
                <li className="insight-item">
                  <span className="insight-icon">⚠️</span>
                  <span>
                    You have <strong>{summary.highRisk}</strong> high-risk customers representing{' '}
                    <strong>${summary.atRiskRevenue?.toLocaleString()}</strong> in monthly revenue.
                    Take immediate action to retain them.
                  </span>
                </li>
              )}
              {summary.mediumRisk > 0 && (
                <li className="insight-item">
                  <span className="insight-icon">⚡</span>
                  <span>
                    <strong>{summary.mediumRisk}</strong> customers are at medium risk.
                    Consider offering free upgrades or premium features.
                  </span>
                </li>
              )}
              {summary.lowRisk > 0 && (
                <li className="insight-item">
                  <span className="insight-icon">✅</span>
                  <span>
                    <strong>{summary.lowRisk}</strong> customers have low churn risk.
                    Reward their loyalty with points and thank-you campaigns.
                  </span>
                </li>
              )}
              {summary.notPredicted > 0 && (
                <li className="insight-item">
                  <span className="insight-icon">🔮</span>
                  <span>
                    <strong>{summary.notPredicted}</strong> customers haven't been analyzed yet.
                    Click "Predict All Customers" to generate predictions.
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
