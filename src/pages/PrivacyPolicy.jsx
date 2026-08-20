// src/pages/PrivacyPolicy.jsx
import React from 'react';
import './Policies.css';

export default function PrivacyPolicy() {
  return (
    <div className="policy-view-root">
      
      {/* 1. Header Banner */}
      <div className="policy-hero-banner">
        <div className="policy-badge">
          <span className="policy-badge-icon">📄</span> PRIVACY POLICY
        </div>
        <h1 className="policy-banner-title">PRIVACY <span>POLICY</span></h1>
        <p className="policy-banner-date">Last Updated: July 8, 2026</p>
      </div>

      {/* 2. Content Card Section */}
      <div className="policy-page-wrapper">
        <div className="policy-container">
          <div className="policy-content-section">
            <p>
              Welcome to YourCare. We are committed to protecting your privacy and ensuring a secure shopping experience. 
              This Privacy Policy explains how we collect, use, and safeguard your personal information when you 
              visit our site or purchase from us.
            </p>

            {/* 3. Important Notice Alert Box */}
            <div className="policy-notice-box">
              <div className="notice-title-row">
                <span>⚠️ DATA PROTECTION GUARANTEE</span>
              </div>
              <p className="notice-text">
                Your personal data (email, phone, shipping addresses) is processed locally to execute the checkout 
                compilation, and is sent directly to your personal WhatsApp chat interface. We do not host, store, 
                or lease your personal contact coordinates on external servers.
              </p>
            </div>

            <h3>1. INFORMATION WE COLLECT</h3>
            <p>
              We collect information you provide directly to us, such as when you update your cart, fill out 
              shipping details on our checkout form, or choose to submit order configurations:
            </p>
            <ul>
              <li>Contact details: Name, email address, phone number</li>
              <li>Shipping address details: Street address, town/city, postcode, and country selection</li>
              <li>Order quantities and communication details</li>
            </ul>

            <h3>2. HOW WE USE YOUR INFORMATION</h3>
            <p>
              We use your personal data to compile checkouts, verify orders, calculate totals, and address 
              your inquiries before and after purchase.
            </p>

            <h3>3. DATA SECURITY</h3>
            <p>
              We deploy industry-standard secure browser protocols to safeguard temporary checkout coordinates. 
              If you have any questions, feel free to reach out to us at support@yourcare.pk.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
