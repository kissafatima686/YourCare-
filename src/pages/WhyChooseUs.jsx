// src/pages/WhyChooseUs.jsx
import React from 'react';
import './WhyChooseUs.css';

export default function WhyChooseUs() {
  const heroBannerImg = '/bn2.png';
  const sideImg = '/p4.jpeg';

  const timelineItems = [
    {
      label: "01",
      title: "Science-based formulations",
      desc: "Developed through rigorous scientific research and verified testing in Chemistry Research Laboratories."
    },
    {
      label: "02",
      title: "Premium active ingredients",
      desc: "Carefully selected natural compounds combined with clinically recognized actives for real results."
    },
    {
      label: "03",
      title: "Suitable for all skin types",
      desc: "Formulated to be gentle, non-irritating, and effective for everyday self-care."
    },
    {
      label: "04",
      title: "Lightweight and non-greasy formulations",
      desc: "Fast-absorbing textures that provide deep hydration without feeling heavy or blocking pores."
    },
    {
      label: "05",
      title: "High-quality manufacturing standards",
      desc: "Produced under strict quality control to guarantee safety, quality, and consistency."
    },
    {
      label: "06",
      title: "Customer-focused service",
      desc: "Dedicated support and skincare guidance tailored to your personal goals and skin journey."
    },
    {
      label: "07",
      title: "Continuous research and innovation",
      desc: "Always researching to bring you the latest breakthroughs in science-backed skincare."
    }
  ];

  return (
    <div className="why-choose-page-wrapper">
      {/* Banner Header Section */}
      <section 
        className="why-choose-hero-section"
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url("${heroBannerImg}")` }}
      >
        <div className="why-choose-hero-content">
          <h1 className="why-choose-hero-title">Why Choose Us</h1>
          <p className="why-choose-hero-subtitle">Science-backed Skincare Excellence</p>
        </div>
      </section>

      <div className="why-choose-split-container">
        {/* Left Column: Timeline instructions */}
        <div className="why-choose-text-col">
          {/* Header Section */}
          <section className="why-choose-header">
            <span className="why-choose-tag">WHY YOURCARE</span>
            <h1 className="why-choose-title">Why Choose YourCare?</h1>
          </section>

          {/* Timeline Section */}
          <section className="why-choose-timeline-section">
            <div className="timeline-container">
              {/* The vertical timeline line */}
              <div className="timeline-line"></div>

              {timelineItems.map((item, index) => (
                <div key={index} className="timeline-item">
                  {/* The dot on the timeline line */}
                  <div className="timeline-dot"></div>
                  
                  {/* Content aligned to the right of the line */}
                  <div className="timeline-content">
                    <span className="timeline-label">{item.label}</span>
                    <h3 className="timeline-title">{item.title}</h3>
                    <p className="timeline-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Static Image (sticky on scroll) */}
        <div 
          className="why-choose-image-col"
          style={{ backgroundImage: `url("${sideImg}")` }}
        ></div>
      </div>
    </div>
  );
}
