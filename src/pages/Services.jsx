// src/pages/Services.jsx
import React from 'react';
import { FaFlask, FaMicroscope, FaShieldAlt, FaHeadset, FaLeaf, FaTruck } from 'react-icons/fa';
import './Services.css';

export default function Services() {
  //  You can easily change your image URLs right here in the JSX code:
  const servicesHeroImg = '/bn6.png';

  const servicesData = [
    {
      icon: <FaFlask size={28} />,
      title: "Premium Skincare Products",
      desc: "We formulate science-backed skincare products using clinically recognized active ingredients and carefully selected botanical extracts. Every formulation is designed to deliver effective daily skincare while maintaining the highest standards of quality."
    },
    {
      icon: <FaMicroscope size={28} />,
      title: "Research & Innovation",
      desc: "Our products are developed through extensive laboratory research, combining modern cosmetic science with naturally derived ingredients. We are committed to continuous innovation to create safe, effective, and high-performance skincare solutions."
    },
    {
      icon: <FaShieldAlt size={28} />,
      title: "Quality Assurance",
      desc: "Each product is manufactured under strict quality control procedures using premium ingredients to ensure consistency, safety, and customer satisfaction."
    },
    {
      icon: <FaHeadset size={28} />,
      title: "Customer Support",
      desc: "Our dedicated support team is available to answer product-related questions, provide guidance on product usage, and assist customers before and after purchase."
    },
    {
      icon: <FaLeaf size={28} />,
      title: "Skincare Guidance",
      desc: "We help customers choose products that best suit their skin type and skincare goals through educational content and personalized recommendations."
    },
    {
      icon: <FaTruck size={28} />,
      title: "Online Shopping & Nationwide Delivery",
      desc: "Enjoy a secure online shopping experience with convenient ordering and reliable delivery across Pakistan."
    }
  ];

  return (
    <div className="services-page-wrapper">
      {/* Banner Header Section */}
      <section 
        className="services-hero-section"
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url("${servicesHeroImg}")` }}
      >
        <div className="services-hero-content">
          <h1 className="services-title">Our Services</h1>
          <p className="services-subtitle">Science-backed Solutions & Premium Care</p>
        </div>
      </section>

      <div className="services-main-container">
        {/* Intro Section */}
        <section className="services-intro-section">
          <span className="services-brand-tag">Our Philosophy</span>
          <h2 className="services-intro-heading">Our Services</h2>
          <p className="services-intro-text">
            At YourCare, we combine scientific research with premium skincare ingredients to develop products that support healthy, radiant skin. Our services are centered on providing high-quality skincare solutions and an exceptional customer experience.
          </p>
        </section>

        {/* Services Grid */}
        <section className="services-grid-section">
          <div className="services-grid">
            {servicesData.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-card-icon">
                  {service.icon}
                </div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
