// src/pages/About.jsx
import React, { useState } from 'react';
import './About.css';

export default function About() {
  const [showCeoMessage, setShowCeoMessage] = useState(false);
  //  You can easily change your image URLs right here in the JSX code:
  const heroBannerImg = '/bn5.png';
  const watermarkImg = '/design.png';
  const middleBannerImg = '/1st banner.png';

  return (
    <div className="about-page-wrapper">
      {/* Banner Header Section */}
      <section 
        className="about-hero-section"
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url("${heroBannerImg}")` }}
      >
        <div className="about-hero-content">
          <h1 className="about-title">About Us</h1>
          <p className="about-subtitle">Science-backed Skincare Essentials</p>
        </div>
      </section>

      <div className="about-main-container" style={{ paddingBottom: '2rem' }}>
        {/* Story Section with Watermark Background */}
        <section className="about-story-grid">
          {/* Watermark Background Element */}
          <div 
            className="about-story-watermark"
            style={{ backgroundImage: `url("${watermarkImg}")` }}
          ></div>

          <div className="about-story-text">
            <span className="about-brand-tag">About YourCare</span>
            <h2 className="about-story-heading">
              At YourCare, we believe exceptional skincare begins with exceptional science.
            </h2>
            <div className="about-story-paragraphs">
              <p>
                Founded by researchers from the Chemistry Research Laboratories, National University of Sciences and Technology (NUST), Islamabad, our products are developed through rigorous scientific research and carefully selected natural ingredients.
              </p>
              <p>
                Our flagship Ultimate 4-in-1 Skin Revitalizing Serum is the result of 18 months of research, combining clinically recognized active ingredients with botanical extracts to create skincare that is effective, gentle, and suitable for everyday use.
              </p>
              <p>
                We are committed to delivering premium skincare formulations that help people achieve healthier, brighter, and more youthful-looking skin while maintaining the highest standards of quality and safety.
              </p>
            </div>
          </div>
        </section>

        {/* CEO / Board Section */}
        <section className="about-ceo-section">
          <div className="about-ceo-grid">
            {/* Left: CEO Image */}
            <div className="about-ceo-image-wrapper">
              <img src="/drMudasir.png" alt="Dr. Mudassir Iqbal" className="about-ceo-image" />
            </div>
            {/* Right: CEO Info Text */}
            <div className="about-ceo-info">
              <span className="about-brand-tag">Leadership</span>
              <h2 className="about-ceo-heading">Board / CEO / MD Detail Info</h2>
              <div className="about-ceo-details">
                <h3>Dr. Mudassir Iqbal</h3>
                <p className="ceo-role">Professor of Organic Chemistry at NUST Islamabad</p>
                <p className="ceo-department">School of Natural Sciences</p>
                <p className="ceo-phone">Phone: 5190855575</p>
                <p className="ceo-profile-link">
                  <a href="https://sns.nust.edu.pk/faculty/mudassir-iqbal/" target="_blank" rel="noopener noreferrer">
                    View Academic Profile →
                  </a>
                </p>
                
                <div className="ceo-action-box">
                  <p className="ceo-action-text">to view CEO Message, click on the button:</p>
                  <button 
                    className="view-ceo-msg-btn"
                    onClick={() => setShowCeoMessage(true)}
                  >
                    View CEO Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Edge-to-Edge Middle Parallax Banner */}
      <section className="about-middle-banner-wrapper">
        <div 
          className="about-middle-banner-parallax"
          style={{ backgroundImage: `url("${middleBannerImg}")` }}
        ></div>
      </section>

      <div className="about-main-container" style={{ paddingTop: '2rem' }}>
        {/* Mission & Vision Section */}
        <section className="about-cards-section">
          <div className="about-cards-grid">
            {/* Card 1: Our Mission */}
            <div className="purpose-card">
              <span className="card-number">01</span>
              <h3 className="card-title">Our Mission</h3>
              <p className="card-desc">
                To develop science-backed skincare products that combine innovation, quality, and nature to improve skin health and confidence.
              </p>
            </div>

            {/* Card 2: Our Vision */}
            <div className="purpose-card">
              <span className="card-number">02</span>
              <h3 className="card-title">Our Vision</h3>
              <p className="card-desc">
                To become Pakistan's leading science-based skincare brand recognized for quality, innovation, and trust.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* CEO Message Modal */}
      {showCeoMessage && (
        <div className="ceo-modal-overlay" onClick={() => setShowCeoMessage(false)}>
          <div className="ceo-modal-card" onClick={(e) => e.stopPropagation()}>
            <button 
              className="ceo-modal-close-btn"
              onClick={() => setShowCeoMessage(false)}
              aria-label="Close CEO Message"
            >
              &times;
            </button>
            <div className="ceo-modal-body">
              <h2 className="ceo-modal-title">CEO Message</h2>
              <div className="ceo-modal-text">
                <p><strong>Welcome to Yourcare</strong></p>
                <p>
                  At Yourcare, we believe that personal care should be more than a routine—it should be an experience built on science, quality, trust, and care. Our journey began with a simple vision: to develop personal care products that combine scientific knowledge with carefully selected ingredients to address real skincare and haircare needs. We are committed to creating formulations that are effective, thoughtful, and suitable for everyday use.
                </p>
                <p>
                  Our first product, the Yourcare 4-in-1 Skin Revitalizing Serum, represents this philosophy. It brings together carefully selected ingredients to support skin hydration, brightness, antioxidant protection, and skin-barrier care in one formulation. But this is only the beginning. We are continuously working on new formulations, with our face wash and haircare range coming soon. Every new product will be developed with the same commitment to quality, innovation, and customer satisfaction.
                </p>
                <p>
                  At Yourcare, we don't believe in simply following beauty trends. We believe in understanding the science behind healthy skin and hair and translating that science into products people can trust.
                </p>
                <p>
                  Thank you for becoming part of the Yourcare journey.
                </p>
                <p className="ceo-signature">
                  <strong>Dr. Mudassir Iqbal</strong><br />
                  Founder & CEO, Yourcare
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
