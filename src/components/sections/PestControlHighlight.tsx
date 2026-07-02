"use client";

import Image from "next/image";
import { CheckCircle, Shield } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

const services = [
  "Bed Bug Treatment",
  "Cockroach Control",
  "Mosquito Control",
  "Rat & Rodent Control",
  "General Fumigation",
  "Commercial Pest Management",
];

export default function PestControlHighlight() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/IMAGES/Residential & Commercial Pest Control.jpg"
                alt="Pest Control Services"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm text-secondary px-4 py-2 rounded-lg text-sm font-semibold">
                  <Shield size={16} />
                  Certified & Professional
                </div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div>
              <span className="inline-block bg-secondary/10 text-secondary text-sm font-semibold px-4 py-2 rounded-full mb-4">
                Pest Control Services
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-dark">
                Professional Pest Control for Your Peace of Mind
              </h2>
              <p className="mt-4 text-neutral-gray leading-relaxed">
                We offer comprehensive pest management solutions for residential
                and commercial properties in Mombasa and across Kenya. Our
                certified team uses safe, effective methods to protect your
                property.
              </p>
              <div className="mt-6 space-y-3">
                {services.map((service) => (
                  <div key={service} className="flex items-center gap-3">
                    <CheckCircle
                      size={20}
                      className="shrink-0 text-secondary"
                    />
                    <span className="text-neutral-dark">{service}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button
                  href="/booking"
                  variant="secondary"
                  size="lg"
                  icon={<Shield size={20} />}
                >
                  Book a Free Inspection
                </Button>
                <Button href="/pest-control" variant="outline" size="lg">
                  View All Services
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
