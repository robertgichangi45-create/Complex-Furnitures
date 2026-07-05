"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle, Calendar, Shield } from "lucide-react";
import Button from "@/components/ui/Button";
import { pestControlServices } from "@/lib/images";
import { usePageTitle } from "@/lib/usePageTitle";
import { company } from "@/lib/constants";

interface PestControlServiceDetailProps {
  serviceId: string;
}

export default function PestControlServiceDetail({ serviceId }: PestControlServiceDetailProps) {
  const service = pestControlServices.find((s) => s.id === serviceId);

  usePageTitle(service ? service.title : "Service Not Found");

  if (!service) {
    return (
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-secondary-dark via-secondary to-secondary-light">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Service Not Found
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-200"
          >
            The requested pest control service could not be found.
          </motion.p>
          <div className="mt-8">
            <Button href="/pest-control" variant="primary" size="lg">
              View All Services
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const whatsappMessage = `Hi Al Nuur Complex, I would like to book: ${service.title} service. Please provide more information.`;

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
            {service.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-200 max-w-3xl mx-auto"
          >
            {service.description}
          </motion.p>
        </div>
      </section>

      {service.images.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.images.map((src, i) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative h-64 rounded-xl overflow-hidden"
                >
                  <Image
                    src={src}
                    alt={`${service.title} - Image ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl font-bold text-neutral-dark text-center mb-8">
              Why Choose Our {service.title} Service?
            </h2>
            <div className="space-y-4">
              {service.benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm"
                >
                  <CheckCircle size={24} className="shrink-0 text-secondary mt-0.5" />
                  <span className="text-neutral-dark text-lg">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-neutral-dark mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-neutral-gray mb-8 max-w-xl mx-auto">
            Contact us today to book your {service.title.toLowerCase()} service. Our team is ready to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href={`/booking?service=${encodeURIComponent(service.title)}`}
              variant="primary"
              size="lg"
              icon={<Calendar size={20} />}
            >
              Book This Service
            </Button>
            <Button
              href={`https://wa.me/${company.phoneLink}?text=${encodeURIComponent(whatsappMessage)}`}
              variant="outline"
              size="lg"
              target="_blank"
              icon={<Shield size={20} />}
            >
              Inquire Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
