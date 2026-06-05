import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './NotFound.css';

const NotFound = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="notfound-page-wrapper">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="notfound-subtitle">OUT OF BOUNDS</span>
          <h1 className="notfound-title serif-title">404 <span className="serif-italic-gold">Profile Not Found</span></h1>
          <p className="notfound-desc">
            The olfactory coordinates you entered do not match any compositions in our atelier databases.
          </p>
          <button onClick={() => navigate('/shop')} className="btn-luxury solid">
            RETURN TO CATALOG
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
