const Customer = require('../models/Customer');

// Churn Prediction Logic (Simulated ML)
const predictChurn = (customer) => {
  const { tenure, monthlyCharges, contractType } = customer;

  let probability = 0;
  let riskLevel = 'Low';
  let retentionStrategy = '';

  // Base probability calculation
  if (tenure < 6) {
    probability = 0.75 + (Math.random() * 0.2); // 75-95%
  } else if (tenure >= 6 && tenure <= 18) {
    probability = 0.4 + (Math.random() * 0.3); // 40-70%
  } else {
    probability = 0.1 + (Math.random() * 0.2); // 10-30%
  }

  // Adjust for monthly charges
  if (monthlyCharges > 80) {
    probability += 0.1;
  } else if (monthlyCharges < 30) {
    probability -= 0.1;
  }

  // Adjust for contract type
  if (contractType === 'Month-to-Month') {
    probability += 0.15;
  } else if (contractType === 'Two Year') {
    probability -= 0.2;
  }

  // Ensure probability is between 0 and 1
  probability = Math.max(0, Math.min(1, probability));

  // Determine risk level
  if (probability > 0.7) {
    riskLevel = 'High';
    retentionStrategy = '🎁 Offer 20% discount for next 3 months + Priority customer support';
  } else if (probability >= 0.4) {
    riskLevel = 'Medium';
    retentionStrategy = '⬆️ Free service upgrade to premium plan for 2 months';
  } else {
    riskLevel = 'Low';
    retentionStrategy = '⭐ Award 500 loyalty points + Thank you email';
  }

  return {
    probability: parseFloat(probability.toFixed(3)),
    riskLevel,
    retentionStrategy
  };
};

// Predict churn for a customer
exports.predictCustomerChurn = async (req, res) => {
  try {
    const customer = await Customer.findOne({
      _id: req.params.id,
      userId: req.userId
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    // Run prediction
    const prediction = predictChurn(customer);

    // Update customer with prediction
    customer.churnPrediction = {
      probability: prediction.probability,
      riskLevel: prediction.riskLevel,
      retentionStrategy: prediction.retentionStrategy,
      predictedAt: new Date()
    };

    await customer.save();

    res.json({
      success: true,
      message: 'Churn prediction completed',
      prediction: {
        customerId: customer._id,
        customerName: customer.name,
        probability: prediction.probability,
        riskLevel: prediction.riskLevel,
        retentionStrategy: prediction.retentionStrategy
      }
    });
  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during prediction'
    });
  }
};

// Batch predict for all customers
exports.predictAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({ userId: req.userId });

    let updatedCount = 0;

    for (let customer of customers) {
      const prediction = predictChurn(customer);

      customer.churnPrediction = {
        probability: prediction.probability,
        riskLevel: prediction.riskLevel,
        retentionStrategy: prediction.retentionStrategy,
        predictedAt: new Date()
      };

      await customer.save();
      updatedCount++;
    }

    res.json({
      success: true,
      message: `Churn prediction completed for ${updatedCount} customers`,
      updatedCount
    });
  } catch (error) {
    console.error('Batch prediction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during batch prediction'
    });
  }
};
