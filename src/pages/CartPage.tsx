import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartPage: React.FC = () => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    subtotal,
    shippingFee,
    discountAmount,
    total,
    promoCode,
    applyPromoCode
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ success: boolean; text: string } | null>(null);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode) return;
    const res = applyPromoCode(inputCode);
    setPromoMessage({ success: res.success, text: res.message });
  };

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10 flex items-center justify-between border-b border-[#2a2a2a] pb-6">
          <div>
            <span className="text-xs font-mono text-[#b91c1c] uppercase tracking-widest">ORDER MANIFEST</span>
            <h1 className="font-heading text-4xl sm:text-5xl text-white uppercase tracking-wider mt-1">
              YOUR <span className="text-[#b91c1c]">SHOPPING CART</span>
            </h1>
          </div>
          <Link
            to="/collections"
            className="text-xs font-mono text-[#a3a3a3] hover:text-white uppercase tracking-widest hidden sm:block"
          >
            ← Continue Shopping
          </Link>
        </div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Cart Items List (8 Cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 divide-y divide-[#2a2a2a]">
                {cart.map((item, idx) => (
                  <div key={`${item.product.id}-${item.selectedSize}-${idx}`} className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                    
                    {/* Item Image */}
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-24 h-28 object-cover rounded bg-[#0a0a0a] border border-[#2a2a2a] shrink-0"
                    />

                    {/* Item Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <Link to={`/product/${item.product.id}`} className="font-heading text-2xl text-white hover:text-[#b91c1c] uppercase tracking-wider">
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                          className="text-[#a3a3a3] hover:text-[#b91c1c] p-1 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs font-mono text-[#a3a3a3]">
                        <span className="px-2 py-0.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded">Size: {item.selectedSize}</span>
                        <span className="px-2 py-0.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded">Tier: {item.product.edition_tier}</span>
                        <span>{item.selectedColor}</span>
                      </div>

                      <div className="pt-2 flex items-center justify-between">
                        {/* Quantity Modifier */}
                        <div className="flex items-center border border-[#2a2a2a] rounded bg-[#0a0a0a]">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                            className="p-2 text-[#a3a3a3] hover:text-white"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-4 text-xs font-mono font-bold text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                            className="p-2 text-[#a3a3a3] hover:text-white"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="font-heading text-2xl text-white block">
                            ₹{(item.product.price_inr * item.quantity).toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs font-mono text-[#a3a3a3] line-through block">
                            ₹{((item.product.original_price_inr || 799) * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

              <div className="p-4 bg-[#141414] border border-[#2a2a2a] rounded-xl flex items-center justify-between text-xs font-mono text-[#a3a3a3]">
                <span>Pan-India Delivery Window: 5-7 Days</span>
                <span className="text-[#b91c1c] font-bold">100% Authentic Drop Guarantee</span>
              </div>
            </div>

            {/* Right: Order Summary Sidebar (4 Cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 space-y-6 shadow-2xl">
                <h3 className="font-heading text-2xl text-white uppercase tracking-wider border-b border-[#2a2a2a] pb-4">
                  ORDER SUMMARY
                </h3>

                {/* Promo Code Form */}
                <form onSubmit={handlePromoSubmit} className="space-y-2">
                  <label className="text-xs font-mono text-[#a3a3a3] uppercase flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#b91c1c]" /> Promo or VIP Password Code:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      placeholder="e.g. STUDIO10"
                      className="flex-1 px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-xs font-mono text-white placeholder-[#a3a3a3] uppercase focus:border-[#b91c1c] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#0a0a0a] border border-[#2a2a2a] text-white text-xs font-mono uppercase font-bold rounded hover:border-[#b91c1c]"
                    >
                      Apply
                    </button>
                  </div>

                  {promoMessage && (
                    <p className={`text-[11px] font-mono ${promoMessage.success ? 'text-emerald-400' : 'text-red-400'}`}>
                      {promoMessage.text}
                    </p>
                  )}

                  {promoCode && (
                    <div className="p-2 bg-[#0a0a0a] border border-[#b91c1c]/40 rounded text-[11px] font-mono text-emerald-400 flex justify-between">
                      <span>Code: {promoCode} Applied</span>
                      <span>-10%</span>
                    </div>
                  )}
                </form>

                {/* Calculations */}
                <div className="space-y-3 text-xs font-mono border-t border-[#2a2a2a] pt-4">
                  <div className="flex justify-between text-[#a3a3a3]">
                    <span>Cart Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>VIP Discount</span>
                      <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#a3a3a3]">
                    <span>Pan-India Shipping</span>
                    <span>{shippingFee === 0 ? 'FREE (Orders > ₹1500)' : `₹${shippingFee}`}</span>
                  </div>

                  <div className="flex justify-between text-white text-base font-bold pt-3 border-t border-[#2a2a2a]">
                    <span>TOTAL AMOUNT</span>
                    <span className="text-[#b91c1c] font-heading text-3xl">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Checkout Action */}
                <Link
                  to="/checkout"
                  className="w-full py-4 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded hover:bg-red-700 transition-colors shadow-accent-glow flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="text-center pt-2">
                  <span className="text-[10px] font-mono text-[#a3a3a3] flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#b91c1c]" /> 256-BIT SSL ENCRYPTED RAZORPAY CHECKOUT
                  </span>
                </div>

              </div>

            </div>

          </div>
        ) : (
          <div className="py-24 text-center max-w-md mx-auto space-y-6 bg-[#141414] border border-[#2a2a2a] rounded-2xl p-8">
            <ShoppingBag className="w-16 h-16 text-[#2a2a2a] mx-auto" />
            <h2 className="font-heading text-3xl text-white uppercase tracking-wider">YOUR CART IS EMPTY</h2>
            <p className="text-xs text-[#a3a3a3] font-sans">
              You haven't reserved any Drop 01 garments yet.
            </p>
            <Link
              to="/collections"
              className="inline-block px-8 py-3.5 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded hover:bg-red-700 shadow-lg"
            >
              Browse Drop Garments
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};
