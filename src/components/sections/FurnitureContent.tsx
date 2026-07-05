"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import ProductCard from "@/components/ui/ProductCard";
import { furnitureCategories } from "@/lib/images";
import { usePageTitle } from "@/lib/usePageTitle";

interface FurnitureContentProps {
  categorySlug?: string;
}

export default function FurnitureContent({ categorySlug }: FurnitureContentProps) {
  usePageTitle("Furniture Collection");

  const initialCategory = categorySlug && furnitureCategories.some((c) => c.id === categorySlug)
    ? categorySlug
    : furnitureCategories[0].id;

  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const category = furnitureCategories.find((c) => c.id === activeCategory);
  const products = category
    ? category.images.map((src, i) => ({
        src,
        title: category.titles?.[i] || `${category.title} ${i + 1}`,
        category: category.title,
      }))
    : [];

  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-neutral-dark via-neutral-dark to-secondary-dark">
        <div className="absolute inset-0 bg-[url('/IMAGES/Office Furniture.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Furniture Collection
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto"
          >
            Explore our premium range of home and office furniture
          </motion.p>
        </div>
      </section>

      <section className="py-12 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-nowrap overflow-x-auto gap-2 justify-start lg:justify-center lg:flex-wrap pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {furnitureCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? "bg-primary text-white shadow-md"
                    : "bg-neutral-light text-neutral-gray hover:bg-gray-200"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title={category?.title || "Furniture"}
            subtitle={category?.description}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <ProductCard
                key={`${product.title}-${i}`}
                src={product.src}
                title={product.title}
                category={product.category}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
