"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductImageSlider from "@/components/ProductImageSlider";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/data/products";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const formatPrice = (value: number) =>
  `PKR ${new Intl.NumberFormat("en-PK", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)}`;

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const prefersReducedMotion = useReducedMotion();
  const motionInitial = prefersReducedMotion ? false : "hidden";
  const motionAnimate = prefersReducedMotion ? undefined : "show";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <motion.div
          initial={motionInitial}
          animate={motionAnimate}
          variants={containerVariants}
          className="mx-auto max-w-7xl"
        >
          <motion.div variants={itemVariants}>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              Back to Shop
            </Link>
          </motion.div>

          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <motion.div
              variants={itemVariants}
              className="self-start overflow-hidden rounded-3xl border border-border bg-background shadow-lg"
            >
              <ProductImageSlider
                images={[product.image, ...(product.gallery ?? [])]}
                alt={product.name}
                sizes="(max-width: 1024px) 100vw, 50vw"
                showThumbnails
                priority
              />
            </motion.div>

            <motion.div variants={itemVariants} className="lg:py-4">
              <span className="inline-flex rounded-full bg-brand px-3 py-1 text-xs font-medium text-white">
                {product.category}
              </span>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-3xl font-semibold text-brand">{formatPrice(product.price)}</p>
              <p className="mt-5 text-base leading-relaxed text-muted">{product.description}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors! duration-300! ease-in-out! hover:border-foreground hover:bg-card"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  Add to Cart
                </button>
                <Link
                  href="/cart"
                  onClick={() => addToCart(product)}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-colors! duration-300! ease-in-out! hover:bg-brand-strong"
                >
                  Buy Now
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>

              {product.specs && (
                <dl className="mt-8 grid grid-cols-2 gap-3">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="rounded-2xl border border-border bg-card px-4 py-3">
                      <dt className="text-xs text-muted">{spec.label}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-foreground">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </motion.div>
          </div>

          {product.detailSections && (
            <motion.div variants={itemVariants} className="mt-14">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">What&apos;s in the box</h2>
              <div className="mt-6 gap-6 lg:columns-2">
                {product.detailSections.map((section) => (
                  <section
                    key={section.title}
                    data-tone={section.tone}
                    className="mb-6 break-inside-avoid rounded-3xl border border-border bg-card p-4 sm:p-5"
                  >
                    <h3 className="flex items-center gap-2 text-base font-semibold tone-text">
                      <span className="h-2 w-2 rounded-full bg-current" aria-hidden />
                      {section.title}
                    </h3>
                    <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {section.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex flex-col items-center justify-center rounded-xl border border-border bg-white p-2.5 text-center transition-[translate,border-color,box-shadow]! duration-500! ease-in-out! motion-reduce:transition-none! hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-md"
                        >
                          {item.image && (
                            <span className="relative mb-2 block aspect-[34/21] w-full">
                              <Image src={item.image} alt="" fill sizes="170px" className="object-contain" />
                            </span>
                          )}
                          <span className="text-xs font-medium leading-snug text-foreground">{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
