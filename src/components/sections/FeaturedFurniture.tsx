"use client";

import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
import ProductCard from "@/components/ui/ProductCard";
import { featuredProducts } from "@/lib/images";

const categorySlugs: Record<string, string> = {
  "Living Room": "living-room",
  Bedroom: "bedroom",
  Dining: "dining",
  Office: "office",
  Outdoor: "outdoor",
  Appliances: "appliances",
};

export default function FeaturedFurniture() {
  return (
    <section className="py-20 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Featured Furniture"
          subtitle="Handpicked premium pieces for your space"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 8).map((product, i) => (
            <ProductCard
              key={product.title}
              src={product.src}
              title={product.title}
              category={product.category}
              index={i}
              href={`/furniture#${categorySlugs[product.category] || "living-room"}`}
            />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/furniture" variant="primary" size="lg">
            View All Furniture
          </Button>
        </div>
      </div>
    </section>
  );
}
