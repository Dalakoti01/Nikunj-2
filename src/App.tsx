import React, { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { FeaturedListings } from './components/FeaturedListings';
import { WhyUsSection } from './components/WhyUsSection';
import { PropertyGallery } from './components/PropertyGallery';
import { TrustSection } from './components/TrustSection';
import { LifestyleSection } from './components/LifestyleSection';
import { FloatingCTA } from './components/FloatingCTA';
import { Footer } from './components/Footer';
export function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > window.innerHeight * 0.7;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);
  return <div className="relative w-full min-h-screen bg-[#F8F6F0]">
      <Navbar visible={scrolled} />
      <HeroSection />
      <FeaturedListings />
      <WhyUsSection />
      <PropertyGallery />
      <TrustSection />
      <LifestyleSection />
      <Footer />
      <FloatingCTA />
    </div>;
}