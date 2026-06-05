import React, { useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import './Profile.css';

const ProfileLayout = () => {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login', { state: { from: { pathname: '/profile' } } });
    }
  }, [user, loading, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="profile-page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <span className="spinner-loader" style={{ borderTopColor: 'var(--gold-primary)' }}></span>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="profile-page-wrapper">
      <div className="container">
        <header className="profile-header text-center">
          <span className="profile-subtitle">ATELIER MEMBER HUB</span>
          <h1 className="profile-title serif-title">Member <span className="serif-italic-gold">Dashboard</span></h1>
        </header>

        <div className="profile-grid-layout">
          {/* Left Sidebar Menu */}
          <aside className="profile-sidebar-panel">
            <nav className="profile-nav-menu">
              <NavLink 
                to="/profile" 
                end 
                className={({ isActive }) => `profile-nav-link ${isActive ? 'active' : ''}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                PROFILE DETAILS
              </NavLink>
              
              <NavLink 
                to="/profile/orders" 
                className={({ isActive }) => `profile-nav-link ${isActive ? 'active' : ''}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                ORDERS HISTORY
              </NavLink>
              
              <NavLink 
                to="/profile/change-password" 
                className={({ isActive }) => `profile-nav-link ${isActive ? 'active' : ''}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                CHANGE PASSWORD
              </NavLink>

              <button onClick={handleLogout} className="profile-logout-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                LOGOUT
              </button>
            </nav>
          </aside>

          {/* Right Content Viewport */}
          <main className="profile-content-viewport">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Outlet />
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfileLayout;
