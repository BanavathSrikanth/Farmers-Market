// backend/models/Customer.js
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  customerID: { type: String, required: true },
  name: { type: String, required: true },
  location: { type: String, required: true },
  preferences: { type: String },
  contactInfo: { type: String, required: true },
});

module.exports = mongoose.model('Customer', customerSchema);
