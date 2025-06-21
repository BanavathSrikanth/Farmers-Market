// src/components/CustomerForm.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CustomerForm = () => {
  const [formData, setFormData] = useState({
    customerID: '',
    name: '',
    location: '',
    preferences: '',
    contactInfo: '',
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // Initialize useNavigate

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
      const response = await fetch('http://localhost:5000/api/customers/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(data.message);
        // Optionally reset the form
        setFormData({
          customerID: '',
          name: '',
          location: '',
          preferences: '',
          contactInfo: '',
        });
        // Navigate to the home page after successful submission
        navigate('/'); // Adjust the path if your home route is different
      } else {
        setMessage('Error: ' + data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('An error occurred while submitting the form.');
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Customer Registration</h2>
      {message && <p className="text-center text-success">{message}</p>}
      <form onSubmit={handleSubmit} className="form-signin w-100 m-auto">
        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="customerID"
            name="customerID"
            placeholder="Customer ID"
            value={formData.customerID}
            onChange={handleChange}
            required
          />
          <label htmlFor="customerID">Customer ID</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <label htmlFor="name">Name</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="location"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />
          <label htmlFor="location">Location</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="preferences"
            name="preferences"
            placeholder="Preferences"
            value={formData.preferences}
            onChange={handleChange}
            required
          />
          <label htmlFor="preferences">Preferences</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            id="contactInfo"
            name="contactInfo"
            placeholder="Contact Info"
            value={formData.contactInfo}
            onChange={handleChange}
            required
          />
          <label htmlFor="contactInfo">Contact Info</label>
        </div>

        <button type="submit" className="btn btn-primary w-100 py-2">
          Submit
        </button>
      </form>
    </div>
  );
};

export default CustomerForm;
