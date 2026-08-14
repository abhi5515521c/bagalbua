import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Send, ArrowRight, Sparkles, X } from 'lucide-react';
import { dbService } from '../lib/supabase';
import { INITIAL_PRODUCTS } from '../lib/mockData';
import { ProductCard } from '../components/ProductCard';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      // Try to play manually to bypass some mobile restrictions
      videoRef.current.play().catch(e => console.log('Video play blocked by browser:', e));
    }
  }, []);

  const [showDiscountModal, setShowDiscountModal] = useState<boolean>(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false);

  const classicProducts = INITIAL_PRODUCTS.filter(p => p.edition_tier === 'BAGALBUA CLASSIC');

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
      
      {/* EARLY BIRD 25% DISCOUNT CONGRATULATIONS MODAL */}
      {showDiscountModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-[#141414] border-2 border-[#b91c1c] rounded-3xl p-6 sm:p-8 text-center space-y-6 shadow-[0_0_60px_rgba(185,28,28,0.5)] overflow-hidden">
            {/* Background Glow */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#b91c1c]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-[#b91c1c]/20 rounded-full blur-3xl pointer-events-none" />

            <button
              type="button"
              onClick={() => setShowDiscountModal(false)}
              className="absolute top-4 right-4 text-[#a3a3a3] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#b91c1c]/20 text-[#b91c1c] border border-[#b91c1c]/50 rounded-full text-xs font-mono font-bold uppercase tracking-widest animate-pulse">
              <Sparkles className="w-4 h-4 text-[#b91c1c]" /> EARLY BIRD REWARD • SLOT #7 / 50
            </div>

            {/* Heading */}
            <div className="space-y-2">
              <h2 className="font-heading text-3xl sm:text-4xl text-white uppercase tracking-wider leading-tight">
                CONGRATULATIONS!
              </h2>
              <p className="font-mono text-sm text-[#b91c1c] uppercase tracking-wide font-bold">
                YOU ARE AMONG THE FIRST 50 USERS!
              </p>
            </div>

            {/* Discount Summary Box — Clean & No Price Text */}
            <div className="p-5 bg-[#0a0a0a] border border-[#2a2a2a] rounded-2xl space-y-3">
              <p className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider leading-relaxed">
                You have automatically unlocked an exclusive <strong className="text-white font-bold">25% INSTANT DISCOUNT</strong> on all garments in the shop!
              </p>
            </div>

            {/* Action CTA — Opens Shop All Collections Page */}
            <button
              type="button"
              onClick={() => {
                sessionStorage.setItem('bagalbua_discount_claimed', 'true');
                setShowDiscountModal(false);
                navigate('/collections?discount=25');
              }}
              className="w-full py-4 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-red-700 transition-all shadow-xl hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              SHOP NOW <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[75vh] md:h-auto md:aspect-video flex items-center justify-center bg-black overflow-hidden">
        {/* Universal 16:9 Video Container */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay={true}
            loop={true}
            muted={true}
            playsInline={true}
            className="w-full h-full object-cover object-center"
          >
            <source src="/heero.mp4" type="video/mp4" />
          </video>
          {/* Smooth Bottom Transition */}
          <div className="absolute inset-x-0 bottom-0 h-8 sm:h-16 lg:h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
        </div>

        {/* Minimal Glassmorphism Floating CTA Button */}
        <div className="absolute bottom-3 sm:bottom-6 lg:bottom-10 z-20 flex justify-center w-full px-4">
          <button
            type="button"
            onClick={() => setShowDiscountModal(true)}
            className="group relative inline-flex items-center gap-2.5 px-6 py-2.5 sm:px-8 sm:py-3.5 bg-black/40 backdrop-blur-md border border-white/20 rounded-full font-mono text-xs sm:text-sm uppercase tracking-widest text-white shadow-2xl transition-all duration-300 hover:bg-[#b91c1c]/90 hover:border-[#b91c1c] hover:shadow-accent-glow hover:scale-105"
          >
            <span>PRE-ORDER NOW</span>
            <ArrowRight className="w-4 h-4 text-[#b91c1c] group-hover:text-white group-hover:translate-x-1 transition-all" />
          </button>
        </div>
      </section>

      {/* 2. BAGALBUA CLASSIC SECTION */}
      <section className="py-20 bg-[#0a0a0a] border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#2a2a2a] pb-6">
            <div>
              <span className="text-xs font-mono text-[#b91c1c] uppercase tracking-widest font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> EXCLUSIVE EDITION
              </span>
              <h2 className="font-heading text-4xl sm:text-6xl text-white tracking-wider uppercase mt-1">
                BAGALBUA <span className="text-[#b91c1c]">CLASSIC</span>
              </h2>
              <p className="text-sm text-[#a3a3a3] font-sans max-w-xl mt-2">
                Heavyweight signature drop garments featuring Product 3, 5, and 11.
              </p>
            </div>
            <Link
              to="/collections?tier=BAGALBUA%20CLASSIC"
              className="mt-4 md:mt-0 text-xs font-mono text-[#b91c1c] hover:underline uppercase tracking-widest font-bold flex items-center gap-1"
            >
              View Section →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {classicProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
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
