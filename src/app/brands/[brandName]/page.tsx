import { notFound } from 'next/navigation';
import { getBrandTheme } from '@/lib/config/brandThemes';
import Link from 'next/link';

export default async function BrandLandingPage({
  params,
}: {
  params: Promise<{ brandName: string }>;
}) {
  const resolvedParams = await params;
  const brand = getBrandTheme(resolvedParams.brandName);

  if (!brand) {
    notFound();
  }

  return (
    <div className="relative w-full">
      
      {/* 1. CINEMATIC BRAND HERO */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60 scale-105"
            src={brand.bgVideo}
          />
          {/* Overlay Gradient for Text Readability */}
          <div className={`absolute inset-0 bg-gradient-to-t from-${brand.secondaryColor.replace('bg-', '')} via-black/50 to-black/80`} />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <h1 className={`font-serif text-6xl md:text-8xl lg:text-9xl font-bold leading-none mb-6 drop-shadow-2xl ${brand.primaryColor}`}>
            {brand.name}
          </h1>
          <p className="text-xl md:text-3xl font-light text-white mb-12 tracking-wide">
            {brand.tagline}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href={`/brands/${brand.id}/products`}
              className={`bg-white text-black px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]`}
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      {/* 2. BRAND FEATURES & STORY */}
      <section className={`py-32 px-6 md:px-12 ${brand.secondaryColor} text-white`}>
        <div className="max-w-[90rem] mx-auto text-center">
          <span className={`${brand.primaryColor} text-sm font-bold tracking-[0.2em] uppercase mb-4 block`}>
            The {brand.name} Standard
          </span>
          <h2 className="font-serif text-4xl md:text-6xl mb-20 leading-tight">
            Crafted for <br /> Uncompromising Excellence.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brand.features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white/5 border border-white/10 p-12 rounded-[2rem] backdrop-blur-md hover:-translate-y-2 transition-transform duration-500"
              >
                <div className={`w-16 h-16 rounded-full mb-8 flex items-center justify-center mx-auto bg-black/50 border border-white/10`}>
                  <span className={`text-2xl ${brand.primaryColor}`}>0{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold tracking-wide mb-4">{feature}</h3>
                <p className="text-white/60 font-light text-sm leading-relaxed">
                  Premium sourcing and rigorous quality control ensure every product meets our global standards.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}