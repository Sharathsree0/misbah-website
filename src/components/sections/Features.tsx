'use client';

import React, { useEffect, useRef, useState } from 'react';

// Native Scroll Reveal Wrapper
const FadeUp = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function Features() {
  const features = [
    {
      icon: 'fa-gem',
      color: 'text-[#C89B3C]', // Brand Gold
      title: 'Premium Quality',
      description: 'Sourcing only the finest raw materials and employing state-of-the-art manufacturing processes.'
    },
    {
      icon: 'fa-truck-fast',
      color: 'text-[#D62828]', // Brand Red
      title: 'Global Distribution',
      description: 'A robust logistics network ensuring fresh, timely delivery across 15+ international markets.'
    },
    {
      icon: 'fa-flask',
      color: 'text-cyan-600',
      title: 'Continuous Innovation',
      description: 'Dedicated R&D facilities constantly developing new flavors, products, and healthier alternatives.'
    }
  ];

  const certs = [
    { name: 'ISO 22000', icon: 'fa-certificate', color: 'text-gray-500' },
    { name: 'HALAL', icon: 'fa-leaf', color: 'text-green-500' },
    { name: 'HACCP', icon: 'fa-shield-halved', color: 'text-blue-500' },
    { name: 'FDA', icon: 'fa-globe', color: 'text-gray-500' }
  ];

  return (
    <section className="py-32 bg-[#F5F5F7]">
      <div className="max-w-[90rem] mx-auto px-6 md:px-12">
        
        <FadeUp>
          <div className="text-center mb-20">
            <h2 className="font-serif text-5xl md:text-6xl text-[#111111] mb-6">The Misbah Standard</h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto font-light">
              Uncompromising quality assurance across our entire global supply chain.
            </p>
          </div>
        </FadeUp>

        {/* 1. Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {features.map((feat, index) => (
            <FadeUp key={index} delay={index * 150}>
              <div className="bg-white p-12 rounded-[2rem] shadow-sm hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.1)] transition-shadow duration-500 h-full border border-gray-100">
                <i className={`fas ${feat.icon} text-4xl ${feat.color} mb-8`}></i>
                <h4 className="font-serif text-2xl mb-4 text-[#111111]">{feat.title}</h4>
                <p className="text-gray-500 leading-relaxed font-light">{feat.description}</p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* 2. Certificates */}
        <FadeUp delay={200}>
          <div className="border-t border-gray-200 pt-20">
            <h3 className="text-center text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-12">
              Global Certifications & Standards
            </h3>
            
            <div className="flex flex-wrap justify-center gap-10 md:gap-20">
              {certs.map((cert, index) => (
                <div key={index} className="flex flex-col items-center gap-4 grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100 cursor-pointer">
                  <div className="w-20 h-20 rounded-full border-2 border-gray-300 bg-white flex items-center justify-center hover:scale-110 transition-transform duration-500 shadow-sm">
                    <i className={`fas ${cert.icon} text-3xl ${cert.color}`}></i>
                  </div>
                  <span className="text-xs font-bold tracking-widest text-[#111111]">{cert.name}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

      </div>
    </section>
  );
}