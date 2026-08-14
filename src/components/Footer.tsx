import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCw, CreditCard, Share2, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a] pt-10 sm:pt-16 pb-8 sm:pb-12 text-[#a3a3a3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Proposition Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pb-8 sm:pb-12 mb-8 sm:mb-12 border-b border-[#2a2a2a]">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#141414] border border-[#2a2a2a] text-[#b91c1c] rounded-lg shrink-0">
              <Truck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Fast Pan-India Delivery</h4>
              <p className="text-[11px] sm:text-xs text-[#a3a3a3] mt-0.5">Dispatched within 24-48 hours. Delivered in 5-7 days.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#141414] border border-[#2a2a2a] text-[#b91c1c] rounded-lg shrink-0">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">100% Authentic Limited Drops</h4>
              <p className="text-[11px] sm:text-xs text-[#a3a3a3] mt-0.5">Numbered authenticity certificate with every garment.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#141414] border border-[#2a2a2a] text-[#b91c1c] rounded-lg shrink-0">
              <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Hassle-Free Size Exchanges</h4>
            </div>
          </div>
        </div>

        {/* Brand Header Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-[#2a2a2a] gap-4 sm:gap-6">
          <Link to="/">
            <img
              src="/logo.png"
              alt="BAGALBUA"
              className="h-10 sm:h-16 w-auto object-contain drop-shadow-[0_0_20px_rgba(185,28,28,0.5)] hover:scale-105 transition-transform"
            />
          </Link>
          <span className="text-[11px] sm:text-xs font-mono text-[#a3a3a3] uppercase tracking-widest text-center sm:text-right">
            EXCLUSIVE STREETWEAR DROP CULTURE • PAN-INDIA
          </span>
        </div>

        {/* Bottom Bar: Copyright & Manual Order Notice */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-3 sm:gap-4">
          <div className="space-y-1 text-[11px] sm:text-xs font-mono text-[#a3a3a3]">
            <div>© {new Date().getFullYear()} BAGALBUA STREETWEAR CORP. ALL RIGHTS RESERVED.</div>
            <div className="text-[10px] sm:text-[11px] text-[#b91c1c] font-semibold">
              * We currently confirm orders manually via phone/WhatsApp before payment.
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
