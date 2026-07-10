'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// Native Scroll Reveal Component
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
      { threshold: 0.1 }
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

const Brands = () => {
  const brandCards = [
    {
      id: 'misbah-kunafa',
      name: 'Misbah',
      category: 'Premium Kunafa',
      icon: 'fa-cheese',
      iconColor: 'text-orange-500',
      bgColor: 'bg-orange-50',
      hoverBorder: 'group-hover:border-[#C89B3C]/30', // Brand Gold
    },
    {
      id: 'kurkos',
      name: 'Kurkos',
      category: 'Snacks & Chips',
      icon: 'fa-cookie',
      iconColor: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
      hoverBorder: 'group-hover:border-yellow-400/30',
    },
    {
      id: 'puro',
      name: 'Puro',
      category: 'Fruit Drinks',
      icon: 'fa-glass-water',
      iconColor: 'text-blue-500',
      bgColor: 'bg-blue-50',
      hoverBorder: 'group-hover:border-blue-400/30',
    },
    {
      id: 'aqua-ionizer', // Example ID for future expansion
      name: 'Aqua',
      category: 'Ionizer Machines',
      icon: 'fa-droplet',
      iconColor: 'text-cyan-500',
      bgColor: 'bg-cyan-50',
      hoverBorder: 'group-hover:border-cyan-400/30',
    }
  ];

  return (
    <section id="brands" className="py-32 bg-[#F5F5F7] relative">
      <div className="max-w-[90rem] mx-auto px-6 md:px-12">
        
        <FadeUp>
          <div className="text-center mb-24">
            <span className="text-[#D62828] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
              Our Portfolio
            </span>
            <h2 className="font-serif text-5xl md:text-7xl text-[#111111] mb-6">
              A Universe of Brands
            </h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto font-light">
              Representing excellence across multiple categories, tailored for diverse consumer needs.
            </p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {brandCards.map((brand, index) => (
            <FadeUp key={brand.id} delay={index * 150}>
              <Link href={`/brands/${brand.id}`}>
                <div 
                  className={`group relative bg-white rounded-3xl p-10 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-2 cursor-pointer border border-gray-100 h-full`}
                >
                  <div className={`w-24 h-24 mb-6 rounded-full ${brand.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                    {/* Assuming FontAwesome is linked in your layout */}
                    <i className={`fas ${brand.icon} text-4xl ${brand.iconColor}`}></i>
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-2 text-[#111111]">{brand.name}</h3>
                  <p className="text-sm text-gray-500">{brand.category}</p>
                  
                  {/* Dynamic Hover Border */}
                  <div className={`absolute inset-0 border-2 border-transparent ${brand.hoverBorder} rounded-3xl transition-colors duration-500 pointer-events-none`}></div>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Brands;