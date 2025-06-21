import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="p-3 custom_green">
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-between">
          <Link to="/" className="d-flex align-items-center mb-2 mb-lg-0 text-white text-decoration-none">
            <img src="./images/FARMER’S.png" alt="Logo" className="me-2" />
            <span className="fs-4">Farmers Market</span>
          </Link>
          <ul className="nav col-12 col-lg-auto mb-2 justify-content-center mb-md-0">
            <li><Link to="/" className="nav-link px-3 text-white">Home</Link></li>
            <li><Link to="/products" className="nav-link px-3 text-white">Products</Link></li>
            <li><Link to="/farmers-form" className="nav-link px-3 text-white">Farmers</Link></li>
            <li><Link to="/customer-form" className="nav-link px-3 text-white">Customer</Link></li>
            <li><Link to="/faq" className="nav-link px-3 text-white">FAQs</Link></li>
            <li><Link to="/orders" className="nav-link px-3 text-white">Orders</Link></li>
            {/* Updated About link to scroll to Footer */}
            <li><Link to="/AboutUsPage" className="nav-link px-3 text-white">About</Link></li>
          </ul>

          {/* Search Bar */}
          <form className="col-12 col-lg-auto mb-3 mb-lg-0 me-lg-3" role="search">
            <input type="search" className="form-control form-control-dark text-bg-dark" placeholder="Search..." aria-label="Search" />
          </form>

          {/* Login/Signup Buttons */}
          <div className="text-end">
            <Link to="/login">
              <button type="button" className="btn btn-outline-light me-2">Login</button>
            </Link>
            <Link to="/signup">
              <button type="button" className="btn btn-warning">Sign-up</button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
