import React from 'react';
import { FaRegHeart, FaHeart, FaFlask, FaStar, FaShoppingCart } from 'react-icons/fa';
import Hero from '../components/Hero';
import Value from '../components/Value';
import './Home.css';

export default function Home({ addToCart, wishlistItems = [], toggleWishlist, setCurrentPage }) {
  
  const serumProduct = {
    id: 'serum',
    title: 'Ultimate 4-in-1 Skin Revitalizing Serum',
    price: 'Rs. 2,500',
    images: ['/toner1.png']
  };

  const isInWishlist = wishlistItems.some(item => item.id === serumProduct.id);

  const handleProductClick = () => {
    setCurrentPage('products');
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  return (
    <div className="home-page-wrapper">
      {/* 1. Parallax Hero Section */}
      <Hero setCurrentPage={setCurrentPage} />

      {/* 2. Value Strip Component */}
      <div className="value-strip">
        <div className="value-item">
          <span className="value-icon"><FaRegHeart size={16} /></span>
          <span className="value-text">FOR YOU</span>
        </div>
        <div className="value-item">
          <span className="value-icon"><FaFlask size={16} /></span>
          <span className="value-text">CLINICALLY TESTED</span>
        </div>
        <div className="value-item">
          <span className="value-icon"><FaStar size={16} /></span>
          <span className="value-text">EFFECTIVE</span>
        </div>
        <div className="value-item">
          <span className="value-icon" style={{ fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '0.05em', color: '#ffffff' }}>PK</span>
          <span className="value-text">MADE IN PAKISTAN</span>
        </div>
      </div>

      {/* 3. Vision & Mission Section */}
      <section className="vision-mission-section">
        <div className="vision-mission-container">
          <div className="vision-mission-grid">
            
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
        </div>
      </section>

      {/* 4. Still Banner with moving page (Parallax Scrolling Banner) */}
      <div 
        className="home-parallax-banner" 
        style={{ backgroundImage: `url('/hero2.png')` }}
      >
        <div className="parallax-banner-overlay">
          <h3 className="parallax-banner-text">Care that Clicks</h3>
        </div>
      </div>

      {/* 4b. Working Stats Value Strip Component (Animate Count-up) */}
      <Value />

      {/* 5. Products Grid Section */}
      <section className="home-products-section">
        <div className="home-products-container">
          <span className="home-products-subtitle">Our Collection</span>
          <h2 className="home-products-title">Shop Our Formulas</h2>

          <div className="home-products-grid">
            
            {/* Card 1: Ultimate 4-in-1 Skin Revitalizing Serum */}
            <div className="home-product-card-wrapper">
              <div 
                className="home-product-card"
                onClick={handleProductClick}
                style={{ cursor: 'pointer' }}
              >
                <span className="home-new-tag">NEW IN</span>
                <div className="home-product-img-box">
                  <img src="/toner1.png" alt="Ultimate 4-in-1 Serum" className="home-product-img" />
                </div>
              </div>
              <div className="home-product-info">
                <h4 className="home-product-name" onClick={handleProductClick} style={{ cursor: 'pointer' }}>
                  Ultimate 4-in-1 Skin Revitalizing Serum
                </h4>
                <div className="home-price-actions-row">
                  <p className="home-product-price">Rs. 2,500</p>
                  <div className="home-product-actions">
                    <button 
                      className="home-action-btn wishlist" 
                      aria-label="Add to Wishlist"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(serumProduct);
                      }}
                    >
                      {isInWishlist ? <FaHeart size={14} color="#E03A3A" /> : <FaRegHeart size={14} />}
                    </button>
                    <button 
                      className="home-action-btn add-to-cart" 
                      aria-label="Add to Cart"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(serumProduct, 1);
                        setCurrentPage('cart');
                      }}
                    >
                      <FaShoppingCart size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Whitening Facewash (Coming Soon) */}
            <div className="home-product-card-wrapper">
              <div className="home-product-card">
                <span className="home-soon-badge">COMING SOON</span>
                <div className="home-product-img-box" style={{ filter: 'grayscale(1) opacity(0.7)' }}>
                  <img src="/facewash.png" alt="Whitening Facewash" className="home-product-img" />
                </div>
              </div>
              <div className="home-product-info" style={{ opacity: 0.7 }}>
                <h4 className="home-product-name" style={{ pointerEvents: 'none' }}>
                  Whitening Facewash
                </h4>
                <p className="home-product-price">Coming Soon</p>
              </div>
            </div>

            {/* Card 3: Haircare Serum (Coming Soon) */}
            <div className="home-product-card-wrapper">
              <div className="home-product-card">
                <span className="home-soon-badge">COMING SOON</span>
                <div className="home-product-img-box" style={{ filter: 'grayscale(1) opacity(0.7)' }}>
                  <img src="/haircare.png" alt="Haircare Serum" className="home-product-img" />
                </div>
              </div>
              <div className="home-product-info" style={{ opacity: 0.7 }}>
                <h4 className="home-product-name" style={{ pointerEvents: 'none' }}>
                  Haircare Serum
                </h4>
                <p className="home-product-price">Coming Soon</p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}