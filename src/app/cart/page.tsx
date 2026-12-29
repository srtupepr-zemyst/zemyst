import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review items in your Zemyst shopping cart.",
  alternates: {
    canonical: "/cart",
  },
};

export default function CartPage() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <CartView />
      </Container>
    </section>
  );
}
