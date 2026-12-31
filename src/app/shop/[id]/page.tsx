import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hotSellingIds, products, type Product } from "@/data/products";
import { productDetails } from "@/data/product-details";
import ProductDetailClient from "./product-detail-client";

type Props = { params: Promise<{ id: string }> };

const SIMILAR_COUNT = 6;

const findProduct = (id: string) => products.find((item) => String(item.id) === id);

const byIds = (ids: number[]): Product[] => ids.flatMap((id) => products.find((item) => item.id === id) ?? []);

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).id);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductDetailPage({ params }: Props) {
  const product = findProduct((await params).id);
  if (!product) notFound();

  const info = productDetails[product.id];
  const needs = byIds(info?.needs ?? []);

  // Same category first, topped up with popular products for small categories.
  const similar = [...new Set([...products.filter((item) => item.category === product.category), ...byIds(hotSellingIds)])]
    .filter((item) => item.id !== product.id && !needs.includes(item))
    .slice(0, SIMILAR_COUNT);

  return <ProductDetailClient product={product} info={info} needs={needs} similar={similar} />;
}
