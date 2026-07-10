"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

import hero1 from "../../../public/images/hero/hero8.jpg";
import hero2 from "../../../public/images/hero/hero5.jpg";
import hero3 from "../../../public/images/hero/hero7.jpg";
import hero4 from "../../../public/images/hero/hero8.jpg";

const slides = [
  { image: hero1, alt: "Misbah warehouse and logistics fleet" },
  { image: hero2, alt: "Premium FMCG products on display" },
  { image: hero3, alt: "Global shipping and distribution network" },
  { image: hero4, alt: "Misbah retail partner storefront" },
];

const AUTOPLAY_MS = 6000;

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_MS);

    return () => clearInterval(interval);
  }, [isPaused, prefersReducedMotion]);

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Misbah highlights"
    >
      {/* Background Slider */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.alt}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${currentImage === index ? "opacity-100" : "opacity-0"
              }`}
            aria-hidden={currentImage !== index}
          >
            <motion.div
              className="relative h-full w-full"
              animate={
                currentImage === index && !prefersReducedMotion
                  ? { scale: 1.12 }
                  : { scale: 1 }
              }
              initial={{ scale: 1 }}
              transition={{ duration: AUTOPLAY_MS / 1000 + 1.5, ease: "linear" }}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-6 py-32">
        <div className="max-w-4xl text-center text-white">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-4 inline-flex rounded-full border border-[#C89B3C]/40 bg-white/5 px-5 py-2 backdrop-blur-md"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C89B3C]">
              Premium FMCG Distribution
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="font-serif text-3xl font-medium leading-tight text-white/90 md:text-5xl lg:text-[58px]"
          >
            Delivering Premium
            <br />
            <span className="bg-gradient-to-r from-white via-[#E8D5A3] to-[#C89B3C] bg-clip-text text-transparent">
              Brands Worldwide
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/60 md:text-lg"
          >
            Misbah Fair Trading Center connects trusted international brands
            with global markets through premium FMCG distribution, quality
            assurance and reliable supply chain solutions.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{
              marginTop: "1rem",
              marginBottom:"2rem"
            }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/products"
              style={{
                padding: '0.1rem 0.75rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              className="rounded-full border border-white/30 bg-white/10 px-7 py-3 font-semibold backdrop-blur-md transition duration-300 hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Explore Products
            </Link>

            <Link
              href="/distributor-portal"
              style={{
                padding: '0.1rem 0.75rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              className="rounded-full border border-white/30 bg-white/10 px-7 py-3 font-semibold backdrop-blur-md transition duration-300 hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Become a Distributor
            </Link>
          </motion.div>

          {/* Trust Numbers */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="my-20 flex flex-wrap justify-center gap-10"
          >
            {[
              { value: "25+", label: "Years Experience" },
              { value: "15+", label: "Countries" },
              { value: "100+", label: "Products" },
            ].map((stat) => (
              <div key={stat.label}>
                <h3 className="text-3xl font-light text-[#C89B3C]">
                  {stat.value}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2.5">
        {slides.map((slide, index) => (
          <button
            key={slide.alt}
            onClick={() => setCurrentImage(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={currentImage === index}
            className="group/dot rounded-full p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${currentImage === index
                ? "h-1.5 w-6 bg-[#C89B3C]"
                : "h-1.5 w-1.5 bg-white/40 group-hover/dot:bg-white/70"
                }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}