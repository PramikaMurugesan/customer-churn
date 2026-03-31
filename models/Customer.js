const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    min: 18,
    max: 120
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female', 'Other']
  },
  tenure: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  monthlyCharges: {
    type: Number,
    required: true,
    min: 0
  },
  totalCharges: {
    type: Number,
    required: true,
    min: 0
  },
  contractType: {
    type: String,
    required: true,
    enum: ['Month-to-Month', 'One Year', 'Two Year']
  },
  churnPrediction: {
    probability: {
      type: Number,
      default: null
    },
    riskLevel: {
      type: String,
      enum: ['Low', 'Medium', 'High', null],
      default: null
    },
    retentionStrategy: {
      type: String,
      default: null
    },
    predictedAt: {
      type: Date,
      default: null
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Customer', customerSchema);
