import React from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Features from './Components/Features';
import ChannelSync from './Components/ChannelSync';
import DirectBookings from './Components/DirectBookings';
import Automation from './Components/Automation';
import Trust from './Components/Trust';
import LeadForm from './Components/LeadForm';
import Footer from './Components/Footer';

export default function App() {
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
  };

  return (
    <div style={containerStyle}>
      <Navbar />

      <main style={{ flex: 1 }}>
        <Hero />
        <Features />
        <ChannelSync />
        <DirectBookings />
        <Automation />
        <Trust />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
