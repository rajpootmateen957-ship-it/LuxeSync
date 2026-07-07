import { useState } from 'react';
import './LeadForm.css';

const IMAGES = {
  lobby: 'https://images.pexels.com/photos/34607320/pexels-photo-34607320.jpeg?auto=compress&cs=tinysrgb&w=800',
  room: 'https://images.pexels.com/photos/7031731/pexels-photo-7031731.jpeg?auto=compress&cs=tinysrgb&w=800',
  pool: 'https://images.pexels.com/photos/3011575/pexels-photo-3011575.jpeg?auto=compress&cs=tinysrgb&w=800',
};

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    propertyType: '',
    roomCount: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [imgErrors, setImgErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.propertyType && formData.roomCount) {
      setIsSubmitted(true);
    }
  };

  const handleImgError = (key) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  const getRoomLabel = (val) => {
    const map = { small: '1-5', medium: '6-15', large: '16-40', enterprise: '41-100', corporate: '100+' };
    return map[val] || val;
  };

  return (
    <section id="lead-form" className="lf-section">
      <div className="lf-inner">

        {/* ======== LEFT COLUMN ======== */}
        <div className="lf-left">

          <div className="lf-badge">✨ Trusted by 2,500+ properties worldwide</div>

          <h2 className="lf-heading">
            Run Your Hotel<br />
            <span className="lf-heading-accent">from Anywhere.</span>
          </h2>

          <p className="lf-desc">
            Join thousands of independent properties that run on LuxeSync. Sign up today and experience
            the difference of 100% automated hospitality operations.
          </p>

          {/* Benefits */}
          <div className="lf-benefits">
            <div className="lf-benefit">
              <div className="lf-benefit-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <div className="lf-benefit-content">
                <strong>14-day fully featured free trial</strong>
                <span>No credit card required. All features unlocked.</span>
              </div>
            </div>

            <div className="lf-benefit">
              <div className="lf-benefit-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <div className="lf-benefit-content">
                <strong>Free listing import &amp; onboarding</strong>
                <span>We import your Airbnb/Booking.com listings &amp; data.</span>
              </div>
            </div>

            <div className="lf-benefit">
              <div className="lf-benefit-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <div className="lf-benefit-content">
                <strong>24/7 phone &amp; email support</strong>
                <span>Real hospitality specialists, always available.</span>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="lf-gallery">
            <div className="lf-gallery-main">
              {!imgErrors.lobby ? (
                <img src={IMAGES.lobby} alt="Luxury Hotel Lobby" onError={() => handleImgError('lobby')} />
              ) : (
                <div className="lf-img-fallback">🏨<span>Hotel Lobby</span></div>
              )}
              <div className="lf-gallery-caption">🏨 Boutique Hotel</div>
            </div>
            <div className="lf-gallery-stack">
              <div className="lf-gallery-item">
                {!imgErrors.room ? (
                  <img src={IMAGES.room} alt="Premium Suite" onError={() => handleImgError('room')} />
                ) : (
                  <div className="lf-img-fallback sm">🛏️<span>Suite</span></div>
                )}
                <div className="lf-gallery-caption">🛏️ Premium Suite</div>
              </div>
              <div className="lf-gallery-item">
                {!imgErrors.pool ? (
                  <img src={IMAGES.pool} alt="Resort Pool" onError={() => handleImgError('pool')} />
                ) : (
                  <div className="lf-img-fallback sm">🌴<span>Resort</span></div>
                )}
                <div className="lf-gallery-caption">🌴 Resort &amp; Pool</div>
              </div>
            </div>
          </div>
        </div>

        {/* ======== RIGHT COLUMN ======== */}
        <div className="lf-right">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="lf-card">
              <div className="lf-card-header">
                <h3 className="lf-card-title">Start your 14-day free trial</h3>
                <p className="lf-card-sub">No credit card required · Instant access</p>
              </div>

              <div className="lf-field">
                <label className="lf-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="lf-input"
                />
              </div>

              <div className="lf-field">
                <label className="lf-label">Business Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@myhotel.com"
                  required
                  className="lf-input"
                />
              </div>

              <div className="lf-field">
                <label className="lf-label">Property Type</label>
                <select name="propertyType" value={formData.propertyType} onChange={handleChange} required className="lf-select">
                  <option value="" disabled>Select property type</option>
                  <option value="hotel">Boutique Hotel / Hotel</option>
                  <option value="guesthouse">Guest House / B&amp;B</option>
                  <option value="vacation">Vacation Rental / Villa</option>
                  <option value="hostel">Hostel / Shared Space</option>
                  <option value="other">Other / Multiple Properties</option>
                </select>
              </div>

              <div className="lf-field">
                <label className="lf-label">Number of Rooms</label>
                <select name="roomCount" value={formData.roomCount} onChange={handleChange} required className="lf-select">
                  <option value="" disabled>Select property size</option>
                  <option value="small">1 – 5 rooms</option>
                  <option value="medium">6 – 15 rooms</option>
                  <option value="large">16 – 40 rooms</option>
                  <option value="enterprise">41 – 100 rooms</option>
                  <option value="corporate">100+ rooms</option>
                </select>
              </div>

              <button type="submit" className="lf-submit">
                Create My Free Account →
              </button>

              <p className="lf-terms">
                By signing up you agree to our Terms of Service. We never sell your data.
              </p>
            </form>
          ) : (
            <div className="lf-success">
              <div className="lf-success-icon">🎉</div>
              <h3 className="lf-success-title">Welcome, {formData.name.split(' ')[0]}!</h3>
              <p className="lf-success-text">
                Activation link sent to <strong>{formData.email}</strong>
              </p>
              <div className="lf-success-box">
                <strong>📞 Onboarding Call</strong>
                <p>With <strong>{getRoomLabel(formData.roomCount)} rooms</strong>, our specialist will call you within 15 minutes to help set up your listing sync.</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
