import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Clock, Compass, ExternalLink } from 'lucide-react';
import { NEARBY_ATTRACTIONS, HOTEL_INFO } from '../data/hotelData';

export const LocationGuide: React.FC = () => {
  const [selectedAttraction, setSelectedAttraction] = useState(NEARBY_ATTRACTIONS[0]);

  // Direct Google Maps Link for TS Grand Puducherry location near Providence Mall
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOTEL_INFO.name + ' ' + HOTEL_INFO.address)}`;

  return (
    <section id="location" className="py-24 lg:py-36 bg-[#FCFBF9] text-[#1A1A1A] border-b border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#B99A5E] font-medium block mb-3">
            Puducherry Precinct
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1A1A] tracking-tight mb-4">
            Prime Position & Local Guide
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#7B7B7B] font-light leading-relaxed">
            Positioned strategically near Providence Mall to provide effortless access to White Town and Promenade Beach without traffic bottlenecks.
          </p>
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Map & Property Location Card */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Embedded Google Map Frame */}
            <div className="relative w-full aspect-[16/10] bg-[#EAE6DF] border border-[#E5E1D8] shadow-2xl rounded-3xl overflow-hidden group">
              <iframe
                title="TS Grand Hotel Puducherry Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.626284724814!2d79.8228122!3d11.9339845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a536336e84d193d%3A0xc3f5cdd6d2e635f1!2sProvidence%20Mall!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 filter grayscale contrast-[1.1] opacity-90 group-hover:filter-none group-hover:opacity-100 transition-all duration-700 rounded-3xl"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Pin Overlay Badge */}
              <div className="absolute top-4 left-4 z-10 bg-[#1A1A1A] text-white p-4 max-w-xs shadow-2xl border border-white/15 rounded-2xl">
                <div className="flex items-center space-x-2 text-[#B99A5E] mb-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">TS Grand Hotel</span>
                </div>
                <p className="text-[11px] text-white/80 font-light leading-tight">
                  Maraimalai Adigal Salai, Near Providence Mall, Puducherry
                </p>
              </div>

              {/* Open in Google Maps Button */}
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 z-10 px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#B99A5E] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center space-x-2 shadow-xl rounded-full cursor-pointer active:scale-95"
              >
                <span>Open Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Travel Time Quick Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-[#F7F5F2] border border-[#E5E1D8] rounded-3xl shadow-md">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#7B7B7B] block mb-1">White Town</span>
                <p className="font-serif text-xl font-normal text-[#1A1A1A]">1.2 km</p>
                <p className="text-[10px] text-[#B99A5E] font-medium">3 mins scooter</p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#7B7B7B] block mb-1">Rock Beach</span>
                <p className="font-serif text-xl font-normal text-[#1A1A1A]">1.5 km</p>
                <p className="text-[10px] text-[#B99A5E] font-medium">5 mins scooter</p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#7B7B7B] block mb-1">Providence Mall</span>
                <p className="font-serif text-xl font-normal text-[#1A1A1A]">300 m</p>
                <p className="text-[10px] text-[#B99A5E] font-medium">2 mins walk</p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#7B7B7B] block mb-1">Auroville</span>
                <p className="font-serif text-xl font-normal text-[#1A1A1A]">11 km</p>
                <p className="text-[10px] text-[#B99A5E] font-medium">20 mins ride</p>
              </div>
            </div>

          </div>

          {/* Right Column: Curated Nearby Destinations */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E1D8]">
              <h3 className="font-serif text-2xl font-normal text-[#1A1A1A]">
                Nearby Highlights
              </h3>
              <span className="text-[10px] uppercase tracking-widest text-[#7B7B7B]">
                Curated Concierge Guide
              </span>
            </div>

            <div className="space-y-4">
              {NEARBY_ATTRACTIONS.map((attraction) => {
                const isSelected = selectedAttraction.id === attraction.id;

                return (
                  <div
                    key={attraction.id}
                    onClick={() => setSelectedAttraction(attraction)}
                    className={`p-5 border transition-all duration-300 cursor-pointer rounded-2xl ${
                      isSelected
                        ? 'bg-[#F7F5F2] border-[#B99A5E] shadow-md -translate-y-0.5'
                        : 'bg-white border-[#E5E1D8] hover:border-[#1A1A1A]/40 shadow-xs hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-[#B99A5E] font-medium block">
                          {attraction.category}
                        </span>
                        <h4 className="font-serif text-lg font-normal text-[#1A1A1A]">
                          {attraction.name}
                        </h4>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-semibold text-[#1A1A1A] block">{attraction.distance}</span>
                        <span className="text-[10px] text-[#7B7B7B]">{attraction.timeByScooter}</span>
                      </div>
                    </div>

                    <p className="font-sans text-xs text-[#1A1A1A]/80 font-light leading-relaxed">
                      {attraction.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
