import React, { useState, useEffect } from 'react';
import { theme } from './theme';

export default function Hero() {
  const [activeTab, setActiveTab] = useState('calendar');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleCTAClick = (e) => {
    e.preventDefault();
    const element = document.getElementById('lead-form');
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

  // Inline CSS Styles
  const heroSectionStyle = {
    padding: isMobile ? '120px 20px 60px' : '160px 5% 100px',
    backgroundColor: theme.colors.white,
    fontFamily: theme.fonts.inter,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    boxSizing: 'border-box',
    overflow: 'hidden',
  };

  const badgeStyle = {
    backgroundColor: theme.colors.tealLight,
    color: theme.colors.teal,
    fontWeight: 600,
    fontSize: '14px',
    padding: '8px 16px',
    borderRadius: '100px',
    marginBottom: '20px',
    display: 'inline-block',
  };

  const titleStyle = {
    fontSize: isMobile ? '36px' : '56px',
    fontWeight: 800,
    color: theme.colors.navy,
    maxWidth: '800px',
    lineHeight: 1.15,
    margin: '0 0 20px',
    letterSpacing: '-1px',
  };

  const subtitleStyle = {
    fontSize: isMobile ? '16px' : '20px',
    color: theme.colors.textMuted,
    maxWidth: '680px',
    lineHeight: 1.6,
    margin: '0 0 40px',
  };

  const buttonContainerStyle = {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    gap: '16px',
    width: isMobile ? '100%' : 'auto',
    marginBottom: '60px',
  };

  const primaryBtnStyle = {
    backgroundColor: theme.colors.coral,
    color: theme.colors.white,
    border: 'none',
    borderRadius: '6px',
    padding: '16px 36px',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: theme.colors.shadows.md,
    transition: theme.transitions.all,
    fontFamily: theme.fonts.inter,
  };

  const secondaryBtnStyle = {
    backgroundColor: theme.colors.white,
    color: theme.colors.navy,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: '6px',
    padding: '16px 36px',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: theme.transitions.all,
    fontFamily: theme.fonts.inter,
  };

  // Mockup Dashboard Styles
  const mockupContainerStyle = {
    width: '100%',
    maxWidth: '1080px',
    backgroundColor: theme.colors.white,
    borderRadius: '12px',
    boxShadow: theme.colors.shadows.xl,
    border: `1px solid ${theme.colors.border}`,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  };

  const mockupHeaderStyle = {
    backgroundColor: theme.colors.bgLight,
    borderBottom: `1px solid ${theme.colors.border}`,
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: isMobile ? 'column' : 'row',
    gap: '16px',
  };

  const windowControlsStyle = {
    display: 'flex',
    gap: '6px',
    alignSelf: isMobile ? 'flex-start' : 'center',
  };

  const dotStyle = (color) => ({
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: color,
  });

  const tabContainerStyle = {
    display: 'flex',
    backgroundColor: '#EDF2F7',
    padding: '4px',
    borderRadius: '8px',
    width: isMobile ? '100%' : 'auto',
    overflowX: 'auto',
  };

  const tabButtonStyle = (isActive) => ({
    padding: '8px 16px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    backgroundColor: isActive ? theme.colors.white : 'transparent',
    color: isActive ? theme.colors.navy : theme.colors.textMuted,
    boxShadow: isActive ? theme.colors.shadows.sm : 'none',
    transition: theme.transitions.all,
    whiteSpace: 'nowrap',
    fontFamily: theme.fonts.inter,
  });

  const mockupBodyStyle = {
    minHeight: '380px',
    padding: '24px',
    textAlign: 'left',
    backgroundColor: theme.colors.white,
    overflowX: 'auto',
  };

  // Render Functions for Tabs
  const renderCalendarView = () => {
    const gridStyle = {
      display: 'grid',
      gridTemplateColumns: '150px repeat(6, 1fr)',
      border: `1px solid ${theme.colors.border}`,
      borderRadius: '8px',
      overflow: 'hidden',
      fontSize: '13px',
      minWidth: '700px',
    };

    const headerCellStyle = {
      backgroundColor: theme.colors.bgLight,
      padding: '12px',
      fontWeight: 600,
      color: theme.colors.navy,
      borderBottom: `1px solid ${theme.colors.border}`,
      borderRight: `1px solid ${theme.colors.border}`,
      textAlign: 'center',
    };

    const cellStyle = {
      padding: '16px 12px',
      borderBottom: `1px solid ${theme.colors.border}`,
      borderRight: `1px solid ${theme.colors.border}`,
      position: 'relative',
      minHeight: '50px',
      backgroundColor: '#FFF',
    };

    const bookingBar = (text, bg, color, start, span) => ({
      position: 'absolute',
      left: '4px',
      right: '4px',
      top: '8px',
      bottom: '8px',
      backgroundColor: bg,
      color: color,
      borderRadius: '4px',
      padding: '6px 10px',
      fontWeight: 500,
      fontSize: '11px',
      zIndex: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: theme.colors.shadows.sm,
      gridColumn: `${start} / span ${span}`,
    });

    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ fontWeight: 600, color: theme.colors.navy, fontSize: '16px' }}>Reservations Calendar</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: theme.colors.textMuted }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3182CE' }}></span> Booking.com
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: theme.colors.textMuted }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#DD6B20' }}></span> Airbnb
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: theme.colors.textMuted }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: theme.colors.teal }}></span> Direct Booking
            </span>
          </div>
        </div>

        <div style={gridStyle}>
          {/* Header Row */}
          <div style={{ ...headerCellStyle, textAlign: 'left' }}>Rooms</div>
          <div style={headerCellStyle}>Mon, Jul 2</div>
          <div style={headerCellStyle}>Tue, Jul 3</div>
          <div style={headerCellStyle}>Wed, Jul 4</div>
          <div style={headerCellStyle}>Thu, Jul 5</div>
          <div style={headerCellStyle}>Fri, Jul 6</div>
          <div style={headerCellStyle}>Sat, Jul 7</div>

          {/* Row 1 */}
          <div style={{ ...cellStyle, fontWeight: 600, color: theme.colors.navy }}>101 Deluxe Suite</div>
          <div style={{ ...cellStyle, gridColumn: '2 / span 3', padding: 0 }}>
            <div style={bookingBar('Sarah Miller (Booking.com)', '#EBF8FF', '#2B6CB0', 1, 3)}>
              <span>Sarah Miller</span>
              <span style={{ fontSize: '9px', backgroundColor: '#3182CE', color: '#FFF', padding: '2px 4px', borderRadius: '3px' }}>$145/nt</span>
            </div>
          </div>
          <div style={{ ...cellStyle, gridColumn: '5' }}></div>
          <div style={{ ...cellStyle, gridColumn: '6 / span 2', padding: 0 }}>
            <div style={bookingBar('Emma Watson (Direct)', theme.colors.tealLight, theme.colors.teal, 1, 2)}>
              <span>Emma Watson</span>
              <span style={{ fontSize: '9px', backgroundColor: theme.colors.teal, color: '#FFF', padding: '2px 4px', borderRadius: '3px' }}>$135/nt</span>
            </div>
          </div>

          {/* Row 2 */}
          <div style={{ ...cellStyle, fontWeight: 600, color: theme.colors.navy }}>102 Standard King</div>
          <div style={cellStyle}></div>
          <div style={{ ...cellStyle, gridColumn: '3 / span 2', padding: 0 }}>
            <div style={bookingBar('David Clark (Airbnb)', '#FEEBC8', '#C05621', 1, 2)}>
              <span>David Clark</span>
              <span style={{ fontSize: '9px', backgroundColor: '#DD6B20', color: '#FFF', padding: '2px 4px', borderRadius: '3px' }}>$119/nt</span>
            </div>
          </div>
          <div style={cellStyle}></div>
          <div style={cellStyle}></div>
          <div style={cellStyle}></div>

          {/* Row 3 */}
          <div style={{ ...cellStyle, fontWeight: 600, color: theme.colors.navy }}>201 Ocean View</div>
          <div style={{ ...cellStyle, gridColumn: '2 / span 5', padding: 0 }}>
            <div style={bookingBar('Marcus Aurelius (Direct)', theme.colors.tealLight, theme.colors.teal, 1, 5)}>
              <span>Marcus Aurelius</span>
              <span style={{ fontSize: '9px', backgroundColor: theme.colors.teal, color: '#FFF', padding: '2px 4px', borderRadius: '3px' }}>$210/nt</span>
            </div>
          </div>
          <div style={cellStyle}></div>
        </div>
      </div>
    );
  };

  const renderChannelSync = () => {
    const tableStyle = {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '14px',
      minWidth: '600px',
    };

    const thStyle = {
      backgroundColor: theme.colors.bgLight,
      color: theme.colors.navy,
      fontWeight: 600,
      padding: '12px 16px',
      textAlign: 'left',
      borderBottom: `2px solid ${theme.colors.border}`,
    };

    const tdStyle = {
      padding: '16px',
      borderBottom: `1px solid ${theme.colors.border}`,
      color: theme.colors.textDark,
    };

    const badgeSuccessStyle = {
      backgroundColor: '#DEF7EC',
      color: '#03543F',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: 500,
    };

    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ fontWeight: 600, color: theme.colors.navy, fontSize: '16px' }}>Channel Sync Status</div>
          <div style={{ fontSize: '12px', color: theme.colors.success, fontWeight: 600 }}>● All channels fully synced (2s ago)</div>
        </div>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>OTA Channel</th>
              <th style={thStyle}>Room Availability</th>
              <th style={thStyle}>Base Rate</th>
              <th style={thStyle}>Connection Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ ...tdStyle, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '18px' }}>🏕️</span> Airbnb
              </td>
              <td style={tdStyle}>2 Rooms Left</td>
              <td style={tdStyle}>$149.00</td>
              <td style={tdStyle}><span style={badgeSuccessStyle}>Active & Synced</span></td>
            </tr>
            <tr>
              <td style={{ ...tdStyle, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '18px' }}>🏨</span> Booking.com
              </td>
              <td style={tdStyle}>2 Rooms Left</td>
              <td style={tdStyle}>$149.00</td>
              <td style={tdStyle}><span style={badgeSuccessStyle}>Active & Synced</span></td>
            </tr>
            <tr>
              <td style={{ ...tdStyle, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '18px' }}>🛫</span> Expedia
              </td>
              <td style={tdStyle}>2 Rooms Left</td>
              <td style={tdStyle}>$159.00 (Synced markup)</td>
              <td style={tdStyle}><span style={badgeSuccessStyle}>Active & Synced</span></td>
            </tr>
            <tr>
              <td style={{ ...tdStyle, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '18px' }}>🌐</span> Direct Booking Website
              </td>
              <td style={tdStyle}>2 Rooms Left</td>
              <td style={{ ...tdStyle, color: theme.colors.teal, fontWeight: 600 }}>$135.00 (Best Rate)</td>
              <td style={tdStyle}><span style={{ ...badgeSuccessStyle, backgroundColor: theme.colors.tealLight, color: theme.colors.teal }}>Live PMS Engine</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  const renderGuestPortal = () => {
    return (
      <div style={{ display: 'flex', gap: '20px', minHeight: '300px' }}>
        <div style={{ width: '220px', borderRight: `1px solid ${theme.colors.border}`, paddingRight: '16px' }}>
          <div style={{ fontWeight: 600, color: theme.colors.navy, fontSize: '14px', marginBottom: '12px' }}>Guests Inbox</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: theme.colors.bgLight, borderLeft: `3px solid ${theme.colors.teal}` }}>
              <div style={{ fontWeight: 600, fontSize: '13px', color: theme.colors.navy }}>Emma Watson</div>
              <div style={{ fontSize: '11px', color: theme.colors.textMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Thanks! Check-in instructions received.</div>
            </div>
            <div style={{ padding: '10px', borderRadius: '6px' }}>
              <div style={{ fontWeight: 600, fontSize: '13px', color: theme.colors.navy }}>Sarah Miller</div>
              <div style={{ fontSize: '11px', color: theme.colors.textMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Is early check-in available at 1 PM?</div>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ paddingBottom: '12px', borderBottom: `1px solid ${theme.colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontWeight: 600, color: theme.colors.navy }}>Emma Watson</span>
              <span style={{ fontSize: '12px', color: theme.colors.textMuted, marginLeft: '8px' }}>(Room 101)</span>
            </div>
            <span style={{ fontSize: '11px', backgroundColor: '#E2E8F0', padding: '2px 6px', borderRadius: '100px', fontWeight: 500 }}>Auto-messaging Active</span>
          </div>
          <div style={{ flex: 1, padding: '12px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ alignSelf: 'flex-start', backgroundColor: '#EDF2F7', padding: '10px 14px', borderRadius: '8px', maxWidth: '80%', fontSize: '13px' }}>
              Hello! Just checking, what time can I expect the check-in instructions?
            </div>
            <div style={{ alignSelf: 'flex-end', backgroundColor: theme.colors.teal, color: theme.colors.white, padding: '10px 14px', borderRadius: '8px', maxWidth: '80%', fontSize: '13px' }}>
              <div style={{ fontSize: '11px', opacity: 0.8, marginBottom: '2px', fontWeight: 600 }}>⚡ Automated Trigger: 2 days before arrival</div>
              Welcome Emma! Your check-in code for Room 101 is <strong>#9920</strong>. Keypad access is enabled from 3:00 PM. Have a safe trip!
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', borderTop: `1px solid ${theme.colors.border}`, paddingTop: '12px' }}>
            <input type="text" placeholder="Type a message..." style={{ flex: 1, border: `1px solid ${theme.colors.border}`, borderRadius: '4px', padding: '8px 12px', outline: 'none', fontSize: '13px' }} />
            <button style={{ backgroundColor: theme.colors.teal, color: '#FFF', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>Send</button>
          </div>
        </div>
      </div>
    );
  };

  const renderHousekeeping = () => {
    const cardGridStyle = {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
      gap: '16px',
    };

    const cardStyle = {
      border: `1px solid ${theme.colors.border}`,
      borderRadius: '8px',
      padding: '16px',
      backgroundColor: '#FFF',
    };

    const statusBadge = (status) => {
      let bg = '#E2E8F0';
      let color = '#4A5568';
      if (status === 'Clean') { bg = '#DEF7EC'; color = '#03543F'; }
      if (status === 'Dirty') { bg = '#FDE8E8'; color = '#9B1C1C'; }
      if (status === 'Cleaning') { bg = '#FEF08A'; color = '#713F12'; }

      return (
        <span style={{ fontSize: '11px', fontWeight: 600, backgroundColor: bg, color: color, padding: '4px 8px', borderRadius: '4px' }}>
          {status}
        </span>
      );
    };

    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ fontWeight: 600, color: theme.colors.navy, fontSize: '16px' }}>Housekeeping & Maintenance</div>
          <button style={{ backgroundColor: theme.colors.tealLight, color: theme.colors.teal, border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>+ Assign Task</button>
        </div>
        <div style={cardGridStyle}>
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <div style={{ fontWeight: 600, color: theme.colors.navy, fontSize: '14px' }}>Room 101</div>
                <div style={{ fontSize: '12px', color: theme.colors.textMuted }}>Deluxe Suite</div>
              </div>
              {statusBadge('Clean')}
            </div>
            <div style={{ fontSize: '12px', borderTop: `1px solid ${theme.colors.border}`, paddingTop: '10px', marginTop: '10px' }}>
              <div><strong>Staff:</strong> Maria S.</div>
              <div style={{ color: theme.colors.textMuted, marginTop: '2px' }}>Completed: Jul 2, 11:30 AM</div>
            </div>
          </div>
          
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <div style={{ fontWeight: 600, color: theme.colors.navy, fontSize: '14px' }}>Room 102</div>
                <div style={{ fontSize: '12px', color: theme.colors.textMuted }}>Standard King</div>
              </div>
              {statusBadge('Cleaning')}
            </div>
            <div style={{ fontSize: '12px', borderTop: `1px solid ${theme.colors.border}`, paddingTop: '10px', marginTop: '10px' }}>
              <div><strong>Staff:</strong> John D.</div>
              <div style={{ color: theme.colors.textMuted, marginTop: '2px' }}>Task: Restock mini bar, change towels</div>
            </div>
          </div>

          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <div style={{ fontWeight: 600, color: theme.colors.navy, fontSize: '14px' }}>Room 201</div>
                <div style={{ fontSize: '12px', color: theme.colors.textMuted }}>Ocean View</div>
              </div>
              {statusBadge('Dirty')}
            </div>
            <div style={{ fontSize: '12px', borderTop: `1px solid ${theme.colors.border}`, paddingTop: '10px', marginTop: '10px' }}>
              <div><strong>Staff:</strong> Unassigned</div>
              <div style={{ color: '#E53E3E', marginTop: '2px' }}>Priority: Check-out occurred 11:00 AM</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="hero" style={heroSectionStyle}>
      <span style={badgeStyle}>✨ LuxeSync All-in-One Hotel Platform</span>
      <h1 style={titleStyle}>Take Control of Your Hotel Operations.</h1>
      <p style={subtitleStyle}>
        Ditch the spreadsheets and stop paying high booking commissions. LuxeSync combines a powerful PMS, 
        real-time Channel Manager, and high-converting Booking Engine into one intuitive dashboard.
      </p>

      <div style={buttonContainerStyle}>
        <button 
          style={primaryBtnStyle}
          onClick={handleCTAClick}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = theme.colors.coralHover;
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = theme.colors.shadows.lg;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = theme.colors.coral;
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.boxShadow = theme.colors.shadows.md;
          }}
        >
          Start Your Free Trial
        </button>
        <button 
          style={secondaryBtnStyle}
          onClick={handleCTAClick}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = theme.colors.bgLight;
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = theme.colors.white;
            e.currentTarget.style.transform = 'none';
          }}
        >
          Book a Live Demo
        </button>
      </div>

      {/* Interactive Mockup Container */}
      <div style={mockupContainerStyle}>
        <div style={mockupHeaderStyle}>
          <div style={windowControlsStyle}>
            <div style={dotStyle('#FF5F56')}></div>
            <div style={dotStyle('#FFBD2E')}></div>
            <div style={dotStyle('#27C93F')}></div>
          </div>
          
          <div style={tabContainerStyle}>
            <button style={tabButtonStyle(activeTab === 'calendar')} onClick={() => setActiveTab('calendar')}>📅 Calendar Grid</button>
            <button style={tabButtonStyle(activeTab === 'sync')} onClick={() => setActiveTab('sync')}>🔄 Channel Rates</button>
            <button style={tabButtonStyle(activeTab === 'guest')} onClick={() => setActiveTab('guest')}>💬 Auto-Messages</button>
            <button style={tabButtonStyle(activeTab === 'house')} onClick={() => setActiveTab('house')}>🧹 Housekeeping</button>
          </div>
        </div>

        <div style={mockupBodyStyle}>
          {activeTab === 'calendar' && renderCalendarView()}
          {activeTab === 'sync' && renderChannelSync()}
          {activeTab === 'guest' && renderGuestPortal()}
          {activeTab === 'house' && renderHousekeeping()}
        </div>
      </div>
    </section>
  );
}
