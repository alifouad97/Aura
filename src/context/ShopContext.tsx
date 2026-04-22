import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { ReactNode } from 'react';
import toast from 'react-hot-toast';
import type { Product, CartItem } from '../types/shop';
import { ShopContext } from './ShopContextInstance';

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to parse cart from localStorage', e);
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to parse wishlist from localStorage', e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    // Check current cart state to determine toast message
    // Note: this might show stale info if called rapidly, but it's outside render
    toast.success(`Added ${product.title} to cart`);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    toast.error('Removed from cart');
  }, []);

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setCart(prev =>
      prev.map(item => {
        if (item.id === productId) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const addToWishlist = useCallback((product: Product) => {
    setWishlist(prev => {
      if (prev.find(item => item.id === product.id)) {
        toast('Already in wishlist', { icon: 'ℹ️' });
        return prev;
      }
      toast.success('Added to wishlist');
      return [...prev, product];
    });
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist(prev => prev.filter(item => item.id !== productId));
    toast.error('Removed from wishlist');
  }, []);

  const isInWishlist = useCallback((productId: string) => 
    wishlist.some(item => item.id === productId), 
  [wishlist]);

  const moveToCart = useCallback((product: Product) => {
    removeFromWishlist(product.id);
    addToCart(product);
  }, [removeFromWishlist, addToCart]);

  const cartTotal = useMemo(() => cart.reduce((acc, item) => 
    acc + (item.discountedPrice || item.price) * item.quantity, 0
  ), [cart]);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  const value = useMemo(() => ({
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    moveToCart,
    cartTotal,
    cartCount,
  }), [
    cart, 
    wishlist, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    addToWishlist, 
    removeFromWishlist, 
    isInWishlist, 
    moveToCart, 
    cartTotal, 
    cartCount
  ]);

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};
