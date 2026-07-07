import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, CalendarDays, ShieldCheck, Star, TrendingUp, Users } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('bookings');
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const animate = (setter, target, duration) => {
      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setter(Math.round(eased * target));
        if (progress === 1) clearInterval(interval);
      }, 16);
      return interval;
    };
    const i1 = animate(setCount1, 98, 2000);
    const i2 = animate(setCount2, 3200, 2200);
    const i3 = animate(setCount3, 45, 1800);
    return () => { clearInterval(i1); clearInterval(i2); clearInterval(i3); };
  }, [isVisible]);

  const tabs = [
    { id: 'bookings', label: '📅 Bookings' },
    { id: 'guests', label: '👤 Guests' },
    { id: 'revenue', label: '💰 Revenue' },
  ];

  return (
    <section className={`hero-section ${isVisible ? 'hero-visible' : ''}`} id="hero" ref={sectionRef}>
      {/* Background Image with Ken Burns */}
      <div className="hero-bg-image" />

      {/* Gradient Overlays */}
      <div className="hero-overlay-gradient" />
      <div className="hero-overlay-bottom" />

      {/* Floating Particles */}
      <div className="hero-particles">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={`particle particle-${i + 1}`} />
        ))}
      </div>

      {/* Main Container */}
      <div className="hero-container">
        {/* LEFT COLUMN */}
        <div className="hero-content">
          {/* Badge */}
          <div className="hero-badge animate-slide-up delay-1">
            <Sparkles size={15} className="badge-icon" />
            <span>Luxury Operations, Simplified</span>
          </div>

          {/* Heading */}
          <h1 className="hero-title animate-slide-up delay-2">
            Turn Every Stay Into a{' '}
            <span className="hero-title-highlight">
              Seamless Experience
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle animate-slide-up delay-3">
            LuxeSync helps boutique hotels automate guest communication, keep rates consistent, and grow revenue — without slowing down your team.
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions animate-slide-up delay-4">
            <button className="btn-primary">
              Book a Demo
              <ArrowRight size={18} className="btn-icon" />
            </button>
            <button className="btn-secondary">
              See How It Works
            </button>
          </div>

          {/* Trust Badges */}
          <div className="hero-trust animate-slide-up delay-5">
            <div className="trust-item">
              <ShieldCheck size={16} className="trust-icon" />
              <span>No credit card required</span>
            </div>
            <div className="trust-item">
              <Star size={16} className="trust-icon" />
              <span>4.9 / 5 rating</span>
            </div>
            <div className="trust-item">
              <Users size={16} className="trust-icon" />
              <span>500+ hotels</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — Dashboard Mockup */}
        <div className="hero-mockup-wrapper animate-float animate-slide-left delay-3">
          <div className="hero-mockup">
            {/* Window Controls */}
            <div className="mockup-topbar">
              <div className="window-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="mockup-url-bar">
                <span>luxesync.app / dashboard</span>
              </div>
              <div className="mockup-status-live">
                <span className="live-dot" />
                Live
              </div>
            </div>

            {/* Overview Cards */}
            <div className="mockup-overview">
              <div className="overview-card overview-teal">
                <CalendarDays size={20} />
                <div>
                  <div className="ov-value">3</div>
                  <div className="ov-label">New Bookings Today</div>
                </div>
              </div>
              <div className="overview-card overview-purple">
                <TrendingUp size={20} />
                <div>
                  <div className="ov-value">+12%</div>
                  <div className="ov-label">Revenue This Week</div>
                </div>
              </div>
              <div className="overview-card overview-gold">
                <Users size={20} />
                <div>
                  <div className="ov-value">24</div>
                  <div className="ov-label">Active Guests</div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="mockup-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`mockup-tab ${activeTab === tab.id ? 'tab-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="mockup-body">
              {activeTab === 'bookings' && (
                <div className="tab-content">
                  {[
                    { room: 'Suite 401', guest: 'Ahmed Khan', channel: 'Direct', price: '$340', status: 'Confirmed', color: 'status-teal' },
                    { room: 'Deluxe 202', guest: 'Sarah Ali', channel: 'Booking.com', price: '$210', status: 'Pending', color: 'status-yellow' },
                    { room: 'Classic 108', guest: 'John Smith', channel: 'Airbnb', price: '$180', status: 'Checked In', color: 'status-green' },
                    { room: 'Suite 305', guest: 'Maria Garcia', channel: 'Direct', price: '$420', status: 'Confirmed', color: 'status-teal' },
                  ].map((b, i) => (
                    <div className="booking-row" key={i}>
                      <div className="booking-room">{b.room}</div>
                      <div className="booking-guest">{b.guest}</div>
                      <div className="booking-channel">{b.channel}</div>
                      <div className="booking-price">{b.price}</div>
                      <span className={`booking-status ${b.color}`}>{b.status}</span>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === 'guests' && (
                <div className="tab-content">
                  {[
                    { name: 'Ahmed Khan', room: 'Suite 401', check: 'Today 3pm', msg: '✅ Welcome text sent' },
                    { name: 'Sarah Ali', room: 'Deluxe 202', check: 'Tomorrow 12pm', msg: '⏳ Pre-arrival pending' },
                    { name: 'John Smith', room: 'Classic 108', check: 'In-House', msg: '✅ Check-in complete' },
                    { name: 'Maria Garcia', room: 'Suite 305', check: 'In 2 days', msg: '📨 Confirmation sent' },
                  ].map((g, i) => (
                    <div className="guest-row" key={i}>
                      <div className="guest-avatar">{g.name.charAt(0)}</div>
                      <div className="guest-info">
                        <div className="guest-name">{g.name} <span className="guest-room">— {g.room}</span></div>
                        <div className="guest-check">{g.check}</div>
                      </div>
                      <div className="guest-msg">{g.msg}</div>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === 'revenue' && (
                <div className="tab-content">
                  <div className="revenue-bars">
                    {[
                      { day: 'Mon', val: 60, amount: '$1.2k' },
                      { day: 'Tue', val: 80, amount: '$1.6k' },
                      { day: 'Wed', val: 55, amount: '$1.1k' },
                      { day: 'Thu', val: 90, amount: '$1.8k' },
                      { day: 'Fri', val: 100, amount: '$2.0k' },
                      { day: 'Sat', val: 85, amount: '$1.7k' },
                      { day: 'Sun', val: 70, amount: '$1.4k' },
                    ].map((d, i) => (
                      <div className="rev-bar-group" key={i}>
                        <div className="rev-bar-amount">{d.amount}</div>
                        <div className="rev-bar-wrap">
                          <div className="rev-bar" style={{ height: `${d.val}%` }} />
                        </div>
                        <div className="rev-bar-day">{d.day}</div>
                      </div>
                    ))}
                  </div>
                  <div className="revenue-total">
                    <span className="rev-total-label">Weekly Total</span>
                    <span className="rev-total-value">$10,800</span>
                    <span className="rev-badge">+12% vs last week</span>
                  </div>
                </div>
              )}
            </div>

            {/* Notification Toast */}
            <div className="mockup-toast">
              <ShieldCheck size={14} className="toast-icon" />
              <span>Inventory synced across 4 channels · just now</span>
            </div>
          </div>

          {/* Floating Cards */}
          <div className="float-card float-card-left animate-float-slow">
            <div className="fc-icon">🏨</div>
            <div>
              <div className="fc-value">98%</div>
              <div className="fc-label">Occupancy Rate</div>
            </div>
          </div>
          <div className="float-card float-card-right animate-float-medium">
            <div className="fc-icon">⭐</div>
            <div>
              <div className="fc-value">4.9</div>
              <div className="fc-label">Guest Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className={`hero-stats-bar ${isVisible ? 'stats-visible' : ''}`}>
        <div className="stats-inner">
          <div className="stat-item">
            <div className="stat-value">{count1}<span className="stat-suffix">%</span></div>
            <div className="stat-label">Avg Occupancy</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <div className="stat-value">{count2.toLocaleString()}<span className="stat-suffix">+</span></div>
            <div className="stat-label">Bookings Managed</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <div className="stat-value">{count3}<span className="stat-suffix">%</span></div>
            <div className="stat-label">Revenue Growth</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <div className="stat-value">500<span className="stat-suffix">+</span></div>
            <div className="stat-label">Hotels Worldwide</div>
          </div>
        </div>
      </div>
    </section>
  );
}
