import Link from 'next/link';
import { MapPin, Mail, Phone } from 'lucide-react';
import { SiFacebook, SiInstagram } from '@icons-pack/react-simple-icons';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Brands', href: '/brands' },
  { label: 'Categories', href: '/categories' },
  { label: 'Corporate', href: '/corporate' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/#contact' },
];

const brands = [
  'Misbah Premium Kunafa',
  'Kurkos Snacks',
  'Puro Fruit Drinks',
  'Aqua Ionizer',
];

const socials = [
  { icon: SiFacebook, label: 'Facebook', href: '#' },
  { icon: SiInstagram, label: 'Instagram', href: '#' }
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      {/* thin gold accent line at the very top */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C89B3C] to-transparent" />

      <div className="mx-auto max-w-[90rem] px-6 py-16 md:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl tracking-wide">MISBAH</h3>
            <p className="mb-6 mt-1 text-[10px] uppercase tracking-[0.3em] text-[#C89B3C]">
              Fair Trading Center
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-gray-400">
              A UAE-based FMCG trading and distribution company connecting
              trusted manufacturers with markets across the world.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-gray-400 transition-colors hover:border-[#C89B3C] hover:text-[#C89B3C]"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-gray-300">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 transition-colors hover:text-[#C89B3C]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-gray-300">
              Our Brands
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {brands.map((brand) => (
                <li key={brand}>{brand}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-gray-300">
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#C89B3C]" />
                Business Bay, Office 402, Dubai, UAE
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-[#C89B3C]" />
                sales@misbahtrading.com
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-[#C89B3C]" />
                +971 4 XXX XXXX
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-gray-500 sm:flex-row">
          <p>© 2026 Misbah Fair Trading Center. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-[#C89B3C]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#C89B3C]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}