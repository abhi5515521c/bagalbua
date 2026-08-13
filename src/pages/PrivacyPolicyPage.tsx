import React, { useEffect } from 'react';
import { ShieldCheck, Lock, Eye } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen text-[#a3a3a3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="border-b border-[#2a2a2a] pb-6">
          <span className="text-xs font-mono text-[#b91c1c] uppercase tracking-widest">DATA PROTECTION</span>
          <h1 className="font-heading text-4xl sm:text-5xl text-white uppercase tracking-wider mt-1">
            PRIVACY <span className="text-[#b91c1c]">POLICY</span>
          </h1>
          <p className="text-xs font-mono text-[#a3a3a3] mt-2">Effective Date: August 2026</p>
        </div>

        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 sm:p-8 space-y-6 text-xs font-sans leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading text-2xl text-white uppercase flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#b91c1c]" /> 1. INFORMATION WE COLLECT
            </h2>
            <p>
              STUDIO STREETWEAR CORP collects personal data when you place an order, create an account, subscribe to drop notifications, or interact with our website. This includes your name, email address, shipping address, phone number, and IP address.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-2xl text-white uppercase flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#b91c1c]" /> 2. RAZORPAY PAYMENT SECURITY
            </h2>
            <p>
              We do NOT store your sensitive payment details (Credit/Debit Card numbers, CVV, UPI PINs) on our servers. All financial transactions are securely processed through Razorpay's PCI-DSS compliant payment gateway using 256-bit SSL encryption.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-2xl text-white uppercase flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#b91c1c]" /> 3. USE OF INFORMATION
            </h2>
            <p>
              Your data is strictly used to fulfill drop orders, dispatch shipping SMS updates, verify drop authenticity certificates, and inform VIP members about upcoming drops. We never sell or rent your personal information to third-party advertisers.
            </p>
          </section>

          <section className="space-y-2 border-t border-[#2a2a2a] pt-4">
            <h2 className="font-heading text-2xl text-white uppercase">4. CONTACT PRIVACY OFFICER</h2>
            <p>
              For privacy inquiries or data deletion requests, contact us at <strong>privacy@studiodrop.in</strong>.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
};
