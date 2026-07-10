'use client';

import { useEffect, useState } from 'react';

const images = [
  "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=1920&q=80",
];

export default function Gallery() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="gallery" className="relative overflow-hidden bg-[#111111] py-32">
      {/* Soft gold glow for warmth against the dark background */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#C89B3C]/10 blur-3xl"
      />

      <div className="relative mx-auto mb-20 max-w-[90rem] px-6 text-center md:px-12">
        <span className="mb-5 block text-xs font-semibold uppercase tracking-[0.35em] text-[#C89B3C]">
          Our Facilities
        </span>
        <h2 className="mb-6 font-serif text-5xl text-white md:text-6xl">
          Inside Misbah
        </h2>
        <p className="mx-auto max-w-2xl text-xl font-light text-gray-400">
          A glimpse into our world-class facilities, products, and processes.
        </p>
      </div>

      {/* Full-bleed auto-sliding showcase — breaks out of the max-w container to fill the viewport edge to edge */}
      <div className="relative left-1/2 h-screen w-screen -translate-x-1/2 overflow-hidden">
        {images.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Misbah facility ${index + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out motion-reduce:duration-0 ${
              index === active ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Subtle overlay so future overlaid text/UI stays readable */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-3">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              aria-label={`Show slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === active ? 'w-8 bg-[#C89B3C]' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}