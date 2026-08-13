import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCw, CreditCard, Share2, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a] pt-16 pb-12 text-[#a3a3a3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Proposition Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 mb-12 border-b border-[#2a2a2a]">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#141414] border border-[#2a2a2a] text-[#b91c1c] rounded-lg">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Fast Pan-India Delivery</h4>
              <p className="text-xs text-[#a3a3a3] mt-0.5">Dispatched within 24-48 hours. Delivered in 5-7 days.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#141414] border border-[#2a2a2a] text-[#b91c1c] rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">100% Authentic Limited Drops</h4>
              <p className="text-xs text-[#a3a3a3] mt-0.5">Numbered authenticity certificate with every garment.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#141414] border border-[#2a2a2a] text-[#b91c1c] rounded-lg">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Hassle-Free Size Exchanges</h4>
            </div>
          </div>
        </div>

        {/* Brand Header Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between pb-10 mb-10 border-b border-[#2a2a2a] gap-6">
          <Link to="/">
            <img
              src="/logo.png"
              alt="BAGALBUA"
              className="h-12 sm:h-16 w-auto object-contain drop-shadow-[0_0_20px_rgba(185,28,28,0.5)] hover:scale-105 transition-transform"
            />
          </Link>
          <span className="text-xs font-mono text-[#a3a3a3] uppercase tracking-widest text-center sm:text-right">
            EXCLUSIVE STREETWEAR DROP CULTURE • PAN-INDIA
          </span>
        </div>

        {/* 4 Column Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Shop */}
          <div>
            <h3 className="font-heading text-lg text-white tracking-wider mb-4 uppercase">SHOP DROPS</h3>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <Link to="/collections" className="hover:text-[#b91c1c] transition-colors">ALL COLLECTIONS</Link>
              </li>
              <li>
                <Link to="/collections?tier=TEAM%20OG" className="hover:text-[#b91c1c] transition-colors">TEAM OG DROPS</Link>
              </li>
              <li>
                <Link to="/collections?tier=TEAM%20PANJA" className="hover:text-[#b91c1c] transition-colors">TEAM PANJA DROPS</Link>
              </li>
              <li>
                <Link to="/collections?tier=TEAM%20PK" className="hover:text-[#b91c1c] transition-colors">TEAM PK DROPS</Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Support */}
          <div>
            <h3 className="font-heading text-lg text-white tracking-wider mb-4 uppercase">SUPPORT</h3>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <Link to="/shipping-returns" className="hover:text-[#b91c1c] transition-colors">SHIPPING & DELIVERY</Link>
              </li>
              <li>
                <Link to="/shipping-returns#returns" className="hover:text-[#b91c1c] transition-colors">RETURNS & EXCHANGES</Link>
              </li>
              <li>
                <Link to="/about#size-guide" className="hover:text-[#b91c1c] transition-colors">SIZE GUIDE</Link>
              </li>
              <li>
                <a href="mailto:support@studiodrop.in" className="hover:text-[#b91c1c] transition-colors">HELP & CONTACT</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h3 className="font-heading text-lg text-white tracking-wider mb-4 uppercase">COMPANY</h3>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <Link to="/about" className="hover:text-[#b91c1c] transition-colors">ABOUT STUDIO</Link>
              </li>
              <li>
                <Link to="/about#manifesto" className="hover:text-[#b91c1c] transition-colors">DROP MANIFESTO</Link>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#b91c1c] transition-colors flex items-center gap-1.5">
                  <Share2 className="w-3.5 h-3.5 text-[#b91c1c]" /> INSTAGRAM
                </a>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#b91c1c] transition-colors flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#b91c1c]" /> TWITTER / X
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Razorpay KYC Compliance */}
          <div>
            <h3 className="font-heading text-lg text-white tracking-wider mb-4 uppercase">LEGAL & POLICIES</h3>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <Link to="/privacy-policy" className="hover:text-[#b91c1c] transition-colors">PRIVACY POLICY</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#b91c1c] transition-colors">TERMS OF SERVICE</Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-[#b91c1c] transition-colors">CANCELLATION & REFUND</Link>
              </li>
              <li>
                <span className="text-[#a3a3a3]/70">RAZORPAY VERIFIED</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Manual Order Notice */}
        <div className="pt-8 border-t border-[#2a2a2a] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-xs font-mono text-[#a3a3a3]">
            <div>© {new Date().getFullYear()} BAGALBUA STREETWEAR CORP. ALL RIGHTS RESERVED.</div>
            <div className="text-[11px] text-[#b91c1c] font-semibold">
              * We currently confirm orders manually via phone/WhatsApp before payment.
            </div>
          </div>

          {/* Payment Badges */}
          <div className="flex items-center space-x-3 text-xs font-mono">
            <span className="text-[#a3a3a3]/80 flex items-center gap-1">
              <CreditCard className="w-4 h-4 text-[#b91c1c]" /> SECURED BY RAZORPAY
            </span>
            <span className="px-2 py-1 bg-[#141414] border border-[#2a2a2a] rounded text-[10px] text-white">UPI</span>
            <span className="px-2 py-1 bg-[#141414] border border-[#2a2a2a] rounded text-[10px] text-white">VISA</span>
            <span className="px-2 py-1 bg-[#141414] border border-[#2a2a2a] rounded text-[10px] text-white">MASTERCARD</span>
            <span className="px-2 py-1 bg-[#141414] border border-[#2a2a2a] rounded text-[10px] text-white">NETBANKING</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
