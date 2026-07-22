import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Maximize2, Users, Bed, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';
import { ROOMS_DATA } from '../data/hotelData';
import { Room } from '../types';

interface RoomShowcaseProps {
  onSelectRoom: (room: Room) => void;
  onBookRoom: (roomId: string) => void;
}

export const RoomShowcase: React.FC<RoomShowcaseProps> = ({ onSelectRoom, onBookRoom }) => {
  const [activeImageIndexMap, setActiveImageIndexMap] = useState<Record<string, number>>({});

  const handleNextImage = (e: React.MouseEvent, roomId: string, totalImages: number) => {
    e.stopPropagation();
    setActiveImageIndexMap((prev) => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) + 1) % totalImages,
    }));
  };

  const handlePrevImage = (e: React.MouseEvent, roomId: string, totalImages: number) => {
    e.stopPropagation();
    setActiveImageIndexMap((prev) => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) - 1 + totalImages) % totalImages,
    }));
  };

  return (
    <section id="rooms" className="py-24 lg:py-36 bg-[#FCFBF9] text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-8 border-b border-[#E5E1D8]">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#B99A5E] font-medium block mb-3">
              Sanctuaries of Quiet Rest
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#1A1A1A] tracking-tight">
              Accommodations
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-md font-sans text-sm text-[#7B7B7B] leading-relaxed font-light">
            Designed with natural teak, acoustic glazing, and rain showers. Each room offers a quiet escape after exploring the coastal streets.
          </p>
        </div>

        {/* Large Editorial Room Layouts */}
        <div className="space-y-28 lg:space-y-36">
          {ROOMS_DATA.map((room, index) => {
            const currentImgIndex = activeImageIndexMap[room.id] || 0;
            const isEven = index % 2 === 0;

            return (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Room Photography Panel - Takes 7 Cols */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative aspect-[16/11] w-full overflow-hidden shadow-2xl rounded-3xl bg-[#EAE6DF] group border border-[#E5E1D8]">
                    <img
                      src={room.images[currentImgIndex]}
                      alt={`${room.name} interior photography`}
                      className="w-full h-full object-cover img-editorial-zoom rounded-3xl"
                      loading="lazy"
                    />

                    {/* Badge */}
                    {room.badge && (
                      <div className="absolute top-5 left-5 z-10 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.2em] px-4 py-2 font-semibold rounded-full shadow-lg">
                        {room.badge}
                      </div>
                    )}

                    {/* Price Tag Overlay */}
                    <div className="absolute bottom-5 left-5 z-10 bg-[#F7F5F2]/95 backdrop-blur-md px-5 py-3 border border-[#E5E1D8] rounded-2xl shadow-xl">
                      <span className="text-[10px] uppercase tracking-widest text-[#7B7B7B] block">Nightly Rate</span>
                      <span className="font-serif text-2xl font-normal text-[#1A1A1A]">
                        ₹{room.pricePerNight.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-[#7B7B7B] font-light"> + tax</span>
                    </div>

                    {/* Gallery Navigation Controls */}
                    {room.images.length > 1 && (
                      <div className="absolute bottom-5 right-5 z-10 flex items-center space-x-2 bg-black/65 backdrop-blur-md px-3.5 py-2 text-white border border-white/20 rounded-full shadow-lg">
                        <button
                          onClick={(e) => handlePrevImage(e, room.id, room.images.length)}
                          className="p-1 hover:text-[#B99A5E] transition-colors cursor-pointer rounded-full active:scale-90"
                          aria-label="Previous room photo"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="text-[11px] font-sans tracking-widest px-1">
                          {currentImgIndex + 1} / {room.images.length}
                        </span>
                        <button
                          onClick={(e) => handleNextImage(e, room.id, room.images.length)}
                          className="p-1 hover:text-[#B99A5E] transition-colors cursor-pointer rounded-full active:scale-90"
                          aria-label="Next room photo"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Room Narrative & Details Panel - Takes 5 Cols */}
                <div className={`lg:col-span-5 flex flex-col justify-between ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div>
                    {/* Size & Occupancy Header Bar */}
                    <div className="flex items-center space-x-6 text-xs text-[#7B7B7B] font-sans tracking-wider uppercase mb-4 pb-3 border-b border-[#E5E1D8]">
                      <div className="flex items-center space-x-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-[#B99A5E]" />
                        <span>{room.sizeSqFt} sq ft</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Users className="w-3.5 h-3.5 text-[#B99A5E]" />
                        <span>{room.maxOccupancy}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Bed className="w-3.5 h-3.5 text-[#B99A5E]" />
                        <span>{room.bedType.split(' ')[0]}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] tracking-tight mb-3">
                      {room.name}
                    </h3>

                    {/* Tagline */}
                    <p className="font-serif italic text-base text-[#7B7B7B] mb-5">
                      "{room.tagline}"
                    </p>

                    {/* Description */}
                    <p className="font-sans text-sm text-[#1A1A1A]/80 font-light leading-relaxed mb-6">
                      {room.description}
                    </p>

                    {/* Feature Checkmarks List */}
                    <ul className="space-y-2.5 mb-8">
                      {room.features.slice(0, 4).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start space-x-2.5 text-xs text-[#1A1A1A]/90 font-light">
                          <Check className="w-3.5 h-3.5 text-[#B99A5E] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-[#E5E1D8]">
                    <button
                      onClick={() => onBookRoom(room.id)}
                      className="px-7 py-3.5 bg-[#1A1A1A] hover:bg-[#B99A5E] text-white text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl rounded-2xl active:scale-95"
                    >
                      Reserve Room
                    </button>

                    <button
                      onClick={() => onSelectRoom(room)}
                      className="px-5 py-3.5 bg-white hover:bg-[#F7F5F2] text-[#1A1A1A] text-xs uppercase tracking-[0.18em] font-medium border border-[#1A1A1A]/20 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-xs hover:shadow-md rounded-2xl active:scale-95"
                    >
                      <span>Full Specs</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B99A5E]" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
