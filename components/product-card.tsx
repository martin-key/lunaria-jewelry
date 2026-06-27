import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/types";
import { OrderButton } from "./order-button";
import { ProductImage } from "./product-image";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-sand/70 bg-cream shadow-sm transition-shadow duration-300 hover:shadow-lg">
      <div className="aspect-[4/5] w-full overflow-hidden">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
          <ProductImage product={product} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
          {product.category}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="font-serif text-2xl text-ink">
            {formatPrice(product.price)}
          </span>
          <OrderButton productName={product.name} />
        </div>
      </div>
    </article>
  );
}
