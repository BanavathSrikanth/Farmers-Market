// ProductsTable.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ProductsTable = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/products'); // Adjust the URL as needed
        setProducts(response.data); // Set the products data
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to fetch products'); // Handle errors
      } finally {
        setLoading(false); // End loading state
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div>Loading...</div>; // Loading state
  }

  if (error) {
    return <div>{error}</div>; // Display error message if there is an error
  }

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">All Products</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Farmer ID</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Availability</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.productId}>
              <td>{product.productId}</td>
              <td>{product.productName}</td>
              <td>{product.category}</td>
              <td>${product.price}</td>
              <td>{product.availability}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsTable;
