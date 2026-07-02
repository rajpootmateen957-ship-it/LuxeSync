import React, { useState, useEffect } from 'react';
import { theme } from './theme';

export default function Trust() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Inline styling
  const sectionStyle = {
    padding: '80px 5%',
    backgroundColor: theme.colors.bgLight,
    fontFamily: theme.fonts.inter,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxSizing: 'border-box',
  };

  const titleStyle = {
    fontSize: isMobile ? '13px' : '15px',
    fontWeight: 700,
    color: theme.colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    marginBottom: '32px',
    textAlign: 'center',
  };

  const logoStripStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: isMobile ? '30px' : '60px',
    width: '100%',
    maxWidth: '1000px',
    marginBottom: '60px',
    opacity: 0.65,
  };

  const logoStyle = {
    fontSize: '20px',
    fontWeight: 700,
    color: theme.colors.navy,
    letterSpacing: '-0.5px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  };

  const reviewGridStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
    gap: '24px',
    width: '100%',
    maxWidth: '900px',
    marginBottom: '80px',
  };

  const reviewCardStyle = {
    backgroundColor: theme.colors.white,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: '10px',
    padding: '24px 20px',
    textAlign: 'center',
    boxShadow: theme.colors.shadows.sm,
  };

  const starsStyle = {
    color: '#F59E0B',
    fontSize: '18px',
    marginBottom: '8px',
  };

  const testimonialsContainerStyle = {
    width: '100%',
    maxWidth: '1100px',
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    gap: '30px',
  };

  const testimonialCardStyle = {
    flex: 1,
    backgroundColor: theme.colors.white,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: '12px',
    padding: '40px 30px',
    boxShadow: theme.colors.shadows.md,
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  };

  const quoteIconStyle = {
    position: 'absolute',
    top: '20px',
    right: '30px',
    fontSize: '60px',
    color: '#E2E8F0',
    lineHeight: 1,
    fontFamily: 'serif',
    pointerEvents: 'none',
  };

  const quoteTextStyle = {
    fontSize: '16px',
    lineHeight: 1.6,
    color: theme.colors.textDark,
    marginBottom: '28px',
    position: 'relative',
    zIndex: 2,
    fontStyle: 'italic',
  };

  const authorStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  };

  const avatarStyle = {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    backgroundColor: theme.colors.tealLight,
    color: theme.colors.teal,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '16px',
  };

  const authorInfoStyle = {
    textAlign: 'left',
  };

  return (
    <section id="trust" style={sectionStyle}>
      <div style={titleStyle}>Trusted by Independent Hotels in 85+ Countries</div>
      
      {/* Hotel Partners Logos Mockup */}
      <div style={logoStripStyle}>
        <div style={logoStyle}>🏔️ Alpine Lodge</div>
        <div style={logoStyle}>🌊 Ocean Crest</div>
        <div style={logoStyle}>🌸 Sakura Boutique</div>
        <div style={logoStyle}>🏜️ Sunset Oasis</div>
        <div style={logoStyle}>🌲 Redwood Cabins</div>
      </div>

      {/* Review Channels */}
      <div style={reviewGridStyle}>
        <div style={reviewCardStyle}>
          <div style={starsStyle}>★★★★★</div>
          <div style={{ fontWeight: 800, fontSize: '18px', color: theme.colors.navy, marginBottom: '4px' }}>4.9 / 5.0</div>
          <div style={{ fontSize: '13px', color: theme.colors.textMuted }}>Capterra Reviews (820+)</div>
        </div>
        <div style={reviewCardStyle}>
          <div style={starsStyle}>★★★★★</div>
          <div style={{ fontWeight: 800, fontSize: '18px', color: theme.colors.navy, marginBottom: '4px' }}>4.8 / 5.0</div>
          <div style={{ fontSize: '13px', color: theme.colors.textMuted }}>HotelTechReport (1,450+)</div>
        </div>
        <div style={reviewCardStyle}>
          <div style={starsStyle}>★★★★★</div>
          <div style={{ fontWeight: 800, fontSize: '18px', color: theme.colors.navy, marginBottom: '4px' }}>4.8 / 5.0</div>
          <div style={{ fontSize: '13px', color: theme.colors.textMuted }}>TripAdvisor Partners</div>
        </div>
      </div>

      {/* Testimonials */}
      <div style={testimonialsContainerStyle}>
        
        {/* Testimonial 1 */}
        <div style={testimonialCardStyle}>
          <div style={quoteIconStyle}>“</div>
          <p style={quoteTextStyle}>
            "We shifted to LuxeSync from Lodgify & spreadsheets. Their direct booking engine alone saved us 
            over $14,000 in OTA commissions in just 6 months. Being able to offer direct booking discounts 
            makes both us and the guests happy."
          </p>
          <div style={authorStyle}>
            <div style={avatarStyle}>JV</div>
            <div style={authorInfoStyle}>
              <div style={{ fontWeight: 700, fontSize: '15px', color: theme.colors.navy }}>Julianne Vance</div>
              <div style={{ fontSize: '13px', color: theme.colors.textMuted }}>Owner, Alpine Valley Lodge (48 Rooms)</div>
            </div>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div style={testimonialCardStyle}>
          <div style={quoteIconStyle}>“</div>
          <p style={quoteTextStyle}>
            "Before LuxeSync, double-bookings were my absolute nightmare. Since integrating their Channel Sync, 
            we have had zero double-bookings in a full year. The automated check-in codes save my staff 3 hours 
            every single day."
          </p>
          <div style={authorStyle}>
            <div style={avatarStyle}>MT</div>
            <div style={authorInfoStyle}>
              <div style={{ fontWeight: 700, fontSize: '15px', color: theme.colors.navy }}>Marcus Thorne</div>
              <div style={{ fontSize: '13px', color: theme.colors.textMuted }}>Manager, Ocean Crest Inn (24 Rooms)</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
