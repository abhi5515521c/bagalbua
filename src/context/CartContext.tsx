import React, { createContext, useContext, useState, useEffect } from 'react';
import type { CartItem, Product, SizeOption } from '../types';
import { INITIAL_PRODUCTS } from '../lib/mockData';

interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  addToCart: (product: Product, selectedSize: SizeOption, selectedColor?: string, quantity?: number) => void;
  removeFromCart: (productId: string, selectedSize: SizeOption) => void;
  updateQuantity: (productId: string, selectedSize: SizeOption, quantity: number) => void;
  clearCart: () => void;
  resetToAllProducts: () => void;
  toggleCart: () => void;
  closeCart: () => void;
  openCart: () => void;
  promoCode: string;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  discountRate: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  totalItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_CART_KEY = 'studio_drop_cart_v11';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      if (saved) {
        const parsed: CartItem[] = JSON.parse(saved);
        const parsedIds = new Set(parsed.map((item) => item.product.id));
        const hasAll11 = INITIAL_PRODUCTS.every((p) => parsedIds.has(p.id));
        if (hasAll11 && parsed.length === INITIAL_PRODUCTS.length) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
    }
    // Default: Add all 11 products to cart
    return INITIAL_PRODUCTS.map((prod) => ({
      product: prod,
      selectedSize: 'L' as SizeOption,
      selectedColor: 'BLACK',
      quantity: 1
    }));
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  const addToCart = (
    product: Product, 
    selectedSize: SizeOption, 
    selectedColor: string = 'Obsidian Black', 
    quantity: number = 1
  ) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === selectedSize
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [...prevCart, { product, selectedSize, selectedColor, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, selectedSize: SizeOption) => {
    setCart((prevCart) => prevCart.filter(
      (item) => !(item.product.id === productId && item.selectedSize === selectedSize)
    ));
  };

  const updateQuantity = (productId: string, selectedSize: SizeOption, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.product.id === productId && item.selectedSize === selectedSize) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
    setDiscountRate(0);
  };

  const resetToAllProducts = () => {
    const allProductsCart: CartItem[] = INITIAL_PRODUCTS.map((prod) => ({
      product: prod,
      selectedSize: 'L' as SizeOption,
      selectedColor: 'BLACK',
      quantity: 1
    }));
    setCart(allProductsCart);
  };

  const toggleCart = () => setIsCartOpen((prev) => !prev);
  const closeCart = () => setIsCartOpen(false);
  const openCart = () => setIsCartOpen(true);

  const applyPromoCode = (code: string) => {
    const formatted = code.trim().toUpperCase();
    if (formatted === 'STUDIO10' || formatted === 'DROP VIP') {
      setPromoCode(formatted);
      setDiscountRate(0.10); // 10% off
      return { success: true, message: 'VIP Promo applied: 10% discount added.' };
    }
    if (formatted === 'LIMITED20') {
      setPromoCode(formatted);
      setDiscountRate(0.20); // 20% off
      return { success: true, message: 'Exclusive Collector Promo applied: 20% discount added.' };
    }
    return { success: false, message: 'Invalid or expired drop code.' };
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price_inr * item.quantity), 0);
  const discountAmount = Math.round(subtotal * discountRate);
  const shippingFee = subtotal > 1500 || subtotal === 0 ? 0 : 99; // Free shipping over ₹1500
  const total = Math.max(0, subtotal - discountAmount + shippingFee);
  const totalItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        resetToAllProducts,
        toggleCart,
        closeCart,
        openCart,
        promoCode,
        applyPromoCode,
        discountRate,
        subtotal,
        discountAmount,
        shippingFee,
        total,
        totalItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
