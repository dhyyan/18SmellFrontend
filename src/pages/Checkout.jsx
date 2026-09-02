import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { orderAPI, cartAPI } from '../services/api';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, getSubtotal, clearCart } = useCart();
  const { user, loading } = useAuth();

  // Load saved address from localStorage as the default values for the form
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('18smell_shipping_address');
    return saved ? JSON.parse(saved) : {
      fullName: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      phone: ''
    };
  });

  const [isOrdering, setIsOrdering] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState('');
  const [isCheckingStock, setIsCheckingStock] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!loading && !user) {
      toast.error("Please sign in to proceed to checkout.");
      navigate('/login');
      return;
    }
    // Redirect if cart is empty and not in success state
    if (cartItems.length === 0 && !isSuccess) {
      navigate('/shop');
      return;
    }

    const checkStockOnLoad = async () => {
      try {
        const response = await cartAPI.checkStock();
        if (response.success && response.data) {
          if (!response.data.inStock) {
            const outOfStockNames = response.data.outOfStockItems.map(item => item.name).join(', ');
            toast.error(`Some items in your cart are out of stock: ${outOfStockNames}.`);
            navigate('/cart');
          }
        }
      } catch (err) {
        console.error("Stock check error:", err);
      } finally {
        setIsCheckingStock(false);
      }
    };

    if (cartItems.length > 0) {
      checkStockOnLoad();
    } else {
      setIsCheckingStock(false);
    }
  }, [cartItems, isSuccess, navigate, user, loading]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.street || !formData.city || !formData.state || !formData.zipCode || !formData.phone) {
      toast.error('Please fill out all shipping address fields.');
      return;
    }

    setIsOrdering(true);

    try {
      // 1. Perform stock check immediately before placing order
      const stockCheck = await cartAPI.checkStock();
      if (!stockCheck.success || !stockCheck.data || !stockCheck.data.inStock) {
        const outOfStockNames = stockCheck.data?.outOfStockItems?.map(item => item.name).join(', ') || '';
        throw new Error(`Some items have insufficient stock: ${outOfStockNames}. Please adjust your quantity in the cart.`);
      }

      // 2. Format shipping address as string
      const addressString = `${formData.fullName}, ${formData.street}, ${formData.city}, ${formData.state} - ${formData.zipCode}. Phone: ${formData.phone}`;

      // 3. Format order items
      const items = cartItems.map(item => ({
        product: item.product._id,
        quantity: item.quantity,
        volume: item.volume
      }));

      // 4. Create order in the database (reduces stock and records order)
      const response = await orderAPI.create({
        items,
        shippingAddress: addressString
      });

      if (!response.success) {
        throw new Error(response.message || 'Failed to create order');
      }

      // Save shipping address to local storage for future reference
      localStorage.setItem('18smell_shipping_address', JSON.stringify(formData));

      // 5. Generate and open WhatsApp message URL
      const whatsappBaseUrl = "https://wa.me/919746145620";
      
      let message = `*New Order Details*\n\n`;
      message += `*Shipping Address:*\n`;
      message += `Name: ${formData.fullName}\n`;
      message += `Street: ${formData.street}\n`;
      message += `City: ${formData.city}\n`;
      message += `State: ${formData.state}\n`;
      message += `ZIP: ${formData.zipCode}\n`;
      message += `Phone: ${formData.phone}\n\n`;
      
      message += `*Items Ordered:*\n`;
      cartItems.forEach((item) => {
        const basePrice = item.product.price;
        const displayPrice = item.volume === 50 ? Math.round(basePrice * 0.8) : basePrice;
        message += `- ${item.product.name.toUpperCase()} (${item.volume} ML) x ${item.quantity} - ₹${displayPrice * item.quantity}\n`;
      });
      
      const subtotal = getSubtotal();
      const shippingFee = subtotal >= 10000 ? 0 : 150;
      const total = subtotal + shippingFee;
      
      message += `\n*Subtotal:* ₹${subtotal}\n`;
      message += `*Shipping:* ${shippingFee === 0 ? 'Free' : `₹${shippingFee}`}\n`;
      message += `*Grand Total:* ₹${total}`;
      
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `${whatsappBaseUrl}?text=${encodedMessage}`;
      
      setLastWhatsAppUrl(whatsappUrl);

      // Attempt automatic open
      try {
        window.open(whatsappUrl, '_blank');
      } catch (popupErr) {
        console.warn("Popup blocked automatically opening WhatsApp:", popupErr);
      }

      // 6. Success
      setIsSuccess(true);
      clearCart();
      toast.success('Your order has been placed successfully!');
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(error.message || 'An error occurred during checkout. Please try again.');
    } finally {
      setIsOrdering(false);
    }
  };

  const subtotal = getSubtotal();
  const shippingFee = subtotal >= 10000 ? 0 : 150;
  const total = subtotal + shippingFee;

  if (isCheckingStock) {
    return (
      <div className="checkout-page-wrapper">
        <div className="container text-center" style={{ paddingTop: '100px' }}>
          <h2 className="serif-title" style={{ color: 'var(--gold-primary)' }}>Verifying Stock...</h2>
          <p className="mt-2 text-secondary">Checking olfactory item availability.</p>
        </div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="checkout-success-wrapper">
        <div className="container text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
          >
            <div className="success-icon-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
            <h1 className="serif-title success-title">Order Confirmed</h1>
            <p className="success-desc">
              Your transaction has completed successfully. Please check your WhatsApp chat to complete the order with our team.
            </p>
            {formData && (
              <div className="success-shipping-summary">
                <h4>SHIPPING TO:</h4>
                <p><strong>{formData.fullName}</strong></p>
                <p>{formData.street}, {formData.city}</p>
                <p>{formData.state} - {formData.zipCode}</p>
                <p>Phone: {formData.phone}</p>
              </div>
            )}
            
            {lastWhatsAppUrl && (
              <div style={{ margin: '2rem 0' }}>
                <p className="text-secondary mb-3" style={{ fontSize: '0.9rem' }}>If the WhatsApp chat didn't open automatically, please click below:</p>
                <a 
                  href={lastWhatsAppUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-luxury solid"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" style={{ marginRight: '6px' }}>
                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.907h.004c4.368 0 7.926-3.558 7.93-7.93a7.9 7.9 0 0 0-2.327-5.613ZM7.994 14.52a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.69-4.98c-.202-.1-.1.195-.1.195s-.01.03-.022.058c-.017.042-.045.107-.085.187-.08.16-.205.35-.375.524-.32.328-.71.517-1.12.51-.41-.007-.824-.164-1.24-.366a5.5 5.5 0 0 1-1.347-.94c-.44-.457-.777-.962-1.006-1.428-.23-.466-.316-.856-.313-1.173.003-.317.094-.575.253-.733.158-.158.337-.24.464-.24a.7.7 0 0 1 .18-.01c.046.002.09.006.13.012.062.008.114.026.155.088.082.124.237.58.258.625.02.045.034.098.014.138-.02.04-.049.088-.088.134a3 3 0 0 0-.1.135c-.042.05-.09.103-.133.14-.045.038-.09.08-.04.167.05.088.22.363.473.588.324.288.6.386.684.426.084.04.135.034.184-.022.05-.056.21-.246.266-.33.056-.084.113-.07.19-.04.078.03.493.232.578.274.084.042.14.062.16.098.02.036.02.21-.06.45-.08.24-.46.47-.64.49a1.6 1.6 0 0 1-.3.004c-.16-.013-.374-.067-.624-.176a5 5 0 0 1-.58-.3Z"/>
                  </svg>
                  CONNECT ON WHATSAPP
                </a>
              </div>
            )}
            <button onClick={() => navigate('/shop')} className="btn-luxury solid mt-4">CONTINUE SHOPPING</button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page-wrapper">
      <div className="container">
        {/* Back Link */}
        <button onClick={() => navigate('/cart')} className="back-to-shop-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="back-arrow"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          BACK TO BAG
        </button>

        <div className="checkout-grid-layout">
          {/* Left Column: Address filling form */}
          <div className="checkout-left-column">
            
            <div className="checkout-section-panel">
              <h2 className="panel-title serif-title">Shipping Address</h2>
              
              <form onSubmit={handlePlaceOrder} id="checkout-shipping-form" className="address-entry-form">
                <div className="form-row-grid">
                  <div className="form-group full-width">
                    <label>Recipient Name</label>
                    <input 
                      type="text" 
                      name="fullName" 
                      placeholder="e.g. Dhyan Patel" 
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Street Address</label>
                    <input 
                      type="text" 
                      name="street" 
                      placeholder="e.g. Flat 402, Golden Heights" 
                      value={formData.street}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>City</label>
                    <input 
                      type="text" 
                      name="city" 
                      placeholder="e.g. Mumbai" 
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input 
                      type="text" 
                      name="state" 
                      placeholder="e.g. Maharashtra" 
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>ZIP / Postal Code</label>
                    <input 
                      type="text" 
                      name="zipCode" 
                      placeholder="e.g. 400001" 
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      placeholder="e.g. +91 98765 43210" 
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </form>
            </div>

          </div>

          {/* Right Column: Order summary and CTA button */}
          <div className="checkout-right-column">
            <div className="summary-card">
              <h3 className="summary-title serif-title">Bag Overview</h3>

              <div className="checkout-items-preview-list">
                {cartItems.map((item) => {
                  const basePrice = item.product.price;
                  const displayPrice = item.volume === 50 ? Math.round(basePrice * 0.8) : basePrice;
                  
                  return (
                    <div key={`${item.product._id}-${item.volume}`} className="checkout-item-preview-row">
                      <div className="item-preview-info">
                        <span className="item-qty">{item.quantity}x</span>
                        <div>
                          <p className="item-name-text">{item.product.name.toUpperCase()}</p>
                          <span className="item-vol-text">{item.volume} ML</span>
                        </div>
                      </div>
                      <span className="item-price-text">₹{displayPrice * item.quantity}</span>
                    </div>
                  );
                })}
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : `₹${shippingFee}`}</span>
              </div>

              <div className="summary-total-row">
                <span>Grand Total</span>
                <span className="total-value">₹{total}</span>
              </div>

              <button 
                type="submit"
                form="checkout-shipping-form"
                disabled={isOrdering}
                className="checkout-btn"
              >
                {isOrdering ? 'PLACING ORDER...' : 'PLACE ORDER & CHAT ON WHATSAPP'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
