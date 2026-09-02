import React from 'react';
import { toast } from 'react-hot-toast';
import './Footer.css';

const Footer = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you for subscribing to the 18Smell Newsletter.');
  };

  return (
    <footer className="footer" id="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <svg viewBox="0 0 120 120" className="logo-svg" width="36" height="36" fill="none" stroke="currentColor">
              <path d="M 45 25 L 45 85 M 39 25 L 45 25" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="61" cy="40" r="14" strokeWidth="2.5" />
              <circle cx="61" cy="67" r="17" strokeWidth="2.5" />
              <path d="M 63 32 C 50 44, 72 58, 59 78" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <div className="logo-text-wrapper">
              <span className="logo-text">18SMELL</span>
              <span className="logo-subtext">PARFUMES</span>
            </div>
          </div>
          <p className="brand-philosophy">
            Curated olfactory statements designed for modern identities. Formulated with rare natural essences, made to endure.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Links Column 1: Shop */}
        <div className="footer-links">
          <h3 className="links-title">Shop</h3>
          <ul>
            <li><a href="#showcase">All Fragrances</a></li>
            <li><a href="#categories">Woody Notes</a></li>
            <li><a href="#categories">Floral Blends</a></li>
            <li><a href="#categories">Citrus Extracts</a></li>
          </ul>
        </div>

        {/* Links Column 2: House */}
        <div className="footer-links">
          <h3 className="links-title">The House</h3>
          <ul>
            <li><a href="#craftsmanship">Our Craft</a></li>
            <li><a href="#craftsmanship">Olfactory Science</a></li>
            <li><a href="#finder">Scent Profiling</a></li>
            <li><a href="#">Contact Atelier</a></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-newsletter">
          <h3 className="links-title">Olfactory Updates</h3>
          <p className="newsletter-desc">Subscribe to receive exclusive early access to limited batch releases.</p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="newsletter-input" 
              required 
            />
            <button type="submit" className="newsletter-submit" aria-label="Subscribe">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </button>
          </form>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="copyright">&copy; {new Date().getFullYear()} 18Smell. All rights reserved. Made for luxury curation.</p>
        <p className="locations">Paris / London / New York</p>
      </div>
    </footer>
  );
};

export default Footer;
