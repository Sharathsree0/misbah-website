'use client';

import React from 'react';

export default function GlobalPresence() {
  return (
    <section className="py-32 bg-[#111111] overflow-hidden relative">
      {/* Stylized Grid Background */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0 L0 0 0 40' fill='none' stroke='white' stroke-width='0.5'/%3E%3C/svg%3E")` }}
      />
      
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 relative z-10 text-white flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/3">
          <h2 className="font-serif text-5xl md:text-6xl mb-6">Global<br />Footprint</h2>
          <p className="text-gray-400 text-lg font-light mb-10 leading-relaxed">
            From our headquarters in Dubai, our distribution network spans across continents, ensuring uninterrupted supply chains for our partners.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-3 h-3 bg-[#D62828] rounded-full shadow-[0_0_10px_rgba(214,40,40,0.8)]"></div>
              <span className="text-xl font-serif">Headquarters (Dubai)</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-3 h-3 bg-white rounded-full"></div>
              <span className="text-xl font-serif text-gray-300">Regional Offices</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-3 h-3 bg-[#C89B3C] rounded-full"></div>
              <span className="text-xl font-serif text-gray-300">Manufacturing Units</span>
            </div>
          </div>
        </div>
        
        {/* Right: Map Placeholder */}
        <div className="w-full lg:w-2/3 relative h-[400px] md:h-[600px] bg-white/5 rounded-[3rem] border border-white/10 backdrop-blur-sm overflow-hidden flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" 
              alt="World Map" 
              className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity"
            />
            
            {/* Map Pins */}
            <div className="relative w-full h-full">
              <div className="absolute top-[45%] left-[62%] w-4 h-4 bg-[#D62828] rounded-full shadow-[0_0_15px_rgba(214,40,40,0.8)] animate-pulse"></div>
              <div className="absolute top-[35%] left-[48%] w-3 h-3 bg-white rounded-full"></div>
              <div className="absolute top-[55%] left-[75%] w-3 h-3 bg-[#C89B3C] rounded-full"></div>
            </div>
        </div>
      </div>
    </section>
  );
}