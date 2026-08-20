// src/components/Hero.jsx
import React from 'react';
import './Hero.css';

export default function Hero({ setCurrentPage }) {
  
  const handleShopNow = () => {
    if (setCurrentPage) {
      setCurrentPage('products');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-parallax-section">
      <div className="hero-content">
        <h1 className="hero-title">Welcome to Your Care</h1>
        <p className="hero-subtitle">Care that Clicks</p>
        <button className="hero-btn" onClick={handleShopNow}>Shop Now</button>
      </div>
    </section>
  );
}