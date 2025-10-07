import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type CartProduct = {
  id: string;
  name: string;
  price: number;
  image?: any;
  quantity: number;
};

type CartContextType = {
  cartItems: CartProduct[];
  addToCart: (product: Omit<CartProduct, 'quantity'>) => void;
  updateQuantity: (productId: string, amount: number) => void;
  removeFromCart: (productId: string) => void;
  totalCount: number;
};

const STORAGE_KEY = '@mini_shop_cart';

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartProduct[]>([]);

  // Load saved cart on mount
  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) setCartItems(JSON.parse(json));
      } catch (e) {
        console.warn('Failed to load cart from storage', e);
      }
    })();
  }, []);

  // Persist cart whenever it changes
  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
      } catch (e) {
        console.warn('Failed to save cart to storage', e);
      }
    })();
  }, [cartItems]);

  const addToCart = (product: Omit<CartProduct, 'quantity'>) => {
    setCartItems(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => (p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p));
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, amount: number) => {
    setCartItems(prev => {
      return prev
        .map(p => (p.id === productId ? { ...p, quantity: Math.max(0, p.quantity + amount) } : p))
        .filter(p => p.quantity > 0);
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(p => p.id !== productId));
  };

  const totalCount = cartItems.reduce((s, p) => s + p.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, totalCount }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
