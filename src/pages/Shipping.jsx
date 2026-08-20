// src/pages/Shipping.jsx
import React from 'react';
import './Policies.css';

export default function Shipping() {
  return (
    <div className="policy-view-root">
      
      {/* 1. Header Banner */}
      <div className="policy-hero-banner">
        <div className="policy-badge">
          <span className="policy-badge-icon">🚚</span> DELIVERY RULES
        </div>
        <h1 className="policy-banner-title">SHIPPING <span>POLICY</span></h1>
        <p className="policy-banner-date">Last Updated: July 8, 2026</p>
      </div>

      {/* 2. Content Card Section */}
      <div className="policy-page-wrapper">
        <div className="policy-container">
          <div className="policy-content-section">
            <p>
              We strive to provide efficient nationwide delivery services to all our customers across Pakistan. 
              Enjoy a secure online shopping experience with convenient ordering.
            </p>

            {/* 3. Important Notice Alert Box */}
            <div className="policy-notice-box">
              <div className="notice-title-row">
                <span>⚠️ NATIONWIDE DELIVERY & FREE SHIPPING</span>
              </div>
              <p className="notice-text">
                YourCare offers Free Shipping on all orders. Delivery times take between 2 to 4 working days. 
                Expect minor delays during public holidays, extreme weather conditions, or nationwide logistics suspensions.
              </p>
            </div>

            <h3>1. DELIVERY CHARGES</h3>
            <p>
              We offer <strong>Free Standard Shipping</strong> on all orders across Pakistan. There are no 
              hidden fees or extra surcharges added at checkout.
            </p>

            <h3>2. DELIVERY TIMELINE</h3>
            <p>
              Orders are processed within 24 hours of confirmation. 
              Standard shipping takes approximately <strong>2 to 4 working days</strong> to reach main cities (Islamabad, Rawalpindi, Lahore, Karachi, Peshawar, etc.) and up to 5 days for remote areas.
            </p>

            <h3>3. ORDER TRACKING</h3>
            <p>
              Once your order is dispatched, a tracking ID and link will be shared with you via WhatsApp/Email so 
              you can trace your package at any time.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
