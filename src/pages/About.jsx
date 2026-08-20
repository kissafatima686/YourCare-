// src/pages/About.jsx
import React from 'react';
import './About.css';

export default function About() {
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
    </div>
  );
}
