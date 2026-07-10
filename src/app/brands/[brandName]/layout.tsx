import { notFound } from 'next/navigation';
import { getBrandTheme } from '@/lib/config/brandThemes';
import Link from 'next/link';

// Next.js 15 requires params to be treated as a Promise in Server Components
export default async function BrandLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ brandName: string }>;
}) {
  // Await the dynamic parameters
  const resolvedParams = await params;
  const brand = getBrandTheme(resolvedParams.brandName);

  // If the URL is /brands/fake-brand, throw a 404
  if (!brand) {
    notFound();
  }

  return (
    <div className={`min-h-screen ${brand.secondaryColor} transition-colors duration-700`}>
      
      {/* Dynamic Brand Navbar 
        Notice how it dynamically injects the primaryColor from our Data Brain
      */}
      <nav className="fixed w-full z-50 py-4 px-6 md:px-12 bg-black/40 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[90rem] mx-auto flex justify-between items-center">
          
          <Link href={`/brands/${brand.id}`} className="flex flex-col">
            <span className={`font-serif text-2xl font-bold tracking-widest ${brand.primaryColor}`}>
              {brand.name.toUpperCase()}
            </span>
          </Link>

          {/* Brand-Specific Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase text-white/80">
            <Link href={`/brands/${brand.id}`} className={`hover:${brand.primaryColor} transition-colors`}>Home</Link>
            <Link href={`/brands/${brand.id}/products`} className={`hover:${brand.primaryColor} transition-colors`}>Products</Link>
            <Link href={`/brands/${brand.id}/about`} className={`hover:${brand.primaryColor} transition-colors`}>About</Link>
            <Link href={`/brands/${brand.id}/gallery`} className={`hover:${brand.primaryColor} transition-colors`}>Gallery</Link>
          </div>

          <Link 
            href="/contact" 
            className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-white border border-white/20 hover:bg-white hover:text-black transition-all"
          >
            Distributor
          </Link>
          
        </div>
      </nav>

      {/* The specific page content (Hero, Product Grid, etc.) will render here */}
      <main className="pt-20">
        {children}
      </main>

    </div>
  );
}