import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = ['Features', 'Pricing', 'Automation',  'FAQ', 'Directingbooks'];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Modern Logo */}
        <a 
          href="/" 
          onClick={(e) => handleLinkClick(e, 'hero')} 
          className="navbar-logo"
        >
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="32" height="32" rx="8" fill="url(#logo-gradient)"/>
              <path d="M16 8L12 12H20L16 8Z" fill="white"/>
              <rect x="12" y="12" width="8" height="12" rx="1" fill="white"/>
              <rect x="14" y="16" width="1.5" height="3" fill="#00897B"/>
              <rect x="16.5" y="16" width="1.5" height="3" fill="#00897B"/>
              <rect x="14" y="20" width="4" height="1" fill="#00897B"/>
              <defs>
                <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00897B"/>
                  <stop offset="1" stopColor="#00695C"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="logo-text">
            luxe<span className="logo-accent">Sync</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className={`navbar-links ${mobileMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link, i) => (
            <a 
              key={i}
              href={`#${link.toLowerCase()}`} 
              onClick={(e) => handleLinkClick(e, link.toLowerCase())} 
              className="navbar-link"
            >
              {link}
            </a>
          ))}
          <button 
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="navbar-cta"
          >
            <span>Get Started</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="navbar-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
    </nav>
  );
}
