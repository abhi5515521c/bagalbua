import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Flame, Sparkles, AlertCircle } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Limited':
        return 'bg-[#b91c1c] text-white border-[#b91c1c]';
      case 'Deluxe':
        return 'bg-[#141414] text-[#b91c1c] border-[#b91c1c]/50';
      default:
        return 'bg-[#141414] text-[#a3a3a3] border-[#2a2a2a]';
    }
  };

  return (
    <div className="group relative bg-[#141414] border border-[#2a2a2a] rounded-lg overflow-hidden transition-all duration-300 hover:border-[#b91c1c]/60 hover:shadow-accent-glow hover:-translate-y-1.5 flex flex-col justify-between">
      
      {/* Product Image Box */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0a0a]">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Dark Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30 opacity-70 group-hover:opacity-40 transition-opacity" />
        </Link>

        {/* Top Floating Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10 pointer-events-none">
          <span className={`px-2.5 py-1 text-[10px] uppercase font-mono font-bold tracking-widest border rounded shadow-md flex items-center gap-1 ${getTierColor(product.edition_tier)}`}>
            {product.edition_tier === 'Limited' && <Flame className="w-3 h-3 text-white animate-pulse" />}
            {product.edition_tier === 'Deluxe' && <Sparkles className="w-3 h-3 text-[#b91c1c]" />}
            {product.edition_tier} Edition
          </span>

          {product.stock_count <= 10 && (
            <span className="px-2 py-0.5 text-[10px] font-mono font-semibold bg-red-950/80 text-red-300 border border-red-800/60 rounded flex items-center gap-1 animate-pulse">
              <AlertCircle className="w-3 h-3" /> Only {product.stock_count} Left
            </span>
          )}
        </div>

        {/* Hover Quick Action Overlay Button */}
        <div className="absolute bottom-3 left-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            to={`/request-order?product=${product.id}`}
            className="w-full py-2.5 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest rounded shadow-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 font-bold"
          >
            <ShoppingBag className="w-4 h-4" /> Pre-Order Now
          </Link>
        </div>
      </div>

      {/* Product Details Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#a3a3a3] mb-1">
            <span>{product.materials || '180 GSM COMBED COTTON'}</span>
            <span>{product.fit || 'OVERSIZED'}</span>
          </div>

          <Link to={`/product/${product.id}`} className="block group-hover:text-[#b91c1c] transition-colors">
            <h3 className="font-heading text-xl sm:text-2xl text-[#f2f2f2] tracking-wider uppercase line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-[#a3a3a3] line-clamp-2 mt-1.5 leading-relaxed font-sans">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#2a2a2a] flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs font-mono text-[#a3a3a3]">INR</span>
            <span className="font-heading text-2xl text-white tracking-wider">
              ₹{product.price_inr.toLocaleString('en-IN')}
            </span>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="text-xs font-mono font-semibold uppercase tracking-widest text-[#a3a3a3] group-hover:text-[#b91c1c] transition-colors flex items-center gap-1"
          >
            Inspect →
          </Link>
        </div>
      </div>

    </div>
  );
};
