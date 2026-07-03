"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartItem } from "@/lib/types";
import { services } from "@/data/services";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  addItem: (serviceId: string, quantity?: number, notes?: string) => void;
  removeItem: (serviceId: string) => void;
  updateQuantity: (serviceId: string, quantity: number) => void;
  updateNotes: (serviceId: string, notes: string) => void;
  clearCart: () => void;
  getServiceName: (serviceId: string) => string;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "anjali-dyeing-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (serviceId: string, quantity = 1, notes?: string) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.serviceId === serviceId);
        if (existing) {
          return prev.map((i) =>
            i.serviceId === serviceId
              ? {
                  ...i,
                  quantity: i.quantity + quantity,
                  notes: notes ?? i.notes,
                }
              : i,
          );
        }
        return [...prev, { serviceId, quantity, notes }];
      });
    },
    [],
  );

  const removeItem = useCallback((serviceId: string) => {
    setItems((prev) => prev.filter((i) => i.serviceId !== serviceId));
  }, []);

  const updateQuantity = useCallback((serviceId: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((i) => (i.serviceId === serviceId ? { ...i, quantity } : i)),
    );
  }, []);

  const updateNotes = useCallback((serviceId: string, notes: string) => {
    setItems((prev) =>
      prev.map((i) => (i.serviceId === serviceId ? { ...i, notes } : i)),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const getServiceName = useCallback((serviceId: string) => {
    return services.find((s) => s.id === serviceId)?.name ?? "Unknown Service";
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      addItem,
      removeItem,
      updateQuantity,
      updateNotes,
      clearCart,
      getServiceName,
    }),
    [
      items,
      itemCount,
      addItem,
      removeItem,
      updateQuantity,
      updateNotes,
      clearCart,
      getServiceName,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
