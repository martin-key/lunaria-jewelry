import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { OrderInput } from "./validation";

/**
 * Admin (service-role) client — SERVER ONLY. The service role key bypasses
 * row-level security, so it must never be imported into a client component.
 * Returns null when not configured yet, so the app runs before the database
 * is connected.
 */
function getAdminClient(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

/**
 * Read client (anon key) — used SERVER-SIDE only to read public data like the
 * product list. Kept server-only (no NEXT_PUBLIC_ prefix) so no Supabase key
 * is ever shipped to the browser. Reads honor row-level security policies.
 */
function getReadClient(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

/** Persist an order. No-op (with a warning) until Supabase is configured. */
export async function saveOrder(order: OrderInput): Promise<void> {
  const supabase = getAdminClient();
  if (!supabase) {
    console.warn(
      "[supabase] not configured — order was NOT saved. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to enable.",
    );
    return;
  }

  const { error } = await supabase.from("orders").insert({
    customer_name: order.name,
    email: order.email,
    phone: order.phone || null,
    piece: order.piece,
    quantity: order.quantity,
    message: order.message || null,
  });

  if (error) throw error;
}

interface ProductRow {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string | null;
  is_active?: boolean;
}

/**
 * Read active products from Supabase, or null if not configured yet (the
 * caller then falls back to the built-in placeholder collection).
 */
export async function fetchProductsFromSupabase(): Promise<ProductRow[] | null> {
  const supabase = getReadClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("products")
    .select("id, name, category, description, price, image, is_active")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[supabase] failed to read products", error);
    return null;
  }
  return data as ProductRow[];
}
