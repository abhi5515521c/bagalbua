import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, Sparkles, CheckCircle2, X, Flame, ArrowRight } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { INITIAL_PRODUCTS } from '../lib/mockData';

export const CollectionsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTier = searchParams.get('tier') || 'ALL';

  const [selectedTier, setSelectedTier] = useState<string>(initialTier);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest'>('featured');

  // Early Bird 25% Discount Modal & Banner State
  const hasClaimedInSession = !!sessionStorage.getItem('bagalbua_discount_claimed');
  const isPreorderFlow = (searchParams.get('from') === 'preorder' || searchParams.get('discount') === '25') && !hasClaimedInSession;
  const [showDiscountModal, setShowDiscountModal] = useState<boolean>(isPreorderFlow);
  const [hasUnlockedDiscount, setHasUnlockedDiscount] = useState<boolean>(hasClaimedInSession || isPreorderFlow);

  const handleClaimDiscount = () => {
    sessionStorage.setItem('bagalbua_discount_claimed', 'true');
    setHasUnlockedDiscount(true);
    setShowDiscountModal(false);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const tierFromUrl = searchParams.get('tier');
    if (tierFromUrl) setSelectedTier(tierFromUrl.toUpperCase());
    else setSelectedTier('ALL');
  }, [searchParams]);

  const filtered = INITIAL_PRODUCTS.filter((product) => {
    if (selectedTier.toUpperCase() === 'ALL') return true;
    return (
      product.edition_tier.toUpperCase() === selectedTier.toUpperCase() ||
      (product.team && product.team.toUpperCase() === selectedTier.toUpperCase())
    );
  });

  // Sorting logic
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price_inr - b.price_inr);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price_inr - a.price_inr);
  } else if (sortBy === 'newest') {
    filtered.sort((a, b) => b.stock_count - a.stock_count);
  }

  const handleTierFilter = (tier: string) => {
    setSelectedTier(tier);
    if (tier === 'ALL') {
      searchParams.delete('tier');
      searchParams.delete('category');
    } else {
      searchParams.set('tier', tier);
    }
    setSearchParams(searchParams);
  };

  const categories = ['ALL', 'BAGALBUA CLASSIC'];

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Unlocked Discount Banner on Shop All Page */}
        {hasUnlockedDiscount && (
          <div className="mb-6 p-4 bg-emerald-950/60 border border-emerald-700/60 rounded-xl flex items-center justify-between gap-4 text-emerald-300 font-mono text-xs shadow-lg animate-fade-in">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong className="text-white uppercase font-bold">25% EARLY BIRD DISCOUNT UNLOCKED!</strong> All prices below reflect your 25% savings.
              </span>
            </div>
            <span className="px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/40 text-white font-bold rounded uppercase">
              SLOT #7 / 50 CLAIMED
            </span>
          </div>
        )}

        {/* Header */}
        <div className="mb-10 border-b border-[#2a2a2a] pb-6">
          <span className="text-xs font-mono text-[#b91c1c] uppercase tracking-widest">ARCHIVAL CATALOG</span>
          <h1 className="font-heading text-4xl sm:text-6xl text-white uppercase tracking-wider mt-1">
            DROP 01 <span className="text-[#b91c1c]">COLLECTIONS</span>
          </h1>
          <p className="text-sm text-[#a3a3a3] font-sans max-w-xl mt-2">
            Explore 180-260 GSM heavyweight street tees featuring BAGALBUA CLASSIC.
          </p>
        </div>

        {/* Filter and Sort Bar */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Section Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-mono text-[#a3a3a3] uppercase mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-[#b91c1c]" /> SECTIONS:
            </span>
            {categories.map((tier) => {
              const isActive = selectedTier.toUpperCase() === tier.toUpperCase();
              return (
                <button
                  key={tier}
                  onClick={() => handleTierFilter(tier)}
                  className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wider transition-all duration-200 uppercase ${
                    isActive
                      ? 'bg-[#b91c1c] text-white shadow-accent-glow'
                      : 'bg-[#0a0a0a] text-[#a3a3a3] border border-[#2a2a2a] hover:border-white hover:text-white'
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <span className="text-xs font-mono text-[#a3a3a3] uppercase flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#b91c1c]" /> SORT BY:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#0a0a0a] border border-[#2a2a2a] text-white text-xs font-mono rounded-lg px-3 py-2 focus:border-[#b91c1c] focus:outline-none cursor-pointer uppercase"
            >
              <option value="featured">FEATURED DROPS</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
              <option value="newest">STOCK AVAILABLE</option>
            </select>
          </div>

        </div>

        {/* Product Count Status */}
        <div className="mb-6 flex justify-between items-center text-xs font-mono text-[#a3a3a3]">
          <span>SHOWING {filtered.length} OF {INITIAL_PRODUCTS.length} GARMENTS</span>
          {selectedTier.toUpperCase() !== 'ALL' && (
            <button
              onClick={() => handleTierFilter('ALL')}
              className="text-[#b91c1c] hover:underline uppercase font-bold"
            >
              CLEAR SECTION FILTER ×
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#141414] rounded-2xl border border-[#2a2a2a]">
            <p className="text-lg font-mono text-[#a3a3a3]">NO GARMENTS FOUND FOR THIS SECTION.</p>
            <button
              onClick={() => handleTierFilter('ALL')}
              className="mt-4 px-6 py-2.5 bg-[#b91c1c] text-white text-xs font-mono uppercase tracking-widest font-bold rounded hover:bg-red-700 transition-colors"
            >
              VIEW ALL GARMENTS
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
