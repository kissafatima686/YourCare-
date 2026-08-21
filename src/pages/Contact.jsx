// src/pages/Contact.jsx
import React, { useState } from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaClock, FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  // 📸 You can easily change your banner image URL right here in the JSX code:
  const contactHeroImg = '/bn4.png';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API form submission
    console.log("Contact form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="contact-page-wrapper">
      {/* Hero Banner Header Section */}
      <section 
        className="contact-hero-section"
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url("${contactHeroImg}")` }}
      >
        <div className="contact-hero-content">
          <h1 className="contact-title">Contact Us</h1>
          <p className="contact-subtitle">Get in touch with the YourCare team</p>
        </div>
      </section>

      <div className="contact-main-container">
        <div className="contact-grid">
          {/* Left Column: Contact Info */}
          <div className="contact-info-col">
            <span className="contact-brand-tag">Contact Details</span>
            <h2 className="contact-heading">We'd Love to Hear From You</h2>
            <p className="contact-intro-text">
              Have questions about our Ultimate 4-in-1 Skin Revitalizing Serum or need skincare advice? Get in touch with us using the form or our direct details. Our scientific team is here to assist you.
            </p>

            <div className="contact-details-list">
              {/* Address */}
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <FaMapMarkerAlt size={18} />
                </div>
                <div className="contact-detail-text">
                  <h3>Our Location</h3>
                  <p>Chemistry Research Laboratories, National University of Sciences and Technology (NUST), H-12 Islamabad, Pakistan</p>
                </div>
              </div>

              {/* Email */}
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <FaEnvelope size={18} />
                </div>
                <div className="contact-detail-text">
                  <h3>Email Address</h3>
                  <p><a href="mailto:info@yourcare.pk">info@yourcare.pk</a></p>
                </div>
              </div>

              {/* Phone */}
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <FaPhone size={18} />
                </div>
                <div className="contact-detail-text">
                  <h3>Phone Number</h3>
                  <p><a href="tel:+923000000000">03006005249</a></p>
                </div>
              </div>

              {/* Hours */}
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <FaClock size={18} />
                </div>
                <div className="contact-detail-text">
                  <h3>Business Hours</h3>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="contact-socials-wrapper">
              <h3>Follow Us</h3>
              <div className="contact-social-icons">
                <a href="https://www.instagram.com/yourcare.pk?igsh=MTNnODEzbnRqZ2hlMg==" target="_blank" rel="noreferrer" className="contact-social-link">
                  <FaInstagram size={18} />
                </a>
                <a href="https://www.facebook.com/profile.php?id=61592742225708 " target="_blank" rel="noreferrer" className="contact-social-link">
                  <FaFacebookF size={18} />
                </a>
                <a href="https://whatsapp.com" target="_blank" rel="noreferrer" className="contact-social-link">
                  <FaWhatsapp size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-col">
            <div className="contact-form-card">
              <h2 className="form-card-title">Send a Message</h2>
              <p className="form-card-subtitle">Fill out the form below and we will respond within 24 business hours.</p>

              {submitted && (
                <div className="form-success-toast">
                  Thank you! Your message has been sent successfully. We'll be in touch soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is your message about?"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Write your message here..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
