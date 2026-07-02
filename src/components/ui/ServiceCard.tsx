"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle, Calendar } from "lucide-react";
import Button from "./Button";
import { company } from "@/lib/constants";

interface ServiceCardProps {
  title: string;
  description: string;
  benefits: string[];
  images: string[];
  index?: number;
}

export default function ServiceCard({
  title,
  description,
  benefits,
  images,
  index = 0,
}: ServiceCardProps) {
  const whatsappMessage = `Hi Al Nuur Complex, I would like to book: ${title} service. Please provide more information.`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={images[0]}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <h3 className="absolute bottom-4 left-4 font-heading text-xl font-bold text-white">
          {title}
        </h3>
      </div>
      <div className="p-6">
        <p className="text-neutral-gray text-sm leading-relaxed">
          {description}
        </p>
        <div className="mt-4 space-y-2">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle
                size={18}
                className="mt-0.5 shrink-0 text-secondary"
              />
              <span className="text-sm text-neutral-dark">{benefit}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Button
            href={`/booking?service=${encodeURIComponent(title)}`}
            variant="primary"
            size="sm"
            icon={<Calendar size={16} />}
          >
            Book Service
          </Button>
          <Button
            href={`https://wa.me/${company.phoneLink}?text=${encodeURIComponent(whatsappMessage)}`}
            variant="outline"
            size="sm"
            target="_blank"
          >
            Inquire Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
