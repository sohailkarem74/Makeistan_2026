"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, GraduationCap, Lightbulb, Plus, ShoppingBag, TriangleAlert } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductImageSlider from "@/components/ProductImageSlider";
import AddToCartButton from "@/components/AddToCartButton";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/data/products";
import type { ProductInfo } from "@/data/product-details";

const formatPrice = (value: number) =>
  `PKR ${new Intl.NumberFormat("en-PK", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)}`;

const headingClass = "text-2xl font-semibold tracking-tight text-foreground sm:text-3xl";

interface ProductDetailClientProps {
  product: Product;
  info?: ProductInfo;
  /** Shop products this one is used with. */
  needs: Product[];
  similar: Product[];
}

export default function ProductDetailClient({ product, info, needs, similar }: ProductDetailClientProps) {
  const { addToCart } = useCart();
  const specs = product.specs ?? info?.specs;
  // Long shop names (e.g. the Uno) need a smaller heading to stay readable.
  const longName = product.name.length > 32;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              Back to Shop
            </Link>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div
              className="self-start overflow-hidden rounded-3xl border border-border bg-background shadow-lg"
            >
              <ProductImageSlider
                images={[product.image, ...(product.gallery ?? [])]}
                alt={product.name}
                sizes="(max-width: 1024px) 100vw, 50vw"
                showThumbnails
                priority
              />
            </div>

            <div className="lg:py-4">
              <span className="inline-flex rounded-full bg-brand px-3 py-1 text-xs font-medium text-white">
                {product.category}
              </span>
              <h1
                className={`mt-4 font-semibold tracking-tight text-foreground ${
                  longName ? "text-2xl sm:text-3xl" : "text-3xl sm:text-5xl"
                }`}
              >
                {product.name}
              </h1>
              <p className="mt-4 text-3xl font-semibold text-brand">{formatPrice(product.price)}</p>
              <p className="mt-5 text-base leading-relaxed text-muted">{product.description}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <AddToCartButton
                  product={product}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors! duration-300! ease-in-out! hover:border-foreground hover:bg-card"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  Add to Cart
                </AddToCartButton>
                <Link
                  href="/cart"
                  onClick={() => addToCart(product, { notify: false })}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-colors! duration-300! ease-in-out! hover:bg-brand-strong"
                >
                  Buy Now
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>

              {info && (
                <section className="mt-8 border-t border-border pt-6">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">What is it?</h2>
                  <p className="mt-2 text-base leading-relaxed text-muted">{info.what}</p>
                </section>
              )}

              {info && (
                <div data-tone="green" className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-[hsl(var(--tone)/0.07)] p-4">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 tone-text" strokeWidth={1.75} aria-hidden />
                  <p className="text-sm leading-relaxed text-muted">
                    <span className="font-semibold text-foreground">Good for: {info.level}.</span> {info.levelNote}
                  </p>
                </div>
              )}
            </div>
          </div>

          {info && (
            <section data-tone="blue" className="mt-14 rounded-3xl border border-border bg-[hsl(var(--tone)/0.06)] p-5 sm:p-8">
              <h2 className={headingClass}>What can you use it for?</h2>
              <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {info.uses.map((use) => (
                  <li key={use} className="flex items-start gap-3 text-base leading-relaxed text-foreground">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                    </span>
                    {use}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {info?.how && (
            <section className="mt-14">
              <h2 className={headingClass}>How it works</h2>
              <ol className="mt-6 grid gap-4 md:grid-cols-3">
                {info.how.map((step, i) => (
                  <li key={step} className="flex items-start gap-4 rounded-2xl border border-border bg-background p-5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-header)] text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <p className="pt-1.5 text-sm leading-relaxed text-foreground">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {(info?.tip || info?.safety) && (
            <div className="mt-6 grid gap-4">
              {info.tip && (
                <div data-tone="blue" className="flex items-start gap-3 rounded-2xl border border-border bg-[hsl(var(--tone)/0.06)] p-4 sm:p-5">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 tone-text" strokeWidth={1.75} aria-hidden />
                  <p className="text-sm leading-relaxed text-foreground">
                    <span className="font-semibold">Good to know:</span> {info.tip}
                  </p>
                </div>
              )}
              {info.safety && (
                <div data-tone="orange" className="flex items-start gap-3 rounded-2xl border border-[hsl(var(--tone)/0.4)] bg-[hsl(var(--tone)/0.08)] p-4 sm:p-5">
                  <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 tone-text" strokeWidth={1.75} aria-hidden />
                  <p className="text-sm leading-relaxed text-foreground">
                    <span className="font-semibold">Stay safe:</span> {info.safety}
                  </p>
                </div>
              )}
            </div>
          )}

          {(needs.length > 0 || info?.alsoNeeded) && (
            <section className="mt-14">
              <h2 className={headingClass}>{needs.length > 0 ? "Works well with" : "You\u2019ll also need"}</h2>
              {needs.length > 0 && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {needs.map((item) => (
                    <li key={item.id} className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3">
                      <Link href={`/shop/${item.id}`} className="group flex min-w-0 flex-1 items-center gap-3">
                        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-white">
                          <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
                        </span>
                        <span className="min-w-0">
                          <span className="line-clamp-2 text-sm font-medium leading-snug text-foreground group-hover:text-brand">
                            {item.name}
                          </span>
                          <span className="mt-0.5 block text-sm font-semibold text-brand">{formatPrice(item.price)}</span>
                        </span>
                      </Link>
                      <AddToCartButton
                        product={item}
                        aria-label={`Add ${item.name} to cart`}
                        className="inline-flex h-10 shrink-0 items-center gap-1 rounded-full border border-border px-3 text-xs font-medium text-foreground transition-colors! duration-300! hover:border-brand hover:text-brand"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                        Add
                      </AddToCartButton>
                    </li>
                  ))}
                </ul>
              )}
              {info?.alsoNeeded && (
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {needs.length > 0 && <span className="font-semibold text-foreground">You may also need: </span>}
                  {info.alsoNeeded}.
                </p>
              )}
            </section>
          )}

          {specs && (
            <section className="mt-14">
              <h2 className={headingClass}>Technical details</h2>
              <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {specs.map((spec) => (
                  <div key={spec.label} className="rounded-2xl border border-border bg-card px-4 py-3">
                    <dt className="text-xs text-muted">{spec.label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-foreground">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {product.detailSections && (
            <div className="mt-14">
              <h2 className={headingClass}>What&apos;s in the box</h2>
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
            </div>
          )}

          {similar.length > 0 && (
            <section className="mt-14">
              <h2 className={headingClass}>You may also like</h2>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {similar.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/shop/${item.id}`}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-[border-color,box-shadow]! duration-300! hover:border-brand hover:shadow-md"
                    >
                      <span className="relative block aspect-square w-full border-b border-border bg-white">
                        <Image src={item.image} alt="" fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px" className="object-cover" />
                      </span>
                      <span className="flex flex-1 flex-col p-3">
                        <span className="line-clamp-2 text-sm font-medium leading-snug text-foreground group-hover:text-brand">
                          {item.name}
                        </span>
                        <span className="mt-auto pt-1 text-sm font-semibold text-brand">{formatPrice(item.price)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
