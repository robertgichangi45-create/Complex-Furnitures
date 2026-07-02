"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "@/components/ui/ServiceCard";
import { pestControlServices } from "@/lib/images";
import { usePageTitle } from "@/lib/usePageTitle";

export default function PestControlPage() {
  usePageTitle("Pest Control Services");
  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-secondary-dark via-secondary to-secondary-light">
        <div className="absolute inset-0 bg-[url('/IMAGES/Pest Control.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Pest Control Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto"
          >
            Professional pest management solutions for homes and businesses
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white" id="residential">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Our Services"
            subtitle="Comprehensive pest control solutions tailored to your needs"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pestControlServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                benefits={service.benefits}
                images={service.images}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
