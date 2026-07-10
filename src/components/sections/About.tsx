'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const FONT_DISPLAY = "'Fraunces', 'Iowan Old Style', Georgia, serif";
const FONT_BODY = "'IBM Plex Sans', 'Inter', sans-serif";
const FONT_MONO = "'IBM Plex Mono', 'SF Mono', monospace";

const C = {
  paper: '#F6F1E4',
  paperDeep: '#EFE7D3',
  ink: '#1C2530',
  inkSoft: '#4A5568',
  brass: '#9C7A32',
  brassLight: '#C9A54D',
  stamp: '#7A2E22',
  line: '#DCD1B4',
};

const FadeUp = ({
  children,
  delay = 0,
  className = '',
  onVisible,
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
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onVisible]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out motion-reduce:transition-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const SettleIn = ({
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
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        isVisible ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 -rotate-12'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const RevealSide = ({
  children,
  direction = 'right',
  className = '',
}: {
  children: React.ReactNode;
  direction?: 'left' | 'right';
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
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const hiddenTranslate = direction === 'left' ? '-translate-x-16' : 'translate-x-16';
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out motion-reduce:transition-none ${
        isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${hiddenTranslate}`
      } ${className}`}
    >
      {children}
    </div>
  );
};

const AnimatedCounter = ({ target, startAnimating }: { target: number; startAnimating: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimating) return;
    let startTimestamp: number | null = null;
    const duration = 1600;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * target));
      if (progress < 1) window.requestAnimationFrame(step);
      else setCount(target);
    };
    window.requestAnimationFrame(step);
  }, [target, startAnimating]);

  return <span>{count}</span>;
};

const TradeSeal = () => (
  <div className="relative h-28 w-28 sm:h-36 sm:w-36">
    <svg
      viewBox="0 0 160 160"
      className="h-full w-full animate-[spin_50s_linear_infinite] motion-reduce:animate-none"
    >
      <defs>
        <path id="sealRing" d="M 80,80 m -62,0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0" />
      </defs>
      <circle
        cx="80"
        cy="80"
        r="76"
        fill="none"
        stroke={C.stamp}
        strokeWidth="1.5"
        strokeDasharray="1.5 5"
        opacity="0.6"
      />
      <circle cx="80" cy="80" r="62" fill="none" stroke={C.stamp} strokeWidth="1" opacity="0.8" />
      <text fontFamily={FONT_MONO} fontSize="8.4" letterSpacing="2.4" fill={C.stamp}>
        <textPath href="#sealRing" startOffset="0%">
          MISBAH FAIR TRADING CENTER &#8226; GLOBAL EXCELLENCE &#8226;
        </textPath>
      </text>
    </svg>

    {/* Fixed, upright center content */}
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
      <ShieldCheck size={18} color={C.stamp} strokeWidth={1.75} />
      <span
        className="mt-1 text-[9px] font-medium tracking-[0.2em]"
        style={{ fontFamily: FONT_MONO, color: C.ink }}
      >
        EST.
      </span>
      <span
        className="text-lg leading-none"
        style={{ fontFamily: FONT_DISPLAY, color: C.stamp }}
      >
        1999
      </span>
    </div>
  </div>
);

const About = () => {
  const [startCounters, setStartCounters] = useState(false);

  return (
    <section
      id="about"
      style={{ backgroundColor: C.paper }}
      className="relative flex min-h-screen items-center justify-center overflow-hidden py-20"
    >
      {/* faint route-line texture, stays as the background */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
      >
        <path
          d="M0,600 C200,500 300,650 480,540 C650,440 720,560 900,460 C1020,400 1100,470 1200,420"
          fill="none"
          stroke={C.brass}
          strokeWidth="2"
        />
        <path
          d="M0,160 C180,220 260,120 420,180 C600,250 760,140 940,210 C1040,250 1120,190 1200,220"
          fill="none"
          stroke={C.brass}
          strokeWidth="2"
        />
      </svg>

      {/* Centered Content Container */}
      <div
        className="relative z-10 flex flex-col items-center text-center"
        style={{ paddingLeft: 'clamp(1.5rem, 6vw, 6rem)', paddingRight: 'clamp(1.5rem, 5vw, 4rem)' }}
      >
        <FadeUp onVisible={(visible) => setStartCounters(visible)}>
          <span
            className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em]"
            style={{ fontFamily: FONT_MONO, color: C.brass }}
          >
            About Misbah
          </span>

          <h2
            className="mb-7 text-4xl leading-[1.15] sm:text-5xl lg:text-[4rem]"
            style={{ fontFamily: FONT_DISPLAY, color: C.ink }}
          >
            A heritage of{' '}
            <span style={{ color: C.stamp }}>global excellence.</span>
          </h2>

          <p
            className="mx-auto max-w-2xl text-base leading-relaxed sm:text-[17px]"
            style={{ fontFamily: FONT_BODY, color: C.inkSoft }}
          >
            Misbah Fair Trading Center is more than a distributor; we are
            curators of quality, bridging world-class manufacturing with
            discerning consumers globally.
          </p>
        </FadeUp>

        <FadeUp delay={150} className="mt-14 max-w-2xl">
          <div
            className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 border-t pt-8"
            style={{ borderColor: C.line }}
          >
            <div>
              <h4 className="text-3xl" style={{ fontFamily: FONT_DISPLAY, color: C.ink }}>
                <AnimatedCounter target={25} startAnimating={startCounters} />+
              </h4>
              <p
                className="mt-2 text-[11px] font-medium uppercase tracking-widest"
                style={{ fontFamily: FONT_MONO, color: C.inkSoft }}
              >
                Years in Trade
              </p>
            </div>

            <div className="h-10 w-px self-center" style={{ backgroundColor: C.line }} />

            <div>
              <h4 className="text-3xl" style={{ fontFamily: FONT_DISPLAY, color: C.ink }}>
                <AnimatedCounter target={15} startAnimating={startCounters} />+
              </h4>
              <p
                className="mt-2 text-[11px] font-medium uppercase tracking-widest"
                style={{ fontFamily: FONT_MONO, color: C.inkSoft }}
              >
                Global Markets
              </p>
            </div>

            <div className="h-10 w-px self-center" style={{ backgroundColor: C.line }} />

            <div>
              <h4 className="text-3xl" style={{ fontFamily: FONT_DISPLAY, color: C.brass }}>
                1999
              </h4>
              <p
                className="mt-2 text-[11px] font-medium uppercase tracking-widest"
                style={{ fontFamily: FONT_MONO, color: C.inkSoft }}
              >
                Founded
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default About;