import {
  BadgeCheck,
  Castle,
  Flower2,
  MoonStar,
  Mountain,
  Star,
  SunMedium,
  Trees,
  Waves,
} from 'lucide-react';
import './Trust.css';

const logos = [
  { name: 'Alpine Lodge', icon: Mountain, color: '#E0F2FE' },
  { name: 'Ocean Crest', icon: Waves, color: '#DBEAFE' },
  { name: 'Sakura Boutique', icon: Flower2, color: '#FCE7F3' },
  { name: 'Sunset Oasis', icon: SunMedium, color: '#FEF3C7' },
  { name: 'Redwood Cabins', icon: Trees, color: '#D1FAE5' },
  { name: 'Crystal Palace', icon: Castle, color: '#E0E7FF' },
  { name: 'Golden Sands', icon: Waves, color: '#FEF9C3' },
  { name: 'Moonlight Inn', icon: MoonStar, color: '#EDE9FE' },
];

const testimonials = [
  {
    quote: 'LuxeSync completely transformed how we manage our property. Channel sync is instant and we have not had a single double-booking since switching.',
    name: 'Sarah Mitchell',
    role: 'Manager, Alpine Lodge',
    initials: 'SM',
  },
  {
    quote: 'The automation features saved our team over 15 hours per week. Direct bookings are up 40% and our revenue has never been better.',
    name: 'James Chen',
    role: 'Owner, Ocean Crest Resort',
    initials: 'JC',
  },
  {
    quote: 'Setup was incredibly smooth. The support team walked us through everything and we were live within 48 hours. Highly recommended!',
    name: 'Elena Rodriguez',
    role: 'Director, Sakura Boutique',
    initials: 'ER',
  },
];

const ratings = [
  { name: 'Capterra', score: '4.9' },
  { name: 'G2', score: '4.8' },
  { name: 'Trustpilot', score: '4.9' },
];

export default function Trust() {
  // Duplicate logos for seamless marquee
  const marqueeLogos = [...logos, ...logos];

  return (
    <section id="trust" className="trust-section">
      <div className="trust-inner">
        {/* Header */}
        <div className="trust-header">
          <div className="trust-badge">
            <BadgeCheck size={16} strokeWidth={2} />
            Trusted Worldwide
          </div>
          <h2 className="trust-title">Trusted by Independent Hotels in 85+ Countries</h2>
        </div>

        {/* Marquee Logos */}
        <div className="trust-marquee-wrap">
          <div className="trust-marquee">
            {marqueeLogos.map((logo, index) => (
              <div key={index} className="trust-logo-pill">
                <span
                  className="trust-logo-icon"
                  style={{ backgroundColor: logo.color }}
                >
                  <logo.icon size={18} strokeWidth={2} />
                </span>
                {logo.name}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="trust-testimonials">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="trust-card"

            >
              <div className="trust-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="trust-quote">"{t.quote}"</p>
              <div className="trust-author">
                <div className="trust-avatar">{t.initials}</div>
                <div className="trust-author-info">
                  <span className="trust-author-name">{t.name}</span>
                  <span className="trust-author-role">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating Bar */}
        <div className="trust-rating-bar">
          {ratings.map((rating, index) => (
            <div key={index} className="trust-rating-item">
              <span className="trust-rating-logo">{rating.name}</span>
              <div className="trust-rating-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <span className="trust-rating-score">{rating.score}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
