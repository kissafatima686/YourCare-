// src/pages/Wishlist.jsx
import React from 'react';
import { FaTrashAlt, FaShoppingCart } from 'react-icons/fa';
import './Wishlist.css';

export default function Wishlist({ wishlistItems = [], toggleWishlist, addToCart, setCurrentPage }) {
  
  const handleAddToCart = (e, item) => {
    e.stopPropagation();
    // Reconstruct product model for cart insertion
    const productObj = {
      id: item.id,
      title: item.name,
      price: item.price,
      images: [item.image]
    };
    addToCart(productObj, 1);
    setCurrentPage('cart');
  };

  return (
    <div className="wishlist-page-wrapper">
      {/* 1. Header Banner */}
      <section 
        className="wishlist-hero-section"
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url('/product banner 2.png')` }}
      >
        <div className="wishlist-hero-content">
          <h1 className="wishlist-hero-title">My Wishlist</h1>
          <p className="wishlist-hero-subtitle">Your Saved Skincare Essentials</p>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <div className="wishlist-main-container">
        {wishlistItems.length === 0 ? (
          <div className="wishlist-empty-state">
            <div className="empty-heart-icon">♡</div>
            <h2>Your Wishlist is Empty</h2>
            <p>Explore our science-backed skincare formulas and save your favorites here.</p>
            <button 
              className="continue-shopping-btn"
              onClick={() => setCurrentPage('products')}
            >
              Discover Products
            </button>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlistItems.map((item) => (
              <div key={item.id} className="wishlist-card-wrapper">
                <div className="wishlist-card">
                  <div className="wishlist-img-container">
                    <img src={item.image} alt={item.name} className="wishlist-product-image" />
                  </div>
                </div>
                
                <div className="wishlist-product-info">
                  <h3 className="wishlist-product-name">{item.name}</h3>
                  <p className="wishlist-product-price">{item.price}</p>
                  
                  <div className="wishlist-actions-row">
                    <button 
                      className="wishlist-remove-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(item);
                      }}
                      title="Remove from Wishlist"
                    >
                      <FaTrashAlt size={14} /> Remove
                    </button>
                    
                    <button 
                      className="wishlist-cart-btn"
                      onClick={(e) => handleAddToCart(e, item)}
                      title="Add to Cart"
                    >
                      <FaShoppingCart size={14} /> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
