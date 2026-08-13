import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, ShieldCheck, Truck, Lock, User, MapPin, Phone, Mail } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { initiateRazorpayPayment } from '../lib/razorpay';
import { dbService } from '../lib/supabase';
import type { Order, Address } from '../types';

export const CheckoutPage: React.FC = () => {
  const { cart, total, subtotal, shippingFee, discountAmount, clearCart } = useCart();
  const { user, savedAddresses, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [pincode, setPincode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedSavedAddrIndex, setSelectedSavedAddrIndex] = useState<number | null>(null);

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  useEffect(() => {
    if (savedAddresses && savedAddresses.length > 0 && selectedSavedAddrIndex === null) {
      const defaultAddr = savedAddresses[0];
      setLine1(defaultAddr.line1);
      setLine2(defaultAddr.line2 || '');
      setCity(defaultAddr.city);
      setState(defaultAddr.state);
      setPincode(defaultAddr.pincode);
      setSelectedSavedAddrIndex(0);
    }
  }, [savedAddresses, selectedSavedAddrIndex]);

  const handleSelectSavedAddress = (addr: Address, index: number) => {
    setSelectedSavedAddrIndex(index);
    setLine1(addr.line1);
    setLine2(addr.line2 || '');
    setCity(addr.city);
    setState(addr.state);
    setPincode(addr.pincode);
  };

  const handleRazorpayPayment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !phone || !line1 || !city || !state || !pincode) {
      alert('Please fill in all mandatory shipping address details.');
      return;
    }

    setIsProcessing(true);

    const shippingAddress: Address = { line1, line2, city, state, pincode };

    // 1. Create local order record
    const newOrder: Order = {
      id: `std_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      customer_id: user?.id,
      customer_name: name,
      customer_email: email,
      customer_phone: phone,
      status: 'pending',
      total_inr: total,
      shipping_fee: shippingFee,
      shipping_address: shippingAddress,
      items: cart.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        product_image: item.product.images[0],
        size: item.selectedSize,
        color: item.selectedColor,
        quantity: item.quantity,
        price_at_purchase: item.product.price_inr,
      })),
      created_at: new Date().toISOString(),
    };

    // Save pending order to Supabase / mock DB
    await dbService.saveOrder(newOrder);

    // 2. Launch Razorpay payment flow
    initiateRazorpayPayment({
      amountInr: total,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      orderNotes: `STUDIO Drop Order #${newOrder.id}`,
      onSuccess: async (paymentId, orderId, signature) => {
        setIsProcessing(false);

        // Update status to paid
        newOrder.status = 'paid';
        newOrder.razorpay_payment_id = paymentId;
        newOrder.razorpay_order_id = orderId;
        await dbService.saveOrder(newOrder);

        // Store confirmation order in session storage
        sessionStorage.setItem('latest_studio_order', JSON.stringify(newOrder));

        clearCart();
        navigate('/order-confirmation');
      },
      onDismiss: () => {
        setIsProcessing(false);
      },
    });
  };

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10 border-b border-[#2a2a2a] pb-6">
          <span className="text-xs font-mono text-[#b91c1c] uppercase tracking-widest">SECURE PAYMENT DISPATCH</span>
          <h1 className="font-heading text-4xl sm:text-5xl text-white uppercase tracking-wider mt-1">
            CHECKOUT & <span className="text-[#b91c1c]">DELIVERY ADDRESS</span>
          </h1>
        </div>

        <form onSubmit={handleRazorpayPayment} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Shipping Form (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Quick Address Autofill for Logged-In Users */}
            {isAuthenticated && savedAddresses.length > 0 && (
              <div className="bg-[#141414] border border-[#2a2a2a] p-5 rounded-xl space-y-3">
                <span className="text-xs font-mono text-[#b91c1c] font-bold uppercase block">
                  SAVED ADDRESSES (LOGGED IN AS {user?.name})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {savedAddresses.map((addr, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectSavedAddress(addr, idx)}
                      className={`p-3 text-left rounded border font-mono text-xs transition-all ${
                        selectedSavedAddrIndex === idx
                          ? 'bg-[#0a0a0a] border-[#b91c1c] text-white shadow-accent-glow'
                          : 'bg-[#0a0a0a] border-[#2a2a2a] text-[#a3a3a3] hover:border-white'
                      }`}
                    >
                      <div className="font-bold text-white mb-1">{addr.city}, {addr.pincode}</div>
                      <div className="truncate">{addr.line1}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Details */}
            <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 space-y-4">
              <h3 className="font-heading text-2xl text-white uppercase tracking-wider flex items-center gap-2">
                <User className="w-5 h-5 text-[#b91c1c]" /> 1. CONTACT INFORMATION
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3.5 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rahul@domain.com"
                    className="w-full px-3.5 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">Phone Number (For Delivery SMS Updates) *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 space-y-4">
              <h3 className="font-heading text-2xl text-white uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#b91c1c]" /> 2. PAN-INDIA SHIPPING ADDRESS
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">Flat / Building / House No. / Street *</label>
                  <input
                    type="text"
                    required
                    value={line1}
                    onChange={(e) => setLine1(e.target.value)}
                    placeholder="Flat 402, Sunset Towers, MG Road"
                    className="w-full px-3.5 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">Landmark / Area (Optional)</label>
                  <input
                    type="text"
                    value={line2}
                    onChange={(e) => setLine2(e.target.value)}
                    placeholder="Near Central Park Metro"
                    className="w-full px-3.5 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai / Bengaluru"
                      className="w-full px-3.5 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">State *</label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
                    >
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Telangana">Telangana</option>
                      <option value="West Bengal">West Bengal</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Punjab">Punjab</option>
                      <option value="Other India">Other State in India</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#a3a3a3] uppercase mb-1">Pincode *</label>
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="400001"
                      className="w-full px-3.5 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right: Order Recap & Razorpay Trigger (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 space-y-6 shadow-2xl">
              <h3 className="font-heading text-2xl text-white uppercase tracking-wider border-b border-[#2a2a2a] pb-4">
                3. RECAP & PAY WITH RAZORPAY
              </h3>

              {/* Items Mini List */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1 divide-y divide-[#2a2a2a]">
                {cart.map((item, idx) => (
                  <div key={idx} className="pt-3 first:pt-0 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-3">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-12 object-cover rounded bg-black border border-[#2a2a2a]" />
                      <div>
                        <div className="text-white font-bold">{item.product.name}</div>
                        <div className="text-[#a3a3a3]">Size: {item.selectedSize} × {item.quantity}</div>
                      </div>
                    </div>
                    <div className="text-white font-bold">
                      ₹{(item.product.price_inr * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-[#2a2a2a] pt-4 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-[#a3a3a3]">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>VIP Discount</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#a3a3a3]">
                  <span>Delivery Charges</span>
                  <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-white text-base font-bold pt-3 border-t border-[#2a2a2a]">
                  <span>FINAL AMOUNT DUE</span>
                  <span className="text-[#b91c1c] font-heading text-3xl">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Pay Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded shadow-accent-glow hover:bg-red-700 transition-all flex items-center justify-center gap-2 text-center"
              >
                <CreditCard className="w-4 h-4" />
                {isProcessing ? 'INITIATING RAZORPAY...' : `PAY ₹${total.toLocaleString('en-IN')} VIA RAZORPAY`}
              </button>

              <div className="text-center space-y-2 pt-2">
                <p className="text-[10px] font-mono text-[#a3a3a3] flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Supports UPI (GPay, PhonePe, Paytm), Cards, Netbanking
                </p>
                <p className="text-[10px] font-mono text-[#a3a3a3]">
                  Dispatched within 24-48 hours with live SMS tracking.
                </p>
              </div>

            </div>

          </div>

        </form>

      </div>
    </div>
  );
};
