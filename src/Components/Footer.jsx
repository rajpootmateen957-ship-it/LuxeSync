import React, { useState, useEffect } from 'react';
import { theme } from './theme';

export default function Footer() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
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

  // Inline styling
  const footerStyle = {
    backgroundColor: theme.colors.navyDark,
    color: '#94A3B8',
    padding: '60px 5% 40px',
    fontFamily: theme.fonts.inter,
    borderTop: `1px solid rgba(255, 255, 255, 0.05)`,
    boxSizing: 'border-box',
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    justifyContent: 'space-between',
    gap: '40px',
    maxWidth: '1100px',
    margin: '0 auto 40px',
    textAlign: 'left',
  };

  const brandColStyle = {
    flex: 1.2,
  };

  const linksColStyle = {
    flex: 0.8,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  };

  const logoStyle = {
    fontSize: '22px',
    fontWeight: 800,
    color: theme.colors.white,
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px',
  };

  const logoDotStyle = {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: theme.colors.teal,
    display: 'inline-block',
  };

  const linkStyle = {
    color: '#94A3B8',
    textDecoration: 'none',
    fontSize: '14px',
    transition: theme.transitions.all,
    cursor: 'pointer',
  };

  const bottomBarStyle = {
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '30px',
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    fontSize: '13px',
    maxWidth: '1100px',
    margin: '0 auto',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        
        {/* Brand Column */}
        <div style={brandColStyle}>
          <a href="#hero" onClick={(e) => handleLinkClick(e, 'hero')} style={logoStyle}>
            LuxeSync
            <span style={logoDotStyle}></span>
          </a>
          <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#94A3B8', maxWidth: '300px' }}>
            The premier all-in-one hospitality engine designed to remove operational chaos and fuel direct hotel bookings.
          </p>
          <div style={{ fontSize: '13px', marginTop: '16px', color: '#64748B' }}>
            Office: 200 Broadway Ave, New York, NY 10007
          </div>
        </div>

        {/* Links Column 1: Features */}
        <div style={linksColStyle}>
          <div style={{ color: theme.colors.white, fontWeight: 700, fontSize: '15px', marginBottom: '8px' }}>Product</div>
          <a href="#features" onClick={(e) => handleLinkClick(e, 'features')} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Features</a>
          <a href="#sync" onClick={(e) => handleLinkClick(e, 'sync')} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Channel Sync</a>
          <a href="#direct-bookings" onClick={(e) => handleLinkClick(e, 'direct-bookings')} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Direct Bookings</a>
          <a href="#automation" onClick={(e) => handleLinkClick(e, 'automation')} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Automation</a>
        </div>

        {/* Links Column 2: Solutions */}
        <div style={linksColStyle}>
          <div style={{ color: theme.colors.white, fontWeight: 700, fontSize: '15px', marginBottom: '8px' }}>Solutions</div>
          <a href="#lead-form" onClick={(e) => handleLinkClick(e, 'lead-form')} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Boutique Hotels</a>
          <a href="#lead-form" onClick={(e) => handleLinkClick(e, 'lead-form')} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Guest Houses</a>
          <a href="#lead-form" onClick={(e) => handleLinkClick(e, 'lead-form')} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Vacation Rentals</a>
          <a href="#lead-form" onClick={(e) => handleLinkClick(e, 'lead-form')} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Pricing</a>
        </div>

        {/* Links Column 3: Contact */}
        <div style={linksColStyle}>
          <div style={{ color: theme.colors.white, fontWeight: 700, fontSize: '15px', marginBottom: '8px' }}>Company</div>
          <a href="#about" onClick={(e) => e.preventDefault()} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>About Us</a>
          <a href="#careers" onClick={(e) => e.preventDefault()} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Careers</a>
          <a href="#support" onClick={(e) => e.preventDefault()} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Help Center</a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, 'lead-form')} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Contact Sales</a>
        </div>

      </div>

      <div style={bottomBarStyle}>
        <div>© {new Date().getFullYear()} LuxeSync Inc. All rights reserved.</div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#privacy" onClick={(e) => e.preventDefault()} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Privacy Policy</a>
          <a href="#terms" onClick={(e) => e.preventDefault()} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>Terms of Service</a>
          <a href="#gdpr" onClick={(e) => e.preventDefault()} style={linkStyle} onMouseEnter={(e) => e.target.style.color = theme.colors.white} onMouseLeave={(e) => e.target.style.color = '#94A3B8'}>GDPR Compliance</a>
        </div>
      </div>
    </footer>
  );
}
