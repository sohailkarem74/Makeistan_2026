"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

const ADDED_MS = 2000;

interface AddToCartButtonProps {
  product: Product;
  className?: string;
  /** Normal button content; replaced by a green "Added" for a moment after a click. */
  children: ReactNode;
  "aria-label"?: string;
}

export default function AddToCartButton({ product, className, children, "aria-label": ariaLabel }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => {
        addToCart(product);
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), ADDED_MS);
      }}
      className={cn(className, "active:scale-95", added && "border-green-700! bg-green-700! text-white!")}
    >
      {/* Both labels share one grid cell, so the button never changes size. */}
      <span className="grid items-center justify-items-center">
        <span className={cn("col-start-1 row-start-1 inline-flex items-center gap-1.5", added && "invisible")}>{children}</span>
        <span className={cn("col-start-1 row-start-1 inline-flex items-center gap-1", !added && "invisible")} aria-hidden>
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
          Added
        </span>
      </span>
    </button>
  );
}
