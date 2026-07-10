'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Gem, Truck, FlaskConical, Award, Leaf, ShieldCheck, Globe2 } from 'lucide-react';

// Native Scroll Reveal Wrapper
const FadeUp = ({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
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
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const features = [
  {
    icon: Gem,
    color: 'text-[#C89B3C]',
    bg: 'bg-[#C89B3C]/10',
    title: 'Premium Quality',
    description:
      'Sourcing only the finest raw materials and employing state-of-the-art manufacturing processes.',
  },
  {
    icon: Truck,
    color: 'text-[#D62828]',
    bg: 'bg-[#D62828]/10',
    title: 'Global Distribution',
    description:
      'A robust logistics network ensuring fresh, timely delivery across 15+ international markets.',
  },
  {
    icon: FlaskConical,
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
    title: 'Continuous Innovation',
    description:
      'Dedicated R&D facilities constantly developing new flavors, products, and healthier alternatives.',
  },
];

const certs = [
  { name: 'ISO 22000', icon: Award, color: 'text-gray-400' },
  { name: 'HALAL', icon: Leaf, color: 'text-green-500' },
  { name: 'HACCP', icon: ShieldCheck, color: 'text-blue-400' },
  { name: 'FDA', icon: Globe2, color: 'text-gray-400' },
];

export default function Features() {
  return (
    <section className="lg:flex lg:min-h-screen">
      {/* LEFT — dark identity panel, certifications built in */}
      <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[#111111] px-8 py-20 text-center lg:h-screen lg:w-2/5 lg:px-16 lg:py-0">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#C89B3C]/10 blur-3xl"
        />
        <FadeUp className="relative">
          <span className="mb-5 block text-xs font-bold uppercase tracking-[0.3em] text-[#C89B3C]">
            Quality Assurance
          </span>
          <h2 className="mb-6 font-serif text-4xl leading-tight text-white md:text-5xl">
            The Misbah Standard
          </h2>
          <p className="mx-auto max-w-sm text-lg font-light text-gray-400">
            Uncompromising quality assurance across our entire global supply
            chain.
          </p>
        </FadeUp>

        <FadeUp delay={200} className="relative mt-14 w-full border-t border-white/10 pt-10">
          <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            Certified Standards
          </h3>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-6">
            {certs.map((cert) => {
              const Icon = cert.icon;
              return (
                <div key={cert.name} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15">
                    <Icon size={18} className={cert.color} strokeWidth={1.75} />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-white">
                    {cert.name}
                  </span>
                </div>
              );
            })}
          </div>
        </FadeUp>
      </div>

      {/* RIGHT — features fill the full remaining height, edge to edge */}
      <div className="flex flex-col lg:h-screen lg:w-3/5">
        {features.map((feat, index) => {
          const Icon = feat.icon;
          return (
            <FadeUp
              key={feat.title}
              delay={index * 150}
              className={`flex flex-1 items-center gap-6 border-b border-gray-100 px-8 py-14 last:border-b-0 md:gap-10 md:px-16 ${
                index % 2 === 1 ? 'bg-[#FAFAFA]' : 'bg-white'
              }`}
            >
              <span className="font-serif text-6xl text-gray-100 md:text-7xl">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${feat.bg}`}
              >
                <Icon className={feat.color} size={28} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="mb-2 font-serif text-2xl text-[#111111]">
                  {feat.title}
                </h4>
                <p className="max-w-md font-light leading-relaxed text-gray-500">
                  {feat.description}
                </p>
              </div>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}