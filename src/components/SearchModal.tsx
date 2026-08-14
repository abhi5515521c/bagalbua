import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INITIAL_PRODUCTS } from '../lib/mockData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProducts = INITIAL_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase()) ||
    p.edition_tier.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md flex flex-col items-center pt-20 px-4 animate-fade-in">
      <div className="w-full max-w-3xl bg-[#141414] border border-[#2a2a2a] rounded-xl shadow-2xl overflow-hidden">
        
        {/* Search Header Input */}
        <div className="p-4 border-b border-[#2a2a2a] flex items-center gap-3">
          <Search className="w-6 h-6 text-[#b91c1c] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search streetwear drops (e.g. Midnight Ronin, Cyber Neon)..."
            className="w-full bg-transparent text-white font-sans text-base sm:text-lg focus:outline-none placeholder-[#a3a3a3]"
          />
          <button
            onClick={onClose}
            className="p-2 text-[#a3a3a3] hover:text-white hover:bg-[#2a2a2a] rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        {!query && (
          <div className="p-4 border-b border-[#2a2a2a] flex flex-wrap gap-2 text-xs font-mono">
            <span className="text-[#a3a3a3] py-1">POPULAR SEARCHES:</span>
            <button onClick={() => setQuery('Ronin')} className="px-3 py-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white hover:border-[#b91c1c]">Midnight Ronin</button>
            <button onClick={() => setQuery('Limited')} className="px-3 py-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white hover:border-[#b91c1c]">Limited Editions</button>
            <button onClick={() => setQuery('Deluxe')} className="px-3 py-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white hover:border-[#b91c1c]">Deluxe 240 GSM</button>
          </div>
        )}

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3 divide-y divide-[#2a2a2a]/50">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                onClick={onClose}
                className="flex items-center gap-4 pt-3 first:pt-0 group hover:bg-[#0a0a0a] p-2 rounded transition-colors"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-14 h-16 object-cover rounded bg-[#0a0a0a] border border-[#2a2a2a]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-lg text-white group-hover:text-[#b91c1c] transition-colors">{product.name}</span>
                    {product.is_limited && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono bg-[#b91c1c] text-white rounded">LIMITED</span>
                    )}
                  </div>
                  <p className="text-xs text-[#a3a3a3] line-clamp-1">{product.description}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1.5 justify-end">
                    <span className="font-heading text-lg text-white">₹{product.price_inr.toLocaleString('en-IN')}</span>
                    <span className="text-xs font-mono text-[#a3a3a3] line-through">₹{(product.original_price_inr || 799).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="text-[10px] font-mono text-[#a3a3a3]">{product.edition_tier} Tier</div>
                </div>
              </Link>
            ))
          ) : (
            <div className="py-12 text-center text-[#a3a3a3] font-mono text-sm">
              No matching streetwear tees found for "{query}".
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
