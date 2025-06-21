const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
  farmerID: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  contactInfo: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('Farmer', farmerSchema);
