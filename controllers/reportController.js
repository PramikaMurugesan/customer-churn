const Customer = require('../models/Customer');

// Get analytics and reports
exports.getReports = async (req, res) => {
  try {
    const customers = await Customer.find({ userId: req.userId });

    // Total customers
    const totalCustomers = customers.length;

    // Risk level counts
    const highRisk = customers.filter(c => c.churnPrediction?.riskLevel === 'High').length;
    const mediumRisk = customers.filter(c => c.churnPrediction?.riskLevel === 'Medium').length;
    const lowRisk = customers.filter(c => c.churnPrediction?.riskLevel === 'Low').length;
    const notPredicted = customers.filter(c => !c.churnPrediction?.riskLevel).length;

    // Average churn probability
    const predictedCustomers = customers.filter(c => c.churnPrediction?.probability);
    const avgChurnProbability = predictedCustomers.length > 0
      ? (predictedCustomers.reduce((sum, c) => sum + c.churnPrediction.probability, 0) / predictedCustomers.length).toFixed(3)
      : 0;

    // Churn trend by tenure (grouped)
    const tenureGroups = {
      '0-6 months': 0,
      '6-12 months': 0,
      '12-24 months': 0,
      '24+ months': 0
    };

    customers.forEach(c => {
      if (c.tenure < 6) tenureGroups['0-6 months']++;
      else if (c.tenure < 12) tenureGroups['6-12 months']++;
      else if (c.tenure < 24) tenureGroups['12-24 months']++;
      else tenureGroups['24+ months']++;
    });

    // Contract type distribution
    const contractDistribution = {
      'Month-to-Month': customers.filter(c => c.contractType === 'Month-to-Month').length,
      'One Year': customers.filter(c => c.contractType === 'One Year').length,
      'Two Year': customers.filter(c => c.contractType === 'Two Year').length
    };

    // Monthly revenue
    const totalMonthlyRevenue = customers.reduce((sum, c) => sum + c.monthlyCharges, 0).toFixed(2);
    const atRiskRevenue = customers
      .filter(c => c.churnPrediction?.riskLevel === 'High')
      .reduce((sum, c) => sum + c.monthlyCharges, 0)
      .toFixed(2);

    res.json({
      success: true,
      reports: {
        summary: {
          totalCustomers,
          highRisk,
          mediumRisk,
          lowRisk,
          notPredicted,
          avgChurnProbability: parseFloat(avgChurnProbability),
          totalMonthlyRevenue: parseFloat(totalMonthlyRevenue),
          atRiskRevenue: parseFloat(atRiskRevenue)
        },
        riskDistribution: {
          labels: ['High Risk', 'Medium Risk', 'Low Risk', 'Not Predicted'],
          data: [highRisk, mediumRisk, lowRisk, notPredicted]
        },
        tenureTrend: {
          labels: Object.keys(tenureGroups),
          data: Object.values(tenureGroups)
        },
        contractDistribution: {
          labels: Object.keys(contractDistribution),
          data: Object.values(contractDistribution)
        }
      }
    });
  } catch (error) {
    console.error('Reports error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while generating reports'
    });
  }
};

// Get high-risk customers
exports.getHighRiskCustomers = async (req, res) => {
  try {
    const highRiskCustomers = await Customer.find({
      userId: req.userId,
      'churnPrediction.riskLevel': 'High'
    }).sort({ 'churnPrediction.probability': -1 });

    res.json({
      success: true,
      count: highRiskCustomers.length,
      customers: highRiskCustomers
    });
  } catch (error) {
    console.error('High risk customers error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching high-risk customers'
    });
  }
};
