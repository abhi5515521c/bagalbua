import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Send, CheckCircle2, ShieldCheck, Truck, Package, MessageSquare, Sparkles, X, ArrowRight, ChevronDown, Check } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../lib/mockData';
import { dbService } from '../lib/supabase';
import type { SizeOption, Product } from '../types';

export const OrderRequestPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const productIdParam = searchParams.get('product') || INITIAL_PRODUCTS[0].id;
  const initialSize = (searchParams.get('size') as SizeOption) || 'M';
  const initialColor = searchParams.get('color') || 'BLACK';
  const initialQty = parseInt(searchParams.get('qty') || '1', 10);

  const [selectedProduct, setSelectedProduct] = useState<Product>(
    INITIAL_PRODUCTS.find(p => p.id === productIdParam) || INITIAL_PRODUCTS[0]
  );
  const [size, setSize] = useState<SizeOption>(initialSize);
  const [color, setColor] = useState<string>(initialColor);
  const [quantity, setQuantity] = useState<number>(initialQty);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState<boolean>(false);

  // Early Bird 25% Discount Modal State
  const [showDiscountModal, setShowDiscountModal] = useState<boolean>(searchParams.get('from') === 'preorder' || true);
  const [hasUnlockedDiscount, setHasUnlockedDiscount] = useState<boolean>(true);

  const discountedUnitPrice = Math.round(selectedProduct.price_inr * 0.75);
  const effectiveUnitPrice = hasUnlockedDiscount ? discountedUnitPrice : selectedProduct.price_inr;
  const totalPrice = effectiveUnitPrice * quantity;

  // Form inputs
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [usePhoneForWhatsapp, setUsePhoneForWhatsapp] = useState(true);
  const [email, setEmail] = useState('');
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleProductChange = (prodId: string) => {
    const found = INITIAL_PRODUCTS.find(p => p.id === prodId);
    if (found) {
      setSelectedProduct(found);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !phone.trim() || !line1.trim() || !city.trim() || !state.trim() || !pincode.trim()) {
      setErrorMsg('Please complete all required fields (*).');
      return;
    }

    setIsSubmitting(true);

    const whatsappNumber = usePhoneForWhatsapp ? phone.trim() : (whatsapp.trim() || phone.trim());

    try {
      const activeMockupImage = color === 'WHITE'
        ? (selectedProduct.images.find(img => img.includes('white')) || selectedProduct.images[0])
        : (selectedProduct.images.find(img => img.includes('black')) || selectedProduct.images[0]);

      const res = await dbService.submitOrderRequest({
        product_id: selectedProduct.id,
        product_name: selectedProduct.name,
        product_price: selectedProduct.price_inr,
        product_image: activeMockupImage,
        size,
        color,
        quantity,
        customer_name: fullName.trim(),
        phone: phone.trim(),
        whatsapp: whatsappNumber,
        email: email.trim() || undefined,
        address_line1: line1.trim(),
        address_line2: line2.trim() || undefined,
        city: city.trim(),
        state: state.trim(),
        pincode: pincode.trim(),
        notes: notes.trim() || undefined,
        status: 'new'
      });

      if (res.success) {
        // Save confirmation state for confirmation page
        const confirmationData = {
          requestId: res.id,
          productName: selectedProduct.name,
          productImage: activeMockupImage,
          price: selectedProduct.price_inr,
          size,
          color,
          quantity,
          fullName: fullName.trim(),
          phone: phone.trim(),
          city: city.trim(),
          state: state.trim(),
          pincode: pincode.trim(),
          createdAt: new Date().toISOString()
        };
        sessionStorage.setItem('latest_bagalbua_request', JSON.stringify(confirmationData));
        navigate('/order-confirmation');
      } else {
        setErrorMsg('Could not submit request. Please try again.');
      }
    } catch (err: any) {
      setErrorMsg('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation back */}
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#a3a3a3] hover:text-[#b91c1c] uppercase tracking-widest mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Collections
        </Link>

        {/* Page Title Header */}
        <div className="mb-10 border-b border-[#2a2a2a] pb-6">
          <span className="px-3 py-1 bg-[#b91c1c]/10 text-[#b91c1c] border border-[#b91c1c]/30 rounded-full text-xs font-mono font-bold tracking-widest uppercase inline-block mb-3">
            GARMENT PRE-ORDER
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl text-white uppercase tracking-wider">
            PRE-ORDER <span className="text-[#b91c1c]">NOW</span>
          </h1>
          <p className="text-sm text-[#a3a3a3] font-sans max-w-xl mt-2 leading-relaxed">
            No upfront payment required. Fill out your details below and our team will contact you directly via Phone / WhatsApp within 24 hours to confirm your order details and arrange payment.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section 1: Selected Garment & Variant */}
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-5 sm:p-8 space-y-6">
            <h2 className="text-sm font-mono text-[#b91c1c] uppercase tracking-widest font-bold flex items-center gap-2 border-b border-[#2a2a2a] pb-3">
              <Package className="w-4 h-4" /> 1. Selected Garment & Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              
              {/* Product Thumbnail — Automatically swaps between Black & White mockups */}
              <div className="relative rounded-xl overflow-hidden border border-[#2a2a2a] bg-[#0a0a0a] aspect-square max-w-[200px] mx-auto md:mx-0">
                <img
                  src={
                    color === 'WHITE'
                      ? (selectedProduct.images.find(img => img.includes('white')) || selectedProduct.images[0])
                      : (selectedProduct.images.find(img => img.includes('black')) || selectedProduct.images[0])
                  }
                  alt={`${selectedProduct.name} ${color}`}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />
                <span className="absolute top-2 right-2 px-2 py-0.5 bg-[#b91c1c] text-white font-mono text-[10px] font-bold rounded flex items-center gap-1">
                  ₹{selectedProduct.price_inr} <span className="line-through text-white/70">₹{selectedProduct.original_price_inr || 799}</span>
                </span>
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/80 backdrop-blur-sm border border-white/20 text-white font-mono text-[10px] font-bold rounded uppercase">
                  {color}
                </span>
              </div>

              {/* Product & Variant Pickers */}
              <div className="md:col-span-2 space-y-4">
                
                {/* Minimal Creative Custom Product Selector Dropdown */}
                <div className="relative">
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                    Selected Drop Garment *
                  </label>
                  
                  {/* Dropdown Trigger Button */}
                  <button
                    type="button"
                    onClick={() => setIsProductDropdownOpen(!isProductDropdownOpen)}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] hover:border-[#b91c1c]/60 rounded-xl text-white text-xs font-mono font-bold flex items-center justify-between gap-3 transition-all cursor-pointer shadow-inner uppercase tracking-wide group"
                  >
                    <span className="truncate text-left text-white group-hover:text-[#b91c1c] transition-colors">
                      {selectedProduct.name}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-[#a3a3a3] group-hover:text-white transition-transform duration-200 shrink-0 ${isProductDropdownOpen ? 'rotate-180 text-[#b91c1c]' : ''}`} />
                  </button>

                  {/* Creative Dropdown Menu Panel */}
                  {isProductDropdownOpen && (
                    <>
                      {/* Backdrop overlay */}
                      <div 
                        className="fixed inset-0 z-30" 
                        onClick={() => setIsProductDropdownOpen(false)} 
                      />
                      
                      <div className="absolute left-0 right-0 top-full mt-2 z-40 bg-[#141414] border border-[#2a2a2a] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden max-h-64 overflow-y-auto divide-y divide-[#1f1f1f] backdrop-blur-md animate-fade-in custom-scrollbar">
                        {INITIAL_PRODUCTS.map((p) => {
                          const isSelected = p.id === selectedProduct.id;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => {
                                handleProductChange(p.id);
                                setIsProductDropdownOpen(false);
                              }}
                              className={`w-full px-4 py-3 text-left text-xs font-mono uppercase tracking-wide flex items-center justify-between transition-all ${
                                isSelected
                                  ? 'bg-[#b91c1c]/15 text-[#b91c1c] font-bold border-l-4 border-[#b91c1c]'
                                  : 'text-[#d4d4d4] hover:bg-[#1f1f1f] hover:text-white'
                              }`}
                            >
                              <span className="truncate">{p.name}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#b91c1c] shrink-0 ml-2" />}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>

                {/* Size & Color Selectors */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                      Select Size *
                    </label>
                    <select
                      value={size}
                      onChange={(e) => setSize(e.target.value as SizeOption)}
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none cursor-pointer uppercase"
                    >
                      {(['S', 'M', 'L', 'XL', 'XXL'] as SizeOption[]).map((sz) => (
                        <option key={sz} value={sz}>
                          SIZE {sz}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                      Colorway *
                    </label>
                    <select
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none cursor-pointer uppercase font-bold"
                    >
                      <option value="BLACK">BLACK</option>
                      <option value="WHITE">WHITE</option>
                    </select>
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div>
                  <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                    Quantity *
                  </label>
                  <div className="inline-flex items-center border border-[#2a2a2a] rounded-lg bg-[#0a0a0a]">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2.5 text-white font-mono hover:text-[#b91c1c] transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-2.5 text-xs font-mono text-white font-bold border-x border-[#2a2a2a]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2.5 text-white font-mono hover:text-[#b91c1c] transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs font-mono text-[#a3a3a3] ml-4">
                    Subtotal: <strong className="text-white">₹{(selectedProduct.price_inr * quantity).toLocaleString('en-IN')}</strong>
                  </span>
                </div>

              </div>

            </div>
          </div>

          {/* Section 2: Contact Information */}
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-5 sm:p-8 space-y-6">
            <h2 className="text-sm font-mono text-[#b91c1c] uppercase tracking-widest font-bold flex items-center gap-2 border-b border-[#2a2a2a] pb-3">
              <MessageSquare className="w-4 h-4" /> 2. Contact Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                  Phone Number (For Order Confirmation) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                />
              </div>

              {/* WhatsApp Toggle & Field */}
              <div className="sm:col-span-2 space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="sameWhatsapp"
                    checked={usePhoneForWhatsapp}
                    onChange={(e) => setUsePhoneForWhatsapp(e.target.checked)}
                    className="accent-[#b91c1c] rounded cursor-pointer"
                  />
                  <label htmlFor="sameWhatsapp" className="text-xs font-mono text-[#a3a3a3] cursor-pointer">
                    WhatsApp number is same as Phone Number
                  </label>
                </div>

                {!usePhoneForWhatsapp && (
                  <div>
                    <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                      Separate WhatsApp Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                    />
                  </div>
                )}
              </div>

              {/* Email Address */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                  Email Address (Optional for status updates)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. rahul@example.com"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                />
              </div>

            </div>
          </div>

          {/* Section 3: Delivery Address */}
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-5 sm:p-8 space-y-6">
            <h2 className="text-sm font-mono text-[#b91c1c] uppercase tracking-widest font-bold flex items-center gap-2 border-b border-[#2a2a2a] pb-3">
              <Truck className="w-4 h-4" /> 3. Delivery Shipping Address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="sm:col-span-2">
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                  House / Flat / Street Address Line 1 *
                </label>
                <input
                  type="text"
                  required
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="e.g. Flat 402, Skyline Towers, MG Road"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                  Landmark / Apartment / Area Line 2 (Optional)
                </label>
                <input
                  type="text"
                  value={line2}
                  onChange={(e) => setLine2(e.target.value)}
                  placeholder="e.g. Near Central Park"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Mumbai"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                  State *
                </label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="e.g. Maharashtra"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                  Pincode (ZIP) *
                </label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="e.g. 400001"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-mono text-[#a3a3a3] uppercase tracking-wider mb-2">
                  Special Notes or Delivery Instructions (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Call before delivery or leave with security"
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none placeholder-[#a3a3a3]/50"
                />
              </div>

            </div>
          </div>

          {/* Error display */}
          {errorMsg && (
            <div className="p-4 bg-red-950/50 border border-red-800 rounded-lg text-xs font-mono text-red-300">
              {errorMsg}
            </div>
          )}

          {/* Action Submit */}
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#a3a3a3] uppercase">TOTAL ESTIMATE</span>
              <div className="text-2xl font-bold font-mono text-white flex items-baseline gap-2.5">
                <span className="text-[#a3a3a3] font-mono text-base line-through">
                  ₹{((selectedProduct.original_price_inr || (selectedProduct.price_inr === 699 ? 899 : 799)) * quantity).toLocaleString('en-IN')}
                </span>
                <span className="text-white font-bold text-3xl font-mono">
                  ₹{(selectedProduct.price_inr * quantity).toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-normal text-[#a3a3a3] ml-1">(Pay upon team verification)</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-10 py-4 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-red-700 transition-colors shadow-lg flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isSubmitting ? 'PROCESSING...' : 'JOIN THE FAN MOMENT'} <Send className="w-4 h-4" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
