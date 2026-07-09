'use client';

import React, { useEffect, useRef, useState } from 'react';

// ----------------------------------------------------------------------
// Helper 1: Native Scroll Reveal Component (Replaces GSAP ScrollTrigger)
// ----------------------------------------------------------------------
const FadeUp = ({ 
  children, 
  delay = 0, 
  className = '',
  onVisible 
}: { 
  children: React.ReactNode; 
  delay?: number; 
  className?: string;
  onVisible?: (visible: boolean) => void;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (onVisible) onVisible(true);
          observer.disconnect(); // Trigger only once
        }
      },
      { threshold: 0.15 } // Triggers when 15% of the element is visible
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onVisible]);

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

// ----------------------------------------------------------------------
// Helper 2: Native Number Counter Component
// ----------------------------------------------------------------------
const AnimatedCounter = ({ target, startAnimating }: { target: number; startAnimating: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimating) return;

    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function (easeOutExpo) for a smooth slow-down at the end
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target); // Ensure it ends exactly on the target number
      }
    };

    window.requestAnimationFrame(step);
  }, [target, startAnimating]);

  return <span>{count}</span>;
};

// ----------------------------------------------------------------------
// Main About Section
// ----------------------------------------------------------------------
const About = () => {
  const [startCounters, setStartCounters] = useState(false);

  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-light rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-[90rem] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center mb-32">
          
          {/* Left Content Area */}
          <FadeUp 
            className="w-full lg:w-1/2" 
            onVisible={(visible) => setStartCounters(visible)}
          >
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-brand-charcoal mb-8 leading-[1.1]">
              A Heritage of <br />
              <span className="text-brand-red">Global Excellence.</span>
            </h2>
            <p className="text-brand-gray text-xl leading-relaxed mb-10 font-light">
              Misbah Fair Trading Center is more than a distributor; we are curators of quality. Our mission is to bridge the gap between world-class manufacturing and discerning consumers globally. From authentic culinary delights to advanced wellness technology, we set the benchmark for FMCG distribution.
            </p>
            
            <div className="flex gap-8">
              <div>
                <h4 className="font-serif text-4xl text-brand-charcoal mb-2">
                  <AnimatedCounter target={25} startAnimating={startCounters} />+
                </h4>
                <p className="text-xs uppercase tracking-widest text-brand-gray font-bold">
                  Years Experience
                </p>
              </div>
              <div>
                <h4 className="font-serif text-4xl text-brand-charcoal mb-2">
                  <AnimatedCounter target={15} startAnimating={startCounters} />+
                </h4>
                <p className="text-xs uppercase tracking-widest text-brand-gray font-bold">
                  Global Markets
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Right Image Area */}
          <FadeUp className="w-full lg:w-1/2 relative" delay={200}>
            <div className="aspect-square md:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative">
              {/* Replace with next/image if preferred */}
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
                alt="Corporate Environment"
                className="w-full h-full object-cover"
              />
              
              {/* Floating Glass Badge */}
              <div className="absolute bottom-10 -left-10 md:-left-16 bg-white/85 backdrop-blur-md border border-white/80 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] p-6 rounded-2xl max-w-xs animate-[float_6s_ease-in-out_infinite]">
                <div className="flex items-center gap-4 mb-2">
                  <i className="fas fa-star text-brand-gold"></i>
                  <i className="fas fa-star text-brand-gold"></i>
                  <i className="fas fa-star text-brand-gold"></i>
                  <i className="fas fa-star text-brand-gold"></i>
                  <i className="fas fa-star text-brand-gold"></i>
                </div>
                <p className="text-sm font-medium text-brand-charcoal">
                  &quot;Setting the gold standard in global product distribution.&quot;
                </p>
              </div>
            </div>
          </FadeUp>

        </div>
      </div>
    </section>
  );
};

export default About;