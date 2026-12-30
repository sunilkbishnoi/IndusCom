
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type CartItem = {
  id: string;
  name: string;
  manufacturer: string;
  grade?: string;
  size?: string;
  price: number;
  quantity: number;
};

export const lineKey = (row: CartItem) => JSON.stringify([row.id, row.grade, row.size]);
const storageKey = 'induscom.cart.v1';

function readCart(): CartItem[] {
  try {
    const rows = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(rows)) return [];
    return rows.filter(row => row && typeof row.id === 'string' &&
      typeof row.name === 'string' && typeof row.manufacturer === 'string' &&
      (row.grade == null || typeof row.grade === 'string') &&
      (row.size == null || typeof row.size === 'string') &&
      Number.isFinite(row.price) && row.price >= 0 &&
      Number.isFinite(row.quantity) && row.quantity > 0);
  } catch { return []; }
}

type CartContextType = {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(readCart);
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(items)); }
    catch { /* Storage unavailable: continue in memory. */ }
  }, [items]);

  const addToCart = (item: CartItem) => {
    setItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (i) => lineKey(i) === lineKey(item)
      );

      if (existingItemIndex > -1) {
        // Update quantity if item already exists
        const updatedItems = [...prevItems];
        const previous = prevItems[existingItemIndex];
        updatedItems[existingItemIndex] = { ...previous, quantity: previous.quantity + item.quantity };
        return updatedItems;
      } else {
        // Add new item
        return [...prevItems, item];
      }
    });
  };

  const removeFromCart = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => lineKey(item) !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        lineKey(item) === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  
  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
