import { fetchProductsFromSupabase } from "./supabase";
import type { Product, ProductCategory } from "./types";

/**
 * Placeholder collection shown until the Supabase database is connected.
 * Each "image" is null for now, which renders a tasteful on-brand
 * placeholder. Once the database is live, getProducts() will read from
 * Supabase instead — the rest of the site doesn't need to change.
 */
const PLACEHOLDER_PRODUCTS: Product[] = [
  {
    id: "crescent-necklace",
    name: "Crescent Necklace",
    category: "Necklaces",
    description:
      "A slender crescent moon on a delicate chain — quietly elegant, day or night.",
    price: 38,
    image: "/products/crescent-necklace.jpg",
  },
  {
    id: "luna-drop-earrings",
    name: "Luna Drop Earrings",
    category: "Earrings",
    description:
      "Hand-shaped drops that catch the light with every turn of the head.",
    price: 29,
    image: "/products/luna-drop-earrings.jpg",
  },
  {
    id: "selene-bracelet",
    name: "Selene Bracelet",
    category: "Bracelets",
    description:
      "A soft, adjustable cuff finished by hand to sit gently on the wrist.",
    price: 34,
    image: "/products/selene-bracelet.jpg",
  },
  {
    id: "estrella-ring",
    name: "Estrella Ring",
    category: "Rings",
    description:
      "A tiny star set into a fine band — a little wish you can wear.",
    price: 45,
    image: "/products/estrella-ring.jpg",
  },
  {
    id: "aurelia-pendant",
    name: "Aurelia Pendant",
    category: "Necklaces",
    description:
      "A warm golden pendant with a hand-hammered texture, no two quite alike.",
    price: 52,
    image: "/products/aurelia-pendant.jpg",
  },
  {
    id: "petite-stud-earrings",
    name: "Petite Stud Earrings",
    category: "Earrings",
    description:
      "Everyday studs in gentle, hypoallergenic metal — light enough to forget.",
    price: 24,
    image: "/products/petite-stud-earrings.jpg",
  },
];

const VALID_CATEGORIES: ProductCategory[] = [
  "Necklaces",
  "Earrings",
  "Bracelets",
  "Rings",
];

function toCategory(value: string): ProductCategory {
  return (VALID_CATEGORIES as string[]).includes(value)
    ? (value as ProductCategory)
    : "Necklaces";
}

/**
 * Returns the jewelry collection.
 *
 * Reads from Supabase when it's configured and reachable; otherwise falls
 * back to the built-in placeholder list so the site always renders.
 */
export async function getProducts(): Promise<Product[]> {
  const rows = await fetchProductsFromSupabase();
  if (rows && rows.length > 0) {
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      category: toCategory(row.category),
      description: row.description,
      price: row.price,
      image: row.image,
    }));
  }
  return PLACEHOLDER_PRODUCTS;
}
