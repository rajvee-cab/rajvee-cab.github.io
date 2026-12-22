'use client';
import { SITE_CONFIG } from '@/config/site';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  MapPin,
  Car,
  Route,
  Star,
  HelpCircle,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Facebook,
  Instagram,
} from 'lucide-react';
import { formatWhatsAppGeneral } from '@/utils/whatsapp';
import { trackCallClick, trackWhatsAppClick } from '@/utils/analytics';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Fleet & Rates', href: '/#cars' },
    { label: 'Routes (500+)', href: '/routes/' },
    { label: 'Travel Guides', href: '/blog/' },
    { label: 'Gujarat Network', href: '/#coverage' },
    { label: 'Reviews', href: '/#reviews' },
    { label: 'FAQ', href: '/#faq' },
  ];

  const cityHubs = [
    { name: 'Rajkot (HQ)', href: '/cab-service-rajkot/' },
    { name: 'Ahmedabad', href: '/cab-service-ahmedabad/' },
    { name: 'Surat', href: '/cab-service-surat/' },
    { name: 'Vadodara', href: '/cab-service-vadodara/' },
    { name: 'Gandhinagar', href: '/cab-service-gandhinagar/' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 transition-all duration-200 ${
          isScrolled ? 'shadow-2xl py-0' : 'shadow-md'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[68px] sm:h-[76px]">
            
            {/* Logo */}
            <Link href="/" className="shrink-0 flex items-center">
              <div className="relative h-9 sm:h-11 w-36 sm:w-48">
                <Image
                  src="/frontend/imgs/logo-w.png"
                  alt="Rajvee Cab"
                  fill
                  sizes="(max-width: 640px) 144px, 192px"
                  priority
                  className="object-contain object-left"
                />
              </div>
            </Link>

            {/* Desktop Navigation Links (xl screens: >= 1280px) */}
            <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 text-[13px] 2xl:text-[14px] font-semibold text-slate-200">
              <Link
                href="/"
                className="hover:text-amber-400 transition-colors py-1 relative group"
              >
                <span>Home</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-200 group-hover:w-full"></span>
              </Link>

              {/* Major City Hubs Dropdown */}
              <div className="relative group py-2">
                <button
                  type="button"
                  className="flex items-center gap-1 hover:text-amber-400 transition-colors text-[13px] 2xl:text-[14px] font-semibold text-slate-200 cursor-pointer"
                >
                  <span>Cities</span>
                  <ChevronDown className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-180 transition-transform duration-200" />
                </button>
                <div className="absolute top-full -left-2 w-52 py-2 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  {cityHubs.map((city, cIdx) => (
                    <Link
                      key={cIdx}
                      href={city.href}
                      className="block px-4 py-2 text-xs font-semibold text-slate-300 hover:text-amber-400 hover:bg-slate-800/80 transition"
                    >
                      {city.name} Cab Service
                    </Link>
                  ))}
                </div>
              </div>

              {navLinks.slice(1).map((link, idx) => (
                <Link
                  key={idx}
                  href={link.href}
                  className="hover:text-amber-400 transition-colors py-1 relative group"
                >
                  <span>{link.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-200 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            {/* Right Action Items */}
            <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
              
              {/* Phone Call Box (hidden on mobile, visible on sm and up) */}
              <div className="hidden sm:flex items-center gap-2 sm:gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="text-left leading-tight">
                  <div className="flex items-center gap-1 text-[9px] sm:text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    24x7 Available
                  </div>
                  <a
                    href={`tel:${SITE_CONFIG.phoneE164}`}
                    onClick={() => trackCallClick('navbar_header')}
                    aria-label={`Call Rajvee Cab at ${SITE_CONFIG.phoneDisplay}`}
                    className="text-xs sm:text-[13px] 2xl:text-[14px] font-bold text-white hover:text-amber-400 transition tracking-wide"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* WhatsApp Button (always visible, compact on mobile) */}
              <a
                href={formatWhatsAppGeneral('Cab Booking')}
                onClick={() => trackWhatsAppClick('navbar_header')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Rajvee Cab on WhatsApp"
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider shadow-md transition transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline sm:inline">WhatsApp</span>
              </a>

              {/* Hamburger Button for mobile, tablet & laptop (< xl) */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="xl:hidden p-2 rounded-xl text-slate-200 hover:text-amber-400 hover:bg-slate-800 transition cursor-pointer"
                aria-label="Toggle Navigation Menu"
              >
                {isOpen ? <X className="w-6 h-6 text-amber-400" /> : <Menu className="w-6 h-6 text-white" />}
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* Slide-over Mobile/Tablet Drawer Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm xl:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        >
          {/* Drawer Panel */}
          <div
            className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[340px] bg-slate-950 border-l border-slate-800 p-6 flex flex-col justify-between shadow-2xl z-50 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-5 border-b border-slate-800 mb-4">
                <div className="relative h-8 w-32">
                  <Image
                    src="/frontend/imgs/logo-w.png"
                    alt="Rajvee Cab"
                    fill
                    className="object-contain object-left"
                  />
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Navigation Links */}
              <nav className="space-y-1">
                {navLinks.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-semibold text-slate-200 hover:text-amber-400 hover:bg-slate-900 transition"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                  </Link>
                ))}

                {/* Major Gujarat Cities Links */}
                <div className="pt-3 pb-1 border-t border-slate-800/80 mt-2">
                  <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-2">
                    Gujarat City Cabs
                  </p>
                  <div className="grid grid-cols-2 gap-1.5 px-1">
                    {cityHubs.map((city, cIdx) => (
                      <Link
                        key={cIdx}
                        href={city.href}
                        onClick={() => setIsOpen(false)}
                        className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-amber-400 transition text-center"
                      >
                        {city.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>
            </div>

            {/* Drawer Bottom Contact Card */}
            <div className="pt-6 border-t border-slate-800 space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold uppercase tracking-wider mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  24x7 Booking Helpline
                </div>
                <a
                  href={`tel:${SITE_CONFIG.phoneE164}`}
                  onClick={() => {
                    trackCallClick('navbar_drawer');
                    setIsOpen(false);
                  }}
                  className="text-base font-black text-white hover:text-amber-400 transition block"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <p className="text-[11px] text-slate-400 m-0 mt-1">
                  Greenland Chokdi, Rajkot, Gujarat
                </p>
              </div>

              <a
                href={formatWhatsAppGeneral('Mobile Cab Booking')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackWhatsAppClick('navbar_drawer');
                  setIsOpen(false);
                }}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-center font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>

              <div className="flex items-center justify-center gap-2 pt-1">
                <a
                  href="https://www.facebook.com/rajveecab/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rajvee Cab on Facebook"
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-blue-400 hover:border-blue-500/40 text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
                >
                  <Facebook className="w-3.5 h-3.5 text-blue-500" />
                  <span>Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/rajveecab/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rajvee Cab on Instagram"
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-pink-400 hover:border-pink-500/40 text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-500" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
