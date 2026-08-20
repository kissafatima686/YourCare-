// src/pages/AddToCart.jsx
import React from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import './AddToCart.css';

export default function AddToCart({ cartItems, updateCartQty, removeCartItem, setCurrentPage }) {
  
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      // Extracts number from price string like "Rs. 1,850"
      const priceNum = parseInt(item.price.replace(/[^0-9]/g, ''), 10) || 0;
      return total + priceNum * (item.quantity || 1);
    }, 0);
  };

  const getProductAttributes = (id) => {
    switch (id) {
      case 'serum':
        return 'Size: 50ml | Formulation: Vitamin C + Hyaluronic Acid | Skin Type: All Skin Types | Cruelty-Free';
      case 'cleanser':
        return 'Size: 150ml | Formulation: Gentle Chamomile | Skin Type: Sensitive | pH-Balanced';
      case 'toner':
        return 'Size: 100ml | Formulation: Rose Water + Aloe | Skin Type: Dry / Normal | Alcohol-Free';
      default:
        return 'Size: Standard | Formulation: Organic Botanical Blend | Skin Type: All Skin Types';
    }
  };

  const getProductDesc = (id) => {
    switch (id) {
      case 'serum':
        return 'with active Vitamin C & botanicals';
      case 'cleanser':
        return 'daily calming foaming wash';
      case 'toner':
        return 'hydrating and pH-restoring mist';
      default:
        return 'premium skincare essential';
    }
  };

  const getEstimatedDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 2); // 2 days shipping lead
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options); // returns format "21 August, 2026"
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        
        {/* Step Indicator Header (matches screen layout) */}
        <div className="checkout-steps-indicator">
          <span className="step-indicator active-step">1. Cart</span>
          <span className="step-divider">—</span>
          <span className="step-indicator" onClick={() => setCurrentPage('checkout')} style={{ cursor: 'pointer' }}>2. Checkout</span>
          <span className="step-divider">—</span>
          <span className="step-indicator">3. Payment</span>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart-view">
            <p>Your shopping cart is currently empty.</p>
            <button className="empty-continue-btn" onClick={() => setCurrentPage('products')}>
              ← Explore Products
            </button>
          </div>
        ) : (
          /* Main Two-Column Grid */
          <div className="cart-main-grid">
            
            {/* Left Column: Cart Items List */}
            <div className="cart-items-section">
              <div className="cart-items-list-wrapper">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item-row-card">
                    {/* Item Image */}
                    <div className="cart-item-row-img-box">
                      <img src={item.image} alt={item.name} className="cart-item-row-img" />
                    </div>

                    {/* Item Details */}
                    <div className="cart-item-row-details">
                      <div className="cart-item-row-header">
                        <h3 className="cart-item-row-name">{item.name}</h3>
                        <p className="cart-item-row-desc">{getProductDesc(item.id)}</p>
                      </div>

                      <p className="cart-item-row-attributes">{getProductAttributes(item.id)}</p>
                      
                      <p className="cart-item-row-price">{item.price}</p>

                      <div className="cart-item-row-actions">
                        {/* Quantity Selector Container */}
                        <div className="cart-item-qty-container">
                          <button 
                            type="button" 
                            className="qty-adjust-btn" 
                            onClick={() => updateCartQty(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="qty-adjust-value">{item.quantity}</span>
                          <button 
                            type="button" 
                            className="qty-adjust-btn" 
                            onClick={() => updateCartQty(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>

                        {/* Remove Action Button */}
                        <button 
                          type="button" 
                          className="cart-row-delete-btn"
                          onClick={() => removeCartItem(item.id)}
                          aria-label="Delete Item"
                        >
                          <FaTrashAlt size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping Footer Block */}
              <button 
                type="button"
                className="continue-shopping-action-btn"
                onClick={() => setCurrentPage('products')}
              >
                ← CONTINUE SHOPPING
              </button>
            </div>

            {/* Right Column: Order Summary & Coupon Cards */}
            <div className="cart-summary-section">
              {/* Order Summary Box */}
              <div className="summary-box-card">
                <h3 className="summary-box-title">Order Summary</h3>
                
                <div className="summary-box-row">
                  <span>Sub Total</span>
                  <span>Rs. {calculateTotal().toLocaleString()}</span>
                </div>

                <div className="summary-box-row">
                  <span>Shipping</span>
                  <span className="shipping-free-tag">Free</span>
                </div>

                <div className="summary-box-row total-row-bold">
                  <span>Total</span>
                  <span>Rs. {calculateTotal().toLocaleString()}</span>
                </div>

                <button 
                  className="proceed-to-checkout-btn"
                  onClick={() => setCurrentPage('checkout')}
                >
                  Proceed to Checkout
                </button>

                <p className="estimated-delivery-label">
                  Estimated Delivery by {getEstimatedDeliveryDate()}
                </p>
              </div>

              {/* Coupon Code Input Card 
              <div className="coupon-box-card">
                <h4 className="coupon-box-title">HAVE A COUPON CODE?</h4>
                <div className="coupon-input-wrapper">
                  <input 
                    type="text" 
                    className="coupon-input-box" 
                    placeholder="Enter discount code (e.g. LAILA10)"
                  />
                  <button type="button" className="coupon-apply-action-btn">
                    APPLY
                  </button>
                </div>
              </div>*/}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}