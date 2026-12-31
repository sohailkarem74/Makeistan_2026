"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BatteryCharging,
  Bot,
  Car,
  CircuitBoard,
  Cpu,
  Flame,
  LayoutGrid,
  Package,
  Radar,
  Search,
  ShoppingBag,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, type Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductImageSlider from "@/components/ProductImageSlider";
import { useCart } from "@/components/CartProvider";
import { hotSellingIds, products, type categories, type Product, type ProductCategory, type Tone } from "@/data/products";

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

const categoryStyle: Record<ProductCategory, { icon: LucideIcon; tone: Tone; tagline: string }> = {
  "Starter Kits": { icon: Package, tone: "indigo", tagline: "Everything you need in one box" },
  Boards: { icon: CircuitBoard, tone: "teal", tagline: "The brain of every project" },
  Sensors: { icon: Radar, tone: "green", tagline: "Help your project see, feel, and react" },
  Modules: { icon: Cpu, tone: "purple", tagline: "Add displays, wireless, sound, and control" },
  "Motors & Robotics": { icon: Bot, tone: "blue", tagline: "Get your build moving" },
  "RC Cars": { icon: Car, tone: "pink", tagline: "Build it, then drive it" },
  Power: { icon: BatteryCharging, tone: "amber", tagline: "Batteries, holders, and chargers" },
  Components: { icon: Zap, tone: "orange", tagline: "The small parts every circuit needs" },
  Tools: { icon: Wrench, tone: "pink", tagline: "Measure, make, and fix" },
};

// Biggest category first. Empty categories are left out until they have a product.
const categorySections = (Object.keys(categoryStyle) as ProductCategory[])
  .map((title) => ({
    title,
    ...categoryStyle[title],
    items: products.filter((product) => product.category === title),
  }))
  .filter((section) => section.items.length > 0)
  .sort((a, b) => b.items.length - a.items.length);

const hotSelling = hotSellingIds.flatMap((id) => products.find((product) => product.id === id) ?? []);

// Banner photos: the first product with a detail page, plus one each from two categories.
const heroMain = products.find((product) => product.detailSections);
const heroTiles = (["Boards", "Sensors"] as const).flatMap(
  (category) => products.find((product) => product.category === category) ?? []
);

const filterOptions: (typeof categories)[number][] = ["All", ...categorySections.map((section) => section.title)];

const gridClass =
  "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";

const smallGridClass = "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-3";

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  const detailHref = product.detailSections ? `/shop/${product.id}` : undefined;
  return (
    // "!" is needed on transitions here: the unlayered `*` rule in globals.css overrides plain utilities.
    <motion.article
      variants={itemVariants}
      className="flex flex-col overflow-hidden rounded-xl border-2 border-[var(--brand-header)] bg-background shadow-md transition-[translate,border-color,box-shadow]! duration-500! ease-in-out! motion-reduce:transition-none! hover:-translate-y-1 hover:border-brand hover:shadow-xl motion-reduce:hover:translate-y-0"
    >
      <div className="relative border-b border-border">
        <ProductImageSlider
          images={[product.image, ...(product.gallery ?? [])]}
          alt={product.name}
          href={detailHref}
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 210px"
          compact
        />
        <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-medium text-white shadow-md">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-2 sm:p-3">
        <div className="flex flex-col gap-1">
          <h3 title={product.name} className="line-clamp-2 text-sm font-semibold leading-snug tracking-tight text-foreground">
            {detailHref ? (
              <Link href={detailHref} className="transition-colors! duration-300! ease-in-out! hover:text-brand">
                {product.name}
              </Link>
            ) : (
              product.name
            )}
          </h3>
          <p className="shrink-0 whitespace-nowrap text-base font-semibold text-brand">
            {formatPrice(product.price)}
          </p>
        </div>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
          {product.description}
        </p>

        <div className="mt-auto flex items-center gap-1.5 pt-3">
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full bg-brand px-1 py-1.5 text-[11px] font-medium text-white transition-colors! duration-300! ease-in-out! hover:bg-brand-strong"
          >
            Add to Cart
          </button>
          <Link
            href={detailHref ?? "/cart"}
            onClick={detailHref ? undefined : () => onAdd(product)}
            className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full border border-border px-1 py-1.5 text-[11px] font-medium text-foreground transition-colors! duration-300! ease-in-out! hover:border-foreground hover:bg-card"
          >
            {detailHref ? "View Details" : "Buy"}
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/** Wide layout for a category that has only one product. */
function FeatureCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  const detailHref = product.detailSections ? `/shop/${product.id}` : undefined;
  return (
    <motion.article
      variants={itemVariants}
      className="grid overflow-hidden rounded-2xl border-2 border-[var(--brand-header)] bg-background shadow-md md:grid-cols-[300px_1fr]"
    >
      <ProductImageSlider
        images={[product.image, ...(product.gallery ?? [])]}
        alt={product.name}
        href={detailHref}
        sizes="(max-width: 768px) 100vw, 300px"
        compact
      />
      <div className="flex flex-col justify-center p-5 sm:p-8">
        <h3 className="text-2xl font-semibold tracking-tight text-foreground">{product.name}</h3>
        <p className="mt-1 text-2xl font-semibold text-brand">{formatPrice(product.price)}</p>
        <p className="mt-3 line-clamp-3 max-w-2xl text-sm leading-relaxed text-muted">{product.description}</p>
        {product.specs && (
          <dl className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {product.specs.slice(0, 4).map((spec) => (
              <div key={spec.label} className="rounded-xl border border-border bg-card px-3 py-2">
                <dt className="text-xs text-muted">{spec.label}</dt>
                <dd className="text-sm font-semibold text-foreground">{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-6 flex max-w-sm gap-2">
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors! duration-300! ease-in-out! hover:bg-brand-strong"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            Add to Cart
          </button>
          <Link
            href={detailHref ?? "/cart"}
            onClick={detailHref ? undefined : () => onAdd(product)}
            className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors! duration-300! ease-in-out! hover:border-foreground hover:bg-card"
          >
            {detailHref ? "View Details" : "Buy"}
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function ShopPage() {
  const { addToCart, cartCount } = useCart();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);

  // The navbar hides when scrolling down (same rule as Navbar.tsx); the category bar takes its place.
  const { scrollY } = useScroll();
  const [navHidden, setNavHidden] = useState(false);
  useMotionValueEvent(scrollY, "change", (current) => {
    setNavHidden(current > (scrollY.getPrevious() ?? 0) && current > 150);
  });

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

  // Sections show only on the default view; a search or category pick shows one plain grid.
  const showSections = selectedCategory === "All" && searchQuery.trim() === "";

  const selectCategory = (category: (typeof categories)[number]) => {
    setSelectedCategory(category);
    // From further down the page, bring the start of the new results into view.
    const results = resultsRef.current;
    if (results && results.getBoundingClientRect().top < 0) {
      results.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  const motionInitial = prefersReducedMotion ? false : "hidden";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="px-4 pb-24 pt-24 sm:px-6 sm:pt-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={motionInitial}
            animate="show"
            variants={containerVariants}
            className="relative grid items-center gap-10 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-orange-50 p-5 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:p-12"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(29_78_216/0.13)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent_65%)]"
            />
            <div className="relative">
              <motion.p
                variants={itemVariants}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white"
              >
                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={2} />
                Shop
              </motion.p>
              <motion.h1
                variants={itemVariants}
                className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Tools, kits, and prototypes for your <span className="text-brand">next build.</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                Curated hardware from the Makeistan makerspace — built and tested in our climate, energy, and robotics labs.
              </motion.p>

              <motion.div variants={itemVariants} className="relative mt-6 max-w-xl">
                <Search
                  aria-hidden
                  className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-brand"
                  strokeWidth={2}
                />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search products, categories, or features"
                  aria-label="Search products"
                  className="w-full rounded-full border border-border bg-background text-ellipsis py-4 pl-12 pr-12 text-sm text-foreground shadow-lg shadow-blue-900/5 placeholder:text-muted focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-card hover:text-foreground"
                  >
                    <X className="h-4 w-4" strokeWidth={2} />
                  </button>
                )}
              </motion.div>
            </div>

            {heroMain && (
              <motion.div variants={itemVariants} className="relative hidden grid-cols-3 grid-rows-2 gap-3 lg:grid">
                <Link
                  href={`/shop/${heroMain.id}`}
                  className="group relative col-span-2 row-span-2 aspect-square overflow-hidden rounded-3xl border border-border bg-white shadow-xl"
                >
                  <Image
                    src={heroMain.image}
                    alt={heroMain.name}
                    fill
                    priority
                    sizes="360px"
                    className="object-cover transition-transform! duration-500! group-hover:scale-105"
                  />
                  <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl bg-[var(--brand-header)] px-4 py-2.5 text-white shadow-lg">
                    <span>
                      <span className="block text-sm font-semibold">{heroMain.name}</span>
                      <span className="block text-xs text-white/75">{formatPrice(heroMain.price)}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} />
                  </span>
                </Link>
                {heroTiles.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => selectCategory(product.category)}
                    aria-label={`Show ${product.category}`}
                    className="group relative overflow-hidden rounded-3xl border border-border bg-white shadow-lg"
                  >
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="180px"
                      className="object-contain p-2 pb-9 transition-transform! duration-500! group-hover:scale-105"
                    />
                    <span className="absolute inset-x-2 bottom-2 rounded-xl bg-brand py-1 text-xs font-medium text-white">
                      {product.category}
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </motion.div>

          <div
            className={`sticky z-30 -mx-4 mb-6 mt-4 bg-background/90 px-4 py-3 backdrop-blur-md transition-[top]! duration-300! sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 ${
              navHidden ? "top-0" : "top-20"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                role="group"
                aria-label="Product categories"
                className="flex min-w-0 flex-1 gap-2 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {filterOptions.map((category) => {
                  const isActive = selectedCategory === category;
                  const Icon = category === "All" ? LayoutGrid : categoryStyle[category].icon;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => selectCategory(category)}
                      aria-pressed={isActive}
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "border-brand bg-brand text-white shadow-md"
                          : "border-border bg-background text-muted hover:border-brand hover:text-brand"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                      {category}
                    </button>
                  );
                })}
              </div>
              <Link
                href="/cart"
                aria-label={`View cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--brand-header)] px-4 py-2.5 text-sm font-medium text-white shadow-md hover:bg-brand"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 text-xs font-semibold text-[var(--brand-header)]">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          <div ref={resultsRef} className="scroll-mt-40" />
          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-border bg-card py-24 text-center">
              <p className="text-sm font-medium text-foreground">No products match your search.</p>
              <p className="mt-2 text-sm text-muted">Try a different category or clear the search.</p>
            </div>
          ) : showSections ? (
            <div className="grid gap-6 xl:grid-cols-2">
              {hotSelling.length > 0 && (
                <section
                  aria-label="Hot Selling"
                  className="relative overflow-hidden rounded-3xl bg-[var(--brand-header)] p-3 shadow-xl sm:p-6 xl:col-span-2"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgb(249_115_22/0.38),transparent_42%),radial-gradient(circle_at_bottom_right,rgb(29_78_216/0.55),transparent_50%)]"
                  />
                  <div className="relative mb-5 flex items-center gap-3 px-1 pt-2 sm:gap-4 sm:pt-0">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow-lg">
                      <Flame className="h-6 w-6" strokeWidth={2} />
                    </span>
                    <div>
                      <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Hot Selling</h2>
                      <p className="text-sm text-white/75">Great picks to start your next build</p>
                    </div>
                  </div>
                  <motion.div
                    initial={motionInitial}
                    animate="show"
                    variants={containerVariants}
                    className={`relative ${gridClass}`}
                  >
                    {hotSelling.map((product) => (
                      <ProductCard key={product.id} product={product} onAdd={addToCart} />
                    ))}
                  </motion.div>
                </section>
              )}

              {categorySections.map(({ title, icon: Icon, tone, tagline, items }) => {
                // Two or three products share a row with the next small category on wide screens.
                const isSmall = items.length === 2 || items.length === 3;
                return (
                  <section
                    key={title}
                    aria-label={title}
                    data-tone={tone}
                    className={`rounded-3xl border border-[hsl(var(--tone)/0.22)] bg-gradient-to-b from-[hsl(var(--tone)/0.13)] to-[hsl(var(--tone)/0.03)] p-3 sm:p-6 ${
                      isSmall ? "" : "xl:col-span-2"
                    }`}
                  >
                    <div className="mb-5 flex items-center gap-3 px-1 pt-2 sm:gap-4 sm:pt-0">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[hsl(var(--tone))] text-white shadow-md">
                        <Icon className="h-6 w-6" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
                        <p className="text-sm text-muted">{tagline}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[hsl(var(--tone)/0.3)] bg-background px-3 py-1 text-xs font-semibold text-foreground">
                        {items.length} {items.length === 1 ? "item" : "items"}
                      </span>
                    </div>
                    <motion.div
                      initial={motionInitial}
                      animate="show"
                      variants={containerVariants}
                      className={items.length === 1 ? undefined : isSmall ? smallGridClass : gridClass}
                    >
                      {items.length === 1 ? (
                        <FeatureCard product={items[0]} onAdd={addToCart} />
                      ) : (
                        items.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)
                      )}
                    </motion.div>
                  </section>
                );
              })}
            </div>
          ) : (
            <motion.div
              initial={motionInitial}
              animate="show"
              variants={containerVariants}
              className={gridClass}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addToCart} />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
