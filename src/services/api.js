import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Set base URL
axios.defaults.baseURL = API_URL;

// Customer API
export const customerAPI = {
  getAll: (params) => axios.get('/api/customers', { params }),
  getOne: (id) => axios.get(`/api/customers/${id}`),
  create: (data) => axios.post('/api/customers', data),
  update: (id, data) => axios.put(`/api/customers/${id}`, data),
  delete: (id) => axios.delete(`/api/customers/${id}`)
};

// Prediction API
export const predictionAPI = {
  predictOne: (id) => axios.post(`/api/predict/${id}`),
  predictAll: () => axios.post('/api/predict/batch/all')
};

// Reports API
export const reportsAPI = {
  getReports: () => axios.get('/api/reports'),
  getHighRisk: () => axios.get('/api/reports/high-risk')
};

// Contact API
export const contactAPI = {
  submit: (data) => axios.post('/api/contact', data),
  getAll: () => axios.get('/api/contact')
};

export default axios;
