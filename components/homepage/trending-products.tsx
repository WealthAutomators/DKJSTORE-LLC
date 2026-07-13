"use client";

import { homepageTrendingSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function TrendingProducts() {
  const products = getProductsBySlugs(homepageTrendingSlugs);

  return (
    <section className="bg-muted/40 py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Customer Favorites"
          subtitle="Products our shoppers return to again and again."
          viewMoreLink="/shop"
        />
        <div className="mt-2 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="transition-transform duration-300 hover:-translate-y-1"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
