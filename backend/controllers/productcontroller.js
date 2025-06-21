// controllers/productController.js
const Product = require('../models/Product');

// Function to get all products
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find(); // Fetch all products from the database
    res.json(products); // Return the products as a JSON response
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message }); // Handle any errors
  }
};


const addProduct = async (req, res) => {
  const { productId, productName, category, price, availability } = req.body;

  try {
    const newProduct = new Product({
      productId,
      productName,
      category,
      price,
      availability,
    });

    await newProduct.save();
    res.status(201).json({ success: true, message: 'Product added successfully', product: newProduct });
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { addProduct,getAllProducts };
