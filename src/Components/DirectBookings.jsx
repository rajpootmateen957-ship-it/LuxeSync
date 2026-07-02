import React, { useState, useEffect } from 'react';
import { theme } from './theme';

export default function DirectBookings() {
  const [nights, setNights] = useState(3);
  const [roomType, setRoomType] = useState('deluxe'); // 'deluxe', 'standard', 'penthouse'
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const roomRates = {
    standard: { name: 'Standard Room', otaRate: 120, directRate: 110 },
    deluxe: { name: 'Deluxe Suite', otaRate: 160, directRate: 145 },
    penthouse: { name: 'Ocean Penthouse', otaRate: 300, directRate: 270 },
  };

  const currentRate = roomRates[roomType];
  const otaTotal = currentRate.otaRate * nights;
  const otaCommission = otaTotal * 0.18; // 18% OTA commission average
  const otaNetRevenue = otaTotal - otaCommission;

  const directTotal = currentRate.directRate * nights;
  const directCommission = 0; // 0% commission
  const directNetRevenue = directTotal; // 100% of guest payment

  const hotelProfitDifference = directNetRevenue - otaNetRevenue;
  const guestSavings = otaTotal - directTotal;

  // Inline styling
  const sectionStyle = {
    padding: '100px 5%',
    backgroundColor: theme.colors.bgLight,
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

  const widgetColumnStyle = {
    flex: 1.1,
    backgroundColor: theme.colors.white,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: '12px',
    padding: '30px',
    boxShadow: theme.shadows.lg,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxSizing: 'border-box',
  };

  const statsColumnStyle = {
    flex: 1,
    backgroundColor: theme.colors.navy,
    color: theme.colors.white,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: '12px',
    padding: '35px 30px',
    boxShadow: theme.shadows.xl,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxSizing: 'border-box',
  };

  const inputGroupStyle = {
    marginBottom: '20px',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: theme.colors.navy,
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  const selectStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '6px',
    border: `1px solid ${theme.colors.border}`,
    fontSize: '15px',
    fontFamily: theme.fonts.inter,
    color: theme.colors.textDark,
    outline: 'none',
    backgroundColor: '#FFF',
  };

  const resultCardStyle = {
    border: `2px dashed ${theme.colors.teal}`,
    borderRadius: '8px',
    padding: '20px',
    backgroundColor: theme.colors.tealLight,
    marginTop: '24px',
  };

  return (
    <section id="direct-bookings" style={sectionStyle}>
      <h2 style={titleStyle}>Own Your Guests & Stop Paying Commissions.</h2>
      <p style={subtitleStyle}>
        Unlike third-party OTAs that charge up to 20% on every stay, LuxeSync equips you with a 
        branded, commission-free booking engine that converts visitors into direct hotel guests.
      </p>

      <div style={containerStyle}>
        
        {/* Left Side: Mock Booking Engine Widget */}
        <div style={widgetColumnStyle}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <span style={{ fontSize: '24px' }}>🛒</span>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: theme.colors.navy, margin: 0 }}>
                Direct Booking Engine Mockup
              </h3>
            </div>
            
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Select Room Type</label>
              <select 
                value={roomType} 
                onChange={(e) => setRoomType(e.target.value)} 
                style={selectStyle}
              >
                <option value="standard">Standard Queen Room (OTA: $120/nt | Direct: $110/nt)</option>
                <option value="deluxe">Deluxe King Suite (OTA: $160/nt | Direct: $145/nt)</option>
                <option value="penthouse">Oceanfront Penthouse (OTA: $300/nt | Direct: $270/nt)</option>
              </select>
            </div>

            <div style={inputGroupStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={labelStyle}>Length of Stay</label>
                <span style={{ fontSize: '14px', fontWeight: 600, color: theme.colors.teal }}>{nights} Nights</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="14" 
                value={nights} 
                onChange={(e) => setNights(parseInt(e.target.value, 10))}
                style={{
                  width: '100%',
                  accentColor: theme.colors.teal,
                  height: '6px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '11px', color: theme.colors.textMuted, fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Check-In</div>
                <div style={{ border: `1px solid ${theme.colors.border}`, padding: '10px 12px', borderRadius: '6px', fontSize: '13px', color: theme.colors.textDark, fontWeight: 500 }}>Jul 2, 2026</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '11px', color: theme.colors.textMuted, fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Check-Out</div>
                <div style={{ border: `1px solid ${theme.colors.border}`, padding: '10px 12px', borderRadius: '6px', fontSize: '13px', color: theme.colors.textDark, fontWeight: 500 }}>Jul {2 + nights}, 2026</div>
              </div>
            </div>
          </div>

          <div style={resultCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '14px', fontWeight: 600, color: theme.colors.navy }}>Guest Price (Direct Discount):</span>
              <span style={{ fontSize: '20px', fontWeight: 800, color: theme.colors.teal }}>${directTotal}</span>
            </div>
            <div style={{ fontSize: '12px', color: '#047857', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 500 }}>
              <span>✓ You save the guest:</span>
              <strong style={{ textDecoration: 'underline' }}>${guestSavings}</strong>
              <span>vs Booking.com rates!</span>
            </div>
            
            <button 
              style={{
                width: '100%',
                backgroundColor: theme.colors.teal,
                color: theme.colors.white,
                border: 'none',
                borderRadius: '6px',
                padding: '14px',
                fontSize: '14px',
                fontWeight: 600,
                marginTop: '16px',
                cursor: 'pointer',
                boxShadow: theme.shadows.sm,
              }}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('lead-form').scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Confirm Reservation Mockup
            </button>
          </div>
        </div>

        {/* Right Side: Commission Math Calculator */}
        <div style={statsColumnStyle}>
          <div>
            <h3 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>
              Revenue Comparison
            </h3>
            <p style={{ fontSize: '13px', color: '#CBD5E1', margin: '0 0 32px 0', lineHeight: 1.5 }}>
              Compare how direct bookings compare to standard Online Travel Agencies (OTAs). Even with a 10% guest discount, you pocket more money.
            </p>

            {/* OTA Row */}
            <div style={{ paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#94A3B8' }}>OTA Booking (e.g. Booking.com)</span>
                <span style={{ fontSize: '16px', fontWeight: 700 }}>${otaTotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#FEB2B2' }}>
                <span>OTA Commission Fee (18%)</span>
                <span>-${otaCommission.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 600, marginTop: '8px', color: '#E2E8F0' }}>
                <span>Net Revenue to Hotel</span>
                <span>${otaNetRevenue.toFixed(2)}</span>
              </div>
            </div>

            {/* Direct Row */}
            <div style={{ paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: theme.colors.teal }}>Direct Booking Engine</span>
                <span style={{ fontSize: '16px', fontWeight: 700, color: theme.colors.teal }}>${directTotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#A7F3D0' }}>
                <span>LuxeSync Commission (0%)</span>
                <span>$0.00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 700, marginTop: '8px', color: theme.colors.teal }}>
                <span>Net Revenue to Hotel</span>
                <span>${directNetRevenue.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '8px', padding: '20px', borderLeft: `4px solid ${theme.colors.coral}` }}>
            <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: '#CBD5E1', marginBottom: '4px', fontWeight: 600 }}>Your Extra Net Earnings:</div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: theme.colors.coral }}>
              +${hotelProfitDifference.toFixed(2)}
            </div>
            <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px', lineHeight: 1.4 }}>
              By moving this {nights}-night stay from Booking.com to LuxeSync, you earn more profit while giving the guest a discount.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
 