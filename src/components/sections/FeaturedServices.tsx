"use client";

import { Sofa, Briefcase, Shield, Tv, CookingPot, ArmchairIcon } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionTitle from "@/components/ui/SectionTitle";

const services = [
  {
    title: "House Furniture",
    desc: "Premium furniture for every room in your home",
    icon: Sofa,
    href: "/furniture#living-room",
  },
  {
    title: "Office Furnishing",
    desc: "Professional workspaces with quality office furniture",
    icon: Briefcase,
    href: "/furniture#office",
  },
  {
    title: "Pest Control",
    desc: "Professional pest elimination and prevention services",
    icon: Shield,
    href: "/pest-control",
  },
  {
    title: "Home Appliances",
    desc: "Modern appliances for everyday convenience",
    icon: Tv,
    href: "/furniture#appliances",
  },
  {
    title: "Kitchen Utensils",
    desc: "Quality cookers, microwaves, and kitchen essentials",
    icon: CookingPot,
    href: "/furniture#appliances",
  },
  {
    title: "Outdoor Furniture",
    desc: "Durable and stylish garden and patio furniture",
    icon: ArmchairIcon,
    href: "/furniture#outdoor",
  },
];

export default function FeaturedServices() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Our Services"
          subtitle="Comprehensive solutions for your home and business needs"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.title} delay={i * 0.1}>
                <Link
                  href={service.href}
                  className="group block p-6 md:p-8 bg-neutral-light rounded-xl hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="w-14 h-14 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-white/20 group-hover:text-white transition-all mb-4">
                    <Icon size={28} />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-neutral-gray text-sm leading-relaxed group-hover:text-white/80 transition-colors">
                    {service.desc}
                  </p>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
