import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCES_DATA } from '../data/hotelData';

export const ExperienceGrid: React.FC = () => {
  return (
    <section id="experiences" className="py-24 lg:py-36 bg-[#F7F5F2] text-[#1A1A1A] border-b border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#B99A5E] font-medium block mb-3">
            Puducherry Unfolded
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1A1A] tracking-tight mb-4">
            Designed for Easy Exploration
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#7B7B7B] font-light leading-relaxed">
            From seamless vehicle parking to on-demand scooters, every service is tailored to keep your journey effortless.
          </p>
        </div>

        {/* Photography Grid - No Cheap Icons! Only High-Resolution Photography & Refined Typography */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {EXPERIENCES_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group flex flex-col bg-[#FCFBF9] border border-[#E5E1D8] overflow-hidden rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Photography Canvas */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EAE6DF] rounded-t-3xl">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover img-editorial-zoom rounded-t-3xl"
                  loading="lazy"
                />
                
                {/* Tag Overlay */}
                <div className="absolute top-4 left-4 z-10 bg-[#1A1A1A]/85 backdrop-blur-md text-white text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 font-semibold rounded-full shadow-md">
                  {exp.tag}
                </div>
              </div>

              {/* Typography Details */}
              <div className="p-8 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-2xl font-normal text-[#1A1A1A] group-hover:text-[#B99A5E] transition-colors duration-300 mb-1">
                    {exp.title}
                  </h3>
                  <p className="font-serif italic text-xs text-[#7B7B7B] mb-3">
                    {exp.subtitle}
                  </p>
                  <p className="font-sans text-xs text-[#1A1A1A]/80 font-light leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
