"use client";

import {
  Award,
  Shield,
  Truck,
  Tag,
  Headphones,
  MapPin,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { whyChooseUs } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Award,
  Shield,
  Truck,
  Tag,
  Headphones,
  MapPin,
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Why Choose Us"
          subtitle="What sets Al Nuur Complex apart from the rest"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon] || Award;
            return (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Icon size={28} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-neutral-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-gray leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
