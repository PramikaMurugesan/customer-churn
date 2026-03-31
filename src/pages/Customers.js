import React, { useState, useEffect } from 'react';
import { customerAPI, predictionAPI } from '../services/api';
import CustomerModal from '../components/customer/CustomerModal';
import './Customers.css';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [predicting, setPredicting] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, [search, riskFilter]);

  const fetchCustomers = async () => {
    try {
      const res = await customerAPI.getAll({ search, riskLevel: riskFilter });
      setCustomers(res.data.customers);
    } catch (error) {
      console.error('Failed to fetch customers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await customerAPI.delete(id);
        fetchCustomers();
      } catch (error) {
        alert('Failed to delete customer');
      }
    }
  };

  const handlePredict = async (id) => {
    setPredicting(id);
    try {
      await predictionAPI.predictOne(id);
      fetchCustomers();
    } catch (error) {
      alert('Prediction failed');
    } finally {
      setPredicting(null);
    }
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingCustomer(null);
    fetchCustomers();
  };

  return (
    <div className="customers-page">
      <div className="container">
        <div className="page-header fade-in">
          <h1>Customer Management</h1>
          <button onClick={() => setShowModal(true)} className="btn btn-primary">
            + Add Customer
          </button>
        </div>

        <div className="filters-section card fade-in">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="filter-group">
            <label>Filter by Risk:</label>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="form-input"
            >
              <option value="All">All Customers</option>
              <option value="High">High Risk</option>
              <option value="Medium">Medium Risk</option>
              <option value="Low">Low Risk</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading customers...</p>
          </div>
        ) : customers.length === 0 ? (
          <div className="empty-state card fade-in">
            <p className="empty-icon">📭</p>
            <h3>No customers found</h3>
            <p>Add your first customer to get started with churn prediction</p>
            <button onClick={() => setShowModal(true)} className="btn btn-primary">
              + Add Customer
            </button>
          </div>
        ) : (
          <div className="customers-table-container card fade-in">
            <table className="customers-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Tenure (months)</th>
                  <th>Monthly Charges</th>
                  <th>Contract Type</th>
                  <th>Risk Level</th>
                  <th>Churn Probability</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer._id}>
                    <td className="customer-name">
                      <strong>{customer.name}</strong>
                      <span className="customer-gender">{customer.gender}</span>
                    </td>
                    <td>{customer.age}</td>
                    <td>{customer.tenure}</td>
                    <td>${customer.monthlyCharges}</td>
                    <td>{customer.contractType}</td>
                    <td>
                      {customer.churnPrediction?.riskLevel ? (
                        <span className={`badge badge-${customer.churnPrediction.riskLevel.toLowerCase()}`}>
                          {customer.churnPrediction.riskLevel}
                        </span>
                      ) : (
                        <span className="badge" style={{ background: '#e5e7eb', color: '#6b7280' }}>
                          Not Predicted
                        </span>
                      )}
                    </td>
                    <td>
                      {customer.churnPrediction?.probability ? (
                        <strong>{(customer.churnPrediction.probability * 100).toFixed(1)}%</strong>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="actions-cell">
                      <button
                        onClick={() => handlePredict(customer._id)}
                        className="btn-icon"
                        title="Predict Churn"
                        disabled={predicting === customer._id}
                      >
                        {predicting === customer._id ? '⏳' : '🔮'}
                      </button>
                      <button
                        onClick={() => handleEdit(customer)}
                        className="btn-icon"
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(customer._id)}
                        className="btn-icon"
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {customers.length > 0 && (
          <div className="customers-footer fade-in">
            <p>Total: {customers.length} customer(s)</p>
          </div>
        )}
      </div>

      {showModal && (
        <CustomerModal
          customer={editingCustomer}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default Customers;
