const Customer = require('../models/Customer');

// Get all customers for logged-in user
exports.getCustomers = async (req, res) => {
  try {
    const { search, riskLevel } = req.query;
    let query = { userId: req.userId };

    // Search filter
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    // Risk level filter
    if (riskLevel && riskLevel !== 'All') {
      query['churnPrediction.riskLevel'] = riskLevel;
    }

    const customers = await Customer.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: customers.length,
      customers
    });
  } catch (error) {
    console.error('Get customers error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching customers'
    });
  }
};

// Get single customer
exports.getCustomer = async (req, res) => {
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

    res.json({
      success: true,
      customer
    });
  } catch (error) {
    console.error('Get customer error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching customer'
    });
  }
};

// Create new customer
exports.createCustomer = async (req, res) => {
  try {
    const { name, age, gender, tenure, monthlyCharges, totalCharges, contractType } = req.body;

    const customer = new Customer({
      userId: req.userId,
      name,
      age,
      gender,
      tenure,
      monthlyCharges,
      totalCharges,
      contractType
    });

    await customer.save();

    res.status(201).json({
      success: true,
      message: 'Customer added successfully',
      customer
    });
  } catch (error) {
    console.error('Create customer error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating customer'
    });
  }
};

// Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const { name, age, gender, tenure, monthlyCharges, totalCharges, contractType } = req.body;

    const customer = await Customer.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      {
        name,
        age,
        gender,
        tenure,
        monthlyCharges,
        totalCharges,
        contractType,
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    );

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.json({
      success: true,
      message: 'Customer updated successfully',
      customer
    });
  } catch (error) {
    console.error('Update customer error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating customer'
    });
  }
};

// Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.json({
      success: true,
      message: 'Customer deleted successfully'
    });
  } catch (error) {
    console.error('Delete customer error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting customer'
    });
  }
};
