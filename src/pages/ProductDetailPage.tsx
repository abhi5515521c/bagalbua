import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Plus, Minus, ShoppingBag, Flame, Sparkles, Check } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { INITIAL_PRODUCTS } from '../lib/mockData';
import type { Product, SizeOption } from '../types';
import { useCart } from '../context/CartContext';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = INITIAL_PRODUCTS.find((p) => p.id === id) || INITIAL_PRODUCTS[0];

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('L');
  const [selectedColor, setSelectedColor] = useState('BLACK');
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  // Accordion open state
  const [openAccordion, setOpenAccordion] = useState<'materials' | 'shipping' | 'sizing' | null>('materials');

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImage(product.images[0]);
  }, [id, product]);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  const relatedProducts = INITIAL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const availableSizes: SizeOption[] = ['S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs font-mono text-[#a3a3a3] mb-6 sm:mb-8 overflow-x-auto whitespace-nowrap pb-1">
          <Link to="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link to="/collections" className="hover:text-white">Collections</Link>
          <span>/</span>
          <span className="text-white font-bold">{product.name}</span>
        </nav>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* LEFT: Image Gallery (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Main Display Image */}
            <div className="relative aspect-[4/5] w-full bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden shadow-2xl">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />
              <div className="absolute inset-0 vignette-overlay pointer-events-none" />

              {/* Floating Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-[#b91c1c] text-white text-xs font-mono font-bold tracking-wider rounded uppercase">
                  {product.edition_tier} Tier
                </span>
                {product.is_limited && (
                  <span className="px-3 py-1 bg-[#141414]/90 text-white border border-[#2a2a2a] text-xs font-mono font-bold tracking-wider rounded uppercase flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[#b91c1c]" /> Limited Stock
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`w-20 h-24 rounded-lg bg-[#141414] overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === imgUrl ? 'border-[#b91c1c] shadow-accent-glow scale-95' : 'border-[#2a2a2a] opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

          </div>

          {/* RIGHT: Product Details & Controls (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#b91c1c] uppercase tracking-widest mb-1">
                <Sparkles className="w-4 h-4" /> ARCHIVAL DROP ITEM
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl text-white uppercase tracking-wider">
                {product.name}
              </h1>
              
              <div className="flex items-baseline space-x-3 mt-3">
                <span className="font-heading text-4xl text-[#b91c1c]">
                  ₹{product.price_inr.toLocaleString('en-IN')}
                </span>
                <span className="text-xl font-mono text-[#a3a3a3] line-through">
                  ₹{(product.original_price_inr || 799).toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-mono text-[#a3a3a3]">INR (Tax Included)</span>
              </div>
            </div>

            <p className="text-sm text-[#a3a3a3] font-sans leading-relaxed">
              {product.description}
            </p>

            <div className="p-4 bg-[#141414] border border-[#2a2a2a] rounded-lg">
              <span className="text-xs font-mono text-[#b91c1c] uppercase font-bold block mb-1">Design Narrative</span>
              <p className="text-xs text-[#a3a3a3] font-sans leading-relaxed">{product.design_story}</p>
            </div>

            {/* Colorway Selector Pill Buttons */}
            <div>
              <label className="text-xs font-mono text-white uppercase tracking-wider font-bold block mb-2">Select Colorway:</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedColor('BLACK');
                    const blackImg = product.images.find(img => img.includes('black')) || product.images[0];
                    if (blackImg) setSelectedImage(blackImg);
                  }}
                  className={`py-3 px-4 text-xs font-mono font-bold uppercase rounded-lg border transition-all flex items-center justify-center gap-2 ${
                    selectedColor === 'BLACK'
                      ? 'bg-[#b91c1c] border-[#b91c1c] text-white shadow-accent-glow'
                      : 'bg-[#141414] border-[#2a2a2a] text-[#a3a3a3] hover:border-white hover:text-white'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full bg-black border border-white/40" />
                  BLACK
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedColor('WHITE');
                    const whiteImg = product.images.find(img => img.includes('white'));
                    if (whiteImg) setSelectedImage(whiteImg);
                  }}
                  className={`py-3 px-4 text-xs font-mono font-bold uppercase rounded-lg border transition-all flex items-center justify-center gap-2 ${
                    selectedColor === 'WHITE'
                      ? 'bg-[#b91c1c] border-[#b91c1c] text-white shadow-accent-glow'
                      : 'bg-[#141414] border-[#2a2a2a] text-[#a3a3a3] hover:border-white hover:text-white'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full bg-white border border-black/40" />
                  WHITE
                </button>
              </div>
            </div>

            {/* Size Selector Pill Buttons */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-mono text-white uppercase tracking-wider font-bold">Select Fit Size:</label>
                <button
                  onClick={() => setOpenAccordion('sizing')}
                  className="text-[11px] font-mono text-[#b91c1c] hover:underline uppercase"
                >
                  Size Guide Chart
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2.5">
                {availableSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-xs font-mono font-bold uppercase rounded border transition-all ${
                      selectedSize === size
                        ? 'bg-[#b91c1c] border-[#b91c1c] text-white shadow-accent-glow'
                        : 'bg-[#141414] border-[#2a2a2a] text-[#a3a3a3] hover:border-white hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div>
              <label className="block text-xs font-mono text-white uppercase tracking-wider font-bold mb-2">Quantity:</label>
              <div className="inline-flex items-center border border-[#2a2a2a] rounded bg-[#141414]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-[#a3a3a3] hover:text-white"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 text-sm font-mono font-bold text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-[#a3a3a3] hover:text-white"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Pre-Order Now CTA */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => navigate(`/request-order?product=${product.id}&size=${selectedSize}&qty=${quantity}&from=preorder`)}
                className="w-full py-4 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-bold rounded-xl shadow-accent-glow hover:bg-red-700 transition-all transform hover:scale-[1.01] flex items-center justify-center gap-3 text-sm"
              >
                <ShoppingBag className="w-5 h-5" /> PRE-ORDER NOW
              </button>

              <p className="text-[11px] font-mono text-[#a3a3a3] text-center">
                NO PAYMENT REQUIRED NOW. OUR TEAM CONFIRMS VIA PHONE/WHATSAPP.
              </p>
            </div>

            {/* Accordion Sections */}
            <div className="border-t border-[#2a2a2a] pt-4 space-y-3">
              
              {/* Accordion 1: Materials & Care */}
              <div className="border border-[#2a2a2a] rounded-lg bg-[#141414] overflow-hidden">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'materials' ? null : 'materials')}
                  className="w-full p-4 text-left text-xs font-mono font-bold uppercase text-white flex justify-between items-center"
                >
                  <span>Materials & Care Instructions</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'materials' ? 'rotate-180 text-[#b91c1c]' : 'text-[#a3a3a3]'}`} />
                </button>
                {openAccordion === 'materials' && (
                  <div className="p-4 pt-0 text-xs font-sans text-[#a3a3a3] space-y-2 border-t border-[#2a2a2a]/50">
                    <p>• Fabric: {product.materials}</p>
                    <p>• Machine wash cold inside out with like colors.</p>
                    <p>• Do not iron directly on screenprinted ink art.</p>
                    <p>• Tumble dry low or hang dry in shade to prevent shrinkage.</p>
                  </div>
                )}
              </div>

              {/* Accordion 2: Shipping & Returns */}
              <div className="border border-[#2a2a2a] rounded-lg bg-[#141414] overflow-hidden">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                  className="w-full p-4 text-left text-xs font-mono font-bold uppercase text-white flex justify-between items-center"
                >
                  <span>Pan-India Shipping & Returns</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'shipping' ? 'rotate-180 text-[#b91c1c]' : 'text-[#a3a3a3]'}`} />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="p-4 pt-0 text-xs font-sans text-[#a3a3a3] space-y-2 border-t border-[#2a2a2a]/50">
                    <p>• Free shipping on orders above ₹1,500 across India.</p>
                    <p>• Standard dispatch window: 24 to 48 hours.</p>
                    <p>• Delivery timeframe: 5-7 business days via Blue Dart / Delhivery.</p>
                    <p>• 7-day hassle-free size exchange policy.</p>
                  </div>
                )}
              </div>

              {/* Accordion 3: Size Guide */}
              <div className="border border-[#2a2a2a] rounded-lg bg-[#141414] overflow-hidden">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'sizing' ? null : 'sizing')}
                  className="w-full p-4 text-left text-xs font-mono font-bold uppercase text-white flex justify-between items-center"
                >
                  <span>Detailed Size Guide (Inches)</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'sizing' ? 'rotate-180 text-[#b91c1c]' : 'text-[#a3a3a3]'}`} />
                </button>
                {openAccordion === 'sizing' && (
                  <div className="p-4 pt-0 text-xs font-mono text-[#a3a3a3] border-t border-[#2a2a2a]/50">
                    <table className="w-full text-center border-collapse">
                      <thead>
                        <tr className="border-b border-[#2a2a2a] text-white">
                          <th className="py-1">Size</th>
                          <th>Chest</th>
                          <th>Length</th>
                          <th>Shoulder</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2a2a2a]/40">
                        <tr><td className="py-1 font-bold text-white">S</td><td>42"</td><td>28"</td><td>21"</td></tr>
                        <tr><td className="py-1 font-bold text-white">M</td><td>44"</td><td>29"</td><td>22"</td></tr>
                        <tr><td className="py-1 font-bold text-white">L</td><td>46"</td><td>30"</td><td>23"</td></tr>
                        <tr><td className="py-1 font-bold text-white">XL</td><td>48"</td><td>31"</td><td>24"</td></tr>
                        <tr><td className="py-1 font-bold text-white">XXL</td><td>50"</td><td>32"</td><td>25"</td></tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* Related Products Row */}
        <div className="mt-24 pt-16 border-t border-[#2a2a2a]">
          <h3 className="font-heading text-3xl text-white uppercase tracking-wider mb-8">
            RELATED <span className="text-[#b91c1c]">DROP GARMENTS</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
