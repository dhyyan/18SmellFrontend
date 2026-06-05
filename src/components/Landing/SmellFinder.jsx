import React, { useState } from 'react';
import luxuryPerfumeImg from '../../assets/luxury_perfume.png';
import './SmellFinder.css';

const SCENT_DATABASE = [
  {
    name: 'N°18 Oud Vénitien',
    notes: 'Cambodian Oud / Damask Rose / Leather',
    intensity: 'Intense',
    vibe: 'Bold',
    category: 'woody',
    price: 185,
    desc: 'A heavy, dark, and intoxicating presence. Formulated for the night and those who dare to stand out.'
  },
  {
    name: 'N°07 Bergamote Impériale',
    notes: 'Calabrian Bergamot / Green Vetiver / Sea Salt',
    intensity: 'Subtle',
    vibe: 'Casual',
    category: 'citrusy',
    price: 160,
    desc: 'Light, solar, and crisp. Reminiscent of ocean breeze over citrus groves. Ideal for daily refreshment.'
  },
  {
    name: 'N°23 Noir Cardamome',
    notes: 'Black Cardamom / Cedarwood / Vanilla',
    intensity: 'Moderate',
    vibe: 'Elegant',
    category: 'spice',
    price: 175,
    desc: 'A warm, refined, and inviting balance of spices and woody undertones. Suited for intimate evenings.'
  },
  {
    name: 'N°11 Rose de Solitude',
    notes: 'Rose Absolute / Damp Earth / Incense',
    intensity: 'Intense',
    vibe: 'Elegant',
    category: 'floral',
    price: 190,
    desc: 'An architectural, gothic interpretation of floral scent. Dark, deep, and deeply intellectual.'
  }
];

const SmellFinder = () => {
  const [step, setStep] = useState(1);
  const [selectedNote, setSelectedNote] = useState('');
  const [selectedIntensity, setSelectedIntensity] = useState('');
  const [selectedVibe, setSelectedVibe] = useState('');
  const [recommendation, setRecommendation] = useState(null);

  const startFinder = () => {
    setStep(1);
    setSelectedNote('');
    setSelectedIntensity('');
    setSelectedVibe('');
    setRecommendation(null);
  };

  const handleNoteSelect = (note) => {
    setSelectedNote(note);
    setStep(2);
  };

  const handleIntensitySelect = (intensity) => {
    setSelectedIntensity(intensity);
    setStep(3);
  };

  const handleVibeSelect = (vibe) => {
    setSelectedVibe(vibe);
    calculateResult(selectedNote, selectedIntensity, vibe);
    setStep(4);
  };

  const calculateResult = (note, intensity, vibe) => {
    // Find matching scents using basic filter rules, with fallback to best fit
    let matches = SCENT_DATABASE.filter(scent => 
      scent.category === note || 
      scent.intensity === intensity || 
      scent.vibe === vibe
    );

    if (matches.length === 0) {
      matches = [SCENT_DATABASE[0]];
    }

    // Pick first match
    setRecommendation(matches[0]);
  };

  return (
    <section className="finder-section" id="finder">
      <div className="container finder-container">
        {/* Glow */}
        <div className="finder-glow"></div>

        <div className="finder-card">
          {/* Progress Header */}
          <div className="finder-progress">
            <span className="progress-label font-sans">SCENT DIAGNOSIS</span>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: `${(step / 4) * 100}%` }}></div>
            </div>
          </div>

          {/* Step 1: Note Selection */}
          {step === 1 && (
            <div className="finder-step reveal-animate">
              <h2 className="serif-title step-title">What notes call to you?</h2>
              <p className="step-subtitle">Select the olfactory atmosphere you prefer to live in.</p>
              
              <div className="finder-options">
                <button className="option-btn" onClick={() => handleNoteSelect('woody')}>
                  <span className="option-title">Woody & Earthy</span>
                  <span className="option-desc">Sandalwood, rich soils, dry timber</span>
                </button>
                <button className="option-btn" onClick={() => handleNoteSelect('floral')}>
                  <span className="option-title">Floral Atelier</span>
                  <span className="option-desc">Gothic roses, jasmines, powdered iris</span>
                </button>
                <button className="option-btn" onClick={() => handleNoteSelect('citrusy')}>
                  <span className="option-title">Solar Citrus</span>
                  <span className="option-desc">Calabrian bergamot, bitter orange peels</span>
                </button>
                <button className="option-btn" onClick={() => handleNoteSelect('spice')}>
                  <span className="option-title">Exotic Spice</span>
                  <span className="option-desc">Black pepper, cardamoms, clove buds</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Intensity */}
          {step === 2 && (
            <div className="finder-step reveal-animate">
              <h2 className="serif-title step-title">Choose your projection</h2>
              <p className="step-subtitle">How visible do you want your fragrance bubble to be?</p>
              
              <div className="finder-options">
                <button className="option-btn" onClick={() => handleIntensitySelect('Subtle')}>
                  <span className="option-title">Subtle & Intimate</span>
                  <span className="option-desc">Sits close to the skin, discovered only upon closeness</span>
                </button>
                <button className="option-btn" onClick={() => handleIntensitySelect('Moderate')}>
                  <span className="option-title">Moderate & Radiant</span>
                  <span className="option-desc">An elegant trails that follows as you walk through rooms</span>
                </button>
                <button className="option-btn" onClick={() => handleIntensitySelect('Intense')}>
                  <span className="option-title">Intense & Provocative</span>
                  <span className="option-desc">A powerful signature that announces your arrival</span>
                </button>
              </div>
              
              <button className="back-btn" onClick={() => setStep(1)}>&larr; Back</button>
            </div>
          )}

          {/* Step 3: Vibe */}
          {step === 3 && (
            <div className="finder-step reveal-animate">
              <h2 className="serif-title step-title">Select your character vibe</h2>
              <p className="step-subtitle">What is the environment or intention of this scent?</p>
              
              <div className="finder-options">
                <button className="option-btn" onClick={() => handleVibeSelect('Casual')}>
                  <span className="option-title">Casual & Refreshed</span>
                  <span className="option-desc">Daytime outings, warm sunshine, relaxed linen shirts</span>
                </button>
                <button className="option-btn" onClick={() => handleVibeSelect('Elegant')}>
                  <span className="option-title">Elegant & Formal</span>
                  <span className="option-desc">Tailored suits, candlelit salons, classical presence</span>
                </button>
                <button className="option-btn" onClick={() => handleVibeSelect('Bold')}>
                  <span className="option-title">Bold & Edgy</span>
                  <span className="option-desc">Experimental styles, leather jackets, late-night gallery walks</span>
                </button>
              </div>
              
              <button className="back-btn" onClick={() => setStep(2)}>&larr; Back</button>
            </div>
          )}

          {/* Step 4: Result */}
          {step === 4 && recommendation && (
            <div className="finder-step result reveal-animate">
              <div className="result-grid">
                <div className="result-image-container">
                  <img src={luxuryPerfumeImg} alt={recommendation.name} className="result-image" />
                </div>
                <div className="result-info">
                  <span className="result-tagline">YOUR OLFACATORY MATCH</span>
                  <h2 className="serif-title result-name">{recommendation.name}</h2>
                  <p className="result-notes">{recommendation.notes}</p>
                  <p className="result-desc">{recommendation.desc}</p>
                  
                  <div className="result-attributes">
                    <div className="attr-item">
                      <span className="attr-label">Projection:</span>
                      <span className="attr-val">{recommendation.intensity}</span>
                    </div>
                    <div className="attr-item">
                      <span className="attr-label">Character:</span>
                      <span className="attr-val">{recommendation.vibe}</span>
                    </div>
                  </div>

                  <div className="result-actions">
                    <button className="btn-luxury solid">Order Sample (₹{recommendation.price})</button>
                    <button className="btn-secondary" onClick={startFinder}>Restart Quiz</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SmellFinder;
