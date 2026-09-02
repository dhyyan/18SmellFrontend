import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import Pagination from '../components/Common/Pagination';
import { cartAPI } from '../services/api';
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getSubtotal 
  } = useCart();
  const { user, loading } = useAuth();
  const [isCheckingStock, setIsCheckingStock] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      toast.error("Please sign in to access your shopping bag.");
      navigate('/login');
    }
  }, [user, loading, navigate]);

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 3;
  const totalPages = Math.ceil(cartItems.length / ITEMS_PER_PAGE);

  // If item is removed causing current page to exceed total pages, adjust it
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [cartItems.length, totalPages, currentPage]);

  const subtotal = getSubtotal();
  const shippingFee = subtotal >= 10000 || subtotal === 0 ? 0 : 150;
  const total = subtotal + shippingFee;

  const handleCancelOrder = () => {
    // Clears the entire cart and returns to shop catalog
    clearCart();
    navigate('/shop');
  };

  const handleCheckoutClick = async () => {
    setIsCheckingStock(true);
    try {
      const response = await cartAPI.checkStock();
      if (response.success && response.data) {
        if (response.data.inStock) {
          navigate('/checkout');
        } else {
          const outOfStockNames = response.data.outOfStockItems.map(item => item.name).join(', ');
          toast.error(`Some items have insufficient stock: ${outOfStockNames}. Please adjust your quantity.`);
        }
      } else {
        toast.error("Unable to verify stock at this moment. Please try again.");
      }
    } catch (err) {
      console.error("Stock check error:", err);
      toast.error(err.message || "Failed to check stock. Please try again.");
    } finally {
      setIsCheckingStock(false);
    }
  };

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCartItems = cartItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="cart-page-wrapper">
      <div className="container">
        {/* Page Title */}
        <div className="cart-header text-center">
          <span className="cart-subtitle">YOUR SELECTION</span>
          <h1 className="cart-title serif-title">Shopping <span className="serif-italic-gold">Bag</span></h1>
        </div>

        <AnimatePresence mode="wait">
          {cartItems.length === 0 ? (
            <motion.div 
              key="empty-cart"
              className="empty-cart-container text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-4"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <h3 className="serif-title">Your Bag is Empty</h3>
              <p>Explore our architectural olfactory compositions and select a fragrance to begin.</p>
              <button onClick={() => navigate('/shop')} className="btn-luxury solid mt-4">RETURN TO SHOP</button>
            </motion.div>
          ) : (
            <motion.div 
              key="cart-content"
              className="cart-grid-layout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Left Column: Items List */}
              <div className="cart-items-column">
                <div className="cart-items-header-row">
                  <span>PRODUCT</span>
                  <span className="text-center">QUANTITY</span>
                  <span className="text-right">TOTAL</span>
                </div>

                <div className="cart-items-list">
                  {paginatedCartItems.map((item, index) => {
                    const basePrice = item.product.price;
                    const displayPrice = item.volume === 50 ? Math.round(basePrice * 0.8) : basePrice;
                    const itemTotal = displayPrice * item.quantity;

                    return (
                      <motion.div 
                        key={`${item.product._id}-${item.volume}`}
                        className="cart-item-row"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {/* Product details */}
                        <div className="item-product-info">
                          <div className="item-image-frame">
                            <img src={item.product.imageUrl} alt={item.product.name} />
                          </div>
                          <div className="item-details-text">
                            <span className="item-family">{item.product.smellType}</span>
                            <h3 className="item-name">{item.product.name.toUpperCase()}</h3>
                            <span className="item-meta">{item.volume} ML</span>
                            <span className="item-unit-price">₹{displayPrice} each</span>
                          </div>
                        </div>

                        {/* Quantity controls */}
                        <div className="item-quantity-controls-wrapper">
                          <div className="item-quantity-box">
                            <button 
                              onClick={() => updateQuantity(item.product._id, item.volume, item.quantity - 1)} 
                              className="qty-btn"
                            >
                              -
                            </button>
                            <span className="qty-value">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product._id, item.volume, item.quantity + 1)} 
                              className="qty-btn"
                            >
                              +
                            </button>
                          </div>
                          
                          {/* Remove button */}
                          <button 
                            onClick={() => removeFromCart(item.product._id, item.volume)}
                            className="item-remove-btn"
                          >
                            REMOVE
                          </button>
                        </div>

                        {/* Item Total Price */}
                        <div className="item-total-price-cell text-right">
                          <span className="item-total-price">₹{itemTotal}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <Pagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>

              {/* Right Column: Checkout Summary sidebar */}
              <div className="cart-summary-column">
                <div className="summary-card">
                  <h3 className="summary-title serif-title">Order Summary</h3>
                  
                  <div className="summary-row">
                    <span className="summary-label">Subtotal</span>
                    <span className="summary-value">₹{subtotal}</span>
                  </div>

                  <div className="summary-row">
                    <span className="summary-label">Estimated Delivery</span>
                    <span className="summary-value">
                      {shippingFee === 0 ? 'Complimentary' : `₹${shippingFee}`}
                    </span>
                  </div>

                  <div className="summary-total-row">
                    <span className="total-label">Grand Total</span>
                    <span className="total-value">₹{total}</span>
                  </div>

                  <p className="summary-tax-notice">
                    Duties & taxes calculated at checkout. Complimentary sample included.
                  </p>

                  <div className="summary-actions-stack">
                    <button 
                      onClick={handleCheckoutClick} 
                      disabled={isCheckingStock}
                      className="checkout-btn"
                    >
                      {isCheckingStock ? 'CHECKING AVAILABILITY...' : 'PROCEED TO SECURE CHECKOUT'}
                    </button>
                    
                    {/* Cancel Order Button */}
                    <button onClick={handleCancelOrder} className="cancel-order-btn">
                      CANCEL ORDER & CLEAR BAG
                    </button>

                    <button onClick={() => navigate('/shop')} className="continue-shopping-btn">
                      CONTINUE SHOPPING
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Cart;

