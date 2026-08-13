import React from 'react';
import { Star, MessageSquareQuote } from 'lucide-react';
import { SOCIAL_PROOF_ITEMS } from '../lib/mockData';

export const SocialProof: React.FC = () => {
  return (
    <section className="py-20 bg-[#0a0a0a] border-t border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141414] border border-[#2a2a2a] rounded-full text-xs font-mono text-[#b91c1c] uppercase tracking-widest mb-4">
            <MessageSquareQuote className="w-3.5 h-3.5" /> VERIFIED REVIEWS
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl tracking-wider text-white uppercase">
            WORN BY THE <span className="text-[#b91c1c]">COMMUNITY</span>
          </h2>
          <p className="text-sm text-[#a3a3a3] font-sans mt-3">
            Real feedback from streetwear enthusiasts, stylists, and collectors across India.
          </p>
        </div>

        {/* Rating Summary Header Banner */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="text-4xl font-heading text-white">4.9 / 5.0</div>
            <div>
              <div className="flex items-center text-[#b91c1c] space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#b91c1c]" />
                ))}
              </div>
              <p className="text-xs font-mono text-[#a3a3a3] mt-1">Based on 140+ Drop 01 Customer Verified Purchases</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#a3a3a3]">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#b91c1c]"></span> 100% Cotton Weight Verified</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#b91c1c]"></span> Zero Neck Stretch</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#b91c1c]"></span> Fast 5-7 Day Pan-India Delivery</span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SOCIAL_PROOF_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-[#141414] border border-[#2a2a2a] p-6 rounded-xl hover:border-[#b91c1c]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center text-[#b91c1c] space-x-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#b91c1c]" />
                  ))}
                </div>
                <p className="text-sm text-[#f2f2f2] italic font-sans leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-[#2a2a2a]">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#2a2a2a]"
                />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{item.name}</h4>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[#a3a3a3]">
                    <span>{item.role}</span>
                    <span className="text-[#b91c1c]">{item.handle}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
