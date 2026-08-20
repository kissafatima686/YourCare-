// src/components/AnnouncementBar.jsx
import React, { useState } from 'react';
import './AnnouncementBar.css';

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="announcement-bar">
      <div className="announcement-marquee">
        <div className="announcement-track">
          <div className="announcement-content">
            <strong>Welcome to Your Care (Ultimate 4-in-1 Skin Revitalizing Serum)</strong> is available now, You can order now.
          </div>
          <div className="announcement-content">
            <strong>Welcome to Your Care (Ultimate 4-in-1 Skin Revitalizing Serum)</strong> is available now, You can order now.
          </div>
           <div className="announcement-content">
            <strong>Welcome to Your Care (Ultimate 4-in-1 Skin Revitalizing Serum)</strong> is available now, You can order now.
          </div>
        </div>
      </div>
       {/* 
      <button 
        className="close-btn" 
        onClick={() => setIsVisible(false)} 
        aria-label="Close"
      >
        &times;
      </button> */}
    </div>
  );
}