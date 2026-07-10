import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css"; 
import Footer from "../components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

// Configure premium fonts
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair",
  display: "swap",
});

// Global SEO Metadata
export const metadata: Metadata = {
  title: "Misbah Fair Trading Center | Premium FMCG",
  description: "Delivering premium FMCG products across the world. A billion-dollar vision built on a legacy of quality, innovation, and trust.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body 
        className={`${inter.variable} ${playfair.variable} font-sans antialiased selection:bg-[#D62828] selection:text-white bg-white text-[#111111] overflow-x-hidden`}
      >
        <Navbar/>
        
        {children}
        
        {/* The global corporate footer */}
        <Footer />
      </body>
    </html>
  );
}