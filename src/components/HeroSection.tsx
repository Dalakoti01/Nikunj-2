import React from 'react';
import { ChevronDownIcon } from 'lucide-react';
export const HeroSection = () => {
  return <div className="relative w-full h-[85vh] overflow-hidden">
      {/* Hero Image with slow pan effect */}
      <div className="absolute inset-0 w-full h-full bg-cover bg-center animate-slow-pan" style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2075&q=80')"
    }}>
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/60 to-transparent"></div>
      </div>
      {/* Hero Content */}
      <div className="relative flex flex-col justify-center h-full px-6 sm:px-12 lg:px-24 z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white leading-tight max-w-xl">
          <span className="block mb-2">Own the View.</span>
          <span className="block text-2xl md:text-3xl lg:text-4xl font-light mt-4 text-[#F8F6F0]">
            Pune's Most Desired Addresses — Curated for the Discerning.
          </span>
        </h1>
        <div className="mt-12">
          <button className="px-8 py-4 bg-[#D4AF37] text-[#003366] font-medium text-lg transition-all duration-300 hover:bg-[#F8F6F0] hover:shadow-lg">
            Explore Residences
          </button>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <ChevronDownIcon size={36} strokeWidth={1} />
      </div>
    </div>;
};