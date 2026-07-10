"use client";

import { useEffect, useState } from "react";
import { Search, Globe, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [brandMenu, setBrandMenu] = useState(false);

  const pathname = usePathname();

  const navLinks = [
    { title: "HOME", href: "/#" },
    { title: "BRANDS", href: "#", hasMegaMenu: true },
    { title: "CORPORATE", href: "/#about" },
    { title: "CATEGORIES", href: "/#brands" },
    { title: "GALLERY", href: "/#gallery" },
    { title: "CONTACT", href: "/#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setBrandMenu(false);
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  if (pathname.startsWith("/brands/")) return null;

  const navbarClasses = isScrolled
    ? "bg-white/80 backdrop-blur-2xl border-b border-gray-200/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] py-3"
    : "bg-transparent border-b border-transparent py-6";

  const textColor = isScrolled ? "text-[#111111]" : "text-white";
  const subText = isScrolled ? "text-gray-500" : "text-white/70";
  const buttonClass = isScrolled
    ? "border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
    : "border border-white text-white hover:bg-white hover:text-gray-900";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-in-out ${navbarClasses}`}>
      <nav className="mx-auto flex max-w-[90rem] items-center justify-between px-6 md:px-12 relative">
        
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3 w-48">
          <img src="/images/logo/misbah-logo.png" alt="Misbah" width={65} height={65} />
          <div>
            <h1 className={`font-serif text-[2rem] font-bold tracking-[0.15em] transition-all duration-300 group-hover:text-[#C89B3C] ${textColor}`}>
              MISBAH
            </h1>
            <p className={`mt-1 text-[10px] uppercase tracking-[0.28em] transition-all duration-300 ${subText}`}>
              Fair Trading Center
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className={`hidden lg:flex flex-1 justify-center items-center h-full gap-8 xl:gap-12 text-[13px] font-medium uppercase tracking-wide ${textColor}`}>
          {navLinks.map((item) => (
            <div key={item.title} className="relative h-full flex items-center" onClick={(e) => e.stopPropagation()}>
              {item.hasMegaMenu ? (
                <button
                  onClick={() => setBrandMenu(!brandMenu)}
                  className="flex items-center gap-1 hover:text-[#C89B3C] transition-colors duration-300 uppercase"
                >
                  {item.title}
                  <ChevronDown size={14} className={`transition-transform duration-500 ${brandMenu ? "rotate-180" : ""}`} />
                </button>
              ) : (
                <Link href={item.href} className="hover:text-[#C89B3C] transition-colors duration-300">
                  {item.title}
                </Link>
              )}

              {/* Mega Menu Container */}
              {item.hasMegaMenu && (
                <div className={`absolute left-1/2 top-full w-[900px] -translate-x-1/2 pt-6 transition-all duration-300 ease-out origin-top ${brandMenu ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}>
                  <div className="rounded-2xl border-2 border-[#111111] bg-white p-8 shadow-2xl">
                    <div className="grid grid-cols-4 gap-8">
                      {/* Column 1 */}
                      <div>
                        <h4 className="mb-6 flex justify-center border-2 border-[#111111] bg-[#111111] py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
                          Food & Beverage
                        </h4>
                        <ul className="flex flex-col items-center space-y-3">
                          <li><Link href="/brands/misbah-kunafa" className="font-serif text-base text-gray-900 hover:text-[#C89B3C]">Misbah Kunafa</Link></li>
                          <li><Link href="/brands/kurkos" className="font-serif text-base text-gray-900 hover:text-[#C89B3C]">Kurkos Snacks</Link></li>
                          <li><Link href="/brands/puro" className="font-serif text-base text-gray-900 hover:text-[#C89B3C]">Puro Drinks</Link></li>
                        </ul>
                      </div>
                      {/* Column 2 */}
                      <div>
                        <h4 className="mb-6 flex justify-center border-2 border-[#111111] bg-[#111111] py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
                          Lifestyle & Care
                        </h4>
                        <ul className="flex flex-col items-center space-y-3">
                          <li><Link href="/brands/aqua-ionizer" className="font-serif text-base text-gray-900 hover:text-[#C89B3C]">Aqua Ionizer</Link></li>
                        </ul>
                      </div>
                      {/* Featured Image */}
                      <div className="col-span-2">
                        <Link href="/brands/misbah-kunafa" className="relative block h-full min-h-[200px] overflow-hidden rounded-lg shadow-inner">
                          <img src="/images/navbar/featured.jpg" alt="Featured" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <span className="text-white font-serif text-xl">The Authentic Kunafa Experience</span>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Actions */}
        <div className={`hidden lg:flex items-center justify-end gap-6 w-48 ${textColor}`}>
          <button className="transition-all duration-300 hover:text-[#C89B3C]"><Search size={18} /></button>
          <button className="flex items-center gap-2 transition-all duration-300 hover:text-[#C89B3C]">
            <Globe size={17} />
            <span className="text-xs tracking-wide">EN</span>
          </button>
          <Link href="/#contact" style={{ padding: '1rem 1rem', display: 'inline-block', lineHeight: '1' }} className={`whitespace-nowrap rounded-full px-8 py-3 text-[10px] font-bold uppercase tracking-[0.15em] transition-all duration-500 ${buttonClass}`}>
            Distributor Portal
          </Link>
        </div>
      </nav>
    </header>
  );
}