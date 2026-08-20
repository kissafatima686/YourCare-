// src/components/Value.jsx
import React, { useState, useEffect } from 'react';
import './Value.css';

export default function Value() {
  // Stats counter state (animates on component mount)
  const [counters, setCounters] = useState({
    customers: 0,
    research: 0,
    consultations: 0,
    cities: 0
  });

  useEffect(() => {
    const targets = {
      customers: 8374,
      research: 6108,
      consultations: 4728,
      cities: 49
    };

    const duration = 1500; // 1.5 seconds animation length
    const steps = 50;
    const stepTime = duration / steps;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      setCounters({
        customers: Math.floor((targets.customers / steps) * stepCount),
        research: Math.floor((targets.research / steps) * stepCount),
        consultations: Math.floor((targets.consultations / steps) * stepCount),
        cities: Math.floor((targets.cities / steps) * stepCount)
      });

      if (stepCount >= steps) {
        setCounters(targets); // Pin to exact target integers
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    /* Working Stats Value Strip Component (Animate Count-up) */
    <section className="stats-strip-section">
      <div className="stats-strip-container">
        <h3 className="stats-strip-title">Premium Skincare Excellence</h3>
        <div className="stats-grid">
          
          <div className="stats-item">
            <span className="stats-number">{counters.customers.toLocaleString()}+</span>
            <span className="stats-label">Bottles Shipped</span>
          </div>

          <div className="stats-item">
            <span className="stats-number">{counters.research.toLocaleString()}+</span>
            <span className="stats-label">Laboratory Research Hours</span>
          </div>

          <div className="stats-item">
            <span className="stats-number">{counters.consultations.toLocaleString()}+</span>
            <span className="stats-label">Skincare Consultations</span>
          </div>

          <div className="stats-item">
            <span className="stats-number">{counters.cities.toLocaleString()}+</span>
            <span className="stats-label">Cities Nationwide Served</span>
          </div>

        </div>
      </div>
    </section>
  );
}
