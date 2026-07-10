import { notFound } from 'next/navigation';
import { getBrandTheme } from '@/lib/config/brandThemes';
import Link from 'next/link';

export default async function BrandLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ brandName: string }>;
}) {
  const resolvedParams = await params;
  const brand = getBrandTheme(resolvedParams.brandName);

  if (!brand) {
    notFound();
  }

  return (
    <div className={`min-h-screen ${brand.secondaryColor} transition-colors duration-700`}>
      
      {/* Dynamic Brand Navbar */}
      <nav className="fixed w-full z-50 py-4 px-6 md:px-12 bg-black/40 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[90rem] mx-auto flex justify-between items-center">
          
          <Link href={`/brands/${brand.id}`} className="flex flex-col group">
            <span 
              className="font-serif text-2xl font-bold tracking-widest transition-colors duration-300"
              style={{ color: brand.primaryColor.replace('text-[', '').replace(']', '') }}
            >
              {brand.name.toUpperCase()}
            </span>
          </Link>

          {/* Brand-Specific Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase text-white/80">
            <Link 
              href={`/brands/${brand.id}`} 
              className="hover:text-white transition-colors duration-300"
            >
              Home
            </Link>
            <Link 
              href={`/brands/${brand.id}/products`} 
              className="hover:text-white transition-colors duration-300"
            >
              Products
            </Link>
            <Link 
              href={`/brands/${brand.id}/about`} 
              className="hover:text-white transition-colors duration-300"
            >
              About
            </Link>
            <Link 
              href={`/brands/${brand.id}/gallery`} 
              className="hover:text-white transition-colors duration-300"
            >
              Gallery
            </Link>
          </div>

          {/* Distributor CTA */}
          <Link 
            href="/contact" 
            className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-white border border-white/20 hover:bg-white hover:text-black transition-all shadow-lg"
          >
            Distributor
          </Link>
          
        </div>
      </nav>

      {/* Main Brand Content */}
      <main className="pt-20">
        {children}
      </main>

    </div>
  );
}