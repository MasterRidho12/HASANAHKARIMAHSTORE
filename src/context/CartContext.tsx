"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  tierLabel: string;
  variant?: string;
  unitPrice: number;
  unitSavings: number;
  image: string;
  quantity: number;
}

interface AddCartPayload {
  key: string;
  productId: string;
  name: string;
  tierLabel: string;
  variant?: string;
  unitPrice: number;
  unitSavings?: number;
  image: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  toastText: string | null;
  totalItems: number;
  totalPrice: number;
  totalSavings: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (payload: AddCartPayload) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const dismissToast = useCallback(() => setToastText(null), []);

  const addItem = useCallback((payload: AddCartPayload) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.key === payload.key);
      if (existing) {
        return prev.map((item) =>
          item.key === payload.key
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          key: payload.key,
          productId: payload.productId,
          name: payload.name,
          tierLabel: payload.tierLabel,
          variant: payload.variant,
          unitPrice: payload.unitPrice,
          unitSavings: payload.unitSavings ?? 0,
          image: payload.image,
          quantity: 1,
        },
      ];
    });

    setToastText(`${payload.name} (${payload.tierLabel}) masuk keranjang`);
    window.setTimeout(() => {
      setToastText((current) =>
        current === `${payload.name} (${payload.tierLabel}) masuk keranjang`
          ? null
          : current
      );
    }, 3200);
  }, []);

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totals = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.totalItems += item.quantity;
        acc.totalPrice += item.unitPrice * item.quantity;
        acc.totalSavings += item.unitSavings * item.quantity;
        return acc;
      },
      { totalItems: 0, totalPrice: 0, totalSavings: 0 }
    );
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      toastText,
      totalItems: totals.totalItems,
      totalPrice: totals.totalPrice,
      totalSavings: totals.totalSavings,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      dismissToast,
    }),
    [
      items,
      isOpen,
      toastText,
      totals,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
