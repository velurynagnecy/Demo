import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { REVIEWS_DATA } from '../data/hotelData';

export const GuestReviews: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Couples', 'Family', 'Business', 'Solo'];

  const filteredReviews = activeFilter === 'All'
    ? REVIEWS_DATA
    : REVIEWS_DATA.filter((r) => r.category === activeFilter);

  return (
    <section id="reviews" className="py-24 lg:py-36 bg-[#FCFBF9] text-[#1A1A1A] border-b border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#B99A5E] font-medium block mb-3">
              Verified Experiences
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1A1A] tracking-tight">
              Guest Testimonials
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-medium transition-all duration-300 border cursor-pointer active:scale-95 min-h-[40px] ${
                  activeFilter === cat
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-md'
                    : 'bg-white text-[#7B7B7B] border-[#E5E1D8] hover:text-[#1A1A1A] hover:border-[#1A1A1A] shadow-xs'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Pull-Quote Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredReviews.map((rev) => (
              <motion.div
                key={rev.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="bg-[#F7F5F2] border border-[#E5E1D8] p-8 flex flex-col justify-between space-y-6 relative group hover:border-[#B99A5E] rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
              >
                <Quote className="w-8 h-8 text-[#B99A5E]/20 absolute top-6 right-6" />

                <div>
                  {/* Category & Star Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B99A5E] bg-[#B99A5E]/10 px-3 py-1.5 rounded-full shadow-xs">
                      {rev.category} Stay
                    </span>
                    <div className="flex items-center space-x-1 bg-white/80 px-2.5 py-1 rounded-full border border-[#E5E1D8]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#B99A5E] text-[#B99A5E]" />
                      ))}
                    </div>
                  </div>

                  {/* Pull Quote */}
                  <p className="font-serif text-xl italic font-medium text-[#1A1A1A] mb-4 leading-snug">
                    "{rev.quote}"
                  </p>

                  {/* Detailed Review Text */}
                  <p className="font-sans text-xs text-[#1A1A1A]/80 font-light leading-relaxed">
                    {rev.fullReview}
                  </p>
                </div>

                {/* Guest Attribution */}
                <div className="pt-4 border-t border-[#E5E1D8] flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <p className="font-sans text-xs font-semibold text-[#1A1A1A]">{rev.guestName}</p>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B99A5E]" title="Verified Guest" />
                    </div>
                    <p className="text-[10px] text-[#7B7B7B] font-light">{rev.location} • {rev.stayedRoom}</p>
                  </div>
                  <span className="text-[10px] text-[#7B7B7B] font-sans">{rev.date}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
