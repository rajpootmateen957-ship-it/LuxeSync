import React, { useState, useEffect } from 'react';
import './Features.css';

export default function Features() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('features');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  const featuresData = [
    {
      title: 'Property Management System (PMS)',
      description: 'The core brain of your hotel. Simplify check-ins, generate invoices, allocate cleaning tasks, and get instant financial reports with our powerful dashboard.',
      iconBg: '#E0F2F1',
      iconColor: '#00897B',
      gradient: 'linear-gradient(135deg, rgba(0, 137, 123, 0.9) 0%, rgba(0, 105, 92, 0.8) 100%)',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
        'Guest Invoicing & Automated Billing',
        'One-Click Performance Reports',
      ],
      image: 'https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
      title: 'Channel Manager',
      description: 'Achieve 100% real-time inventory synchronization. Instantly connect listings on Booking.com, Airbnb, Expedia, and VRBO without manual updates.',
      iconBg: '#E3F2FD',
      iconColor: '#1976D2',
      gradient: 'linear-gradient(135deg, rgba(25, 118, 210, 0.9) 0%, rgba(21, 101, 192, 0.8) 100%)',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
      image: 'https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
      title: 'Direct Booking Engine',
      description: 'Stop paying 15-20% commissions to OTAs. Accept reservations directly on your website with a secure, mobile-optimized checkout flow.',
      iconBg: '#FCE4EC',
      iconColor: '#C2185B',
      gradient: 'linear-gradient(135deg, rgba(194, 24, 91, 0.9) 0%, rgba(173, 20, 87, 0.8) 100%)',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
      image: 'https://images.pexels.com/photos/7820326/pexels-photo-7820326.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
      title: 'Revenue Management & Analytics',
      description: 'Smart pricing algorithms and detailed analytics to maximize your revenue. Get real-time insights on occupancy, ADR, RevPAR, and guest behavior patterns.',
      iconBg: '#FFF3E0',
      iconColor: '#F57C00',
      gradient: 'linear-gradient(135deg, rgba(245, 124, 0, 0.9) 0%, rgba(230, 81, 0, 0.8) 100%)',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23"></line>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      ),
      points: [
        'Dynamic Pricing Recommendations',
        'Real-Time Revenue Dashboard',
        'Competitor Rate Intelligence',
        'Predictive Occupancy Forecasting',
      ],
      image: 'https://images.pexels.com/photos/590011/pexels-photo-590011.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
  ];

  return (
    <section id="features" className={`features-section ${isVisible ? 'visible' : ''}`}>
      <div className="features-container">
        {/* Header */}
        <div className="features-header">
          <div className="features-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span>All-in-One Solution</span>
          </div>
          <h2 className="features-title">
            The Complete Hotel Management Suite
          </h2>
          <p className="features-subtitle">
            Everything you need to scale your property. luxeSync integrates all critical features 
            so you can run your hotel seamlessly, remove chaos, and maximize bookings.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="features-grid">
          {featuresData.map((feat, idx) => (
            <div
              key={idx}
              className={`feature-card ${hoveredCard === idx ? 'hovered' : ''} ${isVisible ? 'animate-in' : ''}`}
              style={{ animationDelay: `${idx * 0.1}s` }}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card Image */}
              <div className="feature-image-wrapper">
                <img 
                  src={feat.image} 
                  alt={feat.title}
                  className="feature-image"
                />
                <div className="feature-image-overlay" style={{ background: feat.gradient }}></div>
              </div>

              {/* Card Content */}
              <div className="feature-content">
                <div className="feature-icon" style={{ backgroundColor: feat.iconBg, color: feat.iconColor }}>
                  {feat.icon}
                </div>

                <h3 className="feature-title">{feat.title}</h3>
                <p className="feature-description">{feat.description}</p>

                {/* Feature Points */}
                <ul className="feature-points">
                  {feat.points.map((pt, pIdx) => (
                    <li key={pIdx} className="feature-point">
                      <div className="point-icon" style={{ background: feat.gradient }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Link */}
                <div className="feature-cta" style={{ color: feat.iconColor }}>
                  <span>Learn More</span>
                  <svg className="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="features-stats">
          <div className="stat-item">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Uptime Guarantee</div>
          </div>
          
          <div className="stat-divider"></div>
          
          <div className="stat-item">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <div className="stat-number">2-Min</div>
            <div className="stat-label">Setup Time</div>
          </div>
          
          <div className="stat-divider"></div>
          
          <div className="stat-item">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <div className="stat-number">24/7</div>
            <div className="stat-label">Live Support</div>
          </div>
          
          <div className="stat-divider"></div>
          
          <div className="stat-item">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
            </div>
            <div className="stat-number">50+</div>
            <div className="stat-label">Integrations</div>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="bg-decoration decoration-1"></div>
      <div className="bg-decoration decoration-2"></div>
      <div className="bg-decoration decoration-3"></div>
    </section>
  );
}
