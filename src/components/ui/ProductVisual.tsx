import Image from "next/image";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";
import { CentraNeutralVisual } from "./CentraNeutralVisual";

interface ProductVisualProps {
  product: Product;
  sizes: string;
  priority?: boolean;
  compact?: boolean;
  className?: string;
  /** Decorative usage hides the image from assistive technology. */
  decorative?: boolean;
}

/**
 * Single source for how a product is pictured: the transparent cut-out when one
 * exists, otherwise the neutral stand-in. Fills its (relatively positioned) parent.
 */
export function ProductVisual({
  product,
  sizes,
  priority = false,
  compact = false,
  className,
  decorative = false,
}: ProductVisualProps) {
  if (!product.cutoutPath) {
    return <CentraNeutralVisual compact={compact} className={className} />;
  }

  return (
    <Image
      src={product.cutoutPath}
      alt={decorative ? "" : product.imageAlt}
      fill
      sizes={sizes}
      loading={priority ? "eager" : undefined}
      className={cn("object-contain", className)}
    />
  );
}
