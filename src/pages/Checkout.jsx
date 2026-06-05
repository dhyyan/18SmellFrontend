import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, getSubtotal, clearCart } = useCart();

  const [address, setAddress] = useState(() => {
    const saved = localStorage.getItem('18smell_shipping_address');
    return saved ? JSON.parse(saved) : null;
  });

  const [showAddressForm, setShowAddressForm] = useState(false);

  // Address Form State
  const [formData, setFormData] = useState({
    fullName: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: ''
  });

  // Payment Form State
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const [isOrdering, setIsOrdering] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Redirect if cart is empty and not in success state
    if (cartItems.length === 0 && !isSuccess) {
      navigate('/shop');
    }
  }, [cartItems, isSuccess, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.street || !formData.city || !formData.state || !formData.zipCode || !formData.phone) {
      alert('Please fill out all address fields.');
      return;
    }
    localStorage.setItem('18smell_shipping_address', JSON.stringify(formData));
    setAddress(formData);
    setShowAddressForm(false);
  };

  const handleEditAddress = () => {
    if (address) {
      setFormData(address);
    }
    setShowAddressForm(true);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!address) {
      alert('Please add a shipping address before placing your order.');
      return;
    }
    if (!paymentData.cardNumber || !paymentData.expiry || !paymentData.cvv) {
      alert('Please enter your payment details.');
      return;
    }

    setIsOrdering(true);

    // Simulate luxury transaction
    setTimeout(() => {
      setIsOrdering(false);
      setIsSuccess(true);
      clearCart();
    }, 2500);
  };

  const subtotal = getSubtotal();
  const shippingFee = subtotal >= 10000 ? 0 : 150;
  const total = subtotal + shippingFee;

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
              Your transaction has completed successfully. An atelier specialist is preparing your signature white box container.
            </p>
            {address && (
              <div className="success-shipping-summary">
                <h4>SHIPPING TO:</h4>
                <p><strong>{address.fullName}</strong></p>
                <p>{address.street}, {address.city}</p>
                <p>{address.state} - {address.zipCode}</p>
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
          {/* Left Column: Address & Payment */}
          <div className="checkout-left-column">
            
            {/* Shipping Address Section */}
            <div className="checkout-section-panel">
              <h2 className="panel-title serif-title">1. Shipping Address</h2>
              
              {!address && !showAddressForm && (
                <div className="no-address-box">
                  <p className="no-address-text">No delivery address saved to profile.</p>
                  <button 
                    onClick={() => setShowAddressForm(true)} 
                    className="add-address-btn"
                  >
                    ADD DELIVERY ADDRESS
                  </button>
                </div>
              )}

              {showAddressForm && (
                <form onSubmit={handleSaveAddress} className="address-entry-form">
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
                  <div className="form-actions-row">
                    <button type="submit" className="save-address-btn">SAVE & USE ADDRESS</button>
                    <button 
                      type="button" 
                      onClick={() => setShowAddressForm(false)} 
                      className="cancel-form-btn"
                    >
                      CANCEL
                    </button>
                  </div>
                </form>
              )}

              {address && !showAddressForm && (
                <div className="saved-address-card">
                  <div className="address-meta-row">
                    <span className="address-active-badge">SELECTED FOR DELIVERY</span>
                    <button onClick={handleEditAddress} className="edit-address-link-btn">
                      EDIT ADDRESS
                    </button>
                  </div>
                  <div className="address-details-display">
                    <p className="recipient-name">{address.fullName}</p>
                    <p className="street-line">{address.street}</p>
                    <p className="city-state-line">{address.city}, {address.state} - {address.zipCode}</p>
                    <p className="phone-line">Phone: {address.phone}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Payment Section */}
            <div className="checkout-section-panel">
              <h2 className="panel-title serif-title">2. Payment details</h2>
              
              <div className="payment-entry-form">
                <div className="form-group full-width">
                  <label>Cardholder Card Number</label>
                  <input 
                    type="text" 
                    name="cardNumber" 
                    placeholder="4111 2222 3333 4444" 
                    maxLength="19"
                    value={paymentData.cardNumber}
                    onChange={handlePaymentChange}
                    required
                  />
                </div>
                <div className="form-row-grid">
                  <div className="form-group">
                    <label>Expiration Date</label>
                    <input 
                      type="text" 
                      name="expiry" 
                      placeholder="MM/YY" 
                      maxLength="5"
                      value={paymentData.expiry}
                      onChange={handlePaymentChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV / CVC Code</label>
                    <input 
                      type="password" 
                      name="cvv" 
                      placeholder="•••" 
                      maxLength="4"
                      value={paymentData.cvv}
                      onChange={handlePaymentChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Order Curation details */}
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
                onClick={handlePlaceOrder} 
                disabled={isOrdering}
                className="checkout-btn"
              >
                {isOrdering ? 'TRANSACTING SECURELY...' : 'PLACE ORDER'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
