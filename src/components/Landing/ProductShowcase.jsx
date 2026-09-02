import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';
import luxuryPerfumeImg from '../../assets/luxury_perfume.png';
import './ProductShowcase.css';

const FILTERS = ['SHOW ALL', 'WOODY', 'FLORAL', 'SPICE', 'CITRUSY'];

const ProductShowcase = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('SHOW ALL');

  useEffect(() => {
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
        console.warn('Backend connection failed.', err);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  const filteredProducts = activeFilter === 'SHOW ALL'
    ? products
    : products.filter(p => p.smellType === activeFilter);

  return (
    <section className="showcase-section" id="showcase">
      <div className="container">
        {/* Header */}
        <div className="showcase-header">
          <span className="showcase-subtitle">OUR CURATED SELECTION</span>
          <h2 className="showcase-title">
            Best <span className="serif-italic-gold">Sellers</span>
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="filter-row">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => handleFilterClick(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Loading Skeleton */}
        {isLoading ? (
          <div className="products-grid">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="product-card skeleton">
                <div className="skeleton-image"></div>
                <div className="skeleton-text title"></div>
                <div className="skeleton-text price"></div>
              </div>
            ))}
          </div>
        ) : (
          /* Products Grid matching REX-PEX third visual */
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product._id} className="product-card">
                {/* Product Image Area */}
                <div className="product-image-container" onClick={() => navigate(`/product/${product._id}`)} style={{ cursor: 'pointer' }}>
                  <span className="product-tag">NEW</span>
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="product-image"
                  />
                  <div className="product-overlay">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!user) {
                          toast.error('Please sign in to add items to your shopping bag.');
                          navigate('/login');
                        } else {
                          addToCart(product, 1, 100);
                        }
                      }}
                      className="quick-buy-btn"
                    >
                      QUICK ADD
                    </button>
                  </div>
                </div>

                {/* Product Metadata at bottom */}
                <div className="product-info">
                  <h3 className="product-name">{product.name.toUpperCase()}</h3>
                  <span className="product-price">₹{product.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductShowcase;
