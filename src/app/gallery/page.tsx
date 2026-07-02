"use client";

import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GalleryLightbox from "@/components/ui/GalleryLightbox";
import { allGalleryImages } from "@/lib/images";
import { usePageTitle } from "@/lib/usePageTitle";

const categories = ["All", "Furniture", "Pest Control"];

export default function GalleryPage() {
  usePageTitle("Gallery");
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? allGalleryImages
        : allGalleryImages.filter((img) => img.category === activeCategory),
    [activeCategory]
  );

  const openLightbox = useCallback(
    (index: number) => setLightboxIndex(index),
    []
  );
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const nextImage = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev !== null ? (prev + 1) % filtered.length : null
      ),
    [filtered.length]
  );
  const prevImage = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev !== null
          ? (prev - 1 + filtered.length) % filtered.length
          : null
      ),
    [filtered.length]
  );

  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-neutral-dark via-neutral-dark to-primary-dark">
        <div className="absolute inset-0 bg-[url('/IMAGES/Sofas.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Our Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto"
          >
            Browse our complete collection of furniture, appliances, and pest
            control work
          </motion.p>
        </div>
      </section>

      <section className="py-12 bg-white sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md"
                    : "bg-neutral-light text-neutral-gray hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filtered.map((image, i) => (
              <ScrollReveal key={`${image.src}-${i}`} delay={0.02}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => openLightbox(i)}
                  className="group relative w-full rounded-xl overflow-hidden shadow-md cursor-pointer text-left"
                >
                  <div className="relative w-full" style={{ aspectRatio: "4/3" }}>
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div>
                      <p className="text-white font-semibold text-sm">
                        {image.title}
                      </p>
                      {image.subcategory && (
                        <p className="text-gray-300 text-xs">
                          {image.subcategory}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.button>
              </ScrollReveal>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-neutral-gray text-lg">
                No images found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={filtered}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </>
  );
}
