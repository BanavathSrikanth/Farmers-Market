// src/App.js
import React  from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import SignUpPage from './components/SignUpPage';
import Home from './components/Home';
import FAQ from './components/FAQ'; 
import FarmersForm from './components/FarmersForm'; 
import CustomerForm from './components/CustomerForm'; 
import AddProduct from './components/AddProduct';
import Products from './components/Products';
import AboutUsPage from './components/AboutUsPage';
import ProductsTable from './components/Orders'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/faq" element={<FAQ />} /> { }
        <Route path="/farmers-form" element={<FarmersForm />} /> { }
        <Route path="/customer-form" element={<CustomerForm />} /> { }
        <Route path="/AddProduct" element={<AddProduct />} /> { }
        <Route path="/Products" element={<Products />} />{ }
        <Route path="/AboutUsPage" element={<AboutUsPage />} />{ }
        <Route path="/orders" element={< ProductsTable />} /> { }

      </Routes>
    </Router>
  );
};

export default App;
