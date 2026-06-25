import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-top-line"></div>
      <div className="navbar-container">
        
        {/* Left: Logo */}
        <Link to="/" className="navbar-logo-area">
          <div className="monogram">
            <div className="monogram-grid">
              <span className="p-bold">P</span>
              <span className="square"></span>
              <span className="square"></span>
              <span className="b-italic">b</span>
            </div>
          </div>
          <div className="brand-text">
            <span className="brand-name">Perfect Buildwell</span>
            <span className="brand-tagline">Builders & Developers</span>
          </div>
        </Link>

        {/* Center: Links */}
        <nav className="navbar-links">
          <Link to="/">PROJECTS</Link>
          <span className="dot">·</span>
          <Link to="/">VISION</Link>
          <span className="dot">·</span>
          <Link to="/">CONTACT</Link>
        </nav>

        {/* Right: CTA */}
        <div className="navbar-cta">
          <button className="cta-button">Book a Site Visit</button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
