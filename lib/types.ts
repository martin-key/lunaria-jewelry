export type ProductCategory =
  | "Necklaces"
  | "Earrings"
  | "Bracelets"
  | "Rings";

export interface Product {
  /** Stable slug used in the order form and as a React key */
  id: string;
  name: string;
  category: ProductCategory;
  /** One short, warm sentence */
  description: string;
  /** Whole euros */
  price: number;
  /**
   * Photo URL or local path (e.g. "/products/crescent.jpg").
   * Leave null to show an elegant on-brand placeholder until the
   * real photo is added.
   */
  image: string | null;
}

/** Format a whole-euro price for display, e.g. 38 -> "€38". */
export function formatPrice(euros: number): string {
  return `€${euros}`;
}
