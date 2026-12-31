/** Saves the cart in the visitor's browser. Only ids and quantities are stored; prices always come from products.ts. */
import { products } from "@/data/products";

export interface CartLine {
  id: number;
  quantity: number;
}

export const CART_KEY = "makeistan-cart";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const isValidLine = (line: unknown): line is CartLine => {
  const { id, quantity } = (line ?? {}) as Partial<CartLine>;
  return Number.isSafeInteger(quantity) && quantity! > 0 && products.some((product) => product.id === id);
};

/** Returns an empty cart if nothing is saved, it is too old or damaged, or storage is blocked. */
export function readCart(): CartLine[] {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) ?? "null");
    if (!Array.isArray(saved?.lines) || !(Date.now() - saved.savedAt < MAX_AGE_MS)) return [];
    const byId = new Map<number, CartLine>();
    for (const line of saved.lines) {
      if (isValidLine(line)) byId.set(line.id, { id: line.id, quantity: line.quantity });
    }
    return [...byId.values()];
  } catch {
    return [];
  }
}

/** Writes only real changes, so the 30 days count from the last change and two open tabs don't keep updating each other. */
export function writeCart(lines: CartLine[]) {
  if (JSON.stringify(lines) === JSON.stringify(readCart())) return;
  try {
    if (lines.length === 0) localStorage.removeItem(CART_KEY);
    else localStorage.setItem(CART_KEY, JSON.stringify({ savedAt: Date.now(), lines }));
  } catch {
    // Storage is blocked or full: the cart still works until the page is closed.
  }
}
