import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Pagination from '../components/Common/Pagination';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, fetchWishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        toast.error("Please sign in to access your wishlist.");
        navigate('/login');
      } else {
        fetchWishlist();
      }
    }
  }, [user, loading, navigate]);

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 4;
  const totalPages = Math.ceil(wishlist.length / ITEMS_PER_PAGE);

  // If item is removed causing current page to exceed total pages, adjust it
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [wishlist.length, totalPages, currentPage]);

  const handleAddToCart = (product) => {
    addToCart(product, 1, 100); // Default quantity 1, volume 100ml
    toast.success(`${product.name} has been added to your shopping bag.`);
  };

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedWishlist = wishlist.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="wishlist-page-wrapper">
      <div className="container">
        <header className="wishlist-hero-header">
          <span className="wishlist-hero-subtitle">MEMBER CURATIONS</span>
          <h1 className="wishlist-hero-title serif-title">
            My Private <span className="serif-italic-gold">Wishlist</span>
          </h1>
          <p className="wishlist-hero-desc">
            A curated sanctuary of your favorite luxury scent profiles, ready to complete your collection.
          </p>
        </header>

        <AnimatePresence mode="wait">
          {wishlist.length === 0 ? (
            <motion.div 
              key="empty-wishlist"
              className="empty-wishlist-box text-center"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <div className="empty-icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="heart-hollow"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              </div>
              <h3>Your curation is vacant</h3>
              <p>Explore our olfactory catalogs to catalog your favorite luxury scent profiles.</p>
              <button onClick={() => navigate('/shop')} className="clear-filters-btn">
                BROWSE CATALOG
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="active-wishlist"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Toolbar */}
              <div className="wishlist-toolbar">
                <span className="wishlist-count-indicator">
                  {wishlist.length} {wishlist.length === 1 ? 'Fragrance Curation' : 'Fragrance Curations'}
                </span>
                <button onClick={clearWishlist} className="clear-wishlist-btn">
                  CLEAR WISHLIST
                </button>
              </div>

              {/* Grid List */}
              <div className="wishlist-products-grid">
                {paginatedWishlist.map((product) => (
                  <motion.div 
                    layout
                    key={product._id} 
                    className="shop-product-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="product-image-frame">
                      <img 
                        onClick={() => navigate(`/product/${product._id}`)}
                        src={product.imageUrl} 
                        alt={product.name} 
                        className="shop-product-image"
                        style={{ cursor: 'pointer' }}
                      />
                      <div className="product-actions-overlay wishlist-overlay-layout">
                        <button 
                          onClick={() => handleAddToCart(product)} 
                          className="shop-add-cart-btn"
                        >
                          ADD TO CART
                        </button>
                        <button 
                          onClick={() => removeFromWishlist(product._id)} 
                          className="wishlist-remove-text-btn"
                        >
                          REMOVE
                        </button>
                      </div>
                    </div>

                    <div className="shop-product-info">
                      <span className="product-family-tag">{(product.scentFamily || 'WOODY').toUpperCase()}</span>
                      <h3 onClick={() => navigate(`/product/${product._id}`)} className="product-title" style={{ cursor: 'pointer' }}>
                        {product.name}
                      </h3>
                      <p className="product-desc-brief">{product.description}</p>
                      
                      <div className="product-footer-row">
                        <span className="product-volume">100 ML / 50 ML</span>
                        <span className="product-price-label">₹{product.price100 || product.price || 180}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Wishlist;

