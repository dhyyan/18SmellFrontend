import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';
import './AdminLogin.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login, logout } = useAuth();
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await login(credentials.email, credentials.password);
      if (res.success) {
        if (res.user.role === 'admin') {
          toast.success(`Welcome back, ${res.user.name || 'Admin'}!`);
          navigate('/admin/products');
        } else {
          // Log out immediately if they are not an admin
          await logout();
          toast.error('Access denied. Admin privileges required.');
        }
      }
    } catch (err) {
      toast.error(err.message || 'Invalid email or password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <h1 className="admin-login-title">18SMELL</h1>
          <p className="admin-login-subtitle">Admin Control Panel</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="admin-form-group">
            <label className="admin-form-label">Email Address</label>
            <input 
              type="email" 
              name="email"
              className="admin-form-input" 
              placeholder="admin@18smell.com"
              value={credentials.email}
              onChange={handleChange}
              disabled={isLoading}
              required 
            />
          </div>
          
          <div className="admin-form-group">
            <label className="admin-form-label">Password</label>
            <input 
              type="password" 
              name="password"
              className="admin-form-input" 
              placeholder="••••••••"
              value={credentials.password}
              onChange={handleChange}
              disabled={isLoading}
              required 
            />
          </div>
          
          <button type="submit" className="admin-login-btn" disabled={isLoading}>
            {isLoading ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
