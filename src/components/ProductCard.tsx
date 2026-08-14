import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Flame, Sparkles } from 'lucide-react';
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

  const backMockupImage = product.images.find((img) => img.toLowerCase().includes('back')) || product.images[0];

  return (
    <div className="group relative bg-[#141414] border border-[#2a2a2a] rounded-lg overflow-hidden transition-all duration-300 hover:border-[#b91c1c]/60 hover:shadow-accent-glow hover:-translate-y-1.5 flex flex-col justify-between">
      
      {/* Product Image Box */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0a0a]">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={backMockupImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Dark Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30 opacity-70 group-hover:opacity-40 transition-opacity" />
        </Link>

        {/* Top Floating Badges */}
        {product.is_limited && (
          <div className="absolute top-3 left-3 flex items-center z-10 pointer-events-none">
            <span className="px-2.5 py-1 text-[10px] uppercase font-mono font-bold tracking-widest border rounded shadow-md flex items-center gap-1 bg-[#b91c1c] text-white border-[#b91c1c]">
              <Flame className="w-3 h-3 text-white animate-pulse" /> Limited Stock
            </span>
          </div>
        )}

        {/* Hover Quick Action Overlay Button — Always visible on touch mobile, hover on desktop */}
        <div className="absolute bottom-2.5 sm:bottom-3 left-2.5 sm:left-3 right-2.5 sm:right-3 z-10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
          <Link
            to={`/request-order?product=${product.id}&from=preorder`}
            className="w-full py-2 sm:py-2.5 bg-[#b91c1c] text-white font-mono text-[11px] sm:text-xs uppercase tracking-widest rounded shadow-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-1.5 font-bold"
          >
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Pre-Order Now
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
        </div>

        <div className="mt-4 pt-3 border-t border-[#2a2a2a] flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-mono text-[#a3a3a3]">INR</span>
            <span className="font-heading text-2xl text-white tracking-wider">
              ₹{product.price_inr.toLocaleString('en-IN')}
            </span>
            <span className="text-sm font-mono text-[#a3a3a3] line-through">
              ₹{(product.original_price_inr || 799).toLocaleString('en-IN')}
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
