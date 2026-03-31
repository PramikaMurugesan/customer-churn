import React, { useState, useEffect } from 'react';
import { customerAPI } from '../../services/api';
import './CustomerModal.css';

const CustomerModal = ({ customer, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    tenure: '',
    monthlyCharges: '',
    totalCharges: '',
    contractType: 'Month-to-Month'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name,
        age: customer.age,
        gender: customer.gender,
        tenure: customer.tenure,
        monthlyCharges: customer.monthlyCharges,
        totalCharges: customer.totalCharges,
        contractType: customer.contractType
      });
    }
  }, [customer]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (customer) {
        await customerAPI.update(customer._id, formData);
      } else {
        await customerAPI.create(formData);
      }
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save customer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{customer ? 'Edit Customer' : 'Add New Customer'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="customer-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                required
                placeholder="Customer name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Age *</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="form-input"
                required
                min="18"
                max="120"
                placeholder="18"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="form-input"
                required
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Tenure (months) *</label>
              <input
                type="number"
                name="tenure"
                value={formData.tenure}
                onChange={handleChange}
                className="form-input"
                required
                min="0"
                placeholder="12"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Monthly Charges ($) *</label>
              <input
                type="number"
                name="monthlyCharges"
                value={formData.monthlyCharges}
                onChange={handleChange}
                className="form-input"
                required
                min="0"
                step="0.01"
                placeholder="79.99"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Total Charges ($) *</label>
              <input
                type="number"
                name="totalCharges"
                value={formData.totalCharges}
                onChange={handleChange}
                className="form-input"
                required
                min="0"
                step="0.01"
                placeholder="959.88"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Contract Type *</label>
            <select
              name="contractType"
              value={formData.contractType}
              onChange={handleChange}
              className="form-input"
              required
            >
              <option value="Month-to-Month">Month-to-Month</option>
              <option value="One Year">One Year</option>
              <option value="Two Year">Two Year</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : customer ? 'Update' : 'Add Customer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerModal;
