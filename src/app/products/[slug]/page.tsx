import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BenefitCards } from "@/components/product/BenefitCards";
import { CrossProductNav } from "@/components/product/CrossProductNav";
import { DisclaimerBox } from "@/components/product/DisclaimerBox";
import { ProductHero } from "@/components/product/ProductHero";
import { SpecificationsTable } from "@/components/product/SpecificationsTable";
import { BRAND } from "@/data/brand";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";

// Every product slug is prerendered via generateStaticParams; unknown slugs
// resolve to notFound(), so a blocking (non-instant) route is the correct mode.
export const instant = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {};
  }

  return {
    title: product.name,
    description: `${product.name} — ${product.subtitle}. ${product.description}`,
    openGraph: {
      title: `${product.name} | ${BRAND.name}`,
      description: product.description,
      type: "website",
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug);

  return (
    <>
      <ProductHero product={product} />
      <BenefitCards product={product} />
      <SpecificationsTable product={product} />
      <DisclaimerBox />
      <CrossProductNav relatedProducts={relatedProducts} />
    </>
  );
}
