import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, Flame } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { INITIAL_PRODUCTS } from '../lib/mockData';
import type { Product } from '../types';

export const CollectionsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTier = searchParams.get('tier') || 'All';
  const initialCategory = searchParams.get('category') || 'All';

  const [selectedTier, setSelectedTier] = useState<string>(initialTier);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest'>('featured');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const tierFromUrl = searchParams.get('tier');
    const categoryFromUrl = searchParams.get('category');
    if (tierFromUrl) setSelectedTier(tierFromUrl);
    else if (categoryFromUrl === 'limited') setSelectedTier('Limited');
    else setSelectedTier('All');
  }, [searchParams]);

  let filtered = INITIAL_PRODUCTS.filter((product) => {
    if (selectedTier === 'All') return true;
    return product.edition_tier.toLowerCase() === selectedTier.toLowerCase();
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
    if (tier === 'All') {
      searchParams.delete('tier');
      searchParams.delete('category');
    } else {
      searchParams.set('tier', tier);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="pt-28 pb-20 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10 border-b border-[#2a2a2a] pb-6">
          <span className="text-xs font-mono text-[#b91c1c] uppercase tracking-widest">ARCHIVAL CATALOG</span>
          <h1 className="font-heading text-4xl sm:text-6xl text-white uppercase tracking-wider mt-1">
            DROP 01 <span className="text-[#b91c1c]">COLLECTIONS</span>
          </h1>
          <p className="text-sm text-[#a3a3a3] font-sans max-w-xl mt-2">
            Explore 180-260 GSM heavyweight street tees engineered with boxy silhouettes and raw distress graphics.
          </p>
        </div>

        {/* Filter and Sort Bar */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Tier Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-mono text-[#a3a3a3] uppercase mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-[#b91c1c]" /> Edition Tier:
            </span>
            {['All', 'Limited', 'Deluxe', 'Standard'].map((tier) => (
              <button
                key={tier}
                onClick={() => handleTierFilter(tier)}
                className={`px-4 py-1.5 text-xs font-mono font-bold uppercase rounded border transition-all ${
                  selectedTier === tier
                    ? 'bg-[#b91c1c] border-[#b91c1c] text-white shadow-accent-glow'
                    : 'bg-[#0a0a0a] border-[#2a2a2a] text-[#a3a3a3] hover:border-white'
                }`}
              >
                {tier === 'Limited' && <Flame className="w-3 h-3 inline mr-1 text-white" />}
                {tier}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
            <span className="text-xs font-mono text-[#a3a3a3] uppercase flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#b91c1c]" /> Sort By:
            </span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
            >
              <option value="featured">Featured Drops</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Availability / Limited Stock</option>
            </select>
          </div>

        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center text-[#a3a3a3] font-mono text-sm bg-[#141414] border border-[#2a2a2a] rounded-2xl">
            No garments match the selected tier filter.
          </div>
        )}

      </div>
    </div>
  );
};
