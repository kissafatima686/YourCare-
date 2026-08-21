// src/components/Footer.jsx
import React from 'react';
import { FaFacebookF, FaInstagram, FaTiktok, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

export default function Footer({ setCurrentPage }) {
  
  const handleNav = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        {/* Column 1: Brand Info */}
        <div className="footer-col">
          <div className="footer-brand-row">
            <img src="/footer.jpeg" alt="Your Care" className="footer-logo-img" />
            <div className="footer-brand-stack">
              <h3 className="footer-brand-title">YOUR CARE</h3>
              <p className="footer-brand-tagline">Care that Clicks</p>
            </div>
          </div>
          <p className="footer-desc">
            Your trusted destination for premium skincare, organic beauty essentials, and everyday self-care products.
          </p>
          <div className="footer-socials">
            <a href="https://www.facebook.com/profile.php?id=61592742225708" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF size={14} />
            </a>
            <a href="https://www.instagram.com/yourcare.pk?igsh=MTNnODEzbnRqZ2hlMg==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram size={14} />
            </a>
            <a href="https://vm.tiktok.com/ZS9kLoyCRF9Q4-t3vuy/" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <FaTiktok size={14} />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><button onClick={() => handleNav('home')}>Home</button></li>
            <li><button onClick={() => handleNav('products')}>Products</button></li>
            <li><button onClick={() => handleNav('services')}>Services</button></li>
            <li><button onClick={() => handleNav('about')}>About Us</button></li>
            <li><button onClick={() => handleNav('why-choose-us')}>Why Choose Us</button></li>
            <li><button onClick={() => handleNav('contact')}>Contact Us</button></li>
          </ul>
        </div>

        {/* Column 3: Customer Care (Policies)
        <div className="footer-col">
          <h4 className="footer-heading">Customer Care</h4>
          <ul className="footer-links">
            <li><button onClick={() => handleNav('privacy-policy')}>Privacy Policy</button></li>
            <li><button onClick={() => handleNav('terms-conditions')}>Terms & Conditions</button></li>
            <li><button onClick={() => handleNav('shipping')}>Shipping Policy</button></li>
            <li><button onClick={() => handleNav('returns')}>Returns & Refunds</button></li>
          </ul>
        </div> */}

        {/* Column 4: Contact Info */}
        <div className="footer-col">
          <h4 className="footer-heading">Get In Touch</h4>
          <ul className="footer-contact-list">
            <li>
              <FaMapMarkerAlt className="footer-icon" />
              <span>NUST, H-12 Islamabad, Pakistan</span>
            </li>
            <li>
              <FaPhone className="footer-icon" />
              <span>03006005249</span>
            </li>
            <li>
              <FaEnvelope className="footer-icon" />
              <span>support@yourcare.pk</span>
            </li>
          </ul>
        </div>

        {/* Column 5: QR Code */}
        <div className="footer-col footer-qr-col">
          <h4 className="footer-heading">Scan QR Code</h4>
          <div className="footer-qr-wrapper">
            <img src="/qr.png" alt="Scan QR Code" className="footer-qr-img" />
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Your Care. All rights reserved.</p>
      </div>
    </footer>
  );
}