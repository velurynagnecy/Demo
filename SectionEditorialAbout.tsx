import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Sparkles, MapPin, Car } from 'lucide-react';

export const SectionEditorialAbout: React.FC = () => {
  return (
    <section id="about" className="py-24 lg:py-36 bg-[#F7F5F2] text-[#1A1A1A] overflow-hidden border-b border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Photography Composition */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl rounded-3xl bg-[#EAE6DF]"
            >
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop"
                alt="TS Grand Interior Ambience and Courtyard"
                className="w-full h-full object-cover img-editorial-zoom rounded-3xl"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
              
              {/* Subtle Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#F7F5F2]/95 backdrop-blur-md border border-[#E5E1D8] text-[#1A1A1A] rounded-2xl shadow-xl">
                <p className="font-serif text-lg italic mb-1 text-[#1A1A1A]">
                  "A sanctuary of quiet calm, moments from the vibrant French Quarter."
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7B7B7B] font-semibold">
                  TS Grand • Puducherry
                </p>
              </div>
            </motion.div>

            {/* Secondary Accent Floating Photo */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden sm:block absolute -bottom-10 -right-8 w-1/2 aspect-square overflow-hidden shadow-2xl border-4 border-[#F7F5F2] bg-[#EAE6DF] rounded-3xl"
            >
              <img
                src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1000&auto=format&fit=crop"
                alt="Teak Room Detail and Crisp Linen"
                className="w-full h-full object-cover rounded-3xl"
                loading="lazy"
              />
            </motion.div>
          </div>

          {/* Right Column: Editorial Text & Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8 lg:pl-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#B99A5E] font-medium block mb-3">
                Our Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.15] text-[#1A1A1A] tracking-tight mb-6">
                Crafted for Comfortable Living
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 font-sans text-base text-[#1A1A1A]/80 font-light leading-relaxed"
            >
              <p>
                Puducherry invites a gentler pace. At TS Grand, we created a hotel that honors that rhythm — a place where pristine cleanliness, silent air conditioning, and thoughtful layout allow you to unwind without distraction.
              </p>
              <p>
                Situated moments from Providence Mall and a brisk three-minute drive from the mustard-colored villas of White Town, our new property balances accessibility with genuine quietude. Every room is built with acoustic glazing, custom teak finishes, and rain showers designed for effortless rejuvenation.
              </p>
              <p>
                Whether you arrive with family, travel as a couple, or visit for work, our staff welcomes you with attentive, understated warmth. We handle the details — from secure private parking to delivering scooters right to our doors — so your time in Puducherry remains uncluttered and memorable.
              </p>
            </motion.div>

            {/* Subtle Editorial Metrics Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E5E1D8]"
            >
              <div>
                <div className="flex items-center space-x-2 text-[#B99A5E] mb-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]">3 Mins</span>
                </div>
                <p className="text-xs text-[#7B7B7B] font-light">To White Town & Promenade</p>
              </div>

              <div>
                <div className="flex items-center space-x-2 text-[#B99A5E] mb-1">
                  <Car className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]">Private</span>
                </div>
                <p className="text-xs text-[#7B7B7B] font-light">Spacious gated parking</p>
              </div>

              <div>
                <div className="flex items-center space-x-2 text-[#B99A5E] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]">Pristine</span>
                </div>
                <p className="text-xs text-[#7B7B7B] font-light">Spotless, daily sanitized</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
