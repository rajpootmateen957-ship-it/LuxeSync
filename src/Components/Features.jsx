import React, { useState } from 'react';
import { theme } from './theme';

export default function Features() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const sectionStyle = {
    padding: '100px 5% 80px',
    backgroundColor: theme.colors.bgLight,
    fontFamily: theme.fonts.inter,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    boxSizing: 'border-box',
  };

  const titleStyle = {
    fontSize: '36px',
    fontWeight: 800,
    color: theme.colors.navy,
    marginBottom: '16px',
    letterSpacing: '-0.5px',
  };

  const subtitleStyle = {
    fontSize: '18px',
    color: theme.colors.textMuted,
    maxWidth: '700px',
    lineHeight: 1.6,
    marginBottom: '60px',
  };

  const cardsContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
    width: '100%',
    maxWidth: '1200px',
  };

  const cardStyle = (index) => ({
    flex: '1 1 350px',
    maxWidth: '380px',
    backgroundColor: theme.colors.white,
    border: hoveredCard === index ? `1px solid ${theme.colors.teal}` : `1px solid ${theme.colors.border}`,
    borderRadius: '12px',
    padding: '40px 30px',
    textAlign: 'left',
    boxShadow: hoveredCard === index ? theme.colors.shadows.xl : theme.colors.shadows.md,
    transform: hoveredCard === index ? 'translateY(-8px)' : 'none',
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
  });

  const iconContainerStyle = (bg, color) => ({
    width: '60px',
    height: '60px',
    borderRadius: '12px',
    backgroundColor: bg,
    color: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '28px',
    fontSize: '24px',
  });

  const cardTitleStyle = {
    fontSize: '22px',
    fontWeight: 700,
    color: theme.colors.navy,
    marginBottom: '16px',
  };

  const cardDescStyle = {
    fontSize: '15px',
    color: theme.colors.textMuted,
    lineHeight: 1.6,
    marginBottom: '24px',
    flexGrow: 1,
  };

  const listStyle = {
    listStyleType: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  };

  const listItemStyle = {
    fontSize: '14px',
    color: theme.colors.textDark,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontWeight: 500,
  };

  const checkIconStyle = {
    color: theme.colors.teal,
    fontWeight: 'bold',
  };

  const featuresData = [
    {
      title: 'Property Management (PMS)',
      description: 'The core brain of your hotel. Simplify check-ins, generate invoices, allocate cleaning tasks, and get instant financial reports.',
      iconBg: theme.colors.tealLight,
      iconColor: theme.colors.teal,
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
          <line x1="15" y1="3" x2="15" y2="21"></line>
          <line x1="3" y1="9" x2="21" y2="9"></line>
          <line x1="3" y1="15" x2="21" y2="15"></line>
        </svg>
      ),
      points: [
        'Interactive Drag-and-Drop Calendar',
        'Housekeeping Task Management',
        'Guest Invoicing & Automated Invoicing',
        'One-Click Performance Reports',
      ],
    },
    {
      title: 'Channel Manager',
      description: 'Achieve 100% real-time inventory synchronization. Instantly connect listings on Booking.com, Airbnb, Expedia, and VRBO.',
      iconBg: '#EFF6FF',
      iconColor: '#3B82F6',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 4 23 10 17 10"></polyline>
          <polyline points="1 20 1 14 7 14"></polyline>
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
        </svg>
      ),
      points: [
        'Instant 2-Way Price & Availability Sync',
        'Zero Manual Booking Entries',
        'Overbooking Safeguard Lock',
        'Centralized Reservation Inbox',
      ],
    },
    {
      title: 'Direct Booking Engine',
      description: 'Stop paying 15-20% commissions to OTAs. Accept reservations directly on your website with a secure checkout flow.',
      iconBg: theme.colors.coralLight,
      iconColor: theme.colors.coral,
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      ),
      points: [
        '0% Commissions on Guest Reservations',
        'Mobile-Optimized Checkout Flow',
        'Secure Credit Card Payments (Stripe)',
        'Promo Codes & Package Add-ons',
      ],
    },
  ];

  return (
    <section id="features" style={sectionStyle}>
      <h2 style={titleStyle}>The "Triple Threat" Hotel Management Suite</h2>
      <p style={subtitleStyle}>
        Everything you need to scale your property. luxeSync integrates all critical features 
        so you can run your hotel seamlessly, remove chaos, and maximize bookings.
      </p>

      <div style={cardsContainerStyle}>
        {featuresData.map((feat, idx) => (
          <div 
            key={idx} 
            style={cardStyle(idx)}
            onMouseEnter={() => setHoveredCard(idx)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={iconContainerStyle(feat.iconBg, feat.iconColor)}>
              {feat.icon}
            </div>
            
            <h3 style={cardTitleStyle}>{feat.title}</h3>
            <p style={cardDescStyle}>{feat.description}</p>
            
            <ul style={listStyle}>
              {feat.points.map((pt, pIdx) => (
                <li key={pIdx} style={listItemStyle}>
                  <span style={checkIconStyle}>✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
