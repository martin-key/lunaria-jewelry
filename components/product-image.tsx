import type { Product } from "@/lib/types";
import { categoryGlyph } from "./icons";

/* Soft, varied warm gradients so the placeholder tiles feel editorial
   rather than uniform. Keyed by category. */
const GRADIENTS: Record<Product["category"], string> = {
  Necklaces: "from-[#f3e6da] to-[#e7cdbd]",
  Earrings: "from-[#f1e7da] to-[#e8d3b9]",
  Bracelets: "from-[#f4e7e0] to-[#e6c9bb]",
  Rings: "from-[#efe7dc] to-[#e3d2b6]",
};

interface ProductImageProps {
  product: Product;
  /** Tailwind aspect ratio class, defaults to a portrait crop */
  className?: string;
  priority?: boolean;
}

/**
 * Shows the real photo if `product.image` is set, otherwise an elegant
 * on-brand placeholder (soft gradient + a subtle line-art glyph and the
 * piece name). When the owner adds a photo path/URL the photo appears
 * automatically.
 */
export function ProductImage({ product, className }: ProductImageProps) {
  if (product.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={product.image}
        alt={product.name}
        className={`h-full w-full object-cover ${className ?? ""}`}
      />
    );
  }

  const Glyph = categoryGlyph(product.category);

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${GRADIENTS[product.category]} ${className ?? ""}`}
      aria-label={`${product.name} (photo coming soon)`}
      role="img"
    >
      {/* soft studio highlight */}
      <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/40 blur-2xl" />
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <Glyph className="h-14 w-14 text-terracotta/55" />
        <span className="font-serif text-lg italic text-ink/45">
          {product.name}
        </span>
      </div>
    </div>
  );
}
