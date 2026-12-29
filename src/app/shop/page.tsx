"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductImageSlider from "@/components/ProductImageSlider";
import { useCart } from "@/components/CartProvider";
import { categories, products } from "@/data/products";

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

export default function ShopPage() {
  const { addToCart, cartCount } = useCart();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        query === "" ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const motionInitial = prefersReducedMotion ? false : "hidden";
  const motionAnimate = prefersReducedMotion ? undefined : "show";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={motionInitial}
            animate={motionAnimate}
            variants={containerVariants}
            className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-2xl">
              <motion.p
                variants={itemVariants}
                className="text-xs font-medium uppercase tracking-[0.2em] text-muted"
              >
                Shop
              </motion.p>
              <motion.h1
                variants={itemVariants}
                className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              >
                Tools, kits, and prototypes for your next build.
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="mt-5 max-w-xl text-base leading-relaxed text-muted"
              >
                Curated hardware from the Makeistan makerspace — built and tested in our climate, energy, and robotics labs.
              </motion.p>
            </div>

            <motion.div variants={itemVariants}>
              <Link
                href="/cart"
                className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-muted"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                <span>View Cart</span>
                {cartCount > 0 && (
                  <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-foreground/20 px-1.5 text-xs font-semibold">
                    {cartCount}
                  </span>
                )}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={motionInitial}
            animate={motionAnimate}
            variants={containerVariants}
            className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="relative w-full max-w-xl">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted">
                <Search className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products, categories, or features"
                aria-label="Search products"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 pl-11 text-sm text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-muted hover:border-foreground hover:text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-border bg-card py-24 text-center">
              <p className="text-sm font-medium text-foreground">No products match your search.</p>
              <p className="mt-2 text-sm text-muted">Try a different category or clear the search.</p>
            </div>
          ) : (
            <motion.div
              initial={motionInitial}
              animate={motionAnimate}
              variants={containerVariants}
              className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            >
              {filteredProducts.map((product) => {
                const detailHref = product.detailSections ? `/shop/${product.id}` : undefined;
                return (
                  // "!" is needed on transitions here: the unlayered `*` rule in globals.css overrides plain utilities.
                  <motion.article
                    key={product.id}
                    variants={itemVariants}
                    className="flex flex-col overflow-hidden rounded-2xl border-2 border-[var(--brand-header)] bg-background shadow-xl transition-[translate,border-color,box-shadow]! duration-500! ease-in-out! motion-reduce:transition-none! hover:-translate-y-1.5 hover:border-brand hover:shadow-2xl motion-reduce:hover:translate-y-0"
                  >
                    <div className="relative border-b border-border">
                      <ProductImageSlider
                        images={[product.image, ...(product.gallery ?? [])]}
                        alt={product.name}
                        href={detailHref}
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      />
                      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-medium text-white shadow-md">
                        {product.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="text-lg font-semibold tracking-tight text-foreground">
                          {detailHref ? (
                            <Link href={detailHref} className="transition-colors! duration-300! ease-in-out! hover:text-brand">
                              {product.name}
                            </Link>
                          ) : (
                            product.name
                          )}
                        </h2>
                        <p className="shrink-0 whitespace-nowrap text-base font-semibold text-brand">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                        {product.description}
                      </p>

                      {product.specs && (
                        <dl className="mt-4 grid grid-cols-2 gap-2">
                          {product.specs.slice(0, 4).map((spec) => (
                            <div key={spec.label} className="rounded-xl border border-border bg-card px-3 py-1.5">
                              <dt className="text-xs text-muted">{spec.label}</dt>
                              <dd className="text-sm font-semibold text-foreground">{spec.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      <div className="mt-auto flex items-center gap-2 pt-5">
                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-3 py-2 text-sm font-medium text-white transition-colors! duration-300! ease-in-out! hover:bg-brand-strong"
                        >
                          <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                          Add to Cart
                        </button>
                        <Link
                          href={detailHref ?? "/cart"}
                          onClick={detailHref ? undefined : () => addToCart(product)}
                          className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors! duration-300! ease-in-out! hover:border-foreground hover:bg-card"
                        >
                          {detailHref ? "View Details" : "Buy"}
                          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
