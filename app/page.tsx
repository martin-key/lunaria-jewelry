import { Collection } from "@/components/collection";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { OrderForm } from "@/components/order-form";
import { OrderProvider } from "@/components/order-context";
import { Reasons } from "@/components/reasons";
import { Story } from "@/components/story";
import { Testimonials } from "@/components/testimonials";
import { getProducts } from "@/lib/products";

// Re-check Supabase for product changes at most once a minute (ISR).
export const revalidate = 60;

export default async function Home() {
  const products = await getProducts();

  return (
    <OrderProvider>
      <Header />
      <main className="flex-1">
        <Hero />
        <Collection products={products} />
        <Story />
        <Reasons />
        <Testimonials />
        <OrderForm products={products} />
      </main>
      <Footer />
    </OrderProvider>
  );
}
