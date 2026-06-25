import React, { useState, useEffect } from 'react';
import './FloorPlanViewer.css';

const FloorPlanViewer = ({ floorPlans }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fadeKey, setFadeKey] = useState(0); // Used to trigger CSS animation on change

  // Trigger fade animation whenever activeIndex changes
  useEffect(() => {
    setFadeKey(prev => prev + 1);
  }, [activeIndex]);

  if (!floorPlans || floorPlans.length === 0) {
    return (
      <div className="floor-plan-viewer empty-state">
        <p>Floor plans coming soon</p>
      </div>
    );
  }

  const activePlan = floorPlans[activeIndex];

  const handleDownload = () => {
    // If pdfUrl exists and is valid, use it. Otherwise fallback to imageUrl.
    const url = (activePlan.pdfUrl && activePlan.pdfUrl !== '#') 
      ? activePlan.pdfUrl 
      : activePlan.imageUrl;
    
    window.open(url, '_blank');
  };

  return (
    <div className="floor-plan-viewer">
      <div className="floor-plan-controls">
        {floorPlans.map((plan, index) => (
          <button
            key={index}
            className={`pill-btn ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            {plan.type || plan.planType} {/* Handling both schema variations */}
          </button>
        ))}
      </div>

      <div className="floor-plan-display-area" key={fadeKey}>
        <img 
          src={activePlan.imageUrl} 
          alt={`${activePlan.type || activePlan.planType} Floor Plan`} 
          className="floor-plan-image"
        />
        
        <div className="floor-plan-info">
          <h3 className="plan-label">{activePlan.type || activePlan.planType}</h3>
          <button className="download-btn" onClick={handleDownload}>
            Download Plan
          </button>
        </div>
      </div>
    </div>
  );
};

export default FloorPlanViewer;
