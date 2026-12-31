"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import type { Product } from "@/data/products";

interface CartToastProps {
  product: Product | null;
  quantity: number;
  onClose: () => void;
}

/** "Added to cart" message. On phones it leaves room for the contact button on the right. */
export default function CartToast({ product, quantity, onClose }: CartToastProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const offset = prefersReducedMotion ? 0 : 24;

  return (
    <div role="status" className="pointer-events-none fixed bottom-6 left-4 right-20 z-40 sm:left-6 sm:right-auto sm:w-96">
      <AnimatePresence>
        {product && pathname !== "/cart" && (
          <motion.div
            initial={{ opacity: 0, y: offset }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: offset }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-border bg-background p-3 shadow-2xl transition-none!"
          >
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-white">
              <Image src={product.image} alt="" fill sizes="64px" className="object-cover" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-green-700">
                <Check className="h-4 w-4 shrink-0" strokeWidth={3} aria-hidden />
                Added to cart
              </p>
              <p className="truncate text-xs text-muted">
                {quantity > 1 && <span className="font-semibold text-foreground">{quantity} × </span>}
                {product.name}
              </p>
              <Link href="/cart" className="mt-0.5 inline-block text-sm font-semibold text-brand hover:underline">
                View Cart
              </Link>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close message"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center self-start rounded-full text-muted hover:bg-card hover:text-foreground"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
