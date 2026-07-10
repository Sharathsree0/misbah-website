import { notFound } from 'next/navigation';
import { getBrandTheme } from '@/lib/config/brandThemes';
import Link from 'next/link';

export default async function BrandLandingPage({
  params,
}: {
  params: Promise<{ brandName: string }>;
}) {
  const { brandName } = await params;
  const brand = getBrandTheme(brandName);

  if (!brand) notFound();

  return (
    <main className="bg-[#111111] text-white min-h-screen selection:bg-white selection:text-black">
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Ambient Glow / Background Fallback */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#8B0000]/40 via-[#111111]/80 to-[#111111] z-0"></div>
        
        <div className="relative z-10 text-center px-6 flex flex-col items-center w-full max-w-5xl">
          <h1 className="font-serif text-6xl md:text-[8rem] font-bold mb-6 tracking-tight drop-shadow-2xl text-white leading-none">
            {brand.name}
          </h1>
          <p className="text-xl md:text-3xl font-light text-gray-300 mb-12 max-w-2xl">
            {brand.tagline || "Unstoppable Crunch, Unforgettable Flavor."}
          </p>
          
          <Link 
            href={`/brands/${brand.id}/products/spicy-bbq`} // Points to your dynamic product page
            className="rounded-full bg-white text-[#111111] px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:scale-105 transition-transform duration-500 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
          >
            Explore Products
          </Link>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 animate-pulse flex flex-col items-center gap-2 z-10">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Discover</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent"></div>
        </div>
      </section>

      {/* 2. The Standard Section (Fixed Spacing & Overlap) */}
      <section className="py-32 px-6 md:px-12 max-w-[90rem] mx-auto text-center relative z-10 bg-[#111111]">
        <span className="text-[#C89B3C] text-xs font-bold tracking-[0.3em] uppercase mb-8 block">
          The {brand.name} Standard
        </span>
        <h2 className="font-serif text-5xl md:text-7xl mb-24 max-w-4xl mx-auto leading-tight text-white">
          Crafted for Uncompromising Excellence.
        </h2>
        
        <div className="grid md:grid-cols-3 gap-16 mt-12 text-left">
          {/* Feature 1 */}
          <div className="border-t border-white/10 pt-8 hover:-translate-y-2 transition-transform duration-500">
            <span className="text-5xl font-serif text-white/10 block mb-6">01</span>
            <h3 className="text-2xl font-bold mb-4 text-white">Perfect Crunch</h3>
            <p className="text-gray-400 font-light leading-relaxed text-lg">
              Premium sourcing and rigorous quality control ensure every product meets our global standards.
            </p>
          </div>
          
          {/* Feature 2 */}
          <div className="border-t border-white/10 pt-8 hover:-translate-y-2 transition-transform duration-500">
            <span className="text-5xl font-serif text-white/10 block mb-6">02</span>
            <h3 className="text-2xl font-bold mb-4 text-white">Bold Flavors</h3>
            <p className="text-gray-400 font-light leading-relaxed text-lg">
              Developed by culinary experts to deliver an unforgettable taste experience in every single bite.
            </p>
          </div>
          
          {/* Feature 3 */}
          <div className="border-t border-white/10 pt-8 hover:-translate-y-2 transition-transform duration-500">
            <span className="text-5xl font-serif text-white/10 block mb-6">03</span>
            <h3 className="text-2xl font-bold mb-4 text-white">Party Ready</h3>
            <p className="text-gray-400 font-light leading-relaxed text-lg">
              Packaged with advanced sealing technology to preserve absolute freshness worldwide.
            </p>
          </div>
        </div>
      </section>
      
    </main>
  );
}