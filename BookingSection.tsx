import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, BedDouble, ArrowRight, ShieldCheck, Car, Sparkles } from 'lucide-react';
import { ROOMS_DATA } from '../data/hotelData';

interface BookingSectionProps {
  onConfirmBooking: (details: {
    checkIn: string;
    checkOut: string;
    guests: number;
    roomId: string;
  }) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ onConfirmBooking }) => {
  // Today and Tomorrow default dates
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(2);
  const [selectedRoomId, setSelectedRoomId] = useState(ROOMS_DATA[0].id);

  const selectedRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmBooking({
      checkIn,
      checkOut,
      guests,
      roomId: selectedRoomId,
    });
  };

  return (
    <section id="book" className="py-24 lg:py-36 bg-[#1A1A1A] text-white relative overflow-hidden">
      {/* Background Decorative Lighting Effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B99A5E]/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#B99A5E]/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Large Typography Callout */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 text-[#B99A5E] text-[10px] uppercase tracking-[0.25em] font-sans mb-6 border border-white/15 rounded-full shadow-lg"
          >
            <Sparkles className="w-3 h-3" />
            <span>Direct Reservations & Best Rate Guarantee</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#F7F5F2] mb-6 text-balance drop-shadow-md"
          >
            Your Stay Begins Here.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="font-sans text-base sm:text-lg font-light text-white/80 max-w-2xl mx-auto leading-relaxed"
          >
            Reserve directly with TS Grand for zero booking fees, complimentary high-speed Wi-Fi, priority early check-in, and instant private parking access.
          </motion.p>
        </div>

        {/* Interactive Reservation Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="bg-[#242424] border border-white/20 p-6 sm:p-8 lg:p-10 shadow-2xl rounded-3xl max-w-5xl mx-auto backdrop-blur-md"
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            
            {/* Check-In Date */}
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-sans text-white/70 mb-2 font-medium">
                Check-In Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-white/20 text-white px-4 py-3.5 text-xs font-sans rounded-2xl focus:outline-hidden focus:border-[#B99A5E] transition-colors shadow-inner min-h-[44px]"
                  required
                />
              </div>
            </div>

            {/* Check-Out Date */}
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-sans text-white/70 mb-2 font-medium">
                Check-Out Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-white/20 text-white px-4 py-3.5 text-xs font-sans rounded-2xl focus:outline-hidden focus:border-[#B99A5E] transition-colors shadow-inner min-h-[44px]"
                  required
                />
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-sans text-white/70 mb-2 font-medium">
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-[#1A1A1A] border border-white/20 text-white px-4 py-3.5 text-xs font-sans rounded-2xl focus:outline-hidden focus:border-[#B99A5E] transition-colors shadow-inner min-h-[44px]"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests (Family)</option>
                <option value={5}>5+ Guests (Family Suite)</option>
              </select>
            </div>

            {/* Preferred Room */}
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-sans text-white/70 mb-2 font-medium">
                Accommodation
              </label>
              <select
                value={selectedRoomId}
                onChange={(e) => setSelectedRoomId(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-white/20 text-white px-4 py-3.5 text-xs font-sans rounded-2xl focus:outline-hidden focus:border-[#B99A5E] transition-colors shadow-inner min-h-[44px]"
              >
                {ROOMS_DATA.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} (₹{room.pricePerNight}/night)
                  </option>
                ))}
              </select>
            </div>

            {/* Submit CTA Button */}
            <div className="sm:col-span-2 lg:col-span-4 pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-[#B99A5E] hover:bg-[#A38448] text-white text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center space-x-3 shadow-2xl hover:shadow-2xl rounded-2xl sm:rounded-full cursor-pointer active:scale-95 min-h-[48px]"
              >
                <span>Confirm & Reserve • ₹{selectedRoom.pricePerNight.toLocaleString('en-IN')}/night</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-6 border-t border-white/10 text-xs text-white/80 font-light">
            <div className="flex items-center space-x-2 bg-white/5 p-3 rounded-2xl border border-white/5">
              <ShieldCheck className="w-4 h-4 text-[#B99A5E] shrink-0" />
              <span>Instant Confirmation</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 p-3 rounded-2xl border border-white/5">
              <Car className="w-4 h-4 text-[#B99A5E] shrink-0" />
              <span>Guaranteed On-Site Parking</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 p-3 rounded-2xl border border-white/5">
              <BedDouble className="w-4 h-4 text-[#B99A5E] shrink-0" />
              <span>Sanitized & Ready on Arrival</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
