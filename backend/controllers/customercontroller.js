// backend/controllers/customerController.js
const Customer = require('../models/Customer');

const addCustomer = async (req, res) => {
  try {
    const customer = new Customer(req.body);
    await customer.save();
    res.status(201).json({ message: 'Customer added successfully', customer });
  } catch (error) {
    res.status(500).json({ message: 'Error adding customer', error });
  }
};

module.exports = { addCustomer };
