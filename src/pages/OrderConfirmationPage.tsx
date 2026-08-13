import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, PackageCheck, PhoneCall, ArrowRight, Printer, ShieldCheck } from 'lucide-react';

interface RequestConfirmationData {
  requestId: string;
  productName: string;
  productImage?: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
  fullName: string;
  phone: string;
  city: string;
  state: string;
  pincode: string;
  createdAt: string;
}

export const OrderConfirmationPage: React.FC = () => {
  const [request, setRequest] = useState<RequestConfirmationData | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const saved = sessionStorage.getItem('latest_bagalbua_request');
    if (saved) {
      try {
        setRequest(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse confirmation request', err);
      }
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Top Header Card */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-2xl">
          
          <div className="w-16 h-16 bg-[#b91c1c]/10 border border-[#b91c1c]/30 rounded-full flex items-center justify-center mx-auto text-[#b91c1c] animate-pulse">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono text-[#b91c1c] uppercase tracking-widest font-bold">
              REQUEST RECEIVED
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl text-white uppercase tracking-wider">
              ORDER REQUEST <span className="text-[#b91c1c]">CONFIRMED</span>
            </h1>
          </div>

          {/* User Prompt Exact Confirmation Message */}
          <div className="bg-[#0a0a0a] border border-[#b91c1c]/30 p-6 rounded-xl space-y-2 text-left">
            <p className="text-sm sm:text-base text-white font-sans leading-relaxed">
              Thanks! Your request has been received. Our team will contact you on{' '}
              <strong className="text-[#b91c1c] font-mono font-bold">
                {request?.phone || 'your phone number'}
              </strong>{' '}
              within 24 hours to confirm your order and arrange payment.
            </p>
          </div>

          {/* Details Summary Card */}
          {request && (
            <div className="bg-[#0a0a0a] border border-[#2a2a2a] p-6 rounded-xl text-left space-y-4 font-mono text-xs text-[#a3a3a3]">
              <div className="flex justify-between items-center border-b border-[#2a2a2a] pb-3 text-white">
                <span>REQUEST ID:</span>
                <span className="font-bold text-[#b91c1c]">{request.requestId.slice(0, 8).toUpperCase()}</span>
              </div>

              <div className="flex items-center gap-4">
                {request.productImage && (
                  <img
                    src={request.productImage}
                    alt={request.productName}
                    className="w-16 h-16 object-cover rounded-lg border border-[#2a2a2a]"
                  />
                )}
                <div>
                  <div className="text-white font-bold text-sm uppercase">{request.productName}</div>
                  <div className="text-xs text-[#a3a3a3]">
                    SIZE: {request.size} | COLOR: {request.color} | QTY: {request.quantity}
                  </div>
                  <div className="text-xs text-[#b91c1c] font-bold mt-1">
                    TOTAL: ₹{(request.price * request.quantity).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div className="border-t border-[#2a2a2a] pt-3 flex justify-between">
                <span>DELIVERY CITY:</span>
                <span className="text-white font-bold">{request.city}, {request.state} ({request.pincode})</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handlePrint}
              className="w-full sm:w-auto px-6 py-3 bg-[#0a0a0a] border border-[#2a2a2a] text-white font-mono text-xs uppercase tracking-widest rounded hover:border-white transition-colors flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" /> Print Request Invoice
            </button>

            <Link
              to="/collections"
              className="w-full sm:w-auto px-8 py-3 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded hover:bg-red-700 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Explore More Garments <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};
