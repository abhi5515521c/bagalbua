import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, ArrowRight } from 'lucide-react';
import { dbService } from '../lib/supabase';

export const HomePage: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;
    
    setIsSubmittingNewsletter(true);
    const res = await dbService.subscribeNewsletter(newsletterEmail);
    setIsSubmittingNewsletter(false);
    setNewsletterStatus(res.message);
    setNewsletterEmail('');
  };

  return (
    <div className="space-y-0">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full aspect-video flex items-center justify-center bg-black overflow-hidden">
        {/* Universal 16:9 Video Container — Fits Perfectly Across All Screen Dimensions */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
          >
            <source src="/heero.mp4" type="video/mp4" />
          </video>
          {/* Smooth Bottom Transition */}
          <div className="absolute inset-x-0 bottom-0 h-8 sm:h-16 lg:h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
        </div>

        {/* Minimal Glassmorphism Floating CTA Button */}
        <div className="absolute bottom-3 sm:bottom-6 lg:bottom-10 z-20 flex justify-center w-full px-4">
          <Link
            to="/collections"
            className="group relative inline-flex items-center gap-2.5 px-6 py-2.5 sm:px-8 sm:py-3.5 bg-black/40 backdrop-blur-md border border-white/20 rounded-full font-mono text-xs sm:text-sm uppercase tracking-widest text-white shadow-2xl transition-all duration-300 hover:bg-[#b91c1c]/90 hover:border-[#b91c1c] hover:shadow-accent-glow hover:scale-105"
          >
            <span>PRE-ORDER NOW</span>
            <ArrowRight className="w-4 h-4 text-[#b91c1c] group-hover:text-white group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </section>

      {/* 2. NEWSLETTER SIGNUP BANNER */}
      <section className="py-20 bg-[#141414] border-t border-[#2a2a2a]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="px-3 py-1 bg-[#b91c1c]/10 text-[#b91c1c] border border-[#b91c1c]/30 rounded-full text-xs font-mono font-bold tracking-widest uppercase">
            DROP 02 EARLY ACCESS
          </span>

          <h2 className="font-heading text-4xl sm:text-6xl text-white tracking-wider uppercase">
            GET NOTIFIED BEFORE THE <span className="text-[#b91c1c]">NEXT DROP</span>
          </h2>

          <p className="text-sm text-[#a3a3a3] max-w-xl mx-auto font-sans leading-relaxed">
            Drop 01 sold out in under 48 hours. Enter your email to receive early drop password links 15 minutes before public launch.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="ENTER YOUR EMAIL ADDRESS"
              className="flex-1 px-4 py-3.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono placeholder-[#a3a3a3] focus:border-[#b91c1c] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSubmittingNewsletter}
              className="px-8 py-3.5 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded hover:bg-red-700 transition-colors shadow-lg shrink-0 flex items-center justify-center gap-2"
            >
              {isSubmittingNewsletter ? 'REGISTERING...' : 'JOIN VIP LIST'} <Send className="w-4 h-4" />
            </button>
          </form>

          {newsletterStatus && (
            <p className="text-xs font-mono text-emerald-400 animate-fade-in pt-2">
              {newsletterStatus}
            </p>
          )}

          <p className="text-[11px] font-mono text-[#a3a3a3]/70">
            NO SPAM. ONLY TIME-SENSITIVE DROP PASSWORDS AND ACCESS KEYS.
          </p>
        </div>
      </section>

    </div>
  );
};
