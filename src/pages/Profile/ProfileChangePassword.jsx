import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

const ProfileChangePassword = () => {
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswords(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!passwords.currentPassword || !passwords.newPassword || !passwords.confirmPassword) {
      toast.error('Please fill out all password fields.');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New passwords do not match. Please verify.');
      return;
    }
    
    // Simulating secure validation
    toast.success('Security credentials updated. Your password has been successfully modified.');
    setPasswords({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  return (
    <div className="profile-section-panel">
      <h2 className="profile-section-title serif-title">Security Credentials</h2>
      
      <form onSubmit={handleSubmit} className="profile-password-form">
        <div className="form-group full-width">
          <label>Current Password</label>
          <input 
            type="password" 
            name="currentPassword" 
            placeholder="••••••••" 
            value={passwords.currentPassword}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-row-grid">
          <div className="form-group">
            <label>New Password</label>
            <input 
              type="password" 
              name="newPassword" 
              placeholder="••••••••" 
              value={passwords.newPassword}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <input 
              type="password" 
              name="confirmPassword" 
              placeholder="••••••••" 
              value={passwords.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="form-actions-row">
          <button type="submit" className="save-address-btn">UPDATE PASSWORD</button>
        </div>
      </form>
    </div>
  );
};

export default ProfileChangePassword;
