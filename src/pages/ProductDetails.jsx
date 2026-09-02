import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import luxuryPerfumeImg from '../assets/luxury_perfume.png';
import './ProductDetails.css';

const getImageUrl = (imagePath) => {
  if (!imagePath) return luxuryPerfumeImg;
  if (typeof imagePath !== 'string') return luxuryPerfumeImg;
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || imagePath.startsWith('data:')) {
    return imagePath;
  }
  return `http://localhost:5000${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedVolume, setSelectedVolume] = useState(100);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { user } = useAuth();

  useEffect(() => {
    // Scroll to top on load
    window.scrollTo({ top: 0, behavior: 'instant' });

    const fetchProduct = async () => {
      try {
        setIsPageLoading(true);
        const response = await productAPI.getById(id);
        if (response && response.success && response.data) {
          const p = response.data;
          setProduct({
            ...p,
            smellType: (p.smellType || 'WOODY').toUpperCase(),
            imageUrl: getImageUrl(p.imageUrl || p.image),
            pyramid: p.pyramid || null,
            concentration: p.concentration || 'Extrait de Parfum (High Concentration)',
            story: p.about || p.story || `A custom composition created by Atelier 18.`
          });
          setSelectedVolume(p.volume || 100);
          setIsPageLoading(false);
          return;
        }
      } catch (err) {
        console.warn('API getById failed.', err);
      }

      setIsPageLoading(false);
    };

    fetchProduct();
  }, [id]);

  if (isPageLoading) {
    return (
      <div className="product-not-found-wrapper">
        <div className="container text-center">
          <h2 className="serif-title">Loading Olfactory Profile...</h2>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found-wrapper">
        <div className="container text-center">
          <h2 className="serif-title">Fragrance Not Found</h2>
          <p>The scent composition you are looking for does not exist in our atelier.</p>
          <button onClick={() => navigate('/shop')} className="btn-luxury solid mt-4">BACK TO CATALOG</button>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (type) => {
    if (type === 'inc') {
      setQuantity(prev => prev + 1);
    } else if (type === 'dec') {
      setQuantity(prev => Math.max(prev - 1, 1));
    }
  };

  const toggleAccordion = (index) => {
    setActiveAccordion(prev => (prev === index ? null : index));
  };

  // Adjust price slightly based on selected volume
  const displayPrice = selectedVolume === 50 ? Math.round(product.price * 0.8) : product.price;

  return (
    <div className="product-details-page-wrapper">
      <div className="container">
        {/* Back Link */}
        <button onClick={() => navigate('/shop')} className="back-to-shop-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="back-arrow"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          BACK TO ALL SCENTS
        </button>

        {/* Product Details Grid */}
        <div className="details-grid-layout">
          {/* Left Column: Media Zoom Frame */}
          <motion.div 
            className="details-media-column"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="details-image-frame">
              <span className="details-tag">ATELIER EXCLUSIVE</span>
              <motion.img 
                src={product.imageUrl} 
                alt={product.name} 
                className="details-product-image"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 150, damping: 25 }}
              />
            </div>
          </motion.div>

          {/* Right Column: Information Catalog details */}
          <motion.div 
            className="details-info-column"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Title & Brand */}
            <span className="details-brand-badge">
              {product.brand ? product.brand.toUpperCase() : '18SMELL'} — {product.category?.name ? product.category.name.toUpperCase() : product.smellType}
            </span>
            <h1 className="details-scent-name serif-title">{product.name.toUpperCase()}</h1>
            <span className="details-concentration-label">{product.concentration}</span>

            {/* Price display */}
            <div className="details-price-row">
              <span className="details-price-tag">₹{displayPrice}</span>
            </div>

            {/* Scent story block */}
            {product.story && (
              <p className="details-scent-story" style={{ whiteSpace: 'pre-line' }}>
                {product.story}
              </p>
            )}

            {/* Scent brief description */}
            {product.description && (
              <p className="details-scent-description" style={{ whiteSpace: 'pre-line', marginTop: '20px' }}>
                {product.description}
              </p>
            )}

            {/* Volume Selection Pills */}
            <div className="details-option-widget">
              <span className="widget-label">VOLUME AVAILABLE</span>
              <div className="volume-selection-row">
                <button 
                  className="volume-pill active"
                  style={{ cursor: 'default' }}
                >
                  {product.volume || 100} ML
                </button>
              </div>
            </div>

            {/* Dynamic Stock Badge */}
            <div className="details-stock-status" style={{ margin: '15px 0' }}>
              {product.stock > 0 ? (
                <span className="stock-badge in-stock" style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', fontWeight: '500' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="stock-badge out-of-stock" style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', fontWeight: '500' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444', display: 'inline-block' }}></span>
                  Out of Stock
                </span>
              )}
            </div>

            {/* Olfactory Pyramid Grid (Render if pyramid data exists) */}
            {product.pyramid && product.pyramid.top && (
              <div className="olfactory-pyramid-widget">
                <h3 className="widget-title">OLFACTORY PYRAMID</h3>
                <div className="pyramid-notes-list">
                  <div className="pyramid-level-row">
                    <span className="level-name">TOP NOTES</span>
                    <span className="level-notes">{product.pyramid.top}</span>
                  </div>
                  <div className="pyramid-level-row">
                    <span className="level-name">HEART NOTES</span>
                    <span className="level-notes">{product.pyramid.heart}</span>
                  </div>
                  <div className="pyramid-level-row">
                    <span className="level-name">BASE NOTES</span>
                    <span className="level-notes">{product.pyramid.base}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Actions: Quantities and Bag buttons */}
            <div className="details-actions-row">
              <div className="quantity-counter-box">
                <button onClick={() => handleQuantityChange('dec')} className="counter-btn" disabled={product.stock <= 0}>-</button>
                <span className="counter-value">{quantity}</span>
                <button onClick={() => handleQuantityChange('inc')} className="counter-btn" disabled={product.stock <= 0}>+</button>
              </div>

              <button 
                onClick={() => {
                  if (!user) {
                    toast.error('Please sign in to add items to your shopping bag.');
                    navigate('/login');
                  } else {
                    addToCart(product, quantity, selectedVolume);
                  }
                }} 
                className="details-add-bag-btn"
                disabled={product.stock <= 0}
                style={product.stock <= 0 ? { backgroundColor: '#374151', color: '#9ca3af', cursor: 'not-allowed' } : {}}
              >
                {product.stock > 0 ? 'ADD TO BAG' : 'OUT OF STOCK'}
              </button>

              <button 
                onClick={() => {
                  if (!user) {
                    toast.error('Please sign in to add items to your wishlist.');
                    navigate('/login');
                  } else {
                    toggleWishlist(product);
                  }
                }}
                className={`details-wishlist-btn ${isInWishlist(product._id) ? 'active' : ''}`}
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
                  style={{ marginRight: '8px' }}
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
                {isInWishlist(product._id) ? 'REMOVE FROM WISHLIST' : 'ADD TO WISHLIST'}
              </button>
            </div>

            {/* Expandable Accordions */}
            <div className="details-accordions-group">
              {/* Accordion 1: Ingredients */}
              <div className="accordion-item">
                <button onClick={() => toggleAccordion(1)} className="accordion-header">
                  <span>CONCENTRATION & INGREDIENTS</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`accordion-caret ${activeAccordion === 1 ? 'open' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <AnimatePresence initial={false}>
                  {activeAccordion === 1 && (
                    <motion.div 
                      className="accordion-content-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="accordion-content-inner">
                        Alcohol denat., Parfum (fragrance), Aqua (water), Benzyl Salicylate, Limonene, Linalool, Coumarin, Eugenol, Citral. Vegan. Free of synthetic colorants, sulfates, parabens, and phthalates. Not tested on animals.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion 2: Ethical Sourcing */}
              <div className="accordion-item">
                <button onClick={() => toggleAccordion(2)} className="accordion-header">
                  <span>ETHICAL & SUSTAINABLE HARVESTING</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`accordion-caret ${activeAccordion === 2 ? 'open' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <AnimatePresence initial={false}>
                  {activeAccordion === 2 && (
                    <motion.div 
                      className="accordion-content-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="accordion-content-inner">
                        We cooperate directly with small farming collectives in Cambodia and Bulgaria. Our agarwood is harvested strictly from fallen branches to prevent tree harm. Rose absolute is steam distilled within three hours of morning harvest to preserve molecular profile integrity.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion 3: Shipping */}
              <div className="accordion-item">
                <button onClick={() => toggleAccordion(3)} className="accordion-header">
                  <span>COMPLIMENTARY SHIPPING & RETURNS</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`accordion-caret ${activeAccordion === 3 ? 'open' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <AnimatePresence initial={false}>
                  {activeAccordion === 3 && (
                    <motion.div 
                      className="accordion-content-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="accordion-content-inner">
                        All orders include signature white box packaging, two complimentary samples, and free standard delivery in India. Returns are accepted within 14 days of purchase, provided the perfume wrapper remains unopened.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
