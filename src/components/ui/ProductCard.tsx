"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { company } from "@/lib/constants";

interface ProductCardProps {
  src: string;
  title: string;
  category: string;
  description?: string;
  index?: number;
  href?: string;
}

export default function ProductCard({
  src,
  title,
  category,
  description,
  index = 0,
  href,
}: ProductCardProps) {
  const whatsappMessage = `Hi Al Nuur Complex, I am interested in: ${title} (${category}). Please provide more information.`;

  const content = (
    <>
      <div className="relative h-56 md:h-64 overflow-hidden">
        <Image
          src={src}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute top-3 left-3 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-heading text-lg font-bold text-neutral-dark group-hover:text-primary transition-colors">
          {title}
        </h3>
        {description && (
          <p className="mt-2 text-sm text-neutral-gray line-clamp-2">
            {description}
          </p>
        )}
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            window.open(
              `https://wa.me/${company.phoneLink}?text=${encodeURIComponent(whatsappMessage)}`,
              "_blank"
            );
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.stopPropagation();
              e.preventDefault();
              window.open(
                `https://wa.me/${company.phoneLink}?text=${encodeURIComponent(whatsappMessage)}`,
                "_blank"
              );
            }
          }}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-secondary-light transition-colors cursor-pointer"
        >
          <MessageCircle size={18} />
          Inquire via WhatsApp
        </span>
      </div>
    </>
  );

  if (href) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Link
          href={href}
          className="group block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
    >
      {content}
    </motion.div>
  );
}
