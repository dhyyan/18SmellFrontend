import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { getCartCount } = useCart();
  const { wishlist } = useWishlist();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (targetId === 'shop') {
      navigate('/shop');
      return;
    }

    if (location.pathname !== '/') {
      // If on another route (like /shop), navigate home first with section state
      navigate('/', { state: { scrollTo: targetId } });
    } else {
      // If already home, scroll immediately
      scrollToSection(targetId);
    }
  };

  return (
    <header className={`header-container ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="navbar">
        <div className="container nav-container">
          {/* Mobile Menu Button */}
          <button 
            className="mobile-toggle" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            )}
          </button>

          {/* Brand Logo */}
          <div className="nav-logo" onClick={(e) => handleNavLinkClick(e, 'home')}>
            <svg viewBox="0 0 120 120" className="logo-svg" width="30" height="30" fill="none" stroke="currentColor">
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

          {/* Desktop Nav Links */}
          <div className="nav-links">
            <a href="#home" onClick={(e) => handleNavLinkClick(e, 'home')} className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>HOME</a>
            <a href="/shop" onClick={(e) => handleNavLinkClick(e, 'shop')} className={`nav-link ${location.pathname === '/shop' ? 'active' : ''}`}>SHOP</a>
            <a href="#craftsmanship" onClick={(e) => handleNavLinkClick(e, 'craftsmanship')} className="nav-link">ABOUT</a>
            <a href="#footer" onClick={(e) => handleNavLinkClick(e, 'footer')} className="nav-link">CONTACT</a>
          </div>

          {/* Navigation Action Icons & Signups */}
          <div className="nav-actions">
            <button className="action-btn" aria-label="Search Collection">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>
            <button 
              onClick={() => {
                if (!user) {
                  toast.error('Please sign in to access your wishlist.');
                  navigate('/login');
                } else {
                  navigate('/wishlist');
                }
              }} 
              className="action-btn wishlist-btn-nav" 
              aria-label="Wishlist"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              {wishlist.length > 0 && <span className="wishlist-count">{wishlist.length}</span>}
            </button>
            <button 
              onClick={() => {
                if (!user) {
                  toast.error('Please sign in to access your shopping bag.');
                  navigate('/login');
                } else {
                  navigate('/cart');
                }
              }} 
              className="action-btn cart-btn" 
              aria-label="Shopping Cart"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span className="cart-count">{getCartCount()}</span>
            </button>
            {user ? (
              <button onClick={() => navigate('/profile')} className="nav-login-link-btn">PROFILE</button>
            ) : (
              <button onClick={() => navigate('/login')} className="nav-login-link-btn">SIGN IN</button>
            )}
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-drawer-links">
            <a href="#home" onClick={(e) => handleNavLinkClick(e, 'home')} className="mobile-link">HOME</a>
            <a href="/shop" onClick={(e) => handleNavLinkClick(e, 'shop')} className="mobile-link">SHOP</a>
            <a href="#craftsmanship" onClick={(e) => handleNavLinkClick(e, 'craftsmanship')} className="mobile-link">ABOUT</a>
            <a href="#footer" onClick={(e) => handleNavLinkClick(e, 'footer')} className="mobile-link">CONTACT</a>
            {user ? (
              <a href="/profile" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigate('/profile'); }} className="mobile-link">PROFILE</a>
            ) : (
              <a href="/login" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigate('/login'); }} className="mobile-link">SIGN IN</a>
            )}
          </div>
        </div>
      </nav>

      {/* REX-PEX Styled Announcement Promo Banner */}
      <div className="promo-banner">
        <div className="container promo-container">
          <div className="promo-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="promo-icon"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
            <span>Free shipping on orders over ₹10,000</span>
          </div>
          <div className="promo-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="promo-icon"><rect width="18" height="12" x="3" y="6" rx="2" ry="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/></svg>
            <span>20% Student Discount</span>
          </div>
          <div className="promo-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="promo-icon"><path d="m15 5 1.5 1.5L15 8M9 5 7.5 6.5 9 8M12 3v18M12 3a9 9 0 0 1 9 9v1a2 2 0 0 1-2 2h-1.5a2.5 2.5 0 0 0-2.5 2.5V19a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1.5A2.5 2.5 0 0 0 6.5 15H5a2 2 0 0 1-2-2v-1a9 9 0 0 1 9-9Z"/></svg>
            <span>30% off on signature scents. Use code: SCENT30</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
