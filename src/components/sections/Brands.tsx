'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CakeSlice, Cookie, GlassWater, Droplet, ArrowRight } from 'lucide-react';
import kunafa from "../../../public/images/hero/hero7.jpg";
import aqua from "../../../public/images/brands/aqua1.jpg";
import drink from "../../../public/images/brands/drink1.jpg";
import kuru from "../../../public/images/brands/kur1.jpg";

// Native scroll-reveal: fades up + in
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
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Native scroll-reveal: slides in from a side (used for the image half)
const RevealSide = ({
  children,
  direction = 'left',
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
      className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${hiddenTranslate}`
        } ${className}`}
    >
      {children}
    </div>
  );
};

const brandCards = [
  {
    id: 'misbah-kunafa',
    name: 'Misbah',
    category: 'Premium Kunafa',
    description:
      'Golden, crisp, and rich — our signature kunafa brings authentic dessert craftsmanship to every table, made fresh for global markets.',
    icon: CakeSlice,
    iconColor: 'text-orange-500',
    bgColor: 'bg-orange-50',
    image: kunafa,
  },
  {
    id: 'kurkos',
    name: 'Kurkos',
    category: 'Snacks & Chips',
    description:
      'Bold flavors and a satisfying crunch — Kurkos keeps snack aisles exciting across every market we serve.',
    icon: Cookie,
    iconColor: 'text-yellow-500',
    bgColor: 'bg-yellow-50',
    image: kuru,
  },
  {
    id: 'puro',
    name: 'Puro',
    category: 'Fruit Drinks',
    description:
      'Refreshing, natural, and vibrant — Puro delivers real fruit taste in every bottle, no compromise.',
    icon: GlassWater,
    iconColor: 'text-blue-500',
    bgColor: 'bg-blue-50',
    image: drink,
  },
  {
    id: 'aqua-ionizer',
    name: 'Aqua',
    category: 'Ionizer Machines',
    description:
      'Advanced ionizing technology for healthier hydration, engineered for everyday wellness.',
    icon: Droplet,
    iconColor: 'text-cyan-500',
    bgColor: 'bg-cyan-50',
    image: aqua,
  },
];

export default function Brands() {
  return (
    <section id="brands">
      {/* Section intro */}
      <div className="bg-[#F5F5F7] py-28 md:py-32">
        <div className="mx-auto max-w-[90rem] px-6 text-center md:px-12">
          <FadeUp>
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.2em] text-[#D62828]">
              Our Portfolio
            </span>
            <h2 className="mb-6 font-serif text-5xl text-[#111111] md:text-7xl">
              A Universe of Brands
            </h2>
            <p className="mx-auto max-w-2xl text-xl font-light text-gray-500">
              Representing excellence across multiple categories, tailored for
              diverse consumer needs.
            </p>
          </FadeUp>
        </div>
      </div>

      {/* Full-screen alternating product sections */}
      {/* Full-screen alternating product sections */}
      {brandCards.map((brand, index) => {
        const Icon = brand.icon;
        const reversed = index % 2 === 1;

        return (
          // Changed 'Link' to 'div' and removed href
          <div key={brand.id} className="block">
            <div
              className={`relative flex min-h-screen w-full flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
                }`}
            >
              {/* Image half */}
              <RevealSide
                direction={reversed ? 'right' : 'left'}
                className="relative h-[50vh] w-full overflow-hidden lg:h-screen lg:w-1/2"
              >
                <img
                  src={brand.image.src}
                  alt={brand.name}
                  className="h-full w-full object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10" />
              </RevealSide>

              {/* Text half */}
              <div className="relative flex w-full items-center justify-center bg-white px-8 py-16 lg:h-screen lg:w-1/2 lg:px-16">
                <span className="pointer-events-none absolute right-8 top-8 font-serif text-[8rem] leading-none text-gray-100 lg:right-16 lg:top-16">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <FadeUp className="relative max-w-md">
                  <div
                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full ${brand.bgColor}`}
                  >
                    <Icon className={brand.iconColor} size={28} strokeWidth={1.5} />
                  </div>

                  <span className={`mb-3 block text-xs font-bold uppercase tracking-[0.3em] ${brand.iconColor}`}>
                    {brand.category}
                  </span>

                  <h3 className="mb-5 font-serif text-4xl text-[#111111] md:text-5xl">
                    {brand.name}
                  </h3>

                  <p className="mb-8 text-lg leading-relaxed text-gray-600">
                    {brand.description}
                  </p>

                  {/* The button/link text is still here for visuals, 
                      but it's no longer a clickable link */}
                  <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#111111]">
                    View Product <ArrowRight size={16} />
                  </span>
                </FadeUp>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

// 'use client';

// import React, { useEffect, useRef, useState } from 'react';
// import Link from 'next/link';
// import { CakeSlice, Cookie, GlassWater, Droplet, ArrowRight } from 'lucide-react';
// import kunafa from "../../../public/images/hero/hero7.jpg";
// import aqua from "../../../public/images/brands/aqua1.jpg";
// import drink from "../../../public/images/brands/drink1.jpg";
// import kuru from "../../../public/images/brands/kur1.jpg";

// // Native scroll-reveal: fades up + in
// const FadeUp = ({
//   children,
//   delay = 0,
//   className = '',
// }: {
//   children: React.ReactNode;
//   delay?: number;
//   className?: string;
// }) => {
//   const [isVisible, setIsVisible] = useState(false);
//   const ref = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.15 }
//     );
//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div
//       ref={ref}
//       className={`transition-all duration-1000 ease-out ${
//         isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
//       } ${className}`}
//       style={{ transitionDelay: `${delay}ms` }}
//     >
//       {children}
//     </div>
//   );
// };

// // Native scroll-reveal: slides in from a side (used for the image half)
// const RevealSide = ({
//   children,
//   direction = 'left',
//   className = '',
// }: {
//   children: React.ReactNode;
//   direction?: 'left' | 'right';
//   className?: string;
// }) => {
//   const [isVisible, setIsVisible] = useState(false);
//   const ref = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.15 }
//     );
//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   const hiddenTranslate = direction === 'left' ? '-translate-x-16' : 'translate-x-16';

//   return (
//     <div
//       ref={ref}
//       className={`transition-all duration-1000 ease-out ${
//         isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${hiddenTranslate}`
//       } ${className}`}
//     >
//       {children}
//     </div>
//   );
// };

// // NOTE: placeholder photos reused from your Gallery component — swap these
// // for real product photography for each brand before shipping.
// const brandCards = [
//   {
//     id: 'misbah-kunafa',
//     name: 'Misbah',
//     category: 'Premium Kunafa',
//     description:
//       'Golden, crisp, and rich — our signature kunafa brings authentic dessert craftsmanship to every table, made fresh for global markets.',
//     icon: CakeSlice,
//     iconColor: 'text-orange-500',
//     bgColor: 'bg-orange-50',
//     image:kunafa,
//   },
//   {
//     id: 'kurkos',
//     name: 'Kurkos',
//     category: 'Snacks & Chips',
//     description:
//       'Bold flavors and a satisfying crunch — Kurkos keeps snack aisles exciting across every market we serve.',
//     icon: Cookie,
//     iconColor: 'text-yellow-500',
//     bgColor: 'bg-yellow-50',
//     image:kuru,
//   },
//   {
//     id: 'puro',
//     name: 'Puro',
//     category: 'Fruit Drinks',
//     description:
//       'Refreshing, natural, and vibrant — Puro delivers real fruit taste in every bottle, no compromise.',
//     icon: GlassWater,
//     iconColor: 'text-blue-500',
//     bgColor: 'bg-blue-50',
//     image:drink,
//   },
//   {
//     id: 'aqua-ionizer',
//     name: 'Aqua',
//     category: 'Ionizer Machines',
//     description:
//       'Advanced ionizing technology for healthier hydration, engineered for everyday wellness.',
//     icon: Droplet,
//     iconColor: 'text-cyan-500',
//     bgColor: 'bg-cyan-50',
//     image:aqua,
//   },
// ];

// export default function Brands() {
//   return (
//     <section id="brands">
//       {/* Section intro */}
//       <div className="bg-[#F5F5F7] py-28 md:py-32">
//         <div className="mx-auto max-w-[90rem] px-6 text-center md:px-12">
//           <FadeUp>
//             <span className="mb-4 block text-xs font-bold uppercase tracking-[0.2em] text-[#D62828]">
//               Our Portfolio
//             </span>
//             <h2 className="mb-6 font-serif text-5xl text-[#111111] md:text-7xl">
//               A Universe of Brands
//             </h2>
//             <p className="mx-auto max-w-2xl text-xl font-light text-gray-500">
//               Representing excellence across multiple categories, tailored for
//               diverse consumer needs.
//             </p>
//           </FadeUp>
//         </div>
//       </div>

//       {/* Full-screen alternating product sections */}
//       {brandCards.map((brand, index) => {
//         const Icon = brand.icon;
//         const reversed = index % 2 === 1;

//         return (
//           <Link key={brand.id} href={`/brands/${brand.id}`} className="group block">
//             <div
//               className={`relative flex min-h-screen w-full flex-col ${
//                 reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
//               }`}
//             >
//               {/* Image half */}
//               <RevealSide
//                 direction={reversed ? 'right' : 'left'}
//                 className="relative h-[50vh] w-full overflow-hidden lg:h-screen lg:w-1/2"
//               >
//                 <img
//                   src={brand.image.src}
//                   alt={brand.name}
//                   className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//                 />
//                 <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/25" />
//               </RevealSide>

//               {/* Text half */}
//               <div className="relative flex w-full items-center justify-center bg-white px-8 py-16 lg:h-screen lg:w-1/2 lg:px-16">
//                 {/* faint index number for editorial feel */}
//                 <span className="pointer-events-none absolute right-8 top-8 font-serif text-[8rem] leading-none text-gray-100 lg:right-16 lg:top-16">
//                   {String(index + 1).padStart(2, '0')}
//                 </span>

//                 <FadeUp className="relative max-w-md">
//                   <div
//                     className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full ${brand.bgColor}`}
//                   >
//                     <Icon className={brand.iconColor} size={28} strokeWidth={1.5} />
//                   </div>

//                   <span className={`mb-3 block text-xs font-bold uppercase tracking-[0.3em] ${brand.iconColor}`}>
//                     {brand.category}
//                   </span>

//                   <h3 className="mb-5 font-serif text-4xl text-[#111111] md:text-5xl">
//                     {brand.name}
//                   </h3>

//                   <p className="mb-8 text-lg leading-relaxed text-gray-600">
//                     {brand.description}
//                   </p>

//                   <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#111111] transition-colors group-hover:text-[#D62828]">
//                     View Product{' '}
//                     <ArrowRight
//                       size={16}
//                       className="transition-transform group-hover:translate-x-1"
//                     />
//                   </span>
//                 </FadeUp>
//               </div>
//             </div>
//           </Link>
//         );
//       })}
//     </section>
//   );
// }