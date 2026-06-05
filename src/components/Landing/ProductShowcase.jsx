import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import luxuryPerfumeImg from '../../assets/luxury_perfume.png';
import './ProductShowcase.css';

// Premium mock products matching MongoDB schema, serving as fallback/demonstration
const MOCK_PRODUCTS = [
  {
    _id: 'mock-1',
    name: 'N°18 Oud Vénitien',
    brand: 'Atelier 18',
    smellType: 'WOODY',
    volume: 100,
    price: 185,
    description: 'A hypnotic blend of dark Cambodian oud, Damask rose, and rich leather. An intense evening statement.',
    imageUrl: luxuryPerfumeImg
  },
  {
    _id: 'mock-2',
    name: 'N°07 Bergamote Impériale',
    brand: 'Atelier 18',
    smellType: 'CITRUSY',
    volume: 100,
    price: 160,
    description: 'Bright Calabrian bergamot infused with green vetiver and cold sea salt. A solar daytime scent.',
    imageUrl: luxuryPerfumeImg
  },
  {
    _id: 'mock-3',
    name: 'N°23 Noir Cardamome',
    brand: 'Atelier 18',
    smellType: 'SPICE',
    volume: 50,
    price: 175,
    description: 'Smoky black cardamom, cedarwood, and a whisper of sweet vanilla. Mysterious and intoxicating.',
    imageUrl: luxuryPerfumeImg
  },
  {
    _id: 'mock-4',
    name: 'N°11 Rose de Solitude',
    brand: 'Atelier 18',
    smellType: 'FLORAL',
    volume: 100,
    price: 190,
    description: 'An isolated, architectural rose absolute paired with wet earth, patchouli, and cold incense.',
    imageUrl: luxuryPerfumeImg
  }
];

const FILTERS = ['SHOW ALL', 'WOODY', 'FLORAL', 'SPICE', 'CITRUSY'];

const ProductShowcase = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  const [activeFilter, setActiveFilter] = useState('SHOW ALL');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await productAPI.getAll();
        
        if (response && response.success && response.data && response.data.length > 0) {
          const processed = response.data.map(p => ({
            ...p,
            smellType: (p.smellType || 'WOODY').toUpperCase(),
            imageUrl: p.imageUrl || luxuryPerfumeImg
          }));
          setProducts(processed);
          setIsUsingFallback(false);
        } else {
          setProducts(MOCK_PRODUCTS);
          setIsUsingFallback(true);
        }
      } catch (err) {
        console.warn('Backend connection failed. Using mock catalog fallback.', err);
        setProducts(MOCK_PRODUCTS);
        setIsUsingFallback(true);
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
          {isUsingFallback && (
            <div className="dev-notice">
              <span className="notice-badge">Dev Mode</span>
              <span className="notice-text">Displaying local curation catalog.</span>
            </div>
          )}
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
                        addToCart(product, 1, 100);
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
