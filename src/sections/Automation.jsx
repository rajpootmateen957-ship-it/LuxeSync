import { useState } from 'react';
import './Automation.css';

const IMAGES = {
  receptionist: 'https://images.pexels.com/photos/4269271/pexels-photo-4269271.jpeg?auto=compress&cs=tinysrgb&w=800',
  tablet: 'https://images.pexels.com/photos/16042972/pexels-photo-16042972.jpeg?auto=compress&cs=tinysrgb&w=800',
  checkin: 'https://images.pexels.com/photos/7820326/pexels-photo-7820326.jpeg?auto=compress&cs=tinysrgb&w=800',
};

const STEPS = [
  {
    id: 'sms',
    icon: '📨',
    svgIcon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: 'Automated Guest Messaging',
    desc: 'Send confirmation texts, pre-arrival keypad codes, check-out reminders, and local recommendations. Trigger messages based on booking events.',
    phoneTitle: 'Guest SMS (Pre-Arrival)',
  },
  {
    id: 'housekeeper',
    icon: '🧹',
    svgIcon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6l3 1 .75 4.5a4 4 0 0 0 4 3.5h4.5a4 4 0 0 0 4-3.5L20 7l3-1" />
        <path d="M8 21h8" />
      </svg>
    ),
    title: 'Live Housekeeping Dashboard',
    desc: 'Housekeepers automatically receive tasks on their phones as soon as a guest check-out is registered. Real-time updates directly on the grid.',
    phoneTitle: 'Housekeeper Mobile',
  },
  {
    id: 'review',
    icon: '⭐',
    svgIcon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Direct Review Collection',
    desc: 'Automatically trigger email/SMS surveys one day after check-out. Redirect happy guests to Google Reviews or TripAdvisor.',
    phoneTitle: 'Feedback Campaign',
  },
];

export default function Automation() {
  const [activeStep, setActiveStep] = useState('sms');
  const active = STEPS.find((s) => s.id === activeStep) || STEPS[0];

  return (
    <section id="automation" className="auto-section">
      <div className="auto-inner">

        {/* ======== LEFT COLUMN ======== */}
        <div className="auto-left">
          <div className="auto-badge">🤖 Hotel Automation</div>
          <h2 className="auto-heading">
            Remove the Chaos<br />
            <span className="auto-heading-accent">with Smart Automation</span>
          </h2>
          <p className="auto-desc">
            Automate the repetitive work. LuxeSync handles guest messages, triggers housekeeping tasks,
            and collects review ratings automatically. Free your staff and focus on hospitality.
          </p>

          {/* Feature Tabs */}
          <div className="auto-tabs">
            {STEPS.map(step => (
              <div
                key={step.id}
                className={`auto-tab ${activeStep === step.id ? 'auto-tab--active' : ''}`}
                onClick={() => setActiveStep(step.id)}
              >
                <div className={`auto-tab-icon ${activeStep === step.id ? 'auto-tab-icon--active' : ''}`}>
                  {step.svgIcon}
                </div>
                <div className="auto-tab-content">
                  <strong>{step.title}</strong>
                  <span>{step.desc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Image Strip */}
          <div className="auto-img-strip">
            <div className="auto-img-item">
              <img src={IMAGES.receptionist} alt="Hotel Receptionist" onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
            <div className="auto-img-item">
              <img src={IMAGES.tablet} alt="Staff using Tablet" onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
            <div className="auto-img-item">
              <img src={IMAGES.checkin} alt="Hotel Check-in" onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
          </div>
        </div>

        {/* ======== RIGHT COLUMN: Phone Mockup ======== */}
        <div className="auto-right">
          <div className="auto-phone-glow" />
          <div className="auto-phone">
            {/* Phone Notch */}
            <div className="auto-phone-notch">
              <div className="auto-phone-speaker" />
            </div>

            {/* Phone Header */}
            <div className="auto-phone-header">
              <span>{active.phoneTitle}</span>
            </div>

            {/* Phone Content */}
            <div className="auto-phone-body">
              {activeStep === 'sms' && <SmsScreen />}
              {activeStep === 'housekeeper' && <HousekeeperScreen />}
              {activeStep === 'review' && <ReviewScreen />}
            </div>

            {/* Phone Bottom Bar */}
            <div className="auto-phone-bottom">
              <div className="auto-phone-home" />
            </div>
          </div>

          {/* Floating Stats */}
          <div className="auto-float auto-float--1">
            <span className="auto-float-num">98%</span>
            <span className="auto-float-label">Message Rate</span>
          </div>
          <div className="auto-float auto-float--2">
            <span className="auto-float-num">3.2s</span>
            <span className="auto-float-label">Avg Response</span>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ============ PHONE SCREENS ============ */

function SmsScreen() {
  return (
    <div className="phone-sms">
      <div className="phone-sms-date">Today 11:30 AM</div>

      <div className="phone-sms-bubble phone-sms-bubble--in">
        <p>Welcome to Grand Hotel! 🏨 Your check-in code for Room 104 is <strong>#3391</strong>.</p>
        <p>Pre-register, sign the digital rental agreement, and view your guest guidebook here:</p>
        <a href="#portal" onClick={e => e.preventDefault()} className="phone-sms-link">
          luxesync.co/g/grand-hotel/3391
        </a>
      </div>

      <div className="phone-sms-bubble phone-sms-bubble--out">
        Got it, thanks! I just completed the pre-registration form. See you soon! 👋
      </div>

      <div className="phone-sms-bubble phone-sms-bubble--in">
        <p>Great! 🎉 Your room is ready. Here's your digital key:</p>
        <div className="phone-sms-key">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          <span>Unlock Door</span>
        </div>
      </div>
    </div>
  );
}

function HousekeeperScreen() {
  return (
    <div className="phone-hk">
      <div className="phone-hk-bar">
        <span className="phone-hk-label">Tasks</span>
        <span className="phone-hk-badge">3 Active</span>
      </div>

      <div className="phone-hk-task phone-hk-task--dirty">
        <div className="phone-hk-task-top">
          <span className="phone-hk-task-name">Room 102 — Check-out</span>
          <span className="phone-hk-task-status phone-hk-task-status--dirty">Dirty</span>
        </div>
        <p>Restock minibar &amp; replace linens. Next guest at 3:00 PM.</p>
        <button className="phone-hk-btn phone-hk-btn--teal">Start Clean</button>
      </div>

      <div className="phone-hk-task phone-hk-task--progress">
        <div className="phone-hk-task-top">
          <span className="phone-hk-task-name">Room 105 — Stayover</span>
          <span className="phone-hk-task-status phone-hk-task-status--progress">Cleaning</span>
        </div>
        <p>Trash collection &amp; towel replacement.</p>
        <div className="phone-hk-progress">
          <div className="phone-hk-progress-bar" style={{ width: '65%' }} />
        </div>
        <button className="phone-hk-btn phone-hk-btn--green">Mark Completed</button>
      </div>

      <div className="phone-hk-task phone-hk-task--done">
        <div className="phone-hk-task-top">
          <span className="phone-hk-task-name">Room 201 — Deluxe</span>
          <span className="phone-hk-task-status phone-hk-task-status--done">Inspected ✓</span>
        </div>
        <p>Cleaned by John D. Inspected by Admin.</p>
      </div>
    </div>
  );
}

function ReviewScreen() {
  return (
    <div className="phone-review">
      <div className="phone-review-card">
        <div className="phone-review-emoji">⭐</div>
        <h4>How was your stay?</h4>
        <p>Hi Sarah, we hope you enjoyed your stay at Oceanside Inn. Could you spare 30 seconds to share your feedback?</p>

        <div className="phone-review-stars">
          {['★', '★', '★', '★', '☆'].map((s, i) => (
            <span key={i} className={`phone-review-star ${s === '★' ? 'filled' : ''}`}>{s}</span>
          ))}
        </div>

        <div className="phone-review-tags">
          <span className="phone-review-tag">Clean Room</span>
          <span className="phone-review-tag">Great Location</span>
          <span className="phone-review-tag">Friendly Staff</span>
        </div>

        <button className="phone-review-btn">Submit on TripAdvisor</button>
      </div>
    </div>
  );
}
