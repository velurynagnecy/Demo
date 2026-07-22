import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ShieldCheck, Calendar, Phone, Mail, User, Car, Bike, Sparkles, Download, MessageSquare } from 'lucide-react';
import { ROOMS_DATA, HOTEL_INFO } from '../data/hotelData';
import { BookingDetails } from '../types';

interface BookingConfirmationModalProps {
  initialRoomId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  onClose: () => void;
}

export const BookingConfirmationModal: React.FC<BookingConfirmationModalProps> = ({
  initialRoomId,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  onClose,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [step, setStep] = useState<'form' | 'confirmed'>('form');

  const [roomId, setRoomId] = useState(initialRoomId || ROOMS_DATA[0].id);
  const [checkIn, setCheckIn] = useState(initialCheckIn || todayStr);
  const [checkOut, setCheckOut] = useState(initialCheckOut || tomorrowStr);
  const [guests, setGuests] = useState(initialGuests || 2);

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [needsScooter, setNeedsScooter] = useState(false);
  const [needsParking, setNeedsParking] = useState(true);
  const [specialRequests, setSpecialRequests] = useState('');

  const selectedRoom = ROOMS_DATA.find((r) => r.id === roomId) || ROOMS_DATA[0];

  // Calculate nights
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const diffTime = Math.max(checkOutDate.getTime() - checkInDate.getTime(), 86400000);
  const totalNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const totalPrice = totalNights * selectedRoom.pricePerNight;

  // Generated confirmation reference
  const reservationRef = `TSG-${Math.floor(100000 + Math.random() * 900000)}`;

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestPhone) return;
    setStep('confirmed');
  };

  const handleWhatsAppConfirm = () => {
    const text = encodeURIComponent(
      `Hello TS Grand Hotel Reservations,\n\nI have submitted a booking request:\nReference: ${reservationRef}\nName: ${guestName}\nRoom: ${selectedRoom.name}\nCheck-In: ${checkIn}\nCheck-Out: ${checkOut}\nNights: ${totalNights}\nTotal: ₹${totalPrice.toLocaleString('en-IN')}\nScooter Rental: ${needsScooter ? 'Yes' : 'No'}\nPrivate Parking: ${needsParking ? 'Yes' : 'No'}`
    );
    window.open(`https://wa.me/919842388100?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4 }}
          className="relative w-full max-w-2xl bg-[#F7F5F2] text-[#1A1A1A] border border-[#E5E1D8] shadow-2xl rounded-3xl overflow-hidden my-8"
        >
          {/* Header Bar */}
          <div className="bg-[#1A1A1A] text-white p-6 flex items-center justify-between border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B99A5E] block font-sans font-semibold">
                TS Grand Puducherry
              </span>
              <h3 className="font-serif text-2xl font-normal text-white">
                {step === 'form' ? 'Complete Your Reservation' : 'Reservation Confirmed'}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 bg-white/10 rounded-full text-white/80 hover:text-white transition-colors cursor-pointer active:scale-90"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {step === 'form' ? (
            <form onSubmit={handleSubmitBooking} className="p-6 sm:p-8 space-y-6">
              
              {/* Selected Room Summary Box */}
              <div className="p-5 bg-[#FCFBF9] border border-[#E5E1D8] rounded-2xl shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7B7B7B] block">Selected Accommodation</span>
                  <h4 className="font-serif text-xl font-normal text-[#1A1A1A]">{selectedRoom.name}</h4>
                  <p className="text-xs text-[#7B7B7B] font-light">
                    {checkIn} to {checkOut} ({totalNights} {totalNights === 1 ? 'Night' : 'Nights'}) • {guests} {guests === 1 ? 'Guest' : 'Guests'}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] uppercase tracking-wider text-[#7B7B7B] block">Total Amount</span>
                  <span className="font-serif text-2xl font-normal text-[#1A1A1A]">₹{totalPrice.toLocaleString('en-IN')}</span>
                  <span className="text-[10px] text-[#7B7B7B] block">Taxes included</span>
                </div>
              </div>

              {/* Guest Information */}
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#B99A5E] font-semibold block">
                  Guest Details
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#7B7B7B] mb-1 font-sans">Full Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#7B7B7B] absolute left-3 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anand Krishnan"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full bg-white border border-[#E5E1D8] rounded-xl pl-9 pr-3 py-3 text-xs text-[#1A1A1A] focus:outline-hidden focus:border-[#B99A5E] shadow-xs min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#7B7B7B] mb-1 font-sans">Mobile Phone / WhatsApp *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#7B7B7B] absolute left-3 top-3.5" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full bg-white border border-[#E5E1D8] rounded-xl pl-9 pr-3 py-3 text-xs text-[#1A1A1A] focus:outline-hidden focus:border-[#B99A5E] shadow-xs min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs text-[#7B7B7B] mb-1 font-sans">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#7B7B7B] absolute left-3 top-3.5" />
                      <input
                        type="email"
                        placeholder="anand@example.com"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="w-full bg-white border border-[#E5E1D8] rounded-xl pl-9 pr-3 py-3 text-xs text-[#1A1A1A] focus:outline-hidden focus:border-[#B99A5E] shadow-xs min-h-[44px]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Complimentary Perks & Add-Ons */}
              <div className="space-y-3 pt-2 border-t border-[#E5E1D8]">
                <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#B99A5E] font-semibold block">
                  On-Site Assistance Options
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center space-x-3 p-3.5 bg-white border border-[#E5E1D8] rounded-2xl cursor-pointer hover:border-[#B99A5E] shadow-xs">
                    <input
                      type="checkbox"
                      checked={needsParking}
                      onChange={(e) => setNeedsParking(e.target.checked)}
                      className="accent-[#B99A5E] w-4 h-4"
                    />
                    <div className="text-xs">
                      <span className="font-semibold text-[#1A1A1A] block">Reserved Private Parking</span>
                      <span className="text-[10px] text-[#7B7B7B]">Complimentary secure courtyard space</span>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 p-3.5 bg-white border border-[#E5E1D8] rounded-2xl cursor-pointer hover:border-[#B99A5E] shadow-xs">
                    <input
                      type="checkbox"
                      checked={needsScooter}
                      onChange={(e) => setNeedsScooter(e.target.checked)}
                      className="accent-[#B99A5E] w-4 h-4"
                    />
                    <div className="text-xs">
                      <span className="font-semibold text-[#1A1A1A] block">Scooter Rental Delivery</span>
                      <span className="text-[10px] text-[#7B7B7B]">Gearless scooter delivered on arrival</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs text-[#7B7B7B] mb-1 font-sans">Special Requests or Arrival Time</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Arriving around 3 PM by car, prefer a high floor or quiet room."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full bg-white border border-[#E5E1D8] rounded-xl p-3 text-xs text-[#1A1A1A] focus:outline-hidden focus:border-[#B99A5E] shadow-xs"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 bg-[#1A1A1A] hover:bg-[#B99A5E] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-xl hover:shadow-2xl rounded-2xl cursor-pointer active:scale-95 min-h-[48px]"
              >
                Confirm Booking • Pay Upon Arrival
              </button>

              <p className="text-[10px] text-center text-[#7B7B7B] font-light">
                No credit card required upfront. You will receive an instant confirmation via phone/WhatsApp.
              </p>
            </form>
          ) : (
            /* Confirmed Screen */
            <div className="p-8 space-y-6 text-center">
              <div className="w-16 h-16 bg-[#B99A5E]/15 text-[#B99A5E] rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#B99A5E] font-semibold block mb-1">
                  Reference Code: {reservationRef}
                </span>
                <h3 className="font-serif text-3xl font-normal text-[#1A1A1A] mb-2">
                  Thank You, {guestName}!
                </h3>
                <p className="font-sans text-xs text-[#7B7B7B] max-w-md mx-auto leading-relaxed">
                  Your room reservation at TS Grand has been recorded. Our front desk team is preparing your room for arrival.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-[#FCFBF9] border border-[#E5E1D8] rounded-3xl p-6 text-left max-w-md mx-auto space-y-3 text-xs shadow-md">
                <div className="flex justify-between border-b border-[#E5E1D8] pb-2">
                  <span className="text-[#7B7B7B]">Accommodation</span>
                  <span className="font-medium text-[#1A1A1A]">{selectedRoom.name}</span>
                </div>
                <div className="flex justify-between border-b border-[#E5E1D8] pb-2">
                  <span className="text-[#7B7B7B]">Dates</span>
                  <span className="font-medium text-[#1A1A1A]">{checkIn} to {checkOut}</span>
                </div>
                <div className="flex justify-between border-b border-[#E5E1D8] pb-2">
                  <span className="text-[#7B7B7B]">Private Parking</span>
                  <span className="font-medium text-[#1A1A1A]">{needsParking ? 'Reserved' : 'Not Requested'}</span>
                </div>
                <div className="flex justify-between border-b border-[#E5E1D8] pb-2">
                  <span className="text-[#7B7B7B]">Scooter Rental</span>
                  <span className="font-medium text-[#1A1A1A]">{needsScooter ? 'Arranged' : 'Not Requested'}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="font-medium text-[#1A1A1A]">Total Payable at Check-In</span>
                  <span className="font-serif text-lg text-[#1A1A1A]">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleWhatsAppConfirm}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#25D366] text-white text-xs uppercase tracking-wider font-semibold transition-all rounded-2xl shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 cursor-pointer active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Confirmation via WhatsApp</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#1A1A1A] text-white text-xs uppercase tracking-wider font-semibold transition-all rounded-2xl shadow-md cursor-pointer active:scale-95"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
