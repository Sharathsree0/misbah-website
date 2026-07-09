import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Misbah Fair Trading Center",
  description: "Premium FMCG Products, Beverages, Snacks, Kunafa, Health Care and More.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className={inter.className} >{children}</body>
    </html>
  );
}
