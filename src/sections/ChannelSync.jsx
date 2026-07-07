import React, { useState } from 'react';
import './ChannelSync.css';

export default function ChannelSync() {
  const [rate, setRate] = useState(149);
  const [rooms, setRooms] = useState(5);
  const [syncStatus, setSyncStatus] = useState('Idle');
  const [activePulse, setActivePulse] = useState(false);

  const triggerSync = () => {
    setSyncStatus('Syncing');
    setActivePulse(true);

    setTimeout(() => {
      setSyncStatus('Synced');
      setActivePulse(false);
      setTimeout(() => {
        setSyncStatus('Idle');
      }, 1800);
    }, 1200);
  };

  const handleRateChange = (e) => {
    const newRate = parseInt(e.target.value, 10);
    setRate(newRate);
    triggerSync();
  };

  const handleSimulateBooking = () => {
    if (rooms > 0) {
      setRooms(rooms - 1);
    } else {
      setRooms(5);
    }
    triggerSync();
  };

  const statusConfig = {
    Idle: { text: 'Channel Manager Idle (Listening)', dotClass: 'idle' },
    Syncing: { text: 'Syncing rates & inventory...', dotClass: 'syncing' },
    Synced: { text: 'All channels updated in 1.2s!', dotClass: 'synced' },
  };

  return (
    <section id="channelsync" className="channel-sync">
      <div className="channel-sync-inner">
        {/* Header */}
        <div className="cs-header">
          <div className="cs-badge">
            <span className="cs-badge-dot" />
            Channel Manager
          </div>
          <h2 className="cs-title">
            Zero Double-Bookings. <span>Zero Effort.</span>
          </h2>
          <p className="cs-subtitle">
            When a guest books on your site or an OTA, LuxeSync updates your availability across
            all platforms in under 2 seconds. Say goodbye to manual inventory syncs and double-bookings.
          </p>
        </div>

        {/* Main Grid */}
        <div className="cs-grid">
          {/* Control Panel */}
          <div className="cs-panel">
            <div>
              <div className="cs-panel-header">
                <div className="cs-panel-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20V10" />
                    <path d="M18 20V4" />
                    <path d="M6 20v-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="cs-panel-title">PMS Controller</h3>
                  <p className="cs-panel-desc">Manage rates & availability</p>
                </div>
              </div>

              {/* Rate Slider */}
              <div className="cs-control-group">
                <div className="cs-control-label">
                  <span>Standard Room Base Rate</span>
                  <span className="cs-control-value">${rate}<small style={{ fontSize: 14, fontWeight: 600, color: '#94A3B8' }}>/night</small></span>
                </div>
                <input
                  type="range"
                  min="99"
                  max="299"
                  value={rate}
                  onChange={handleRateChange}
                  className="cs-slider"
                />
                <div className="cs-slider-range">
                  <span>$99</span>
                  <span>$299</span>
                </div>
              </div>

              {/* Room Counter */}
              <div className="cs-room-card">
                <div className="cs-room-info">
                  <span className="cs-room-label">Rooms Available</span>
                  <span className="cs-room-dates">July 2 — July 8</span>
                </div>
                <div className="cs-room-count">{rooms}</div>
              </div>
            </div>

            <div>
              <button className="cs-btn" onClick={handleSimulateBooking}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {rooms > 0 ? 'Simulate Booking' : 'Reset Inventory'}
              </button>

              <div className="cs-status">
                <span className={`cs-status-dot ${statusConfig[syncStatus].dotClass}`} />
                <span>{statusConfig[syncStatus].text}</span>
              </div>
            </div>
          </div>

          {/* Network Visualization */}
          <div className="cs-visual">
            <div className="cs-visual-grid" />

            {/* Center Node */}
            <div className="cs-center-node">
              <span className="cs-center-label">PMS</span>
              <span className="cs-center-name">LuxeSync</span>
              <span className="cs-center-rooms">Rooms: {rooms}</span>
            </div>

            {/* OTA Nodes */}
            <div className="cs-ota-node cs-ota-airbnb">
              <div className="cs-ota-icon">🏕️</div>
              <div className="cs-ota-info">
                <span className="cs-ota-name">Airbnb</span>
                <span className="cs-ota-rate">Rate: ${rate}</span>
                <span className="cs-ota-avail">Avail: {rooms}</span>
              </div>
            </div>

            <div className="cs-ota-node cs-ota-booking">
              <div className="cs-ota-icon">🏨</div>
              <div className="cs-ota-info">
                <span className="cs-ota-name">Booking.com</span>
                <span className="cs-ota-rate">Rate: ${rate}</span>
                <span className="cs-ota-avail">Avail: {rooms}</span>
              </div>
            </div>

            <div className="cs-ota-node cs-ota-expedia">
              <div className="cs-ota-icon">🛫</div>
              <div className="cs-ota-info">
                <span className="cs-ota-name">Expedia</span>
                <span className="cs-ota-rate">Rate: ${rate}</span>
                <span className="cs-ota-avail">Avail: {rooms}</span>
              </div>
            </div>

            <div className="cs-ota-node cs-ota-vrbo">
              <div className="cs-ota-icon">🏡</div>
              <div className="cs-ota-info">
                <span className="cs-ota-name">VRBO</span>
                <span className="cs-ota-rate">Rate: ${rate}</span>
                <span className="cs-ota-avail">Avail: {rooms}</span>
              </div>
            </div>

            {/* Connector Lines */}
            <div className="cs-connector cs-connector-top" />
            <div className="cs-connector cs-connector-bottom" />
            <div className="cs-connector cs-connector-left" />
            <div className="cs-connector cs-connector-right" />

            {/* Pulse Dots */}
            <div className={`cs-pulse cs-pulse-top ${activePulse ? 'active' : ''}`} />
            <div className={`cs-pulse cs-pulse-bottom ${activePulse ? 'active' : ''}`} />
            <div className={`cs-pulse cs-pulse-left ${activePulse ? 'active' : ''}`} />
            <div className={`cs-pulse cs-pulse-right ${activePulse ? 'active' : ''}`} />
          </div>
        </div>

        {/* Channel Logos */}
        <div className="cs-logos">
          <p className="cs-logos-title">Trusted Integrations</p>
          <div className="cs-logos-row">
            <div className="cs-logo-pill">
              <span>🏕️</span> Airbnb
            </div>
            <div className="cs-logo-pill">
              <span>🏨</span> Booking.com
            </div>
            <div className="cs-logo-pill">
              <span>🛫</span> Expedia
            </div>
            <div className="cs-logo-pill">
              <span>🏡</span> VRBO
            </div>
            <div className="cs-logo-pill">
              <span>🌐</span> Google Hotels
            </div>
            <div className="cs-logo-pill">
              <span>📱</span> TripAdvisor
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
