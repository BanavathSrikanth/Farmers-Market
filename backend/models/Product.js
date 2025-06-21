// models/productModel.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true },
  productName: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  availability: { type: String, required: true },
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
