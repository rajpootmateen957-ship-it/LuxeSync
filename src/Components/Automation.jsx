import React, { useState, useEffect } from 'react';
import { theme } from './theme';

export default function Automation() {
  const [activeStep, setActiveStep] = useState('sms');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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

  const textColumnStyle = {
    flex: 1,
    textAlign: 'left',
  };

  const visualColumnStyle = {
    flex: 0.9,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const titleStyle = {
    fontSize: '36px',
    fontWeight: 800,
    color: theme.colors.navy,
    marginBottom: '20px',
    lineHeight: 1.2,
    letterSpacing: '-0.5px',
  };

  const descStyle = {
    fontSize: '17px',
    color: theme.colors.textMuted,
    lineHeight: 1.6,
    marginBottom: '36px',
  };

  const featureItemStyle = (isActive) => ({
    padding: '20px',
    borderRadius: '8px',
    backgroundColor: isActive ? theme.colors.bgLight : 'transparent',
    borderLeft: isActive ? `4px solid ${theme.colors.teal}` : '4px solid transparent',
    cursor: 'pointer',
    transition: theme.transitions.all,
    marginBottom: '12px',
  });

  const featureTitleStyle = {
    fontSize: '18px',
    fontWeight: 700,
    color: theme.colors.navy,
    marginBottom: '6px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  };

  const featureDescStyle = {
    fontSize: '14px',
    color: theme.colors.textMuted,
    lineHeight: 1.5,
    margin: 0,
  };

  // Phone Mockup Styling
  const phoneFrameStyle = {
    width: '320px',
    height: '620px',
    border: `12px solid ${theme.colors.navy}`,
    borderRadius: '40px',
    backgroundColor: '#FFF',
    boxShadow: theme.colors.shadows.xl,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
  };

  const phoneHeaderStyle = {
    height: '60px',
    backgroundColor: theme.colors.navy,
    color: '#FFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: 600,
    position: 'relative',
  };

  const speakerBar = {
    position: 'absolute',
    top: '6px',
    width: '60px',
    height: '4px',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: '100px',
  };

  const phoneContentStyle = {
    flex: 1,
    backgroundColor: '#E2E8F0',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    fontFamily: theme.fonts.inter,
  };

  const renderPhoneMockup = () => {
    if (activeStep === 'sms') {
      return (
        <div style={phoneContentStyle}>
          <div style={{ textAlign: 'center', fontSize: '11px', color: '#64748B', margin: '10px 0 20px' }}>
            Today 11:30 AM
          </div>
          
          <div style={{
            backgroundColor: '#FFF',
            padding: '12px 16px',
            borderRadius: '12px',
            boxShadow: theme.colors.shadows.sm,
            maxWidth: '85%',
            fontSize: '13px',
            lineHeight: 1.4,
            marginBottom: '16px',
            alignSelf: 'flex-start',
            position: 'relative',
          }}>
            Welcome to Grand Hotel! 🏨 Your check-in code for Room 104 is <strong>#3391</strong>.
            <br /><br />
            Pre-register, sign the digital rental agreement, and view your guest guide book here:
            <br />
            <a href="#guest-portal" style={{ color: theme.colors.teal, wordBreak: 'break-all', fontWeight: 600 }}>
              luxesync.co/g/grand-hotel/3391
            </a>
          </div>

          <div style={{
            backgroundColor: theme.colors.teal,
            color: '#FFF',
            padding: '12px 16px',
            borderRadius: '12px',
            boxShadow: theme.colors.shadows.sm,
            maxWidth: '85%',
            fontSize: '13px',
            lineHeight: 1.4,
            alignSelf: 'flex-end',
          }}>
            Got it, thanks! I just completed the pre-registration form. See you soon!
          </div>
        </div>
      );
    }

    if (activeStep === 'housekeeper') {
      const taskItemStyle = (status) => ({
        backgroundColor: '#FFF',
        borderRadius: '8px',
        padding: '12px',
        marginBottom: '10px',
        boxShadow: theme.colors.shadows.sm,
        borderLeft: `4px solid ${status === 'dirty' ? '#EF4444' : status === 'progress' ? '#F59E0B' : '#10B981'}`,
      });

      return (
        <div style={{ ...phoneContentStyle, backgroundColor: '#F8FAFC' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: theme.colors.navy }}>Housekeeper Tasks</span>
            <span style={{ fontSize: '11px', color: theme.colors.teal, fontWeight: 600 }}>Active Portal</span>
          </div>

          <div style={taskItemStyle('dirty')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600 }}>
              <span style={{ color: theme.colors.navy }}>Room 102 - Check-out</span>
              <span style={{ color: '#EF4444' }}>Dirty</span>
            </div>
            <p style={{ fontSize: '11px', color: theme.colors.textMuted, margin: '4px 0 8px' }}>
              Restock minibar & replace linens. Next guest arrives at 3:00 PM.
            </p>
            <button style={{ backgroundColor: theme.colors.teal, color: '#FFF', border: 'none', borderRadius: '4px', padding: '6px 12px', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
              Start Clean
            </button>
          </div>

          <div style={taskItemStyle('progress')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600 }}>
              <span style={{ color: theme.colors.navy }}>Room 105 - Stayover</span>
              <span style={{ color: '#F59E0B' }}>Cleaning</span>
            </div>
            <p style={{ fontSize: '11px', color: theme.colors.textMuted, margin: '4px 0 8px' }}>
              Trash collection & towel replacement.
            </p>
            <button style={{ backgroundColor: theme.colors.success, color: '#FFF', border: 'none', borderRadius: '4px', padding: '6px 12px', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
              Mark Completed
            </button>
          </div>

          <div style={taskItemStyle('clean')}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600 }}>
              <span style={{ color: theme.colors.navy }}>Room 201 - Deluxe</span>
              <span style={{ color: '#10B981' }}>Inspected</span>
            </div>
            <p style={{ fontSize: '11px', color: theme.colors.textMuted, margin: '4px 0 0' }}>
              Cleaned by John D. Inspected by Admin.
            </p>
          </div>
        </div>
      );
    }

    if (activeStep === 'review') {
      return (
        <div style={{ ...phoneContentStyle, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{
            backgroundColor: '#FFF',
            borderRadius: '16px',
            padding: '24px 20px',
            boxShadow: theme.colors.shadows.lg,
            width: '90%',
            textAlign: 'center',
          }}>
            <span style={{ fontSize: '40px' }}>⭐</span>
            <h4 style={{ fontSize: '16px', fontWeight: 700, color: theme.colors.navy, margin: '12px 0 8px' }}>
              How was your stay?
            </h4>
            <p style={{ fontSize: '12px', color: theme.colors.textMuted, lineHeight: 1.4, margin: '0 0 20px' }}>
              Hi Sarah, we hope you enjoyed your stay at Oceanside Inn. Could you spare 30 seconds to share your feedback?
            </p>
            
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '24px' }}>
              {['★', '★', '★', '★', '★'].map((star, idx) => (
                <span key={idx} style={{ fontSize: '24px', color: '#F59E0B', cursor: 'pointer' }}>{star}</span>
              ))}
            </div>

            <a 
              href="#review-submit"
              onClick={(e) => e.preventDefault()}
              style={{
                display: 'block',
                backgroundColor: theme.colors.teal,
                color: '#FFF',
                textDecoration: 'none',
                padding: '12px',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: 600,
                boxShadow: theme.colors.shadows.sm,
              }}
            >
              Submit on TripAdvisor
            </a>
          </div>
        </div>
      );
    }
  };

  return (
    <section id="automation" style={sectionStyle}>
      <div style={containerStyle}>
        
        {/* Left Column: Information Text & Selectors */}
        <div style={textColumnStyle}>
          <h2 style={titleStyle}>Remove the Chaos with Hotel Automation</h2>
          <p style={descStyle}>
            Automate the repetitive work. LuxeSync handles guest messages, triggers housekeeping tasks, 
            and collects review ratings automatically. Free your staff and focus on hospitality.
          </p>

          <div>
            <div 
              style={featureItemStyle(activeStep === 'sms')}
              onClick={() => setActiveStep('sms')}
            >
              <h3 style={featureTitleStyle}>
                <span>📨</span> Automated Guest Messaging
              </h3>
              <p style={featureDescStyle}>
                Send confirmation texts, pre-arrival keypad codes, check-out reminders, and local recommendations. 
                Trigger messages based on booking triggers.
              </p>
            </div>

            <div 
              style={featureItemStyle(activeStep === 'housekeeper')}
              onClick={() => setActiveStep('housekeeper')}
            >
              <h3 style={featureTitleStyle}>
                <span>🧹</span> Live Housekeeping Dashboards
              </h3>
              <p style={featureDescStyle}>
                Housekeepers automatically receive tasks on their phones as soon as a guest check-out is registered 
                in the PMS. Real-time updates directly on the grid.
              </p>
            </div>

            <div 
              style={featureItemStyle(activeStep === 'review')}
              onClick={() => setActiveStep('review')}
            >
              <h3 style={featureTitleStyle}>
                <span>⭐</span> Direct Review Collection
              </h3>
              <p style={featureDescStyle}>
                Automatically trigger email/SMS surveys one day after check-out. Redirect happy guests to 
                Google Reviews or TripAdvisor to improve hotel search ranking.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Phone Mockup Showcase */}
        <div style={visualColumnStyle}>
          <div style={phoneFrameStyle}>
            <div style={phoneHeaderStyle}>
              <div style={speakerBar}></div>
              <div style={{ marginTop: '16px' }}>
                {activeStep === 'sms' && 'Guest SMS (Pre-Arrival)'}
                {activeStep === 'housekeeper' && 'Housekeeper Mobile'}
                {activeStep === 'review' && 'Feedback Campaign'}
              </div>
            </div>
            {renderPhoneMockup()}
          </div>
        </div>

      </div>
    </section>
  );
}
