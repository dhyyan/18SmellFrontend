import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

const ProfileInfo = () => {
  const { user } = useAuth();
  
  const [profile, setProfile] = useState({
    fullName: user?.name || 'Guest Member',
    email: user?.email || 'guest@18smell.com',
    phone: '+91 98765 43210',
    street: 'Flat 402, Golden Heights',
    city: 'Mumbai',
    state: 'Maharashtra',
    zipCode: '400001',
    preferredScent: 'Woody'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...profile });

  useEffect(() => {
    const saved = localStorage.getItem('18smell_shipping_address');
    const addressDetails = saved ? JSON.parse(saved) : null;
    
    const initialProfile = {
      fullName: user?.name || addressDetails?.fullName || 'Guest Member',
      email: user?.email || 'guest@18smell.com',
      phone: addressDetails?.phone || '+91 98765 43210',
      street: addressDetails?.street || 'Flat 402, Golden Heights',
      city: addressDetails?.city || 'Mumbai',
      state: addressDetails?.state || 'Maharashtra',
      zipCode: addressDetails?.zipCode || '400001',
      preferredScent: 'Woody'
    };
    
    setProfile(initialProfile);
    setFormData(initialProfile);
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setProfile(formData);
    
    // Also sync back to shipping address locally
    const shippingAddress = {
      fullName: formData.fullName,
      street: formData.street,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      phone: formData.phone
    };
    localStorage.setItem('18smell_shipping_address', JSON.stringify(shippingAddress));
    
    setIsEditing(false);
    toast.success('Profile information updated successfully.');
  };

  return (
    <div className="profile-section-panel">
      <h2 className="profile-section-title serif-title">Personal Details</h2>
      
      {!isEditing ? (
        <div className="profile-details-grid">
          <div className="detail-row">
            <span className="detail-label">FULL NAME</span>
            <span className="detail-value">{profile.fullName}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">EMAIL ADDRESS</span>
            <span className="detail-value">{profile.email}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">PHONE NUMBER</span>
            <span className="detail-value">{profile.phone}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">PREFERRED SCENT FAMILY</span>
            <span className="detail-value">{profile.preferredScent.toUpperCase()}</span>
          </div>
          <div className="detail-row full-width">
            <span className="detail-label">DEFAULT SHIPPING ADDRESS</span>
            <span className="detail-value block-address">
              {profile.street}, {profile.city}, {profile.state} - {profile.zipCode}
            </span>
          </div>
          <div className="detail-actions-row">
            <button onClick={() => setIsEditing(true)} className="edit-profile-btn">
              EDIT PROFILE
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="profile-edit-form">
          <div className="form-row-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="fullName" 
                value={formData.fullName} 
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange}
                disabled 
                title="Email address changes require authentication support."
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input 
                type="tel" 
                name="phone" 
                value={formData.phone} 
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label>Preferred Scent Family</label>
              <select name="preferredScent" value={formData.preferredScent} onChange={handleChange}>
                <option value="Woody">Woody</option>
                <option value="Floral">Floral</option>
                <option value="Spice">Spice</option>
                <option value="Citrusy">Citrusy</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label>Street Address</label>
              <input 
                type="text" 
                name="street" 
                value={formData.street} 
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label>City</label>
              <input 
                type="text" 
                name="city" 
                value={formData.city} 
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label>State</label>
              <input 
                type="text" 
                name="state" 
                value={formData.state} 
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label>ZIP / Postal Code</label>
              <input 
                type="text" 
                name="zipCode" 
                value={formData.zipCode} 
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          <div className="form-actions-row">
            <button type="submit" className="save-address-btn">SAVE CHANGES</button>
            <button 
              type="button" 
              onClick={() => {
                setFormData({ ...profile });
                setIsEditing(false);
              }} 
              className="cancel-form-btn"
            >
              CANCEL
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ProfileInfo;
