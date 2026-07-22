import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, ArrowUpRight, Clock, ShieldCheck, Heart } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenConcierge: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenConcierge }) => {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setIstTime(now.toLocaleTimeString('en-IN', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: 'Rooms', href: '#rooms' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Location', href: '#location' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <footer className="bg-[#141414] text-white pt-20 pb-12 border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Main Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand & Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-serif text-3xl tracking-[0.18em] uppercase font-semibold text-white block">
                TS Grand
              </span>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#B99A5E] mt-0.5">
                Puducherry • India
              </p>
            </div>

            <p className="text-xs text-white/70 font-light max-w-sm leading-relaxed">
              A modern boutique hotel offering quiet luxury, spacious air-conditioned sanctuaries, private gated parking, and thoughtful hospitality minutes from White Town and Promenade Beach.
            </p>

            {/* Live IST Local Time Display */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 border border-white/15 text-white/90 text-xs rounded-full shadow-md">
              <Clock className="w-3.5 h-3.5 text-[#B99A5E]" />
              <span className="text-[11px] font-mono font-medium">Puducherry Time: {istTime || '11:21 AM IST'}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B99A5E] font-semibold block">
              Navigation
            </span>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs text-white/80 hover:text-[#B99A5E] transition-colors flex items-center space-x-1"
                  >
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location Details */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B99A5E] font-semibold block">
              Concierge & Reservations
            </span>

            <div className="space-y-3 text-xs text-white/80 font-light">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#B99A5E] shrink-0 mt-0.5" />
                <span>{HOTEL_INFO.address}</span>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#B99A5E] shrink-0" />
                <a href={`tel:${HOTEL_INFO.phone}`} className="hover:text-[#B99A5E] transition-colors">
                  {HOTEL_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#B99A5E] shrink-0" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-[#B99A5E] transition-colors">
                  {HOTEL_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3 bg-[#B99A5E] hover:bg-[#A38448] text-white text-[11px] uppercase tracking-widest font-semibold transition-all cursor-pointer rounded-full shadow-lg hover:shadow-xl active:scale-95"
              >
                Book Your Stay
              </button>

              <button
                onClick={onOpenConcierge}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white text-white text-[11px] uppercase tracking-widest font-medium transition-all cursor-pointer rounded-full shadow-md active:scale-95"
              >
                Assistance
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/50 font-light space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} TS Grand Hotel Puducherry. All rights reserved.</p>

          <div className="flex items-center space-x-6 text-white/50">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms & Conditions</span>
            <span>•</span>
            <span>Hotel Rules</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
