import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface NavbarProps {
  onOpenBooking: (roomId?: string) => void;
  onOpenConcierge: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenConcierge }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Rooms', href: '#rooms' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Location', href: '#location' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F7F5F2]/95 backdrop-blur-md shadow-lg py-3.5 border-b border-[#E5E1D8]/80 text-[#1A1A1A]'
            : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Mark */}
          <a
            href="#"
            className="group flex flex-col focus:outline-hidden p-1 rounded-xl"
          >
            <span
              className={`font-serif text-2xl tracking-[0.18em] uppercase transition-colors duration-300 font-semibold ${
                isScrolled ? 'text-[#1A1A1A] group-hover:text-[#B99A5E]' : 'text-white group-hover:text-[#B99A5E]'
              }`}
            >
              TS Grand
            </span>
            <span
              className={`text-[9px] uppercase tracking-[0.3em] font-sans transition-colors duration-300 -mt-0.5 ${
                isScrolled ? 'text-[#7B7B7B]' : 'text-white/80'
              }`}
            >
              Puducherry
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 editorial-link py-2 px-1 ${
                  isScrolled ? 'text-[#1A1A1A]/80 hover:text-[#1A1A1A]' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={onOpenConcierge}
              className={`px-4 py-2.5 rounded-full text-xs tracking-wider uppercase flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-xs hover:shadow-md ${
                isScrolled ? 'bg-white/80 hover:bg-white text-[#1A1A1A] border border-[#E5E1D8]' : 'bg-black/30 hover:bg-black/50 text-white border border-white/20'
              }`}
              title="Concierge & Scooter Assistance"
            >
              <Phone className="w-3.5 h-3.5 text-[#B99A5E]" />
              <span>Assistance</span>
            </button>

            <button
              onClick={() => onOpenBooking()}
              className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#B99A5E] text-white transition-all duration-300 text-xs font-semibold tracking-[0.15em] uppercase border border-transparent rounded-full cursor-pointer shadow-md hover:shadow-xl active:scale-95"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Trigger Button & Book CTA */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => onOpenBooking()}
              className="px-4 py-2.5 bg-[#B99A5E] hover:bg-[#A38448] text-white text-[11px] font-semibold tracking-widest uppercase cursor-pointer rounded-full shadow-md active:scale-95 transition-all"
            >
              Book
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2.5 rounded-full transition-all duration-300 focus:outline-hidden cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center ${
                isScrolled ? 'bg-white text-[#1A1A1A] shadow-xs border border-[#E5E1D8]' : 'bg-black/40 text-white border border-white/20'
              }`}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-[#F7F5F2] text-[#1A1A1A] flex flex-col justify-between px-6 py-8 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#E5E1D8] pb-5">
              <div>
                <span className="font-serif text-2xl tracking-[0.18em] uppercase font-semibold text-[#1A1A1A]">
                  TS Grand
                </span>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#7B7B7B]">
                  Puducherry
                </p>
              </div>

              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-3 bg-[#EAE6DF] rounded-full text-[#1A1A1A] focus:outline-hidden cursor-pointer shadow-xs min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Close navigation"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="my-8 flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.04 }}
                  className="text-2xl font-serif tracking-wider text-[#1A1A1A] hover:text-[#B99A5E] flex items-center justify-between p-3 rounded-2xl bg-white/60 hover:bg-white shadow-xs border border-[#E5E1D8]/60 active:scale-98 transition-all"
                >
                  <span className="ml-2">{link.name}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#B99A5E]" />
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#E5E1D8] pt-6 space-y-4">
              <div className="text-xs text-[#7B7B7B] space-y-1 bg-white p-4 rounded-2xl border border-[#E5E1D8] shadow-xs">
                <p>{HOTEL_INFO.address}</p>
                <p className="text-[#1A1A1A] font-medium pt-1">{HOTEL_INFO.phoneDisplay}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenConcierge();
                  }}
                  className="w-full py-3.5 border border-[#1A1A1A] text-[#1A1A1A] text-xs uppercase tracking-widest font-semibold cursor-pointer rounded-2xl shadow-xs active:scale-95 transition-all"
                >
                  Concierge
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#B99A5E] text-white text-xs uppercase tracking-widest font-semibold cursor-pointer rounded-2xl shadow-lg active:scale-95 transition-all"
                >
                  Book Stay
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
