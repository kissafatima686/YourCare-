// src/pages/Return.jsx
import React from 'react';
import './Policies.css';

export default function Return() {
  return (
    <div className="policy-view-root">
      
      {/* 1. Header Banner */}
      <div className="policy-hero-banner">
        <div className="policy-badge">
          <span className="policy-badge-icon">🔄</span> REFUND RULES
        </div>
        <h1 className="policy-banner-title">RETURNS & <span>REFUNDS</span></h1>
        <p className="policy-banner-date">Last Updated: July 8, 2026</p>
      </div>

      {/* 2. Content Card Section */}
      <div className="policy-page-wrapper">
        <div className="policy-container">
          <div className="policy-content-section">
            <p>
              We take pride in the research and quality of our products. If you are not entirely satisfied 
              with your purchase, we are here to assist you with our Returns and Exchanges policy.
            </p>

            {/* 3. Important Notice Alert Box */}
            <div className="policy-notice-box">
              <div className="notice-title-row">
                <span>⚠️ HYGIENIC PACKAGING NOTICE</span>
              </div>
              <p className="notice-text">
                Due to hygiene and safety regulations, skincare products (such as our 4-in-1 serum, facewash, 
                or haircare serum) cannot be returned or refunded once opened or used. Return claims are processed 
                strictly for unopened packaging or items received in damaged/defective condition.
              </p>
            </div>

            <h3>1. RETURNS & EXCHANGES</h3>
            <p>
              Skincare products are eligible for return or exchange within 7 days of receipt under the following conditions:
            </p>
            <ul>
              <li>The product is unused, unopened, and in its original sealed packaging.</li>
              <li>The product was damaged or defective upon delivery.</li>
              <li>The item received does not match your ordered product details.</li>
            </ul>

            <h3>2. EXCHANGES PROCESS</h3>
            <p>
              To initiate an exchange or refund claim, please contact our support team at support@yourcare.pk 
              or reach out directly on WhatsApp at +92 300 0000000 with your invoice and photos of the 
              received items. Approved claims will be processed within 5 working days.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
