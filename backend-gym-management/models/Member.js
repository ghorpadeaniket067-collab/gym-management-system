const mongoose = require('../db/connect');

const Schema = mongoose.Schema;

const memberSchema = new Schema({
  name: String,
  email: String,
  contact: String,
  address: String,
  plan: String,
  finalAmount: Number,

  attendance: {
    type: Number,
    default: 0
  },

  feesPaid: {
    type: Boolean,
    default: true
  },

  paymentMode: {
    type: String,
    enum: ['ONLINE', 'CASH'],
    required: true
  }
});

module.exports = mongoose.model('Member', memberSchema);
