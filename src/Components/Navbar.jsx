import React, { useState, useEffect } from 'react';
import { theme } from './theme';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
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

  // Inline styles
  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '80px',
    backgroundColor: isScrolled ? theme.colors.white : 'transparent',
    borderBottom: isScrolled ? `1px solid ${theme.colors.border}` : '1px solid transparent',
    boxShadow: isScrolled ? theme.shadows.sm : 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 5%',
    boxSizing: 'border-box',
    zIndex: 1000,
    fontFamily: theme.fonts.inter,
    transition: theme.transitions.all,
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '22px',
    fontWeight: 800,
    color: theme.colors.navy,
    textDecoration: 'none',
    cursor: 'pointer',
  };

  const logoDotStyle = {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: theme.colors.teal,
    display: 'inline-block',
  };

  const navLinksContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
  };

  const navLinkStyle = (isActive = false) => ({
    fontSize: '15px',
    fontWeight: 500,
    color: theme.colors.navy,
    textDecoration: 'none',
    transition: theme.transitions.all,
    cursor: 'pointer',
    position: 'relative',
    opacity: 0.85,
    ':hover': {
      color: theme.colors.teal,
      opacity: 1,
    }
  });

  const ctaButtonStyle = {
    backgroundColor: theme.colors.coral,
    color: theme.colors.white,
    border: 'none',
    borderRadius: '6px',
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: theme.shadows.sm,
    transition: theme.transitions.all,
    fontFamily: theme.fonts.inter,
  };

  const hamburgerButtonStyle = {
    display: 'none', // Shown via CSS media query logic implemented react-side
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: '24px',
    height: '18px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    zIndex: 1001,
  };

  const barStyle = {
    width: '100%',
    height: '2px',
    backgroundColor: theme.colors.navy,
    transition: theme.transitions.all,
  };

  // State to simulate CSS media queries in JS for mobile viewport
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 960);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 960);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const mobileMenuDrawerStyle = {
    position: 'fixed',
    top: 0,
    right: mobileMenuOpen ? 0 : '-100%',
    width: '300px',
    height: '100vh',
    backgroundColor: theme.colors.white,
    boxShadow: theme.shadows.xl,
    padding: '100px 40px 40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    zIndex: 999,
    boxSizing: 'border-box',
    transition: 'right 0.3s ease-in-out',
  };

  return (
    <>
      <nav style={navStyle}>
        <a href="/" onClick={(e) => handleLinkClick(e, 'hero')} style={logoStyle}>
          LuxeSync
          <span style={logoDotStyle}></span>
        </a>

        {/* Desktop Navigation */}
        {!isMobile && (
          <div style={navLinksContainerStyle}>
            <a href="#features" onClick={(e) => handleLinkClick(e, 'features')} style={navLinkStyle()}>Features</a>
            <a href="#sync" onClick={(e) => handleLinkClick(e, 'sync')} style={navLinkStyle()}>OTA Sync</a>
            <a href="#direct-bookings" onClick={(e) => handleLinkClick(e, 'direct-bookings')} style={navLinkStyle()}>Direct Bookings</a>
            <a href="#automation" onClick={(e) => handleLinkClick(e, 'automation')} style={navLinkStyle()}>Automation</a>
            <a href="#pricing" onClick={(e) => handleLinkClick(e, 'lead-form')} style={navLinkStyle()}>Pricing</a>
          </div>
        )}

        {!isMobile && (
          <button 
            style={ctaButtonStyle}
            onClick={(e) => handleLinkClick(e, 'lead-form')}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme.colors.coralHover;
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = theme.colors.coral;
              e.currentTarget.style.transform = 'none';
            }}
          >
            Start Your Free Trial
          </button>
        )}

        {/* Mobile Hamburger button */}
        {isMobile && (
          <button 
            style={{...hamburgerButtonStyle, display: 'flex'}} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div style={{...barStyle, transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none'}} />
            <div style={{...barStyle, opacity: mobileMenuOpen ? 0 : 1}} />
            <div style={{...barStyle, transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -7px)' : 'none'}} />
          </button>
        )}
      </nav>

      {/* Mobile Drawer Menu */}
      {isMobile && (
        <div style={mobileMenuDrawerStyle}>
          <a href="#features" onClick={(e) => handleLinkClick(e, 'features')} style={{...navLinkStyle(), fontSize: '18px', fontWeight: 600}}>Features</a>
          <a href="#sync" onClick={(e) => handleLinkClick(e, 'sync')} style={{...navLinkStyle(), fontSize: '18px', fontWeight: 600}}>OTA Sync</a>
          <a href="#direct-bookings" onClick={(e) => handleLinkClick(e, 'direct-bookings')} style={{...navLinkStyle(), fontSize: '18px', fontWeight: 600}}>Direct Bookings</a>
          <a href="#automation" onClick={(e) => handleLinkClick(e, 'automation')} style={{...navLinkStyle(), fontSize: '18px', fontWeight: 600}}>Automation</a>
          <a href="#pricing" onClick={(e) => handleLinkClick(e, 'lead-form')} style={{...navLinkStyle(), fontSize: '18px', fontWeight: 600}}>Pricing</a>
          
          <button 
            style={{...ctaButtonStyle, width: '100%', marginTop: '20px'}}
            onClick={(e) => handleLinkClick(e, 'lead-form')}
          >
            Start Your Free Trial
          </button>
        </div>
      )}

      {/* Mobile menu backdrop */}
      {isMobile && mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(26, 45, 66, 0.4)',
            backdropFilter: 'blur(4px)',
            zIndex: 998,
          }}
        />
      )}
    </>
  );
}
