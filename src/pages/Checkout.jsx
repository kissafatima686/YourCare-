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
  const [paymentMethod, setPaymentMethod] = useState('bank'); // 'bank' | 'whatsapp'
  const [showBankPopup, setShowBankPopup] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const priceNum = parseInt(item.price.replace(/[^0-9]/g, ''), 10) || 0;
      return total + priceNum * (item.quantity || 1);
    }, 0);
  };

  const triggerWhatsAppRedirect = () => {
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
      `*Payment Method:* ${paymentMethod === 'bank' ? 'Askari Bank Transfer (Receipt to be shared)' : 'Direct WhatsApp Checkout'}\n\n` +
      `*Order Items:*\n${orderSummary}\n\n` +
      `*Total to Pay:* ${totalAmount}`;

    // Replace with your business WhatsApp phone number
    const whatsappNumber = '923006005249'; 
    const encodedMessage = encodeURIComponent(message);
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    
    // Clear cart and go back home
    _clearCart();
    setCurrentPage('home');
  };

  const handleWhatsAppCheckout = (e) => {
    e.preventDefault();
    
    if (paymentMethod === 'bank') {
      setShowBankPopup(true);
    } else {
      triggerWhatsAppRedirect();
    }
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
                      <label>Country Region <span className="asterisk">*</span></label>
                      <select 
                        name="country" 
                        required 
                        value={formData.country} 
                        onChange={handleInputChange}
                      >
                        <option value="Pakistan">Pakistan</option>
                      </select>
                    </div>
                  </div>

                </div>

                {/* Payment Method Card 
                <div className="checkout-section-card" style={{ marginTop: '1.5rem' }}>
                  <h3 className="checkout-section-card-title">Payment Method</h3>
                  <div className="payment-options-group">
                    <label className={`payment-option-label ${paymentMethod === 'bank' ? 'selected' : ''}`}>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="bank" 
                        checked={paymentMethod === 'bank'}
                        onChange={() => {
                          setPaymentMethod('bank');
                          setShowBankPopup(true);
                        }} 
                      />
                      <span className="payment-option-text">Askari Bank Transfer (Click to view details)</span>
                    </label>
                    
                    <label className={`payment-option-label ${paymentMethod === 'whatsapp' ? 'selected' : ''}`}>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="whatsapp" 
                        checked={paymentMethod === 'whatsapp'}
                        onChange={() => setPaymentMethod('whatsapp')} 
                      />
                      <span className="payment-option-text">Send Receipt/Order Details to WhatsApp</span>
                    </label>
                  </div>
                </div>*/}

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
                    <span className="shipping-free-tag">calculated at checkout</span>
                  </div>

                  <div className="summary-box-row total-row-bold">
                    <span>Total to Pay</span>
                    <span>Rs. {calculateTotal().toLocaleString()}</span>
                  </div>

                  <button 
                    type="submit"
                    className="proceed-to-checkout-btn"
                  >
                    {paymentMethod === 'bank' ? 'View Bank Details & Pay' : 'Send Order to WhatsApp'}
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

      {/* Askari Bank Details Modal Popup */}
      {showBankPopup && (
        <div className="bank-modal-overlay" onClick={() => setShowBankPopup(false)}>
          <div className="bank-modal-card" onClick={(e) => e.stopPropagation()}>
            <button 
              className="bank-modal-close-btn"
              onClick={() => setShowBankPopup(false)}
              aria-label="Close Bank Details"
            >
              &times;
            </button>
            <div className="bank-modal-body">
              <h2 className="bank-modal-title">Askari Bank Transfer Details</h2>
              <div className="bank-modal-text">
                <p>Please transfer the total order amount to the bank account below:</p>
                <div className="bank-details-box">
                  <div className="bank-detail-row">
                    <strong>Bank Name:</strong>
                    <span>Askari Bank</span>
                  </div>
                  <div className="bank-detail-row">
                    <strong>Account Title:</strong>
                    <span>Your Care</span>
                  </div>
                  <div className="bank-detail-row">
                    <strong>IBAN / Account No:</strong>
                    <span>PK71ASCM0001800900014934</span>
                  </div>
                  <div className="bank-detail-row">
                    <strong>Tax No (NTN):</strong>
                    <span>3277876392399</span>
                  </div>
                </div>
                <p className="bank-payment-note">
                  <strong>Important:</strong> After making the bank transfer, please take a screenshot of your payment receipt. Then proceed below to send your receipt and order details to our WhatsApp.
                </p>
                <button 
                  type="button"
                  className="bank-proceed-whatsapp-btn"
                  onClick={() => {
                    setShowBankPopup(false);
                    triggerWhatsAppRedirect();
                  }}
                >
                  Proceed & Send Receipt to WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
