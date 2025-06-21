// src/components/Home.jsx
import React from 'react';
import Header from './Header';
import Products from './Products';
import Footer from './Footer';

const Home = () => {
  return (
    <div>
      <Header />
      <div className="cover-image text-white">
        <div className="overlay">
          <div className="col-md-6 px-0">
            <h1 className="display-4 fst-italic">Welcome To FARMER’S MARKET</h1>
          </div>
        </div>
      </div>
      <Products />
      <Footer />
    </div>
  );
};

export default Home;
