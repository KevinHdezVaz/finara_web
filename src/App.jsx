import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import PressSection from './components/PressSection';
import GetStarted from './components/GetStarted';
import StatsSection from './components/StatsSection';
import WhyEquito from './components/WhyEquito';
import AppDownload from './components/AppDownload';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <PressSection />
      <GetStarted />
      <StatsSection />
      <WhyEquito />
      <AppDownload />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;