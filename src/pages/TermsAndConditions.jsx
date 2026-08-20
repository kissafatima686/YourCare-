// src/pages/TermsAndConditions.jsx
import React from 'react';
import './Policies.css';

export default function TermsAndConditions() {
  return (
    <div className="policy-view-root">
      
      {/* 1. Header Banner */}
      <div className="policy-hero-banner">
        <div className="policy-badge">
          <span className="policy-badge-icon">📑</span> USAGE GUIDELINES
        </div>
        <h1 className="policy-banner-title">TERMS & <span>CONDITIONS</span></h1>
        <p className="policy-banner-date">Last Updated: July 8, 2026</p>
      </div>

      {/* 2. Content Card Section */}
      <div className="policy-page-wrapper">
        <div className="policy-container">
          <div className="policy-content-section">
            <p>
              Welcome to YourCare. These Terms & Conditions govern your use of our e-commerce portal, procurement 
              of skincare formulations, and checkouts. By accessing our services, you agree to be bound by these terms.
            </p>

            {/* 3. Important Notice Alert Box */}
            <div className="policy-notice-box">
              <div className="notice-title-row">
                <span>⚠️ ORDERING & WHATSAPP REDIRECTION</span>
              </div>
              <p className="notice-text">
                YourCare operates checkout processing via WhatsApp. Submitting the checkout form compiles order details 
                and launches a WhatsApp message. All order completions and payments are verified manually over 
                WhatsApp.
              </p>
            </div>

            <h3>1. GENERAL CONDITIONS</h3>
            <p>
              We reserve the right to refuse service to anyone for any reason at any time. You understand that your personal 
              content (excluding billing or payment details) may be transferred unencrypted over various network paths.
            </p>

            <h3>2. PRODUCT SPECIFICATIONS & PRICING</h3>
            <p>
              Prices for our products (such as our Ultimate 4-in-1 Skin Revitalizing Serum) are subject to change without 
              notice. We make every effort to display the technical attributes and details of formulations as accurately 
              as possible, but do not warrant that descriptions are error-free.
            </p>

            <h3>3. GOVERNING LAW</h3>
            <p>
              These Terms & Conditions and any separate service agreements shall be governed by and construed in 
              accordance with the laws of the Islamic Republic of Pakistan.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
