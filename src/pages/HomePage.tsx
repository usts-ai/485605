import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import StatsSection from '../components/StatsSection';
import Features from '../components/Features';
import AppMockup from '../components/AppMockup';
import FeedPreview from '../components/FeedPreview';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050510] text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StatsSection />
        <Features />
        <AppMockup />
        <FeedPreview />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
