import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, MessageSquare, Bike, Car, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface ConciergeModalProps {
  onClose: () => void;
}

export const ConciergeModal: React.FC<ConciergeModalProps> = ({ onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Scooter Rental Assistance');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSubmitted(true);
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      `Hello TS Grand Concierge,\n\nName: ${name || 'Guest'}\nPhone: ${phone}\nRequest: ${serviceType}\nMessage: ${message || 'I need information about my stay.'}`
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
          className="relative w-full max-w-xl bg-[#F7F5F2] text-[#1A1A1A] border border-[#E5E1D8] shadow-2xl rounded-3xl overflow-hidden my-8"
        >
          {/* Header */}
          <div className="bg-[#1A1A1A] text-white p-6 flex items-center justify-between border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B99A5E] block font-sans font-semibold">
                Personal Guest Assistance
              </span>
              <h3 className="font-serif text-2xl font-normal text-white">
                Concierge Desk
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 bg-white/10 rounded-full text-white/80 hover:text-white transition-colors cursor-pointer active:scale-90"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Quick Contact Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#FCFBF9] border border-[#E5E1D8] rounded-2xl shadow-xs">
              <a
                href={`tel:${HOTEL_INFO.phone}`}
                className="flex items-center space-x-3 p-3.5 bg-white border border-[#E5E1D8] hover:border-[#B99A5E] transition-all rounded-2xl shadow-xs active:scale-95"
              >
                <div className="p-2.5 bg-[#B99A5E]/10 text-[#B99A5E] rounded-full shadow-xs">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#7B7B7B] uppercase block">Direct Call</span>
                  <span className="text-xs font-semibold text-[#1A1A1A]">{HOTEL_INFO.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={`https://wa.me/919842388100`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-3.5 bg-white border border-[#E5E1D8] hover:border-[#25D366] transition-all rounded-2xl shadow-xs active:scale-95"
              >
                <div className="p-2.5 bg-[#25D366]/10 text-[#25D366] rounded-full shadow-xs">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#7B7B7B] uppercase block">WhatsApp Desk</span>
                  <span className="text-xs font-semibold text-[#1A1A1A]">+91 98423 88100</span>
                </div>
              </a>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#B99A5E] font-semibold block">
                  Send Assistance Request
                </span>

                <div>
                  <label className="block text-xs text-[#7B7B7B] mb-1 font-sans">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Radhika Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-[#E5E1D8] rounded-xl p-3 text-xs text-[#1A1A1A] focus:outline-hidden focus:border-[#B99A5E] shadow-xs min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#7B7B7B] mb-1 font-sans">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-[#E5E1D8] rounded-xl p-3 text-xs text-[#1A1A1A] focus:outline-hidden focus:border-[#B99A5E] shadow-xs min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#7B7B7B] mb-1 font-sans">Service Needed</label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full bg-white border border-[#E5E1D8] rounded-xl p-3 text-xs text-[#1A1A1A] focus:outline-hidden focus:border-[#B99A5E] shadow-xs min-h-[44px]"
                  >
                    <option value="Scooter Rental Assistance">Scooter Rental Assistance</option>
                    <option value="Private Parking Slot Reservation">Private Parking Slot Reservation</option>
                    <option value="Airport / Railway Station Transfer">Airport / Railway Station Transfer</option>
                    <option value="Early Check-In Request">Early Check-In Request</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#7B7B7B] mb-1 font-sans">Notes or Specific Questions</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Need 2 helmets with scooter delivery on Saturday morning."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white border border-[#E5E1D8] rounded-xl p-3 text-xs text-[#1A1A1A] focus:outline-hidden focus:border-[#B99A5E] shadow-xs"
                  />
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="submit"
                    className="py-3.5 bg-[#1A1A1A] hover:bg-[#B99A5E] text-white text-xs uppercase tracking-widest font-semibold transition-all flex items-center justify-center space-x-2 cursor-pointer rounded-2xl shadow-lg hover:shadow-xl active:scale-95 min-h-[44px]"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Request</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppClick}
                    className="py-3.5 bg-[#25D366] text-white text-xs uppercase tracking-widest font-semibold transition-all flex items-center justify-center space-x-2 cursor-pointer rounded-2xl shadow-lg hover:shadow-xl active:scale-95 min-h-[44px]"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Chat on WhatsApp</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#B99A5E] mx-auto" />
                <h4 className="font-serif text-2xl text-[#1A1A1A]">Request Received</h4>
                <p className="text-xs text-[#7B7B7B] leading-relaxed">
                  Our front desk manager has been notified. We will call or message you on {phone} within 15 minutes.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-widest font-semibold cursor-pointer rounded-full shadow-md active:scale-95"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
