// src/components/AddProduct.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const [formData, setFormData] = useState({
    productId: '',
    productName: '',
    category: '',
    price: '',
    availability: '',
  });
  
  const navigate = useNavigate(); // Initialize navigate hook

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Send data to backend
      const response = await fetch('http://localhost:5000/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        console.log('Product Details Submitted:', formData);
        
        // Reset the form
        setFormData({
          farmerId: '',
          productName: '',
          category: '',
          price: '',
          availability: '',
        });
        
        // Navigate to homepage
        navigate('/');
        console.log("added succesfully");
      } else {
        console.error('Failed to add product:', data.message);
      }
    } catch (error) {
      console.error('Error submitting product data:', error);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit} className="form-signin w-100 m-auto">
        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="farmerId"
            name="productId"
            placeholder="Product ID"
            value={formData.productId}
            onChange={handleChange}
            required
          />
          <label htmlFor="productId">Farmer ID</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="productName"
            name="productName"
            placeholder="Product Name"
            value={formData.productName}
            onChange={handleChange}
            required
          />
          <label htmlFor="productName">Product Name</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="category"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
          />
          <label htmlFor="category">Category</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="number"
            className="form-control"
            id="price"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />
          <label htmlFor="price">Price</label>
        </div>

        <div className="form-floating mb-3">
          <select
            className="form-select"
            id="availability"
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select Availability</option>
            <option value="In Stock">In Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
          <label htmlFor="availability">Availability</label>
        </div>

        <button type="submit" className="btn btn-primary w-100 py-2">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
