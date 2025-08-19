import React from 'react';
import Header from './components/Header';
import Hero from './pages/Hero';
import VehicleCategories from './pages/VehicleCategories';
import HowItWorks from './pages/HowItWorks';
import AboutSection from './pages/AboutSection';
import MobileApp from './pages/MobileApp';
import Testimonials from './pages/Testimonials';
import Newsletter from './pages/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <VehicleCategories />
      <HowItWorks />
      <AboutSection />
      <MobileApp />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;