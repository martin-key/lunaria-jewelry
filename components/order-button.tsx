"use client";

import { useOrderSelection } from "./order-context";

export function OrderButton({ productName }: { productName: string }) {
  const { selectAndScroll } = useOrderSelection();
  return (
    <button
      type="button"
      onClick={() => selectAndScroll(productName)}
      className="rounded-full border border-terracotta px-5 py-2 text-sm font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
      aria-label={`Order the ${productName}`}
    >
      Order
    </button>
  );
}
