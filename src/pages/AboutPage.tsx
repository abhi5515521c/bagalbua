import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Truck, ShieldCheck, FileText, Mail, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'returns' | 'shipping' | 'privacy' | 'terms' | 'contact'>('returns');

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen text-[#a3a3a3]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto border-b border-[#2a2a2a] pb-8">
          <span className="px-3 py-1 bg-[#b91c1c]/10 text-[#b91c1c] border border-[#b91c1c]/30 rounded-full text-xs font-mono font-bold tracking-widest uppercase">
            BAGALBUA STORE POLICIES
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl text-white uppercase tracking-wider">
            STORE <span className="text-[#b91c1c]">POLICIES & TERMS</span>
          </h1>
          <p className="text-sm text-[#a3a3a3] font-sans leading-relaxed">
            Official Refund, Return, Shipping, Privacy Policies and Terms of Service for Bagalbua Store.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setActiveTab('returns')}
            className={`px-5 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 border ${
              activeTab === 'returns'
                ? 'bg-[#b91c1c] text-white border-[#b91c1c] shadow-accent-glow'
                : 'bg-[#141414] text-[#a3a3a3] border-[#2a2a2a] hover:border-white hover:text-white'
            }`}
          >
            <RotateCcw className="w-4 h-4" /> Refund & Returns
          </button>

          <button
            onClick={() => setActiveTab('shipping')}
            className={`px-5 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 border ${
              activeTab === 'shipping'
                ? 'bg-[#b91c1c] text-white border-[#b91c1c] shadow-accent-glow'
                : 'bg-[#141414] text-[#a3a3a3] border-[#2a2a2a] hover:border-white hover:text-white'
            }`}
          >
            <Truck className="w-4 h-4" /> Shipping & Delivery
          </button>

          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-5 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 border ${
              activeTab === 'privacy'
                ? 'bg-[#b91c1c] text-white border-[#b91c1c] shadow-accent-glow'
                : 'bg-[#141414] text-[#a3a3a3] border-[#2a2a2a] hover:border-white hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Privacy Policy
          </button>

          <button
            onClick={() => setActiveTab('terms')}
            className={`px-5 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 border ${
              activeTab === 'terms'
                ? 'bg-[#b91c1c] text-white border-[#b91c1c] shadow-accent-glow'
                : 'bg-[#141414] text-[#a3a3a3] border-[#2a2a2a] hover:border-white hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" /> Terms & Conditions
          </button>

          <button
            onClick={() => setActiveTab('contact')}
            className={`px-5 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 border ${
              activeTab === 'contact'
                ? 'bg-[#b91c1c] text-white border-[#b91c1c] shadow-accent-glow'
                : 'bg-[#141414] text-[#a3a3a3] border-[#2a2a2a] hover:border-white hover:text-white'
            }`}
          >
            <Mail className="w-4 h-4" /> Contact Us
          </button>
        </div>

        {/* Tab Content Box */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6 sm:p-10 space-y-8 shadow-2xl">
          
          {/* TAB 1: REFUND AND RETURN POLICY */}
          {activeTab === 'returns' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-[#2a2a2a] pb-6 flex items-center gap-3">
                <RotateCcw className="w-8 h-8 text-[#b91c1c]" />
                <div>
                  <h2 className="font-heading text-3xl text-white uppercase tracking-wider">REFUND AND RETURN POLICY</h2>
                  <p className="text-xs font-mono text-[#a3a3a3]">Hassle-free 3-day return window with complimentary pickup</p>
                </div>
              </div>

              <div className="space-y-6 text-sm leading-relaxed">
                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-2 text-[#b91c1c]">1. Returns Eligibility</h3>
                  <p>
                    We want you to love your purchase. If you are not completely satisfied, we accept returns within <strong className="text-white">3 days</strong> of the delivery date. To be eligible for a return, the item must meet the following criteria:
                  </p>
                  <ul className="mt-3 space-y-2 font-mono text-xs text-[#a3a3a3] pl-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b91c1c] shrink-0" /> Unworn and unwashed in original condition
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b91c1c] shrink-0" /> Have all original tags attached
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b91c1c] shrink-0" /> Completely free of any stain marks or extra marks other than the original design
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-2 text-[#b91c1c]">2. Return Shipping</h3>
                  <p>
                    <strong className="text-white">We bear the full cost of return shipping.</strong> Once your return request is approved, we will provide you with pickup instructions and arrange for a courier pickup at no cost to you.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-2 text-[#b91c1c]">3. Refunds and Store Credit</h3>
                  <p>
                    Once we receive and inspect your returned item, we will notify you of the approval or rejection of your refund. If approved, you may choose one of the following refund options:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="p-4 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl space-y-2">
                      <span className="font-mono font-bold text-white text-xs uppercase block text-[#b91c1c]">Option A: Original Payment Method</span>
                      <p className="text-xs">
                        The refund will be processed and credited back to your original bank account, credit card, or UPI method within standard banking timelines.
                      </p>
                    </div>

                    <div className="p-4 bg-[#0a0a0a] border border-[#b91c1c]/40 rounded-xl space-y-2">
                      <span className="font-mono font-bold text-white text-xs uppercase block text-[#b91c1c]">Option B: Store Credit (Bonus Offer)</span>
                      <p className="text-xs">
                        The refund amount will be credited to your store account. If you choose this option, you will also receive an exclusive <strong className="text-white">5% to 10% bonus discount</strong> on selected merchandise for your next purchase.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SHIPPING AND DELIVERY POLICY */}
          {activeTab === 'shipping' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-[#2a2a2a] pb-6 flex items-center gap-3">
                <Truck className="w-8 h-8 text-[#b91c1c]" />
                <div>
                  <h2 className="font-heading text-3xl text-white uppercase tracking-wider">SHIPPING AND DELIVERY POLICY</h2>
                  <p className="text-xs font-mono text-[#a3a3a3]">Pan-India dispatch timelines and location-based shipping calculation</p>
                </div>
              </div>

              <div className="space-y-6 text-sm leading-relaxed">
                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-2 text-[#b91c1c]">1. Shipping Coverage</h3>
                  <p>
                    We currently ship exclusively within <strong className="text-white">India</strong> across all major states and union territories.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-2 text-[#b91c1c]">2. Processing and Delivery Timelines</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                    <div className="p-4 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl space-y-1">
                      <span className="font-mono font-bold text-white text-xs uppercase">Processing Time</span>
                      <p className="text-xs text-[#a3a3a3]">All orders are processed and dispatched within <strong className="text-white">2 to 3 business days</strong> of placing the order.</p>
                    </div>

                    <div className="p-4 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl space-y-1">
                      <span className="font-mono font-bold text-white text-xs uppercase">Delivery Time</span>
                      <p className="text-xs text-[#a3a3a3]">Once dispatched, your order will typically arrive within <strong className="text-white">4 to 5 business days</strong> depending on your delivery pincode.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-2 text-[#b91c1c]">3. Shipping Costs</h3>
                  <p>
                    Shipping fees are calculated based on your exact location. You can view the shipping cost directly on the product page by entering your delivery pincode, or it will be automatically calculated and displayed at checkout before you complete your payment.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PRIVACY POLICY */}
          {activeTab === 'privacy' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-[#2a2a2a] pb-6 flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-[#b91c1c]" />
                <div>
                  <h2 className="font-heading text-3xl text-white uppercase tracking-wider">PRIVACY POLICY</h2>
                  <p className="text-xs font-mono text-[#a3a3a3]">Strict data protection and zero third-party marketing disclosure</p>
                </div>
              </div>

              <div className="space-y-6 text-sm leading-relaxed">
                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-2 text-[#b91c1c]">1. Information Collection and Use</h3>
                  <p>
                    We collect personal information such as your name, shipping address, email address, and phone number solely for the purpose of fulfilling your orders, providing customer support, and improving your shopping experience.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-2 text-[#b91c1c]">2. Data Sharing & Zero Marketing Sale</h3>
                  <p>
                    Your privacy is our priority. We <strong className="text-white uppercase">strictly do not</strong> sell, rent, or share your personal data with third parties for marketing purposes. Your information is only shared with essential third-party service providers (such as our payment gateway and courier partners) to the extent strictly necessary to process your payment and deliver your order.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-2 text-[#b91c1c]">3. Security</h3>
                  <p>
                    We use standard security measures to protect your personal information during the checkout process and beyond. Payment processing is handled securely by our integrated payment gateway, and we do not store your sensitive payment details or card information on our servers.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TERMS AND CONDITIONS */}
          {activeTab === 'terms' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-[#2a2a2a] pb-6 flex items-center gap-3">
                <FileText className="w-8 h-8 text-[#b91c1c]" />
                <div>
                  <h2 className="font-heading text-3xl text-white uppercase tracking-wider">TERMS AND CONDITIONS</h2>
                  <p className="text-xs font-mono text-[#a3a3a3]">Official terms governing website usage, product ordering, and customer service</p>
                </div>
              </div>

              <div className="space-y-6 text-sm leading-relaxed">
                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-1 text-[#b91c1c]">1. General Overview</h3>
                  <p>
                    This website is operated by <strong className="text-white">Bagalbua Store</strong>. Throughout the site, the terms "we", "us" and "our" refer to Bagalbua Store. By visiting our site and/or purchasing something from us, you engage in our "Service" and agree to be bound by these terms and conditions.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-1 text-[#b91c1c]">2. Products and Pricing</h3>
                  <p>
                    All products are subject to availability. We reserve the right to discontinue any product at any time. We have made every effort to display as accurately as possible the colors and images of our products. All prices are listed in Indian Rupees (INR) and are subject to change without notice.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-1 text-[#b91c1c]">3. Billing and Account Information</h3>
                  <p>
                    You agree to provide current, complete, and accurate purchase and account information for all purchases made at our store. You agree to promptly update your account and other information, including your email address, so that we can complete your transactions and contact you as needed.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-1 text-[#b91c1c]">4. Payments</h3>
                  <p>
                    We use secure, authorized third-party payment gateways to process transactions. You must be legally authorized to use the payment method you select during checkout. We do not store your credit/debit card or UPI PIN information on our servers.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-1 text-[#b91c1c]">5. Shipping, Returns, and Privacy Policies</h3>
                  <p>
                    Your use of this website is also governed by our specific policies:
                  </p>
                  <ul className="mt-2 space-y-1 font-mono text-xs text-[#a3a3a3] pl-4">
                    <li>• Refund & Return Policy (3-day return window & store credit bonus)</li>
                    <li>• Shipping Policy (domestic dispatch and delivery windows)</li>
                    <li>• Privacy Policy (data protection standards)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-1 text-[#b91c1c]">6. User Conduct</h3>
                  <p>
                    You may not use our products for any illegal or unauthorized purpose nor may you, in the use of the Service, violate any laws in your jurisdiction (including but not limited to copyright laws).
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-1 text-[#b91c1c]">7. Limitation of Liability</h3>
                  <p>
                    In no case shall Bagalbua Store be liable for any direct, indirect, incidental, punitive, or consequential damages arising from your use of any of the service or any products procured using the service.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-1 text-[#b91c1c]">8. Governing Law</h3>
                  <p>
                    These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of India. Any disputes arising out of these terms shall be subject to the exclusive jurisdiction of the courts located in <strong className="text-white">Visakhapatnam, Andhra Pradesh</strong>.
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-white uppercase text-base mb-1 text-[#b91c1c]">9. Changes to Terms</h3>
                  <p>
                    We reserve the right to update, change or replace any part of these Terms and Conditions by posting updates to our website. It is your responsibility to check our website periodically for changes.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: CONTACT US */}
          {activeTab === 'contact' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-[#2a2a2a] pb-6 flex items-center gap-3">
                <Mail className="w-8 h-8 text-[#b91c1c]" />
                <div>
                  <h2 className="font-heading text-3xl text-white uppercase tracking-wider">CONTACT US</h2>
                  <p className="text-xs font-mono text-[#a3a3a3]">Reach out to Bagalbua Store customer support team</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-white font-mono font-bold text-sm uppercase">
                    <Mail className="w-5 h-5 text-[#b91c1c]" /> Customer Support Email
                  </div>
                  <p className="text-sm font-mono text-white">bagalbua.store@gmail.com</p>
                  <p className="text-xs text-[#a3a3a3]">Send us your order inquiry, size assistance, or policy questions anytime.</p>
                </div>

                <div className="p-6 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-white font-mono font-bold text-sm uppercase">
                    <MapPin className="w-5 h-5 text-[#b91c1c]" /> Official Business Address
                  </div>
                  <p className="text-sm font-sans text-white leading-relaxed">
                    Bagalbua Store<br />
                    Drivers Colony, Old Gajuwaka,<br />
                    Vizag, Andhra Pradesh, India
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* CTA Banner */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-8 text-center space-y-4">
          <h3 className="font-heading text-4xl text-white uppercase">HAVE QUESTIONS ABOUT YOUR ORDER?</h3>
          <p className="text-xs text-[#a3a3a3] max-w-md mx-auto">Our customer support team is ready to assist you via email or pre-order confirmation.</p>
          <div className="flex justify-center gap-4">
            <Link
              to="/collections"
              className="inline-block px-8 py-3.5 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded hover:bg-red-700 shadow-lg"
            >
              Explore Collection
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
