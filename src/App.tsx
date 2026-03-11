import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Ticker from './components/sections/Ticker';
import ReliabilityGap from './components/sections/ReliabilityGap';
import Features from './components/sections/Features';
import HowItWorks from './components/sections/HowItWorks';
import Pricing from './components/sections/Pricing';
import EnterpriseTrust from './components/sections/EnterpriseTrust';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <ReliabilityGap />
        <Features />
        <HowItWorks />
        <Pricing />
        <EnterpriseTrust />
      </main>
      <Footer />
    </div>
  );
}

export default App;
