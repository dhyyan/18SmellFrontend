import React from 'react';
import { motion } from 'framer-motion';
import './Loader.css';

const Loader = ({ fast = false }) => {
  const speed = fast ? 0.4 : 1.0;

  return (
    <motion.div 
      className={`loader-wrapper ${fast ? 'fast-mode' : ''}`}
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.4 * speed, ease: [0.16, 1, 0.3, 1] } 
      }}
    >
      <div className="loader-content">
        {/* Animated Vector Company Monogram */}
        <div className="logo-animation-container">
          <svg viewBox="0 0 120 120" className="loader-logo-svg" fill="none" stroke="currentColor">
            {/* The 1 */}
            <motion.path 
              d="M 45 25 L 45 85 M 39 25 L 45 25" 
              strokeWidth="2.5" 
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2 * speed, ease: "easeInOut" }}
            />
            {/* Top bubble of 8 */}
            <motion.circle 
              cx="61" 
              cy="40" 
              r="14" 
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4 * speed, delay: 0.1 * speed, ease: "easeInOut" }}
            />
            {/* Bottom bubble of 8 */}
            <motion.circle 
              cx="61" 
              cy="67" 
              r="17" 
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6 * speed, delay: 0.2 * speed, ease: "easeInOut" }}
            />
            {/* The intersecting S line */}
            <motion.path 
              d="M 63 32 C 50 44, 72 58, 59 78" 
              strokeWidth="2.5" 
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8 * speed, delay: 0.3 * speed, ease: "easeInOut" }}
            />
          </svg>
        </div>

        {/* Text Fade In */}
        <motion.div 
          className="loader-text-container"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 * speed, delay: 0.6 * speed, ease: "easeOut" }}
        >
          <h1 className="loader-brand-title">18SMELL</h1>
          <p className="loader-brand-subtitle">PARFUMES</p>
        </motion.div>

        {/* Minimal progress line */}
        <div className="loader-progress-track">
          <motion.div 
            className="loader-progress-bar"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8 * speed, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
