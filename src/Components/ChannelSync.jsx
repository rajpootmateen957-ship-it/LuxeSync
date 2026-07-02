import React, { useState, useEffect } from 'react';
import { theme } from './theme';

export default function ChannelSync() {
  const [rate, setRate] = useState(149);
  const [rooms, setRooms] = useState(5);
  const [syncStatus, setSyncStatus] = useState('Idle'); // 'Idle', 'Syncing', 'Synced'
  const [activePulse, setActivePulse] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const triggerSync = (newRate, newRooms) => {
    setSyncStatus('Syncing');
    setActivePulse(true);
    
    // Simulate API delay
    setTimeout(() => {
      setSyncStatus('Synced');
      setActivePulse(false);
      setTimeout(() => {
        setSyncStatus('Idle');
      }, 1500);
    }, 1000);
  };

  const handleRateChange = (e) => {
    const newRate = parseInt(e.target.value, 10);
    setRate(newRate);
    triggerSync(newRate, rooms);
  };

  const handleSimulateBooking = () => {
    if (rooms > 0) {
      const newRooms = rooms - 1;
      setRooms(newRooms);
      triggerSync(rate, newRooms);
    } else {
      setRooms(5);
      triggerSync(rate, 5);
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

  const titleStyle = {
    fontSize: '36px',
    fontWeight: 800,
    color: theme.colors.navy,
    marginBottom: '16px',
    textAlign: 'center',
    letterSpacing: '-0.5px',
  };

  const subtitleStyle = {
    fontSize: '18px',
    color: theme.colors.textMuted,
    maxWidth: '700px',
    lineHeight: 1.6,
    textAlign: 'center',
    marginBottom: '60px',
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    gap: '40px',
    width: '100%',
    maxWidth: '1100px',
    alignItems: 'stretch',
  };

  const panelStyle = {
    flex: 1,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: '12px',
    padding: '30px',
    backgroundColor: theme.colors.bgLight,
    boxShadow: theme.colors.shadows.md,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxSizing: 'border-box',
  };

  const visualStyle = {
    flex: 1.3,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: '12px',
    padding: '30px',
    backgroundColor: theme.colors.navy,
    boxShadow: theme.colors.shadows.xl,
    color: theme.colors.white,
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
    boxSizing: 'border-box',
    overflow: 'hidden',
  };

  const otaNodeStyle = (top, left, isRight = false) => ({
    position: 'absolute',
    top: top,
    left: left,
    transform: 'translate(-50%, -50%)',
    backgroundColor: theme.colors.navyLight,
    border: `1px solid rgba(255, 255, 255, 0.15)`,
    padding: '12px 16px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    boxShadow: theme.colors.shadows.lg,
    zIndex: 5,
    minWidth: '150px',
    transition: theme.transitions.all,
  });

  const centerNodeStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: theme.colors.teal,
    color: theme.colors.white,
    padding: '20px 24px',
    borderRadius: '50%',
    boxShadow: `0 0 30px ${theme.colors.teal}80`,
    zIndex: 10,
    textAlign: 'center',
    fontWeight: 800,
    fontSize: '18px',
    width: '120px',
    height: '120px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: `4px solid ${theme.colors.white}`,
  };

  // Render connector line
  const connectorLineStyle = (angle, delay) => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: isMobile ? '70px' : '150px',
    height: '2px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    transformOrigin: '0 0',
    transform: `rotate(${angle}deg)`,
    zIndex: 1,
  });

  const glowPulseStyle = (angle) => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: theme.colors.coral,
    boxShadow: `0 0 10px ${theme.colors.coral}`,
    transformOrigin: '0 0',
    zIndex: 3,
    animation: activePulse ? 'pulseFlow 1s infinite linear' : 'none',
    display: activePulse ? 'block' : 'none',
    // Rotate pulse motion angle
    transform: `rotate(${angle}deg) translateX(0px)`,
  });

  return (
    <section id="sync" style={sectionStyle}>
      <h2 style={titleStyle}>Zero Double-Bookings. Zero Effort.</h2>
      <p style={subtitleStyle}>
        When a guest books on your site or an OTA, LuxeSync updates your availability across 
        all platforms in under 2 seconds. Say goodbye to manual inventory syncs and double-bookings.
      </p>

      {/* Animation Style Block inside Component to handle pulse flow */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulseFlow {
          0% {
            transform: rotate(var(--angle)) translateX(10px);
            opacity: 1;
          }
          100% {
            transform: rotate(var(--angle)) translateX(140px);
            opacity: 0;
          }
        }
      `}} />

      <div style={containerStyle}>
        
        {/* Left Side: Control Panel */}
        <div style={panelStyle}>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: 700, color: theme.colors.navy, marginTop: 0, marginBottom: '24px' }}>
              PMS Controller Mockup
            </h3>
            
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: theme.colors.textDark }}>
                <span>Standard Room Base Rate:</span>
                <span style={{ color: theme.colors.teal, fontSize: '16px' }}>${rate}/night</span>
              </div>
              <input 
                type="range" 
                min="99" 
                max="299" 
                value={rate} 
                onChange={handleRateChange}
                style={{
                  width: '100%',
                  accentColor: theme.colors.teal,
                  height: '6px',
                  borderRadius: '3px',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: theme.colors.textMuted, marginTop: '4px' }}>
                <span>Min: $99</span>
                <span>Max: $299</span>
              </div>
            </div>

            <div style={{ padding: '16px', backgroundColor: theme.colors.white, borderRadius: '8px', border: `1px solid ${theme.colors.border}`, marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: theme.colors.navy }}>Rooms Available:</div>
                  <div style={{ fontSize: '12px', color: theme.colors.textMuted }}>For July 2 - 8</div>
                </div>
                <div style={{ fontSize: '28px', fontWeight: 800, color: theme.colors.navy }}>
                  {rooms}
                </div>
              </div>
            </div>
          </div>

          <div>
            <button 
              onClick={handleSimulateBooking}
              style={{
                width: '100%',
                backgroundColor: theme.colors.navy,
                color: theme.colors.white,
                border: 'none',
                borderRadius: '6px',
                padding: '16px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: theme.colors.shadows.sm,
                transition: theme.transitions.all,
                marginBottom: '12px',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme.colors.navyLight}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = theme.colors.navy}
            >
              📥 Receive Booking Simulation
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: theme.colors.textMuted, justifyContent: 'center' }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: syncStatus === 'Syncing' ? theme.colors.warning : syncStatus === 'Synced' ? theme.colors.success : '#94A3B8',
                animation: syncStatus === 'Syncing' ? 'pulse 1s infinite alternate' : 'none'
              }}></div>
              <span>
                {syncStatus === 'Syncing' && 'Syncing rates & inventory...'}
                {syncStatus === 'Synced' && '🎉 All channels updated in 1.4s!'}
                {syncStatus === 'Idle' && 'Channel Manager Idle (Listening)'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Network Graphic */}
        <div style={visualStyle}>
          {/* Centered LuxeSync Node */}
          <div style={centerNodeStyle}>
            <span style={{ fontSize: '12px', fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase', opacity: 0.9 }}>PMS</span>
            <span style={{ fontSize: '18px', fontWeight: 800 }}>LuxeSync</span>
            <span style={{ fontSize: '10px', marginTop: '4px', opacity: 0.8 }}>Rooms: {rooms}</span>
          </div>

          {/* Node 1: Airbnb */}
          <div style={otaNodeStyle(isMobile ? '12%' : '15%', isMobile ? '30%' : '20%')}>
            <span style={{ fontSize: '20px' }}>🏕️</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '13px' }}>Airbnb</div>
              <div style={{ fontSize: '11px', color: '#CBD5E1' }}>Rate: ${rate}</div>
              <div style={{ fontSize: '10px', color: theme.colors.teal, fontWeight: 600 }}>Avail: {rooms}</div>
            </div>
          </div>

          {/* Node 2: Booking.com */}
          <div style={otaNodeStyle(isMobile ? '12%' : '15%', isMobile ? '70%' : '80%')}>
            <span style={{ fontSize: '20px' }}>🏨</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '13px' }}>Booking.com</div>
              <div style={{ fontSize: '11px', color: '#CBD5E1' }}>Rate: ${rate}</div>
              <div style={{ fontSize: '10px', color: theme.colors.teal, fontWeight: 600 }}>Avail: {rooms}</div>
            </div>
          </div>

          {/* Node 3: Expedia */}
          <div style={otaNodeStyle(isMobile ? '88%' : '85%', isMobile ? '30%' : '20%')}>
            <span style={{ fontSize: '20px' }}>🛫</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '13px' }}>Expedia</div>
              <div style={{ fontSize: '11px', color: '#CBD5E1' }}>Rate: ${rate}</div>
              <div style={{ fontSize: '10px', color: theme.colors.teal, fontWeight: 600 }}>Avail: {rooms}</div>
            </div>
          </div>

          {/* Node 4: VRBO */}
          <div style={otaNodeStyle(isMobile ? '88%' : '85%', isMobile ? '70%' : '80%')}>
            <span style={{ fontSize: '20px' }}>🏡</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '13px' }}>VRBO</div>
              <div style={{ fontSize: '11px', color: '#CBD5E1' }}>Rate: ${rate}</div>
              <div style={{ fontSize: '10px', color: theme.colors.teal, fontWeight: 600 }}>Avail: {rooms}</div>
            </div>
          </div>

          {/* Connectors and Pulses */}
          {/* Top-Left: Airbnb (Angle: ~210deg) */}
          <div style={connectorLineStyle(215)} />
          <div style={{...glowPulseStyle(215), '--angle': '215deg'}} />

          {/* Top-Right: Booking.com (Angle: ~325deg) */}
          <div style={connectorLineStyle(-35)} />
          <div style={{...glowPulseStyle(-35), '--angle': '-35deg'}} />

          {/* Bottom-Left: Expedia (Angle: ~145deg) */}
          <div style={connectorLineStyle(145)} />
          <div style={{...glowPulseStyle(145), '--angle': '145deg'}} />

          {/* Bottom-Right: VRBO (Angle: ~35deg) */}
          <div style={connectorLineStyle(35)} />
          <div style={{...glowPulseStyle(35), '--angle': '35deg'}} />
        </div>

      </div>
    </section>
  );
}
