import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PropertiesSection from './components/PropertiesSection';
import EMICalculator from './components/EMICalculator';
import DemoLockSection from './components/DemoLockSection';
import Footer from './components/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {/* Loading Screen */}
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {/* Main Website */}
      <div
        className="min-h-screen"
        style={{
          background: '#0A1628',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.8s ease 0.2s',
        }}
      >
        <Navbar />
        <HeroSection />

        {/* Decorative separator */}
        <div className="max-w-7xl mx-auto px-8">
          <div className="gold-divider" />
        </div>

        <AboutSection />

        {/* Decorative separator */}
        <div className="max-w-7xl mx-auto px-8">
          <div className="gold-divider" />
        </div>

        <PropertiesSection />

        {/* Decorative separator */}
        <div className="max-w-7xl mx-auto px-8">
          <div className="gold-divider" />
        </div>

        <EMICalculator />

        {/* Demo Lock Section */}
        <DemoLockSection />

        <Footer />
      </div>
    </>
  );
}
