const Farmer = require('../models/Farmer');

// Controller function to add a new farmer
const addFarmer = async (req, res) => {
  const { farmerID, name, location, contactInfo } = req.body;
  try {
    const newFarmer = new Farmer({ farmerID, name, location, contactInfo });
    await newFarmer.save();
    res.status(201).json({ message: 'Farmer registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to register farmer', error });
  }
};

module.exports = { addFarmer };
