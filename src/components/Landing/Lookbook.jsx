import React from 'react';
import { motion } from 'framer-motion';
import './Lookbook.css';
import look1 from '../../assets/lookbook_new_1.jpg';
import look2 from '../../assets/lookbook_new_2.jpg';
import look3 from '../../assets/lookbook_new_3.jpg';
import look4 from '../../assets/lookbook_new_4.jpg';

const LOOKS = [
  {
    image: look1,
    badge: 'WHITE ESSENCE',
    title: 'Aura Curation',
  },
  {
    image: look2,
    badge: 'FRUIT EXTRAIT',
    title: 'Solar Nectar',
  },
  {
    image: look3,
    badge: '18S MONOGRAM',
    title: 'Atelier Signature',
    hasOverlay: true
  },
  {
    image: look4,
    badge: 'OBSIDIAN NOIR',
    title: 'Midnight Oud',
  }
];

const Lookbook = () => {
  // Container variants for staggered entrance on scroll
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.96 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.85, 
        ease: [0.16, 1, 0.3, 1] 
      }
    }
  };

  return (
    <section className="lookbook-section" id="lookbook">
      <div className="container">
        {/* Header with scroll-fade-in */}
        <motion.div 
          className="lookbook-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="lookbook-title">
            2026 <span className="serif-italic-gold">#LOOKBOOK</span>
          </h2>
        </motion.div>

        {/* Tall Grid with Framer Motion Stagger */}
        <motion.div 
          className="lookbook-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {LOOKS.map((look, idx) => (
            <motion.div 
              key={idx} 
              className="lookbook-card"
              variants={cardVariants}
              whileHover={{ 
                y: -12,
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(212, 175, 55, 0.15)",
                borderColor: "rgba(212, 175, 55, 0.4)"
              }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              {/* Luxury Frame overlay borders */}
              <div className="card-border-frame"></div>
              
              <img 
                src={look.image} 
                alt={look.title} 
                className="lookbook-img" 
              />
              <div className={`lookbook-overlay ${look.hasOverlay ? 'always-visible' : ''}`}>
                <span className="look-badge">{look.badge}</span>
                <h3 className="look-title serif-title">{look.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Lookbook;
