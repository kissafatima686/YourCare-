// src/pages/Products.jsx
import React, { useState, useEffect } from 'react';
import { FaRegHeart, FaHeart, FaShoppingCart } from 'react-icons/fa';
import './Products.css';

export default function Products({ addToCart, wishlistItems = [], toggleWishlist, setCurrentPage }) {
  // 📸 You can easily change your product images/videos right here in the JSX code:
  const productsHeroImg = '/product banner 2.png';
  const serumBottleImg = '/toner1.png';
  const productVideo = '/product-video.mp4';

  const allProducts = {
    serum: {
      id: 'serum',
      title: 'Ultimate 4-in-1 Skin Revitalizing Serum',
      category: 'Skincare / Serums',
      price: 'Rs. 2,500',
      badge: 'BEST-SELLER',
      newBadge: true,
      images: ['/1a.png', '/2a.png'],
      benefits: [
        'Infused with Vitamin C for a radiant glow',
        'Anti-aging benefits',
        'Provides deep hydration',
        'Helps promote a more even skin tone'
      ],
      ingredients: 'Sea Buckthorn Extract, Licorice Extract, Cucumber Extract, Tasmannia Extract, 3-O-Ethyl Ascorbic Acid, Arginine, Alpha-Arbutin, Kojic Acid, Ceramide, Lactic Acid, Niacinamide, and Hyaluronic Acid.',
      usage: 'Apply 2–3 drops to clean, dry skin and gently massage until fully absorbed. Use daily, preferably in the morning and/or evening.',
      note: 'A science-backed formulation combining clinically recognized active ingredients with natural botanical extracts. Developed in collaboration with Chemistry Research Laboratories, NUST.'
    }
  };

  const isInWishlist = wishlistItems.some(item => item.id === allProducts.serum.id);

  const faqs = [
    {
      question: "How do I use the Ultimate 4-in-1 Skin Revitalizing Serum?",
      answer: "Apply 2-3 drops of the serum to clean, dry skin on your face and neck. Gently massage in upward circular motions until fully absorbed. For best results, use daily during your morning and evening skincare routines, followed by a moisturizer."
    },
    {
      question: "Is this serum suitable for sensitive skin?",
      answer: "Yes! Our formula is developed with dermatologist-recognized ingredients and botanical extracts to be exceptionally gentle and suitable for sensitive skin. However, we always recommend doing a quick patch test on your inner arm before first-time use."
    },
    {
      question: "Can I layer this with other products?",
      answer: "Absolutely. This serum is lightweight and non-greasy, making it perfect to layer under moisturizers, sunscreens, or makeup. Apply it after cleansing/toning and before heavier creams."
    },
    {
      question: "Are YourCare products cruelty-free?",
      answer: "Yes, we are 100% committed to conscious beauty. All our formulations are cruelty-free, vegan, and ethically sourced, with no animal testing at any stage of product development."
    }
  ];

  const [activeTab, setActiveTab] = useState('serum'); // 'serum' | 'facewash' | 'haircare'
  const [showDetails, setShowDetails] = useState(false);
  const [activeProduct, setActiveProduct] = useState(allProducts.serum);

  // Custom lightbox images: serum lists 3a & 4a, others list their default images
  const getLightboxImages = (product) => {
    if (product.id === 'serum') {
      return ['/a.png', '/b.png'];
    }
    return product.images || [];
  };
  const lightboxImages = activeProduct ? getLightboxImages(activeProduct) : [];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxImageIndex, setLightboxImageIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [qty, setQty] = useState(1);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxImageIndex((prev) => (prev + 1) % lightboxImages.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxImageIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setIsLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, lightboxImages.length]);

  const handleRelatedProductClick = (prod) => {
    setActiveProduct(prod);
    setActiveImageIndex(0);
    setOpenFaqIndex(null);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  // Keyboard navigation for the lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % activeProduct.images.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + activeProduct.images.length) % activeProduct.images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, activeProduct.images.length]);

  return (
    <div className="products-page-wrapper">
      {/* 1. Hero Section (Right Aligned Minimalist Text) */}
      <section 
        className="products-hero-section"
        style={{ backgroundImage: `url("${productsHeroImg}")` }}
      >
        <div className="products-hero-content-wrapper">
          <div className="products-hero-right-box">
            <h1 className="hero-product-title">4 in 1</h1>
            <p className="hero-product-desc">
             A multifunctional serum formulated to brighten, <br />
            nourish, hydrate, and support healthier-looking skin. 
            </p>
          </div>
          <div className="hero-slider-indicators">
            <span>01</span>
            <span className="active">02</span>
            <span>03</span>
          </div>
        </div>
      </section>

      {/* 2. Tagline Ribbon Bar */}
      <div className="tagline-ribbon-bar">
        <p className="tagline-ribbon-text">
          Our products are : <strong>Clinically tested</strong>, <strong>Ultra Hydrating</strong>, <strong>All skin types</strong>, <strong>Made in Pakistan</strong>
        </p>
      </div>

      {/* 3. Main Container (Toggles between List view and Full Detail Page) */}
      <div className="products-main-container">
        {showDetails ? (
          /* ========================================================= */
          /* 4. FULL-WIDTH PRODUCT DETAIL PAGE (Opened on View Details) */
          /* ========================================================= */
          <div className="product-detail-view">
            {/* Back Button to list */}
            <button className="back-to-list-btn" onClick={() => setShowDetails(false)}>
              ← Back to Products
            </button>

            <div className="product-detail-grid">
              {/* Left Side: Product Image Gallery with Thumbnails Column */}
              <div className="detail-gallery-container">
                {/* Vertical Thumbnails */}
                <div className="detail-gallery-thumbnails">
                  {activeProduct.images.map((imgUrl, index) => (
                    <button
                      key={index}
                      className={`gallery-thumb-btn ${activeImageIndex === index ? 'active-thumb' : ''}`}
                      onClick={() => setActiveImageIndex(index)}
                      title={`View thumbnail ${index + 1}`}
                    >
                      <img src={imgUrl} alt={`Thumbnail ${index + 1}`} className="gallery-thumb-img" />
                    </button>
                  ))}
                </div>

                {/* Main Product Image Card */}
                <div 
                  className="detail-image-card" 
                  onClick={() => {
                    setLightboxImageIndex(0);
                    setIsLightboxOpen(true);
                  }}
                  style={{ cursor: 'zoom-in' }}
                  title="Click to Zoom"
                >
                  {activeProduct.newBadge && <span className="detail-new-badge">NEW IN</span>}
                  {activeProduct.badge && <span className="detail-tag-badge">{activeProduct.badge}</span>}
                  <div className="detail-image-wrapper">
                    <img 
                      src={activeProduct.images[activeImageIndex]} 
                      alt={activeProduct.title} 
                      className="detail-product-image" 
                    />
                  </div>
                </div>
              </div>
              
              {/* Right Side: Product Details */}
              <div className="detail-info-box">
                <span className="detail-category-label">{activeProduct.category}</span>
                <h2 className="detail-product-title">{activeProduct.title}</h2>
                <p className="detail-price">{activeProduct.price}</p>
                
                <div className="product-strength-section">
                  <span className="strength-label">Strength:</span>
                  <div className="strength-options">
                    <span className="strength-box active-strength">30 mL</span>
                    <span className="strength-box unavailable-strength" title="Unavailable / Out of Stock">50 mL</span>
                  </div>
                </div>
                
                <div className="detail-properties-section">
                  <h4>Key Benefits</h4>
                  <ul className="properties-list">
                    {activeProduct.benefits.map((benefit, idx) => {
                      const icons = ['✓', '✓', '✓', '✓'];
                      return (
                        <li key={idx}>
                          <span className="property-icon">{icons[idx % icons.length]}</span>
                          <span className="property-text">{benefit}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {activeProduct.ingredients && (
                  <div className="detail-ingredients-section">
                    <h4>Active Ingredients</h4>
                    <p>{activeProduct.ingredients}</p>
                  </div>
                )}

                {activeProduct.usage && (
                  <div className="detail-usage-section">
                    <h4>Usage</h4>
                    <p>{activeProduct.usage}</p>
                  </div>
                )}

                <div className="detail-description-section">
                  <h4>Formulation Note</h4>
                  <p>{activeProduct.note}</p>
                </div>

                {/* Purchase Actions */}
                <div className="purchase-actions-box">
                  <div className="quantity-selector">
                    <button type="button" onClick={(e) => { e.stopPropagation(); setQty(Math.max(1, qty - 1)); }}>-</button>
                    <span>{qty}</span>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setQty(qty + 1); }}>+</button>
                  </div>
                  <button 
                    type="button"
                    className="detail-add-to-cart-btn" 
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(activeProduct, qty);
                      setCurrentPage('cart');
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            {/* Related Products Section */}
            <div className="related-products-section">
              <span className="related-subtitle">RECOMMENDED</span>
              <h3 className="related-title">people also bought</h3>
              
              <div className="related-grid">
                <div className="related-card-wrapper">
                  <div className="related-card">
                    <div className="related-image-container">
                      <img src="/p2.jpeg" alt="Recommended Product 2" className="related-product-img" />
                    </div>
                  </div>
                </div>
                <div className="related-card-wrapper">
                  <div className="related-card">
                    <div className="related-image-container">
                      <img src="/p3.jpeg" alt="Recommended Product 3" className="related-product-img" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================= */
          /* 5. SPLIT LISTING LAYOUT (Default View)                     */
          /* ========================================================= */
          <div className="products-split-layout">
            {/* Left Column: LAB Brand Header and Category Switcher */}
            <div className="products-brand-col">
              <h2 className="products-brand-title">YOUR CARE</h2>
              <p className="products-brand-desc">
                We create effective skincare solutions designed to care for your skin, with thoughtfully selected ingredients and formulas made for everyday use.
              </p>

              {/* Category Switcher Menu */}
              <div className="product-category-menu">
                <button 
                  className={`category-menu-item ${activeTab === 'serum' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('serum')}
                >
                  01. 4-in-1 Serum
                </button>
                <button 
                  className={`category-menu-item ${activeTab === 'facewash' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('facewash')}
                >
                  02. Whitening Facewash <span className="menu-soon-badge">Soon</span>
                </button>
                <button 
                  className={`category-menu-item ${activeTab === 'haircare' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('haircare')}
                >
                  03. Haircare Serum <span className="menu-soon-badge">Soon</span>
                </button>
              </div>
            </div>

            {/* Right Column: Compact Cards and Coming Soon States */}
            <div className="products-detail-col">
              
              {/* Tab 1: 4-in-1 Serum Card */}
              {activeTab === 'serum' && (
                <div className="products-grid-col">
                  <div className="products-minimalist-grid">
                    <div className="minimalist-product-card-wrapper">
                      {/* The hover-to-video card (Compact Size matching text height) */}
                      <div 
                        className="minimalist-product-card"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        onClick={() => setShowDetails(true)}
                        style={{ cursor: 'pointer' }}
                      >
                        <span className="product-tag-badge">BEST-SELLER</span>
                        <div className="product-image-container">
                          {isHovered ? (
                            <video 
                              src={productVideo} 
                              autoPlay 
                              loop 
                              muted 
                              playsInline 
                              className="product-card-video"
                            />
                          ) : (
                            <img src={serumBottleImg} alt="Ultimate 4-in-1 Serum" className="minimalist-product-image" />
                          )}
                        </div>
                      </div>
                      
                      {/* Text details below card */}
                      <div className="minimalist-product-info">
                        <h3 className="minimalist-product-name" onClick={() => setShowDetails(true)} style={{ cursor: 'pointer' }}>
                          Ultimate 4-in-1 Skin Revitalizing Serum
                        </h3>
                        <div className="catalog-actions-row">
                          <button 
                            className="view-details-action-btn"
                            onClick={() => setShowDetails(true)}
                          >
                            View Details →
                          </button>
                          <div className="catalog-product-actions">
                            <button 
                              className="catalog-action-btn wishlist"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleWishlist(allProducts.serum);
                              }}
                            >
                              {isInWishlist ? <FaHeart size={14} color="#E03A3A" /> : <FaRegHeart size={14} />}
                            </button>
                            <button 
                              className="catalog-action-btn add-to-cart" 
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart(allProducts.serum, 1);
                                setCurrentPage('cart');
                              }}
                            >
                              <FaShoppingCart size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Whitening Facewash - Bold COMING SOON text only */}
              {activeTab === 'facewash' && (
                <div className="coming-soon-simple-view">
                  <h2 className="bold-coming-soon">COMING SOON</h2>
                </div>
              )}

              {/* Tab 3: Haircare Serum - Bold COMING SOON text only */}
              {activeTab === 'haircare' && (
                <div className="coming-soon-simple-view">
                  <h2 className="bold-coming-soon">COMING SOON</h2>
                </div>
              )}

            </div>
          </div>
        )}
      </div>

      {/* 6. FULL-SCREEN IMAGE GALLERY LIGHTBOX (Modal View) */}
      {isLightboxOpen && (
        <div className="product-lightbox-modal" onClick={() => setIsLightboxOpen(false)}>
          
          {/* Main Centered Large Active Image */}
          <div 
            className="lightbox-image-container" 
            onClick={(e) => {
              e.stopPropagation();
              // Click the image to advance to the next slide
              setLightboxImageIndex((prev) => (prev + 1) % lightboxImages.length);
            }}
            title="Click image to view next"
            style={{ cursor: 'pointer' }}
          >
            <img 
              key={lightboxImageIndex} /* Reactive key triggers remount for bouncy pop animation on change */
              src={lightboxImages[lightboxImageIndex]} 
              alt="Product Detail Gallery Zoom" 
              className="lightbox-main-img" 
            />
          </div>

          {/* Bottom Toolbar Controls Row */}
          <div className="lightbox-controls-bar" onClick={(e) => e.stopPropagation()}>
            <button 
              className="lightbox-circular-btn" 
              onClick={() => setLightboxImageIndex((lightboxImageIndex - 1 + lightboxImages.length) % lightboxImages.length)}
              aria-label="Previous Image"
            >
              ‹
            </button>
            <button 
              className="lightbox-circular-btn lightbox-close-circle" 
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close Lightbox"
            >
              ×
            </button>
            <button 
              className="lightbox-circular-btn" 
              onClick={() => setLightboxImageIndex((lightboxImageIndex + 1) % lightboxImages.length)}
              aria-label="Next Image"
            >
              ›
            </button>
          </div>

        </div>
      )}
    </div>
  );
}