"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { featuredProducts } from "@/lib/images";

const categorySlugs: Record<string, string> = {
  "Living Room": "living-room",
  Bedroom: "bedroom",
  Dining: "dining",
  Office: "office",
  Outdoor: "outdoor",
  Appliances: "appliances",
};

export default function LatestProducts() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Latest Products"
          subtitle="New arrivals and trending items"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredProducts.slice(0, 8).map((product, i) => (
            <ScrollReveal key={product.title} delay={i * 0.05}>
              <Link
                href={`/furniture/${categorySlugs[product.category] || "living-room"}`}
                className="group relative block aspect-square rounded-xl overflow-hidden"
              >
                <Image
                  src={product.src}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <h3 className="text-white font-semibold text-sm md:text-base">
                    {product.title}
                  </h3>
                  <p className="text-gray-300 text-xs mt-1">
                    {product.category}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
