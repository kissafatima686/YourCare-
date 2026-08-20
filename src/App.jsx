// src/App.jsx
import React, { useState, useEffect } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Services from './pages/Services';
import WhyChooseUs from './pages/WhyChooseUs';
import Contact from './pages/Contact';
import AddToCart from './pages/AddToCart';
import Checkout from './pages/Checkout';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Return from './pages/Return';
import Shipping from './pages/Shipping';
import TermsAndConditions from './pages/TermsAndConditions';
import Wishlist from './pages/Wishlist';

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem('currentPage') || 'home';
  });
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    localStorage.setItem('currentPage', currentPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const addToCart = (product, quantity) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(item => item.id === product.id);
      if (existingIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity
        };
        return newItems;
      } else {
        return [...prevItems, { 
          id: product.id, 
          name: product.title || product.name, 
          price: product.price, 
          image: product.images ? product.images[0] : product.image, 
          quantity: quantity 
        }];
      }
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const updateCartQty = (productId, newQty) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter(item => item.id !== productId));
    } else {
      setCartItems((prev) => prev.map(item => 
        item.id === productId ? { ...item, quantity: newQty } : item
      ));
    }
  };

  const removeCartItem = (productId) => {
    setCartItems((prev) => prev.filter(item => item.id !== productId));
  };

  const toggleWishlist = (product) => {
    setWishlistItems((prevItems) => {
      const exists = prevItems.some(item => item.id === product.id);
      if (exists) {
        return prevItems.filter(item => item.id !== product.id);
      } else {
        return [...prevItems, {
          id: product.id,
          name: product.title || product.name,
          price: product.price,
          image: product.images ? product.images[0] : product.image
        }];
      }
    });
  };

  const cartCount = cartItems.reduce((count, item) => count + (item.quantity || 1), 0);
  const wishlistCount = wishlistItems.length;

  // Switch between pages
  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return (
          <Products 
            addToCart={addToCart} 
            wishlistItems={wishlistItems}
            toggleWishlist={toggleWishlist}
            setCurrentPage={setCurrentPage} 
          />
        );
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'why-choose-us':
        return <WhyChooseUs />;
      case 'contact':
        return <Contact />;
      case 'cart':
        return (
          <AddToCart 
            cartItems={cartItems} 
            updateCartQty={updateCartQty}
            removeCartItem={removeCartItem}
            setCurrentPage={setCurrentPage} 
          />
        );
      case 'checkout':
        return (
          <Checkout 
            cartItems={cartItems} 
            _clearCart={clearCart} 
            setCurrentPage={setCurrentPage} 
          />
        );
      case 'wishlist':
        return (
          <Wishlist 
            wishlistItems={wishlistItems} 
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
            setCurrentPage={setCurrentPage} 
          />
        );
      case 'privacy-policy':
        return <PrivacyPolicy />;
      case 'terms-conditions':
        return <TermsAndConditions />;
      case 'shipping':
        return <Shipping />;
      case 'returns':
        return <Return />;
      case 'home':
      default:
        return (
          <Home 
            addToCart={addToCart} 
            wishlistItems={wishlistItems}
            toggleWishlist={toggleWishlist}
            setCurrentPage={setCurrentPage} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {currentPage === 'home' && <AnnouncementBar />}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        cartCount={cartCount} 
        wishlistCount={wishlistCount}
      />
      <main style={{ flexGrow: 1 }}>
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}