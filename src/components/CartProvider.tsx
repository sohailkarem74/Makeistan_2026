"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import CartToast from "@/components/CartToast";
import { products, type Product } from "@/data/products";
import { CART_KEY, readCart, writeCart, type CartLine } from "@/lib/cart-storage";

const TOAST_MS = 4000;

interface CartItem extends Product {
  quantity: number;
}

interface CartContextValue {
  cartItems: CartItem[];
  /** False until the saved cart has been read from the browser. */
  cartReady: boolean;
  /** Shows an "Added to cart" message unless `notify` is false. */
  addToCart: (product: Product, options?: { notify?: boolean }) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeFromCart: (id: number) => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  // null until the saved cart is read, which can only happen in the browser.
  const [lines, setLines] = useState<CartLine[] | null>(null);

  useEffect(() => {
    setLines((current) => current ?? readCart());

    // Fires when another tab changes the cart (key is null when all storage is cleared).
    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_KEY || event.key === null) setLines(readCart());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (lines) writeCart(lines);
  }, [lines]);

  // A new object on every add, so adding the same product again restarts the timer.
  const [lastAdded, setLastAdded] = useState<{ product: Product } | null>(null);

  useEffect(() => {
    if (!lastAdded) return;
    const timer = setTimeout(() => setLastAdded(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [lastAdded]);

  /** Works from the saved cart if a change comes in before it has loaded. */
  const updateLines = (change: (current: CartLine[]) => CartLine[]) =>
    setLines((current) => change(current ?? readCart()));

  const addToCart = (product: Product, { notify = true }: { notify?: boolean } = {}) => {
    if (notify) setLastAdded({ product });
    updateLines((current) =>
      current.some((line) => line.id === product.id)
        ? current.map((line) => (line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line))
        : [...current, { id: product.id, quantity: 1 }]
    );
  };

  const updateQuantity = (id: number, quantity: number) => {
    updateLines((current) =>
      current.map((line) => (line.id === id ? { ...line, quantity } : line)).filter((line) => line.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    updateLines((current) => current.filter((line) => line.id !== id));
  };

  const cartItems = useMemo<CartItem[]>(
    () =>
      (lines ?? []).flatMap(({ id, quantity }) => {
        const product = products.find((item) => item.id === id);
        return product ? [{ ...product, quantity }] : [];
      }),
    [lines]
  );
  const cartReady = lines !== null;

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartReady,
      addToCart,
      updateQuantity,
      removeFromCart,
      cartCount,
      cartTotal,
    }),
    [cartItems, cartReady, cartCount, cartTotal]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartToast
        product={lastAdded?.product ?? null}
        quantity={cartItems.find((item) => item.id === lastAdded?.product.id)?.quantity ?? 1}
        onClose={() => setLastAdded(null)}
      />
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
