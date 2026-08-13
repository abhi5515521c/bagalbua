import React, { useEffect } from 'react';
import { FileText, Flame, ShieldAlert } from 'lucide-react';

export const TermsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen text-[#a3a3a3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="border-b border-[#2a2a2a] pb-6">
          <span className="text-xs font-mono text-[#b91c1c] uppercase tracking-widest">LEGAL TERMS</span>
          <h1 className="font-heading text-4xl sm:text-5xl text-white uppercase tracking-wider mt-1">
            TERMS OF <span className="text-[#b91c1c]">SERVICE</span>
          </h1>
          <p className="text-xs font-mono text-[#a3a3a3] mt-2">Effective Date: August 2026</p>
        </div>

        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 sm:p-8 space-y-6 text-xs font-sans leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading text-2xl text-white uppercase flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#b91c1c]" /> 1. OVERVIEW & INTELLECTUAL PROPERTY
            </h2>
            <p>
              By accessing studio drop website, you agree to comply with all terms and conditions. All graphics, typography artwork, screenprint designs, and brand logos are exclusive intellectual property of STUDIO STREETWEAR CORP. Reproduction without consent is prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-2xl text-white uppercase flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#b91c1c]" /> 2. LIMITED DROP AVAILABILITY & BOT RULES
            </h2>
            <p>
              Garments are released in limited quantities. We reserve the right to cancel automated bot orders or suspicious bulk purchases exceeding 3 units per customer to ensure fair access for individual streetwear collectors.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-2xl text-white uppercase flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-[#b91c1c]" /> 3. PRICING & PAYMENT TERMS
            </h2>
            <p>
              All prices are listed in Indian Rupees (INR) and are inclusive of GST. Payments must be processed through Razorpay prior to order dispatch. STUDIO reserves the right to update product pricing for future drops without prior notification.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
};
