import React from 'react';
import './CategorySection.css';

const FEATURES = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="feature-icon-svg">
        <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: 'Free Shipping',
    desc: 'Complimentary premium worldwide delivery on all fragrance bottles, fully insured with signature verification at your door.'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="feature-icon-svg">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: '100% Satisfaction',
    desc: 'Each 18Smell formulation undergoes rigorous molecular screening. We offer hassle-free returns within 30 days.'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="feature-icon-svg">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: 'Online Support 24/7',
    desc: 'Our dedicated perfume atelier concierges are standing by 24/7 to guide your scent notes, intensities, and profiles.'
  }
];

const CategorySection = () => {
  return (
    <section className="features-section" id="categories">
      <div className="container features-grid">
        {FEATURES.map((item, idx) => (
          <div key={idx} className="feature-card-wrapper">
            <div className="feature-card">
              <div className="feature-icon-container">
                {item.icon}
              </div>
              <h3 className="feature-title serif-title">{item.title}</h3>
              <p className="feature-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
