import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Maximize2, Users, Bed, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Room } from '../types';

interface RoomDetailModalProps {
  room: Room | null;
  onClose: () => void;
  onBook: (roomId: string) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({ room, onClose, onBook }) => {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  if (!room) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-[#F7F5F2] text-[#1A1A1A] border border-[#E5E1D8] shadow-2xl rounded-3xl overflow-hidden my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 bg-[#1A1A1A] text-white hover:bg-[#B99A5E] transition-colors rounded-full cursor-pointer shadow-lg active:scale-90"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Left: Image Carousel */}
            <div className="lg:col-span-7 bg-[#1A1A1A] relative aspect-[4/3] lg:aspect-auto">
              <img
                src={room.images[activeImgIndex]}
                alt={room.name}
                className="w-full h-full object-cover"
              />

              {/* Gallery Controls */}
              {room.images.length > 1 && (
                <div className="absolute bottom-4 right-4 z-10 flex items-center space-x-2 bg-black/70 backdrop-blur-md px-3 py-1.5 text-white border border-white/20 text-xs">
                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev - 1 + room.images.length) % room.images.length)}
                    className="p-1 hover:text-[#B99A5E] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span>{activeImgIndex + 1} / {room.images.length}</span>
                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev + 1) % room.images.length)}
                    className="p-1 hover:text-[#B99A5E] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Right: Content & Specs */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                {/* Header info */}
                <div className="flex items-center space-x-4 text-xs text-[#7B7B7B] uppercase tracking-wider mb-2">
                  <span>{room.sizeSqFt} sq ft</span>
                  <span>•</span>
                  <span>{room.maxOccupancy}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A] mb-2">
                  {room.name}
                </h3>

                <p className="font-serif italic text-xs text-[#B99A5E] mb-4">
                  "{room.tagline}"
                </p>

                <p className="font-sans text-xs text-[#1A1A1A]/80 font-light leading-relaxed mb-6">
                  {room.longDescription}
                </p>

                {/* Features List */}
                <div className="space-y-2 mb-6">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#7B7B7B] font-semibold block mb-2">
                    Room Specifications & Amenities
                  </span>
                  {room.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2 text-xs text-[#1A1A1A]/90 font-light">
                      <Check className="w-3.5 h-3.5 text-[#B99A5E] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price and Reserve */}
              <div className="pt-4 border-t border-[#E5E1D8] flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7B7B7B] block">Nightly Rate</span>
                  <span className="font-serif text-2xl font-normal text-[#1A1A1A]">
                    ₹{room.pricePerNight.toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onBook(room.id);
                  }}
                  className="px-6 py-3.5 bg-[#1A1A1A] hover:bg-[#B99A5E] text-white text-xs uppercase tracking-widest font-semibold transition-all flex items-center space-x-2 cursor-pointer rounded-2xl shadow-lg hover:shadow-xl active:scale-95 min-h-[44px]"
                >
                  <span>Reserve Room</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
