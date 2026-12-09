'use client';

import { useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  quantity: number;
}

const CART_KEY = 'istore_cart';
const FAV_KEY = 'istore_fav';

export function useShopStore() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      try {
        setCart(JSON.parse(localStorage.getItem(CART_KEY) || '[]'));
        setFavorites(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
      } catch {
        setCart([]);
        setFavorites([]);
      }
    };
    sync();
    window.addEventListener('istore-sync', sync);
    return () => window.removeEventListener('istore-sync', sync);
  }, []);

  const saveCart = (updated: CartItem[]) => {
    localStorage.setItem(CART_KEY, JSON.stringify(updated));
    setCart(updated);
    window.dispatchEvent(new Event('istore-sync'));
  };

  const addToCart = (id: string) => {
    const current: CartItem[] = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    const exists = current.find((i) => i.id === id);
    const updated = exists
      ? current.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
      : [...current, { id, quantity: 1 }];
    saveCart(updated);
  };

  const updateQuantity = (id: string, delta: number) => {
    const current: CartItem[] = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    const updated = current
      .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
      .filter((i) => i.quantity > 0);
    saveCart(updated);
  };

  const removeFromCart = (id: string) => {
    const current: CartItem[] = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    saveCart(current.filter((i) => i.id !== id));
  };

  const clearCart = () => saveCart([]);

  const toggleFavorite = (id: string) => {
    const current: string[] = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    const updated = current.includes(id) ? current.filter((x) => x !== id) : [id, ...current];
    localStorage.setItem(FAV_KEY, JSON.stringify(updated));
    setFavorites(updated);
    window.dispatchEvent(new Event('istore-sync'));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cart,
    favorites,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleFavorite,
    totalCartCount,
  };
}
