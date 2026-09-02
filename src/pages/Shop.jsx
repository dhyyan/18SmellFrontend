import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import luxuryPerfumeImg from '../assets/luxury_perfume.png';
import './Shop.css';

const FILTERS = ['SHOW ALL', 'WOODY', 'FLORAL', 'SPICE', 'CITRUSY'];
const ITEMS_PER_PAGE = 6;

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('SHOW ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState('default');
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo({ top: 0, behavior: 'instant' });

    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await productAPI.getAll();
        
        if (response && response.success && response.data) {
          const processed = response.data.map(p => ({
            ...p,
            smellType: (p.smellType || 'WOODY').toUpperCase(),
            imageUrl: p.imageUrl || luxuryPerfumeImg
          }));
          setProducts(processed);
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.warn('Backend API connection failed.', err);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const { toggleWishlist, isInWishlist } = useWishlist();

  // Filter & Search logic
  const filteredProducts = products.filter(product => {
    const matchesFilter = activeFilter === 'SHOW ALL' || product.smellType === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Sort logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-low') return a.price - b.price;
    if (sortOption === 'price-high') return b.price - a.price;
    if (sortOption === 'name-asc') return a.name.localeCompare(b.name);
    return 0; // default
  });

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter, searchQuery, sortOption]);

  // Pagination calculations
  const totalItems = sortedProducts.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Animation variants
  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <div className="shop-page-wrapper">
      {/* Editorial Page Header */}
      <div className="shop-hero-header">
        <div className="container">
          <span className="shop-hero-subtitle">ATELIER N°18 SELECTION</span>
          <h1 className="shop-hero-title serif-title">
            The Full <span className="serif-italic-gold">Curation</span>
          </h1>
          <p className="shop-hero-desc">
            Explore our architectural compositions. Distilled from wild resins and crafted for pure olfactory longevity.
          </p>
        </div>
      </div>

      <div className="container shop-layout-grid">
        {/* Sidebar Filters */}
        <aside className="shop-sidebar">
          {/* Search box */}
          <div className="sidebar-widget">
            <h4 className="widget-title">SEARCH</h4>
            <div className="search-input-wrapper">
              <input 
                type="text" 
                placeholder="Search scents..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="shop-search-input"
              />
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="search-icon"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
          </div>

          {/* Scent Families */}
          <div className="sidebar-widget">
            <h4 className="widget-title">SCENT FAMILIES</h4>
            <div className="sidebar-filter-list">
              {FILTERS.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`sidebar-filter-btn ${activeFilter === filter ? 'active' : ''}`}
                >
                  <span className="filter-dot"></span>
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Selection */}
          <div className="sidebar-widget">
            <h4 className="widget-title">SORT BY</h4>
            <select 
              value={sortOption} 
              onChange={(e) => setSortOption(e.target.value)}
              className="shop-sort-select"
            >
              <option value="default">Featured Curation</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Alphabetical: A-Z</option>
            </select>
          </div>
        </aside>

        {/* Product Catalog Grid */}
        <main className="shop-content-area">
          {/* Results count banner */}
          <div className="catalog-status-bar">
            <span className="results-count">Showing {paginatedProducts.length} of {totalItems} items</span>
          </div>

          {isLoading ? (
            <div className="shop-products-grid">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="shop-product-card skeleton">
                  <div className="skeleton-image"></div>
                  <div className="skeleton-text title"></div>
                  <div className="skeleton-text desc"></div>
                  <div className="skeleton-text price"></div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {paginatedProducts.length === 0 ? (
                <div className="no-results-box">
                  <h3 className="serif-title">No Scents Found</h3>
                  <p>Try clearing your search query or choosing a different olfactory family.</p>
                  <button onClick={() => { setActiveFilter('SHOW ALL'); setSearchQuery(''); }} className="clear-filters-btn">RESET FILTERS</button>
                </div>
              ) : (
                /* Animated Grid Container */
                <motion.div 
                  className="shop-products-grid"
                  variants={gridVariants}
                  initial="hidden"
                  animate="show"
                  key={`${currentPage}-${activeFilter}-${searchQuery}-${sortOption}`} // triggers exit/entrance transition on change
                >
                  <AnimatePresence mode="wait">
                    {paginatedProducts.map(product => (
                      <motion.div 
                        key={product._id} 
                        className="shop-product-card"
                        variants={cardVariants}
                        whileHover={{ y: -8 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <div className="product-image-frame" onClick={() => navigate(`/product/${product._id}`)} style={{ cursor: 'pointer' }}>
                          <img src={product.imageUrl} alt={product.name} className="shop-product-image" />
                          <div className="product-actions-overlay">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                if (!user) {
                                  toast.error('Please sign in to add items to your shopping bag.');
                                  navigate('/login');
                                } else {
                                  addToCart(product, 1, product.volume);
                                }
                              }}
                              className="shop-add-cart-btn"
                            >
                              ADD TO CART
                            </button>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                if (!user) {
                                  toast.error('Please sign in to add items to your wishlist.');
                                  navigate('/login');
                                } else {
                                  toggleWishlist(product);
                                }
                              }}
                              className={`shop-wishlist-btn ${isInWishlist(product._id) ? 'active' : ''}`}
                              aria-label="Add to Wishlist"
                            >
                              <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                width="16" 
                                height="16" 
                                viewBox="0 0 24 24" 
                                fill={isInWishlist(product._id) ? "#d4af37" : "none"} 
                                stroke={isInWishlist(product._id) ? "#d4af37" : "currentColor"} 
                                strokeWidth="2" 
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                              >
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="shop-product-info">
                          <span className="product-family-tag">{product.smellType}</span>
                          <h3 className="product-title">{product.name.toUpperCase()}</h3>
                          <p className="product-desc-brief">{product.description}</p>
                          <div className="product-footer-row">
                            <span className="product-volume">{product.volume} ml</span>
                            <span className="product-price-label">₹{product.price}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Premium Pagination Bar */}
              {totalPages > 1 && (
                <div className="shop-pagination-container">
                  <button 
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="pagination-arrow"
                    aria-label="Previous Page"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                  </button>

                  <div className="pagination-numbers">
                    {Array.from({ length: totalPages }).map((_, i) => {
                      const pageNum = i + 1;
                      return (
                        <motion.button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`pagination-number-btn ${currentPage === pageNum ? 'active' : ''}`}
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {pageNum}
                        </motion.button>
                      );
                    })}
                  </div>

                  <button 
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="pagination-arrow"
                    aria-label="Next Page"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
