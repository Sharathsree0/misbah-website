'use client';

import React from 'react';

export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <section id="gallery" className="py-32 bg-white">
      <div className="max-w-[90rem] mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="font-serif text-5xl md:text-6xl text-[#111111] mb-6">Inside Misbah</h2>
          <p className="text-gray-500 text-xl max-w-2xl mx-auto font-light">
            A glimpse into our world-class facilities, products, and processes.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {images.map((src, index) => (
            <div key={index} className="group relative overflow-hidden rounded-[2rem] mb-6 break-inside-avoid">
              <img 
                src={src} 
                alt="Gallery" 
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold uppercase tracking-widest text-sm">View Details</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}