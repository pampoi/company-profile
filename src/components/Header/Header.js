import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import DarkModeToggle from '../DarkModeToggle/DarkModeToggle';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    if (location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const isHomePage = location.pathname === '/';

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/">CompanyName</Link>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" onClick={() => handleNavClick('hero')}>Home</Link>
          {isHomePage ? (
            <>
              <a href="#about" onClick={() => handleNavClick('about')}>About</a>
              <a href="#services" onClick={() => handleNavClick('services')}>Services</a>
              <a href="#team" onClick={() => handleNavClick('team')}>Team</a>
              <a href="#contact" onClick={() => handleNavClick('contact')}>Contact</a>
            </>
          ) : (
            <>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/services" onClick={() => setIsMenuOpen(false)}>Services</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </>
          )}
          
          {/* Dark Mode Toggle in Navigation for Mobile */}
          <div className="nav-dark-toggle">
            <DarkModeToggle />
          </div>
        </nav>

        <div className="header-actions">
          {/* Dark Mode Toggle for Desktop */}
          <div className="desktop-dark-toggle">
            <DarkModeToggle />
          </div>

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;