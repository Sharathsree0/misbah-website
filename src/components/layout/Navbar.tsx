"use client";

import { useEffect, useState } from "react";
import { Search, Globe, ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [brandMenu, setBrandMenu] = useState(false);

    const pathname = usePathname();
   
    const navLinks = [
        { title: "HOME", href: "/" },
        { title: "BRANDS", href: "#", hasMegaMenu: true },
        { title: "CATEGORIES", href: "#" },
        { title: "CORPORATE", href: "#" },
        { title: "GALLERY", href: "#" },
        { title: "CONTACT", href: "#" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

     if (pathname.startsWith('/brands/')) return null;
    // Smooth background transitions and bottom "pull" shadow effect

    const navbarClasses = isScrolled
        ? "bg-white/80 backdrop-blur-2xl border-b border-gray-200/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] py-3 translate-y-0"
        : "bg-transparent border-b border-transparent py-6 translate-y-0";

    const textColor = isScrolled ? "text-[#111111]" : "text-white";
    const subText = isScrolled ? "text-gray-500" : "text-white/70";

    const buttonClass = isScrolled
        ? "border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
        : "border border-white text-white hover:bg-white hover:text-gray-900";

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-in-out ${navbarClasses}`}
        >
            <nav className="mx-auto flex max-w-[90rem] items-center justify-between px-6 md:px-12 relative">

                {/* ================= Logo (Left Aligned) ================= */}
                <Link href="/" className="group flex items-center gap-3 w-48">
                    <img
                        src="/images/logo/misbah-logo.png"
                        alt="Misbah"
                        width={65}
                        height={65}
                    />
                    <div>
                        <h1
                            className={`font-serif text-[2rem] font-bold tracking-[0.15em] transition-all duration-300 group-hover:text-[#C89B3C] ${textColor}`}
                        >
                            MISBAH
                        </h1>
                        <p
                            className={`mt-1 text-[10px] uppercase tracking-[0.28em] transition-all duration-300 ${subText}`}
                        >
                            Fair Trading Center
                        </p>
                    </div>
                </Link>

                {/* ================= Desktop Menu (Centered Alignment with Fixed Spacing) ================= */}
                <div
                    className={`hidden lg:flex flex-1 justify-center items-center h-full gap-8 xl:gap-12 text-[13px] font-medium uppercase tracking-wide ${textColor}`}
                >
                    {navLinks.map((item) => (
                        <div
                            key={item.title}
                            className="group relative flex h-full items-center py-2"
                            onMouseEnter={() => item.hasMegaMenu && setBrandMenu(true)}
                            onMouseLeave={() => item.hasMegaMenu && setBrandMenu(false)}
                        >
                            <a
                                href={item.href}
                                className="flex items-center gap-1 hover:text-[#C89B3C] transition-colors duration-300"
                            >
                                {item.title}
                                {item.hasMegaMenu && (
                                    <ChevronDown
                                        size={14}
                                        className={`transition-transform duration-500 ease-out ${brandMenu ? "rotate-180" : ""
                                            }`}
                                    />
                                )}
                            </a>

                            {/* Hover Line */}
                            <span className="absolute bottom-0 left-0 h-px w-0 bg-current transition-all duration-500 group-hover:w-full"></span>

                            {/* ================= Mega Menu (Glassmorphism & Fixed Alignment) ================= */}
                            {item.hasMegaMenu && (
                                <div
                                    className={`absolute left-1/2 top-[calc(100%+1.5rem)] w-[900px] -translate-x-1/2 overflow-hidden rounded-3xl border border-white/30 bg-white/30 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-400 ease-out origin-top ${brandMenu
                                        ? "opacity-100 translate-y-0 scale-100 visible pointer-events-auto"
                                        : "opacity-0 translate-y-4 scale-95 invisible pointer-events-none"
                                        }`}
                                >
                                    <div className="grid grid-cols-4 gap-8 p-8">
                                        {/* Column 1 */}
                                        <div>
                                            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#C89B3C] drop-shadow-sm">
                                                Food & Beverage
                                            </h4>
                                            <ul className="space-y-3">
                                                <li>
                                                    <a href="#" className="font-serif text-base text-gray-900 hover:text-[#C89B3C] transition-colors">
                                                        Misbah Kunafa
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="font-serif text-base text-gray-900 hover:text-[#C89B3C] transition-colors">
                                                        Kurkos Snacks
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="font-serif text-base text-gray-900 hover:text-[#C89B3C] transition-colors">
                                                        Puro Drinks
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="font-serif text-base text-gray-900 hover:text-[#C89B3C] transition-colors">
                                                        Sajeeb Beverages
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>

                                        {/* Column 2 */}
                                        <div>
                                            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#C89B3C] drop-shadow-sm">
                                                Lifestyle & Care
                                            </h4>
                                            <ul className="space-y-3">
                                                <li>
                                                    <a href="#" className="font-serif text-base text-gray-900 hover:text-[#C89B3C] transition-colors">
                                                        Aqua Ionizer
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="font-serif text-base text-gray-900 hover:text-[#C89B3C] transition-colors">
                                                        Health Care
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="font-serif text-base text-gray-900 hover:text-[#C89B3C] transition-colors">
                                                        Personal Care
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="font-serif text-base text-gray-900 hover:text-[#C89B3C] transition-colors">
                                                        Home Care
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>

                                        {/* Featured Image */}
                                        <div className="col-span-2">
                                            <div className="group/image relative h-full min-h-[200px] overflow-hidden rounded-xl shadow-inner">
                                                <img
                                                    src="/images/navbar/featured.jpg"
                                                    alt="Featured"
                                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                                                <div className="absolute bottom-6 left-6">
                                                    <span className="mb-1 block text-[10px] uppercase tracking-[0.25em] text-[#C89B3C]">
                                                        Featured Brand
                                                    </span>
                                                    <h3 className="font-serif text-2xl text-white drop-shadow-md">
                                                        The Authentic
                                                        <br />
                                                        Kunafa Experience
                                                    </h3>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* ================= Right Side (Right Aligned) ================= */}
                <div className={`hidden lg:flex items-center justify-end gap-6 w-48 ${textColor}`}>
                    <button className="transition-all duration-300 hover:text-[#C89B3C]">
                        <Search size={18} />
                    </button>
                    <button className="flex items-center gap-2 transition-all duration-300 hover:text-[#C89B3C]">
                        <Globe size={17} />
                        <span className="text-xs tracking-wide">EN</span>
                    </button>
                    <button style={{ padding: '1rem 1rem', display: 'inline-block', lineHeight: '1'}}
                        className={`whitespace-nowrap rounded-full px-8 py-3 text-[10px] font-bold uppercase tracking-[0.15em] transition-all duration-500 ${buttonClass}`}
                    >
                        Distributor Portal
                    </button>
                </div>

                {/* ================= Mobile Toggle ================= */}
                <button
                    onClick={() => setMobileMenu(!mobileMenu)}
                    className={`lg:hidden ${textColor} transition-transform duration-300 active:scale-95`}
                >
                    {mobileMenu ? <X size={28} /> : <Menu size={28} />}
                </button>
            </nav>

            {/* ================= Mobile Menu ================= */}
            <div
                className={`lg:hidden transition-all duration-500 overflow-hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 ${mobileMenu ? "max-h-screen opacity-100 py-10" : "max-h-0 opacity-0 py-0"
                    }`}
            >
                <div className="flex flex-col space-y-8 px-8">
                    {navLinks.map((item) => (
                        <a
                            key={item.title}
                            href={item.href}
                            onClick={() => setMobileMenu(false)}
                            className="font-serif text-2xl text-gray-800 hover:text-[#C89B3C] transition-colors duration-300"
                        >
                            {item.title}
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
}