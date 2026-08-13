import React, { useEffect } from 'react';
import { Truck, RefreshCw, AlertCircle, Clock } from 'lucide-react';

export const ShippingReturnsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen text-[#a3a3a3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="border-b border-[#2a2a2a] pb-6">
          <span className="text-xs font-mono text-[#b91c1c] uppercase tracking-widest">RAZORPAY COMPLIANT POLICY</span>
          <h1 className="font-heading text-4xl sm:text-5xl text-white uppercase tracking-wider mt-1">
            SHIPPING, CANCELLATION & <span className="text-[#b91c1c]">REFUND POLICY</span>
          </h1>
          <p className="text-xs font-mono text-[#a3a3a3] mt-2">Last Updated: August 2026</p>
        </div>

        {/* Section 1: Shipping */}
        <section className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 sm:p-8 space-y-4">
          <h2 className="font-heading text-2xl text-white uppercase flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#b91c1c]" /> 1. PAN-INDIA SHIPPING TIMELINES
          </h2>
          <div className="space-y-3 text-xs font-sans leading-relaxed">
            <p>• <strong>Order Processing:</strong> All orders are dispatched within 24 to 48 business hours after Razorpay payment authorization.</p>
            <p>• <strong>Delivery Timeframe:</strong> Deliveries across India take 5 to 7 business days depending on pincode accessibility.</p>
            <p>• <strong>Logistics Partners:</strong> We ship exclusively via Blue Dart, Delhivery, and Xpressbees with real-time SMS and email tracking links.</p>
            <p>• <strong>Free Shipping:</strong> Orders with a subtotal exceeding ₹1,500 qualify for free express shipping across India.</p>
          </div>
        </section>

        {/* Section 2: Returns & Exchanges */}
        <section className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 sm:p-8 space-y-4" id="returns">
          <h2 className="font-heading text-2xl text-white uppercase flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-[#b91c1c]" /> 2. 7-DAY RETURN & SIZE EXCHANGE POLICY
          </h2>
          <div className="space-y-3 text-xs font-sans leading-relaxed">
            <p>• <strong>Return Window:</strong> Customers may request a size exchange or return within 7 days of order delivery.</p>
            <p>• <strong>Condition:</strong> The t-shirt must be unused, unwashed, with original hangtags and authentication certificates intact.</p>
            <p>• <strong>Size Exchange:</strong> If the size does not fit, we arrange a free reverse pickup and dispatch the replacement size subject to stock availability.</p>
          </div>
        </section>

        {/* Section 3: Refunds */}
        <section className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 sm:p-8 space-y-4">
          <h2 className="font-heading text-2xl text-white uppercase flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#b91c1c]" /> 3. RAZORPAY REFUND PROCESS
          </h2>
          <div className="space-y-3 text-xs font-sans leading-relaxed">
            <p>• Approved refunds are credited directly back to the original source account (UPI / Debit Card / Credit Card / Netbanking) via Razorpay payment gateway.</p>
            <p>• Refunds take 5 to 7 working days to reflect in your bank account post refund initiation.</p>
            <p>• For support, reach out to <strong>support@studiodrop.in</strong> with your Order ID.</p>
          </div>
        </section>

      </div>
    </div>
  );
};
