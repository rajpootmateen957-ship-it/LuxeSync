import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../sections/Hero';
import Features from '../sections/Features';
import ChannelSync from '../sections/ChannelSync';
import DirectBookings from '../sections/DirectBookings';
import Automation from '../sections/Automation';
import Trust from '../sections/Trust';
import LeadForm from '../sections/LeadForm';
import FAQ from '../sections/FAQ';

export default function Home() {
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
        <FAQ />
        <LeadForm />
      </main>

      <Footer />
    </div>
  );
}
