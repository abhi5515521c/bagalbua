import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { LOOKBOOK_ITEMS } from '../lib/mockData';

export const Lookbook: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-[#0a0a0a] border-t border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#b91c1c] uppercase tracking-widest mb-2">
              <Eye className="w-4 h-4" /> VISUAL FILM GALLERY
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl tracking-wider text-white uppercase">
              LOOKBOOK <span className="text-[#b91c1c]">DROP 01</span>
            </h2>
          </div>

          {/* Controls visible on desktop */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={() => scroll('left')}
              aria-label="Scroll Left"
              className="p-3 bg-[#141414] border border-[#2a2a2a] rounded-full text-white hover:border-[#b91c1c] hover:text-[#b91c1c] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              aria-label="Scroll Right"
              className="p-3 bg-[#141414] border border-[#2a2a2a] rounded-full text-white hover:border-[#b91c1c] hover:text-[#b91c1c] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Snap Scrollable Horizontal Container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar px-4 sm:px-8 lg:px-12 pb-6"
      >
        {LOOKBOOK_ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex-none w-[280px] sm:w-[360px] snap-center group relative bg-[#141414] rounded-lg border border-[#2a2a2a] overflow-hidden"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
            </div>

            <div className="p-4 bg-[#141414] border-t border-[#2a2a2a]">
              <h4 className="font-heading text-xl text-white tracking-wider uppercase">{item.title}</h4>
              <p className="text-xs font-mono text-[#a3a3a3] mt-0.5">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
