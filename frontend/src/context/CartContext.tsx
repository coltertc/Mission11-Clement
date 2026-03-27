// Shopping cart: React context + sessionStorage so the cart survives refresh/navigation in the same tab.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem } from '../types/CartItem';

const CART_STORAGE_KEY = 'mission11_cart_items_v1';

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: { bookId: number; title: string; price: number }) => void;
  removeFromCart: (bookId: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

// Tolerate empty or invalid JSON in sessionStorage after manual edits.
function safeParseCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x) => typeof x.bookId === 'number');
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    safeParseCart(sessionStorage.getItem(CART_STORAGE_KEY)),
  );

  useEffect(() => {
    sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const value = useMemo<CartContextType>(
    () => ({
      cart,
      // Same book again increases quantity; new book appends a line item.
      addToCart: ({ bookId, title, price }) => {
        setCart((prev) => {
          const existing = prev.find((c) => c.bookId === bookId);
          if (!existing) return [...prev, { bookId, title, price, quantity: 1 }];

          return prev.map((c) =>
            c.bookId === bookId
              ? { ...c, quantity: c.quantity + 1 }
              : c,
          );
        });
      },
      removeFromCart: (bookId: number) => {
        setCart((prev) => prev.filter((c) => c.bookId !== bookId));
      },
      clearCart: () => setCart(() => []),
    }),
    [cart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}

