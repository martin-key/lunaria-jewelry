import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";

export function Collection({ products }: { products: Product[] }) {
  return (
    <section id="collection" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">The Collection</p>
          <h2 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">
            Pieces to live in
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            A small, ever-changing collection. Every piece is made to order, so
            yours is shaped just for you. Found something you love? Tap{" "}
            <span className="font-semibold text-terracotta">Order</span> and it
            will be waiting in the form below.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
