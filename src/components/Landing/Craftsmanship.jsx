import React from 'react';
import './Craftsmanship.css';
import philosophyPortrait from '../../assets/philosophy_portrait.png';

const Craftsmanship = () => {
  return (
    <section className="philosophy-section" id="craftsmanship">
      <div className="container philosophy-grid">
        {/* Left Column: Portrait image with rounded corners */}
        <div className="philosophy-visual">
          <img 
            src={philosophyPortrait} 
            alt="Artisanal Fragrance Design Philosophy" 
            className="philosophy-img"
          />
        </div>

        {/* Right Column: Narrative & Double Sub-columns */}
        <div className="philosophy-content">
          <span className="philosophy-subtitle">ARTISANAL DESIGN PHILOSOPHY</span>
          <h2 className="philosophy-title">
            Beauty in <span className="serif-italic-gold">Alchemy.</span><br />
            Strength in <span className="serif-italic-gold">Details.</span>
          </h2>
          <p className="philosophy-desc">
            Every bottle of 18Smell fragrance is a masterclass in organic distillation. We collaborate with world-leading nose artisans to curate scent layers that adapt to individual body chemistry and endure throughout the day.
          </p>

          <div className="philosophy-columns">
            <div className="philosophy-col">
              <h3 className="col-title">ORGANIC RESINS</h3>
              <p className="col-desc">
                Sourced from wild Cambodian agarwood and Bulgarian rose fields, offering intense structural layers at a microgram level.
              </p>
            </div>
            <div className="philosophy-col">
              <h3 className="col-title">MACERATED BLENDS</h3>
              <p className="col-desc">
                Every batch is rested for 12 weeks to naturally bind top, heart, and base notes, ensuring maximum sillage retention.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Craftsmanship;
