import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Volume2, VolumeX, Sparkles, Sun } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreRooms: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreRooms }) => {
  const [isMuted, setIsMuted] = useState(true);

  // Reliable Pexels luxury hotel ambience video stream
  const heroVideoUrl = "https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxury-hotel-room-41559-large.mp4";
  const heroFallbackPoster = "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000&auto=format&fit=crop";

  return (
    <section className="relative w-full h-screen min-h-[680px] flex items-center justify-center overflow-hidden bg-[#121212]">
      {/* Background Video with Soft Dark Overlay */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          autoPlay
          muted={isMuted}
          loop
          playsInline
          poster={heroFallbackPoster}
          className="w-full h-full object-cover scale-105 filter brightness-[0.85] contrast-[1.05]"
        >
          <source src={heroVideoUrl} type="video/mp4" />
          <img
            src={heroFallbackPoster}
            alt="TS Grand Puducherry Hotel Exterior and Ambience"
            className="w-full h-full object-cover"
          />
        </video>

        {/* Multi-layered Vignette and Dark Overlay for Crisp Editorial Typography */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/50" />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* Top Right Ambient Weather Badge */}
      <div className="absolute top-24 sm:top-28 right-4 sm:right-8 lg:right-16 z-20 flex items-center space-x-2 bg-black/40 backdrop-blur-md px-4 py-2 border border-white/15 text-white/90 text-xs rounded-full shadow-lg">
        <Sun className="w-4 h-4 text-[#B99A5E]" />
        <span>Puducherry 29°C</span>
        <span className="text-white/40">•</span>
        <span className="text-white/70">Coastal Breeze</span>
      </div>

      {/* Mute/Unmute Video Control */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-20 sm:bottom-10 right-4 sm:right-8 lg:right-16 z-20 flex items-center space-x-2 bg-black/40 backdrop-blur-md hover:bg-black/60 px-4 py-2.5 border border-white/20 text-white/90 text-xs uppercase tracking-widest transition-all duration-300 rounded-full cursor-pointer shadow-lg active:scale-95"
        aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
      >
        {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#B99A5E]" /> : <Volume2 className="w-3.5 h-3.5 text-[#B99A5E]" />}
        <span className="inline">{isMuted ? 'Sound Off' : 'Sound On'}</span>
      </button>

      {/* Hero Central Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-white flex flex-col items-center">
        {/* Subtle Location Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-2.5 mb-6 px-4 py-2 border border-white/25 bg-white/10 backdrop-blur-md rounded-full shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#B99A5E]" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-sans text-white font-medium">
            White Town Precinct • Puducherry
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.08] tracking-tight mb-6 max-w-4xl text-balance drop-shadow-md"
        >
          Stay Grand. <br className="hidden sm:block" />
          <span className="italic font-light text-[#F7F5F2]/95">Experience Puducherry Differently.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-sans text-base sm:text-lg md:text-xl font-light text-white/90 max-w-2xl mb-10 leading-relaxed tracking-wide drop-shadow-xs"
        >
          Modern comfort. Thoughtful hospitality. Minutes from White Town.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-9 py-4 bg-[#B99A5E] hover:bg-[#A38448] text-white text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 rounded-2xl sm:rounded-full shadow-2xl hover:shadow-2xl cursor-pointer hover:-translate-y-0.5 active:scale-95"
          >
            Book Your Stay
          </button>

          <button
            onClick={onExploreRooms}
            className="w-full sm:w-auto px-9 py-4 bg-black/30 hover:bg-white/20 text-white border border-white/40 hover:border-white text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 backdrop-blur-md rounded-2xl sm:rounded-full shadow-lg hover:shadow-xl cursor-pointer active:scale-95"
          >
            Explore Rooms
          </button>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 cursor-pointer text-white/70 hover:text-white transition-colors duration-300"
        onClick={onExploreRooms}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-sans">Scroll to Discover</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-[#B99A5E]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
