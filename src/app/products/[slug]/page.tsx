import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CrossProductNav } from "@/components/product/CrossProductNav";
import { DisclaimerBox } from "@/components/product/DisclaimerBox";
import { KeyIngredients } from "@/components/product/KeyIngredients";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductHighlights } from "@/components/product/ProductHighlights";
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
    description: `${product.name} — ${product.customer.promise}. ${product.customer.summary}`,
    openGraph: {
      title: `${product.name} | ${BRAND.name}`,
      description: product.customer.summary,
      type: "website",
    },
  };
}

/**
 * Customer-first product page: essentials → highlights → key ingredients →
 * at-a-glance details (full lists collapsed) → disclaimer → other products.
 */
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
      <ProductHighlights product={product} />
      <KeyIngredients product={product} />
      <ProductDetails product={product} />
      <DisclaimerBox />
      <CrossProductNav relatedProducts={relatedProducts} />
    </>
  );
}
