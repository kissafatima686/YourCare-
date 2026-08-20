import React, { useState } from 'react';
import { FaFacebookF, FaInstagram, FaTiktok, FaHeart, FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

export default function Navbar({ currentPage, setCurrentPage, cartCount, wishlistCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const handleNav = (pageId) => {
    setCurrentPage(pageId);
    setIsMenuOpen(false); // Close hamburger menu when a link is clicked
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Top Navbar (Static, logo centered) */}
      <div className="navbar-top-header">
        <div className="header-container header-top-centered">
          <button onClick={() => handleNav('home')} className="brand-section">
            <img src="/logo.jpeg" alt="Your Care" className="navbar-logo-img" />
            <div className="brand-text-stack">
              <span className="navbar-brand-title">YOUR CARE</span>
              <span className="navbar-brand-tagline">Care that Clicks</span>
            </div>
          </button>
        </div>
      </div>

      {/* 2. Bottom Navbar (Sticky, stays at top on scroll) */}
      <header className="navbar-bottom-sticky">
        <div className="header-container bottom-nav-flex">
          
          {/* Hamburger Menu Toggle (Visible on mobile only) */}
          <button 
            className="hamburger-toggle-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>

          {/* Social Icons (Moved to left side of bottom navbar, visible on desktop) */}
          <div className="navbar-social-group">
            <a href="https://www.facebook.com/profile.php?id=61592742225708" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Facebook">
              <FaFacebookF size={16} />
            </a>
            <a href="https://www.instagram.com/yourcare.pk?igsh=MTNnODEzbnRqZ2hlMg==" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Instagram">
              <FaInstagram size={16} />
            </a>
            <a href="https://vm.tiktok.com/ZS9kLoyCRF9Q4-t3vuy/" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="TikTok">
              <FaTiktok size={16} />
            </a>
          </div>

          <nav className={`nav-links-container ${isMenuOpen ? 'mobile-open' : ''}`}>
            <button onClick={() => handleNav('home')} className={`nav-link ${currentPage === 'home' ? 'active-nav' : ''}`} >Home   </button>
             <button onClick={() => handleNav('products')} className={`nav-link ${currentPage === 'products' ? 'active-nav' : ''}`}>Products</button>
            <button onClick={() => handleNav('services')} className={`nav-link ${currentPage === 'services' ? 'active-nav' : ''}`}>Services</button>
            <button onClick={() => handleNav('about')} className={`nav-link ${currentPage === 'about' ? 'active-nav' : ''}`}>About Us</button>
            <button onClick={() => handleNav('why-choose-us')} className={`nav-link ${currentPage === 'why-choose-us' ? 'active-nav' : ''}`}>Why Choose Us</button>
            <button onClick={() => handleNav('contact')} className={`nav-link ${currentPage === 'contact' ? 'active-nav' : ''}`}>Contact Us</button>
            
            {/* Social Icons inside Mobile Menu (Only visible on mobile) */}
            <div className="mobile-menu-socials">
              <a href="https://www.facebook.com/profile.php?id=61592742225708" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
              <a href="https://www.instagram.com/yourcare.pk?igsh=MTNnODEzbnRqZ2hlMg==" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Instagram">
                <FaInstagram size={16} />
              </a>
              <a href="https://vm.tiktok.com/ZS9kLoyCRF9Q4-t3vuy/" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="TikTok">
                <FaTiktok size={16} />
              </a>
            </div>
          </nav>

          {/* Wishlist & Cart Actions (Always visible on main sticky header) */}
          <div className="header-actions">
            <div className="badge-wrapper">
              <button 
                aria-label="Wishlist" 
                className="action-btn"
                onClick={() => handleNav('wishlist')}
              >
                <FaHeart size={18} />
              </button>
              <span className="badge-count">{wishlistCount}</span>
            </div>
            <div className="badge-wrapper">
              <button 
                aria-label="Cart" 
                className="action-btn"
                onClick={() => handleNav('cart')}
              >
                <FaShoppingCart size={18} />
              </button>
              <span className="badge-count">{cartCount}</span>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}