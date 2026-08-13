import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Flame, Award, Sparkles } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="px-3 py-1 bg-[#b91c1c]/10 text-[#b91c1c] border border-[#b91c1c]/30 rounded-full text-xs font-mono font-bold tracking-widest uppercase">
            BRAND MANIFESTO & ORIGINS
          </span>
          <h1 className="font-heading text-5xl sm:text-7xl text-white uppercase tracking-wider">
            STUDIO <span className="text-[#b91c1c]">STREETWEAR</span>
          </h1>
          <p className="text-base text-[#a3a3a3] font-sans leading-relaxed">
            We exist at the intersection of AAA video game marketing aesthetics and limited drop streetwear culture. We don't make generic catalogs — every product is an archived relic.
          </p>
        </div>

        {/* Hero Editorial Photo */}
        <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden border border-[#2a2a2a] bg-[#141414] shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1800&q=80"
            alt="Studio Brand Hero"
            className="w-full h-full object-cover object-center filter grayscale opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90" />
          
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
              <span className="text-xs font-mono text-[#b91c1c] uppercase font-bold">ESTABLISHED 2026</span>
              <div className="font-heading text-3xl text-white uppercase">TOKYO × MUMBAI DESIGN LAB</div>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono text-[#a3a3a3]">50 PCS PER DROP</span>
          </div>
        </div>

        {/* Brand Narrative Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm text-[#a3a3a3] font-sans leading-relaxed">
          <div className="space-y-4">
            <h3 className="font-heading text-3xl text-white uppercase tracking-wider">
              1. THE LIMITED DROP CULTURE
            </h3>
            <p>
              Traditional fashion retail produces thousands of identical garments that sit on warehouse shelves. STUDIO operates on strict scarcity. Each drop is engineered in small batches ranging from 180 GSM to 260 GSM French terry cotton.
            </p>
            <p>
              Once a drop sells out, the screenprint screens are retired. There are no restocks. When you wear a STUDIO garment, you own a piece of streetwear history.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading text-3xl text-white uppercase tracking-wider">
              2. ARCHITECTURAL CRAFTSMANSHIP
            </h3>
            <p>
              Our silhouettes feature drop shoulders, sculpted heavy ribbing, and raw distress screenprinting techniques with high-density puff inks.
            </p>
            <p>
              Every garment undergoes a bio-wash or enzyme wash treatment to guarantee pre-shrunk stability and unmatched softness on skin.
            </p>
          </div>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#2a2a2a]">
          <div className="bg-[#141414] border border-[#2a2a2a] p-6 rounded-xl space-y-2">
            <Flame className="w-6 h-6 text-[#b91c1c]" />
            <h4 className="font-heading text-2xl text-white uppercase">SCARCITY FIRST</h4>
            <p className="text-xs text-[#a3a3a3]">Individually numbered certificates of authenticity with every limited box set.</p>
          </div>

          <div className="bg-[#141414] border border-[#2a2a2a] p-6 rounded-xl space-y-2">
            <Award className="w-6 h-6 text-[#b91c1c]" />
            <h4 className="font-heading text-2xl text-white uppercase">240+ GSM COTTON</h4>
            <p className="text-xs text-[#a3a3a3]">Heavyweight combed cotton that holds its boxy structure wash after wash.</p>
          </div>

          <div className="bg-[#141414] border border-[#2a2a2a] p-6 rounded-xl space-y-2">
            <ShieldCheck className="w-6 h-6 text-[#b91c1c]" />
            <h4 className="font-heading text-2xl text-white uppercase">PAN-INDIA SPEED</h4>
            <p className="text-xs text-[#a3a3a3]">Dispatched in 24-48 hours via Blue Dart with live Razorpay payment tracking.</p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-8 text-center space-y-4">
          <h3 className="font-heading text-4xl text-white uppercase">READY TO EXPERIENCE DROP 01?</h3>
          <p className="text-xs text-[#a3a3a3] max-w-md mx-auto">Browse our current available garments before stock counts hit zero.</p>
          <Link
            to="/collections"
            className="inline-block px-8 py-3.5 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded hover:bg-red-700 shadow-lg"
          >
            Explore Drop Garments
          </Link>
        </div>

      </div>
    </div>
  );
};
