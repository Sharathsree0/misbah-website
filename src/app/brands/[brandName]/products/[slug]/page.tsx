import { notFound } from 'next/navigation';
import { getBrandTheme } from '@/lib/config/brandThemes';
import Link from 'next/link';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ brandName: string; slug: string }>;
}) {
  const resolvedParams = await params;
  const brand = getBrandTheme(resolvedParams.brandName);

  if (!brand) {
    notFound();
  }

  // 1. Calculate the name first, before creating the object
  const formattedName = resolvedParams.slug.split('-').join(' ').toUpperCase();

  // 2. MOCK DATA: Now safely use formattedName inside the object
  const product = {
    name: formattedName,
    sku: `MSB-${resolvedParams.brandName.substring(0, 3).toUpperCase()}-001`,
    description: `Experience the pinnacle of quality with our signature ${formattedName}. Crafted under the strict ${brand.name} standard for discerning tastes globally.`,
    weight: "150g",
    ingredients: "Sourced globally. Contains premium base materials engineered for maximum freshness and quality.",
    nutrition: { energy: "350 kcal", protein: "12g", fat: "22g", carbs: "28g", sugar: "2g" }
  };
  return (
    <div className={`min-h-screen bg-[#F5F5F7] text-[#111111] pt-32 pb-24`}>
      <div className="max-w-[90rem] mx-auto px-6 md:px-12">
        
        {/* 1. PRODUCT HERO & 360 VIEWER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
          
          {/* Left: 360 Viewer Placeholder (Apple Style) */}
          <div className="h-[500px] md:h-[700px] bg-white rounded-[3rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col items-center justify-center relative overflow-hidden group">
            <i className={`fas fa-cube text-9xl text-gray-200 group-hover:scale-110 transition-transform duration-700 z-10 mb-8`}></i>
            <div className="font-bold text-[#111111] z-10 tracking-widest uppercase text-xs border border-gray-300 px-6 py-2 rounded-full backdrop-blur-sm bg-white/50 shadow-sm">
              Interactive 360° Viewer
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col justify-center">
            <span className={`${brand.primaryColor} text-xs font-bold tracking-[0.25em] uppercase mb-4`}>
              {brand.name} Collection
            </span>
            <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">
              {product.name}
            </h1>
            <p className="text-xl text-gray-500 font-light leading-relaxed mb-8">
              {product.description}
            </p>
            
            <div className="flex gap-8 mb-12 border-y border-gray-200 py-8">
              <div>
                <h4 className="text-gray-400 text-xs uppercase tracking-widest mb-1">Weight / Size</h4>
                <p className="font-bold text-lg">{product.weight}</p>
              </div>
              <div>
                <h4 className="text-gray-400 text-xs uppercase tracking-widest mb-1">SKU</h4>
                <p className="font-bold text-lg">{product.sku}</p>
              </div>
            </div>

            <Link 
              href="/contact" 
              className={`bg-[#111111] text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-opacity-80 transition-all inline-flex items-center justify-center gap-3 w-max`}
            >
              Distributor Inquiry <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>

        {/* 2. SPECS & NUTRITION TABLE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="font-serif text-3xl mb-8">Ingredients & Quality</h3>
            <p className="text-gray-500 leading-relaxed font-light mb-8">
              {product.ingredients}
            </p>
            {/* FAQ Accordion Placeholder */}
            <div className="border-t border-gray-200 pt-6">
              <h4 className="font-bold mb-2">Storage Instructions</h4>
              <p className="text-sm text-gray-500">Keep in a cool, dry place. Avoid direct sunlight.</p>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100">
            <h3 className="font-serif text-2xl mb-8 flex items-center gap-3">
              <i className={`fas fa-heart-pulse ${brand.primaryColor}`}></i> Nutritional Facts
            </h3>
            <div className="space-y-4">
              {Object.entries(product.nutrition).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                  <span className="capitalize text-gray-500 font-medium">{key}</span>
                  <span className="font-bold">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}