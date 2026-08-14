import React from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, closeCart, updateQuantity, removeFromCart, subtotal, shippingFee, total } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      <div className="absolute inset-0 bg-[#0a0a0a]/80 backdrop-blur-sm" onClick={closeCart} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#141414] border-l border-[#2a2a2a] flex flex-col justify-between shadow-2xl">
          
          {/* Header */}
          <div className="p-6 border-b border-[#2a2a2a] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#b91c1c]" />
              <h3 className="font-heading text-2xl text-white tracking-wider uppercase">YOUR DROP CART</h3>
            </div>
            <button onClick={closeCart} className="p-2 text-[#a3a3a3] hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-[#2a2a2a]/60">
            {cart.length > 0 ? (
              cart.map((item, idx) => (
                <div key={`${item.product.id}-${item.selectedSize}-${idx}`} className="pt-4 first:pt-0 flex gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover rounded bg-[#0a0a0a] border border-[#2a2a2a] shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="font-heading text-lg text-white uppercase tracking-wider line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                          className="text-[#a3a3a3] hover:text-[#b91c1c] transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-[#a3a3a3] mt-1">
                        <span className="px-1.5 py-0.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded">Size: {item.selectedSize}</span>
                        <span>{item.selectedColor}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Modifier */}
                      <div className="flex items-center border border-[#2a2a2a] rounded bg-[#0a0a0a]">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                          className="px-2 py-1 text-[#a3a3a3] hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                          className="px-2 py-1 text-[#a3a3a3] hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="font-heading text-lg text-white block">
                          ₹{(item.product.price_inr * item.quantity).toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs font-mono text-[#a3a3a3] line-through block">
                          ₹{((item.product.original_price_inr || 799) * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center text-[#a3a3a3] font-mono text-sm space-y-4">
                <p>Your cart is empty.</p>
                <Link
                  to="/collections"
                  onClick={closeCart}
                  className="inline-block px-6 py-2.5 bg-[#b91c1c] text-white rounded font-bold text-xs uppercase tracking-widest"
                >
                  Explore Drop Catalog
                </Link>
              </div>
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#2a2a2a] bg-[#0a0a0a] space-y-4">
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-[#a3a3a3]">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#a3a3a3]">
                  <span>Shipping Estimate</span>
                  <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-sm pt-2 border-t border-[#2a2a2a]">
                  <span>Estimated Total</span>
                  <span className="text-[#b91c1c]">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="w-full text-center py-3 bg-[#141414] border border-[#2a2a2a] text-white text-xs font-mono uppercase tracking-widest rounded hover:border-[#b91c1c]"
                >
                  View Cart
                </Link>
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="w-full text-center py-3 bg-[#b91c1c] text-white text-xs font-mono uppercase tracking-widest font-bold rounded hover:bg-red-700 flex items-center justify-center gap-1.5 shadow-lg"
                >
                  Checkout <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
