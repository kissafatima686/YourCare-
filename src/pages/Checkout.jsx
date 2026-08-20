// src/pages/Checkout.jsx
import React, { useState } from 'react';
import './Checkout.css';

export default function Checkout({ cartItems, _clearCart, setCurrentPage }) {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    streetAddress: '',
    city: '',
    postcode: '',
    country: 'Pakistan'
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const priceNum = parseInt(item.price.replace(/[^0-9]/g, ''), 10) || 0;
      return total + priceNum * (item.quantity || 1);
    }, 0);
  };

  const handleWhatsAppCheckout = (e) => {
    e.preventDefault();
    
    // Format the order items list
    let orderSummary = cartItems.map(item => `- ${item.name} (x${item.quantity || 1}) - ${item.price}`).join('\n');
    let totalAmount = `Rs. ${calculateTotal().toLocaleString()}`;

    // Construct the WhatsApp message
    const message = `*New Order Placed - Your Care* 🛍️\n\n` +
      `*Contact Information:*\n` +
      `- Email: ${formData.email}\n` +
      `- Phone: ${formData.phone}\n\n` +
      `*Shipping Address:*\n` +
      `- Name: ${formData.firstName} ${formData.lastName}\n` +
      `- Address: ${formData.streetAddress}\n` +
      `- City: ${formData.city}\n` +
      `- Postcode: ${formData.postcode}\n` +
      `- Country: ${formData.country}\n\n` +
      `*Order Items:*\n${orderSummary}\n\n` +
      `*Total to Pay:* ${totalAmount}`;

    // Replace with your business WhatsApp phone number (with country code, no + or spaces, e.g., 923000000000)
    const whatsappNumber = '923000000000'; 
    const encodedMessage = encodeURIComponent(message);
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    
    // Clear cart and go back home
    _clearCart();
    setCurrentPage('home');
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        
        {/* Step Indicator Header (matches screen layout) */}
        <div className="checkout-steps-indicator">
          <span className="step-indicator" onClick={() => setCurrentPage('cart')} style={{ cursor: 'pointer' }}>1. Cart</span>
          <span className="step-divider">—</span>
          <span className="step-indicator active-step">2. Checkout</span>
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
          /* Main Form/Grid wrapper */
          <form onSubmit={handleWhatsAppCheckout} className="cart-main-grid-form">
            {/* Main Two-Column Grid Layout */}
            <div className="cart-main-grid">
              
              {/* LEFT COLUMN: CONTACT & SHIPPING ADDRESS FORM */}
              <div className="cart-items-section">
                
                {/* Contact Information Card */}
                <div className="checkout-section-card">
                  <h3 className="checkout-section-card-title">Contact Information</h3>
                  
                  <div className="form-row-grid">
                    <div className="form-group-block">
                      <label>Email Address <span className="asterisk">*</span></label>
                      <input 
                        type="email" 
                        name="email" 
                        required 
                        value={formData.email} 
                        onChange={handleInputChange} 
                        placeholder="you@example.com" 
                      />
                    </div>

                    <div className="form-group-block">
                      <label>Phone Number <span className="asterisk">*</span></label>
                      <input 
                        type="tel" 
                        name="phone" 
                        required 
                        value={formData.phone} 
                        onChange={handleInputChange} 
                        placeholder="+92 323 8399480" 
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping Address Card */}
                <div className="checkout-section-card">
                  <h3 className="checkout-section-card-title">Shipping Address</h3>
                  
                  <div className="form-row-grid two-cols">
                    <div className="form-group-block">
                      <label>First Name <span className="asterisk">*</span></label>
                      <input 
                        type="text" 
                        name="firstName" 
                        required 
                        value={formData.firstName} 
                        onChange={handleInputChange} 
                      />
                    </div>

                    <div className="form-group-block">
                      <label>Last Name <span className="asterisk">*</span></label>
                      <input 
                        type="text" 
                        name="lastName" 
                        required 
                        value={formData.lastName} 
                        onChange={handleInputChange} 
                      />
                    </div>
                  </div>

                  <div className="form-row-grid" style={{ marginTop: '1.25rem' }}>
                    <div className="form-group-block">
                      <label>Street Address <span className="asterisk">*</span></label>
                      <input 
                        type="text" 
                        name="streetAddress" 
                        required 
                        value={formData.streetAddress} 
                        onChange={handleInputChange} 
                        placeholder="House number and street name" 
                      />
                    </div>
                  </div>

                  <div className="form-row-grid two-cols" style={{ marginTop: '1.25rem' }}>
                    <div className="form-group-block">
                      <label>Town / City <span className="asterisk">*</span></label>
                      <input 
                        type="text" 
                        name="city" 
                        required 
                        value={formData.city} 
                        onChange={handleInputChange} 
                      />
                    </div>

                    <div className="form-group-block">
                      <label>Postcode <span className="asterisk">*</span></label>
                      <input 
                        type="text" 
                        name="postcode" 
                        required 
                        value={formData.postcode} 
                        onChange={handleInputChange} 
                      />
                    </div>
                  </div>

                  <div className="form-row-grid" style={{ marginTop: '1.25rem' }}>
                    <div className="form-group-block">
                      <label>Country / Region <span className="asterisk">*</span></label>
                      <select 
                        name="country" 
                        required 
                        value={formData.country} 
                        onChange={handleInputChange}
                      >
                        <option value="Pakistan">Pakistan</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Saudi Arabia">Saudi Arabia</option>
                      </select>
                    </div>
                  </div>

                </div>
              </div>

              {/* RIGHT COLUMN: ORDER SUMMARY */}
              <div className="cart-summary-section">
                
                {/* Order Summary Box */}
                <div className="summary-box-card">
                  <h3 className="summary-box-title">Order Summary</h3>

                  <div className="summary-items-checkout-list">
                    {cartItems.map((item, idx) => (
                      <div key={idx} className="summary-item-line">
                        <span>{item.name} (x{item.quantity})</span>
                        <span>{item.price}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="summary-box-row">
                    <span>Sub Total</span>
                    <span>Rs. {calculateTotal().toLocaleString()}</span>
                  </div>

                  <div className="summary-box-row">
                    <span>Shipping</span>
                    <span className="shipping-free-tag">Free</span>
                  </div>

                  <div className="summary-box-row total-row-bold">
                    <span>Total to Pay</span>
                    <span>Rs. {calculateTotal().toLocaleString()}</span>
                  </div>

                  <button 
                    type="submit"
                    className="proceed-to-checkout-btn"
                  >
                    Continue to Payment 
                  </button>

                  <button 
                    type="button" 
                    className="return-to-cart-link"
                    onClick={() => setCurrentPage('cart')}
                  >
                    ← Return to Cart
                  </button>
                </div>
              </div>

            </div>
          </form>
        )}

      </div>
    </div>
  );
}
