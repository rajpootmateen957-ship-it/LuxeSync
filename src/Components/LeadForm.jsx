import React, { useState, useEffect } from 'react';
import { theme } from './theme';

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    propertyType: '',
    roomCount: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.propertyType && formData.roomCount) {
      setIsSubmitted(true);
    }
  };

  // Inline styling
  const sectionStyle = {
    padding: '100px 5%',
    backgroundColor: theme.colors.white,
    fontFamily: theme.fonts.inter,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxSizing: 'border-box',
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    gap: '60px',
    width: '100%',
    maxWidth: '1100px',
    alignItems: 'center',
  };

  const leftColumnStyle = {
    flex: 1,
    textAlign: 'left',
  };

  const rightColumnStyle = {
    flex: 1,
    width: '100%',
  };

  const titleStyle = {
    fontSize: isMobile ? '32px' : '48px',
    fontWeight: 800,
    color: theme.colors.navy,
    marginBottom: '20px',
    lineHeight: 1.15,
    letterSpacing: '-1px',
  };

  const descStyle = {
    fontSize: '17px',
    color: theme.colors.textMuted,
    lineHeight: 1.6,
    marginBottom: '36px',
  };

  const bulletListStyle = {
    listStyleType: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  };

  const bulletItemStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    fontSize: '15px',
    color: theme.colors.textDark,
    lineHeight: 1.4,
  };

  const bulletIconStyle = {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: theme.colors.tealLight,
    color: theme.colors.teal,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    flexShrink: 0,
    fontSize: '12px',
  };

  const formCardStyle = {
    backgroundColor: theme.colors.bgLight,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: '16px',
    padding: isMobile ? '30px 20px' : '40px',
    boxShadow: theme.shadows.xl,
    boxSizing: 'border-box',
  };

  const inputGroupStyle = {
    marginBottom: '20px',
    textAlign: 'left',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: theme.colors.navy,
    marginBottom: '8px',
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: '6px',
    border: `1px solid ${theme.colors.border}`,
    fontSize: '15px',
    fontFamily: theme.fonts.inter,
    color: theme.colors.textDark,
    outline: 'none',
    boxSizing: 'border-box',
    backgroundColor: '#FFF',
  };

  const selectStyle = {
    ...inputStyle,
    cursor: 'pointer',
  };

  const submitButtonStyle = {
    width: '100%',
    backgroundColor: theme.colors.coral,
    color: theme.colors.white,
    border: 'none',
    borderRadius: '6px',
    padding: '16px',
    fontSize: '16px',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: theme.shadows.md,
    transition: theme.transitions.all,
    marginTop: '10px',
    fontFamily: theme.fonts.inter,
  };

  const successCardStyle = {
    backgroundColor: theme.colors.tealLight,
    border: `2px solid ${theme.colors.teal}`,
    borderRadius: '16px',
    padding: '40px',
    textAlign: 'center',
    boxShadow: theme.shadows.xl,
  };

  return (
    <section id="lead-form" style={sectionStyle}>
      <div style={containerStyle}>
        
        {/* Left Side: Copy and Benefits */}
        <div style={leftColumnStyle}>
          <h2 style={titleStyle}>Run Your Hotel from Anywhere.</h2>
          <p style={descStyle}>
            Join thousands of independent properties that run on LuxeSync. Sign up today and experience 
            the difference of 100% automated hospitality operations.
          </p>

          <ul style={bulletListStyle}>
            <li style={bulletItemStyle}>
              <span style={bulletIconStyle}>✓</span>
              <div>
                <strong>14-day fully featured free trial</strong>
                <div style={{ fontSize: '13px', color: theme.colors.textMuted, marginTop: '2px' }}>
                  No credit card required. Experience all features (PMS, Sync, Booking Engine) with zero risk.
                </div>
              </div>
            </li>
            <li style={bulletItemStyle}>
              <span style={bulletIconStyle}>✓</span>
              <div>
                <strong>Free listing import & onboarding setup</strong>
                <div style={{ fontSize: '13px', color: theme.colors.textMuted, marginTop: '2px' }}>
                  Our team will import your existing Airbnb/Booking.com listings, rates, and historical data for free.
                </div>
              </div>
            </li>
            <li style={bulletItemStyle}>
              <span style={bulletIconStyle}>✓</span>
              <div>
                <strong>24/7 dedicated telephone & email support</strong>
                <div style={{ fontSize: '13px', color: theme.colors.textMuted, marginTop: '2px' }}>
                  We are here for you whenever a booking issue arises. Speak to a real hospitality tech specialist.
                </div>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Side: Lead capture Form or Success Card */}
        <div style={rightColumnStyle}>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} style={formCardStyle}>
              <h3 style={{ fontSize: '22px', fontWeight: 800, color: theme.colors.navy, marginTop: 0, marginBottom: '8px', textAlign: 'left' }}>
                Start your 14-day free trial
              </h3>
              <p style={{ fontSize: '14px', color: theme.colors.textMuted, marginTop: 0, marginBottom: '24px', textAlign: 'left' }}>
                No credit card required. Instant account activation.
              </p>

              <div style={inputGroupStyle}>
                <label style={labelStyle}>Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  placeholder="John Doe" 
                  required 
                  style={inputStyle}
                />
              </div>

              <div style={inputGroupStyle}>
                <label style={labelStyle}>Business Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  placeholder="john@myhotel.com" 
                  required 
                  style={inputStyle}
                />
              </div>

              <div style={inputGroupStyle}>
                <label style={labelStyle}>Property Type</label>
                <select 
                  name="propertyType" 
                  value={formData.propertyType} 
                  onChange={handleChange} 
                  required 
                  style={selectStyle}
                >
                  <option value="" disabled>Select your property type</option>
                  <option value="hotel">Boutique Hotel / Hotel</option>
                  <option value="guesthouse">Guest House / Bed & Breakfast</option>
                  <option value="vacation">Vacation Rental / Cabin / Villa</option>
                  <option value="hostel">Hostel / Shared Space</option>
                  <option value="other">Other / Multiple Properties</option>
                </select>
              </div>

              <div style={inputGroupStyle}>
                <label style={labelStyle}>Number of Rooms / Keys</label>
                <select 
                  name="roomCount" 
                  value={formData.roomCount} 
                  onChange={handleChange} 
                  required 
                  style={selectStyle}
                >
                  <option value="" disabled>Select size of property</option>
                  <option value="small">1 - 5 rooms</option>
                  <option value="medium">6 - 15 rooms</option>
                  <option value="large">16 - 40 rooms</option>
                  <option value="enterprise">41 - 100 rooms</option>
                  <option value="corporate">100+ rooms</option>
                </select>
              </div>

              <button 
                type="submit" 
                style={submitButtonStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.colors.coralHover;
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = theme.shadows.lg;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = theme.colors.coral;
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = theme.shadows.md;
                }}
              >
                Create My Free Account
              </button>

              <div style={{ fontSize: '11px', color: theme.colors.textMuted, marginTop: '16px', lineHeight: 1.4 }}>
                By clicking start, you agree to our 14-day trial agreement and terms of service. We do not sell your personal data.
              </div>
            </form>
          ) : (
            <div style={successCardStyle}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
              <h3 style={{ fontSize: '24px', fontWeight: 800, color: theme.colors.navy, marginTop: 0, marginBottom: '12px' }}>
                Welcome to LuxeSync, {formData.name.split(' ')[0]}!
              </h3>
              <p style={{ fontSize: '15px', color: theme.colors.textDark, lineHeight: 1.6, marginBottom: '24px' }}>
                We have sent an account activation link to <strong>{formData.email}</strong>.
              </p>
              <div style={{ borderTop: `1px solid ${theme.colors.border}`, paddingTop: '20px', fontSize: '13px', color: theme.colors.textMuted }}>
                <strong>Hospitality Onboarding:</strong> Since you have <strong>{formData.roomCount === 'small' ? '1 - 5' : formData.roomCount === 'medium' ? '6 - 15' : '16+'}</strong> rooms, one of our import specialists will call you within 15 minutes to help setup listing sync.
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
