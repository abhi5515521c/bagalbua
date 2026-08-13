import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, PackageCheck, Truck, ShieldCheck, ArrowRight, Printer } from 'lucide-react';
import type { Order } from '../types';

export const OrderConfirmationPage: React.FC = () => {
  const [order, setOrder] = useState<Order | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const saved = sessionStorage.getItem('latest_studio_order');
    if (saved) {
      setOrder(JSON.parse(saved));
    } else {
      // Fallback demo order if visited directly
      setOrder({
        id: `std_${Date.now().toString().substring(6)}`,
        customer_name: 'Drop Collector',
        customer_email: 'collector@studiodrop.in',
        customer_phone: '+91 98765 43210',
        status: 'paid',
        total_inr: 1899,
        shipping_fee: 0,
        razorpay_payment_id: `pay_${Math.random().toString(36).substring(2, 10)}`,
        shipping_address: {
          line1: 'B-402 High Street Towers',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400013'
        },
        items: [
          {
            product_id: '11111111-1111-1111-1111-111111111111',
            product_name: 'MIDNIGHT RONIN TEE',
            product_image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
            size: 'L',
            color: 'Obsidian Black',
            quantity: 1,
            price_at_purchase: 1899
          }
        ],
        created_at: new Date().toISOString()
      });
    }
  }, []);

  if (!order) return null;

  // Calculate estimated delivery date: 5 days from today
  const estDelivery = new Date();
  estDelivery.setDate(estDelivery.getDate() + 5);
  const formattedDeliveryDate = estDelivery.toLocaleDateString('en-IN', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Success Header Card */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-8 text-center space-y-4 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-[#b91c1c]" />

          <div className="w-16 h-16 bg-[#b91c1c]/10 border border-[#b91c1c]/40 text-[#b91c1c] rounded-full flex items-center justify-center mx-auto animate-scale-in">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="px-3 py-1 bg-emerald-950/80 text-emerald-400 border border-emerald-800 rounded-full text-xs font-mono font-bold tracking-widest inline-block uppercase">
            PAYMENT CONFIRMED VIA RAZORPAY
          </span>

          <h1 className="font-heading text-4xl sm:text-6xl text-white uppercase tracking-wider">
            ORDER <span className="text-[#b91c1c]">CONFIRMED!</span>
          </h1>

          <p className="text-sm text-[#a3a3a3] max-w-lg mx-auto font-sans leading-relaxed">
            Thank you, <span className="text-white font-bold">{order.customer_name}</span>. Your limited drop garment is locked in and dispatched to production.
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-4 p-4 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-xs font-mono text-[#a3a3a3]">
            <div>ORDER ID: <span className="text-white font-bold">#{order.id}</span></div>
            <span className="text-[#2a2a2a]">|</span>
            <div>RAZORPAY ID: <span className="text-emerald-400 font-bold">{order.razorpay_payment_id || 'pay_simulated'}</span></div>
          </div>
        </div>

        {/* Delivery Status Timeline */}
        <div className="mt-8 bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3">
            <PackageCheck className="w-8 h-8 text-[#b91c1c]" />
            <div>
              <div className="text-xs font-mono font-bold text-white uppercase">ORDER CONFIRMED</div>
              <div className="text-[11px] text-[#a3a3a3]">Payment Verified</div>
            </div>
          </div>

          <div className="flex items-center space-x-3 border-t md:border-t-0 md:border-l border-[#2a2a2a] pt-4 md:pt-0 md:pl-6">
            <Truck className="w-8 h-8 text-[#b91c1c]" />
            <div>
              <div className="text-xs font-mono font-bold text-white uppercase">ESTIMATED DISPATCH</div>
              <div className="text-[11px] text-[#a3a3a3]">Within 24-48 Hours</div>
            </div>
          </div>

          <div className="flex items-center space-x-3 border-t md:border-t-0 md:border-l border-[#2a2a2a] pt-4 md:pt-0 md:pl-6">
            <ShieldCheck className="w-8 h-8 text-emerald-400" />
            <div>
              <div className="text-xs font-mono font-bold text-white uppercase">EXPECTED DELIVERY</div>
              <div className="text-[11px] text-emerald-400 font-bold">{formattedDeliveryDate}</div>
            </div>
          </div>
        </div>

        {/* Order Details Breakdown */}
        <div className="mt-8 bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6 space-y-6">
          <h3 className="font-heading text-2xl text-white uppercase tracking-wider border-b border-[#2a2a2a] pb-4">
            GARMENT SUMMARY
          </h3>

          <div className="space-y-4 divide-y divide-[#2a2a2a]">
            {order.items.map((item, idx) => (
              <div key={idx} className="pt-4 first:pt-0 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img src={item.product_image} alt={item.product_name} className="w-14 h-16 object-cover rounded bg-black border border-[#2a2a2a]" />
                  <div>
                    <div className="font-heading text-xl text-white uppercase">{item.product_name}</div>
                    <div className="text-xs font-mono text-[#a3a3a3]">Size: {item.size} • {item.color} • Qty: {item.quantity}</div>
                  </div>
                </div>
                <div className="font-heading text-xl text-white">
                  ₹{(item.price_at_purchase * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#2a2a2a] pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs font-mono text-[#a3a3a3] gap-4">
            <div>
              <span className="text-white font-bold block mb-0.5">SHIPPING ADDRESS:</span>
              <span>{order.shipping_address.line1}, {order.shipping_address.city}, {order.shipping_address.state} - {order.shipping_address.pincode}</span>
            </div>
            <div className="text-right">
              <span className="text-white font-bold block mb-0.5">TOTAL PAID:</span>
              <span className="text-[#b91c1c] font-heading text-3xl">₹{order.total_inr.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/collections"
            className="w-full sm:w-auto px-8 py-4 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded hover:bg-red-700 shadow-accent-glow flex items-center justify-center gap-2"
          >
            Continue Shopping Drop 01 <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => window.print()}
            className="w-full sm:w-auto px-6 py-4 bg-[#141414] border border-[#2a2a2a] text-[#a3a3a3] hover:text-white font-mono text-xs uppercase tracking-widest rounded flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4" /> Print Invoice Receipt
          </button>
        </div>

      </div>
    </div>
  );
};
