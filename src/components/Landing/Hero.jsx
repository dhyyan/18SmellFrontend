import React from 'react';
import './Hero.css';
import heroVideo from '../../assets/hero_video.mp4';

const Hero = () => {
  const scrollToShowcase = () => {
    const element = document.getElementById('showcase');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" id="home">
      {/* Fullscreen Video Background */}
      <div className="hero-video-container">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="hero-fullscreen-video"
        >
          <source src={heroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-video-overlay"></div>
      </div>

      <div className="container hero-grid">
        {/* Floating Glassmorphic Content Box */}
        <div className="hero-content">
          <span className="hero-badge">18SMELL PREMIUM FRAGRANCES</span>
          <h1 className="hero-title">
            Rooted in <span className="serif-italic-gold">Essence.</span><br />
            Crafted for <span className="serif-italic-gold">Identity.</span>
          </h1>
          <p className="hero-description">
            We merge artisanal distillation with molecular scent curation. Elevate your everyday presence with formulas designed to withstand time and define statements.
          </p>
          <button onClick={scrollToShowcase} className="hero-cta-btn">
            SEE LOOKBOOK COLLECTION
          </button>
        </div>

        {/* Floating Release Card on the right */}
        <div className="hero-visual">
          <div className="floating-release-card">
            <span className="release-badge">NEW RELEASE</span>
            <h3 className="release-title serif-title">Atelier N°18</h3>
            <p className="release-desc">
              Designed for complete longevity. A bespoke composition featuring rare dark Cambodian oud, Bulgarian rose, and aged resins.
            </p>
            <a href="#finder" className="release-cta-btn">
              EXPLORE SCENT
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
