"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Target, Eye, Award } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import Testimonials from "@/components/sections/Testimonials";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Statistics from "@/components/sections/Statistics";
import { usePageTitle } from "@/lib/usePageTitle";

const values = [
  {
    icon: Award,
    title: "Quality First",
    desc: "We never compromise on the quality of our products and services.",
  },
  {
    icon: Target,
    title: "Customer Focus",
    desc: "Your satisfaction is our top priority. We listen and deliver.",
  },
  {
    icon: Shield,
    title: "Integrity",
    desc: "Honest pricing, transparent service, and ethical business practices.",
  },
  {
    icon: Eye,
    title: "Innovation",
    desc: "We stay current with modern furniture design and pest control methods.",
  },
];

export default function AboutPage() {
  usePageTitle("About Us");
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
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto"
          >
            Learn more about Al Nuur Complex and our journey
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/IMAGES/Office Furniture.jpg"
                  alt="About Al Nuur Complex"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full mb-4">
                Our Story
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-dark">
                Mombasa&apos;s Premier Furniture & Pest Control Company
              </h2>
              <p className="mt-4 text-neutral-gray leading-relaxed">
                Al Nuur Complex Furnitures & Pest Control has been serving
                Mombasa and the entire Kenya with excellence. We are a
                one-stop destination for premium home and office furniture,
                appliances, and professional pest control services.
              </p>
              <p className="mt-4 text-neutral-gray leading-relaxed">
                Our mission is to provide high-quality products and services
                that enhance the comfort, safety, and aesthetics of your space.
                From elegant furniture that transforms your home to effective
                pest control that protects your family, we deliver nothing
                less than the best.
              </p>
              <div className="mt-8">
                <Button href="/contact" variant="primary" size="lg">
                  Get in Touch
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Our Core Values"
            subtitle="The principles that guide everything we do"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <ScrollReveal key={v.title} delay={i * 0.1}>
                  <div className="bg-white p-6 rounded-xl text-center shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                    <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <Icon size={28} />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-neutral-dark">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-gray">{v.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <Statistics />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <span className="inline-block bg-secondary/10 text-secondary text-sm font-semibold px-4 py-2 rounded-full mb-4">
                  Mission & Vision
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-dark">
                  Our Mission
                </h2>
                <p className="mt-4 text-neutral-gray leading-relaxed">
                  To provide exceptional furniture and pest control solutions
                  that improve the quality of life for our customers across
                  Kenya, delivered with professionalism, integrity, and care.
                </p>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-neutral-dark mt-8">
                  Our Vision
                </h2>
                <p className="mt-4 text-neutral-gray leading-relaxed">
                  To become Kenya&apos;s most trusted name in furniture and pest
                  control, known for quality, reliability, and outstanding
                  customer service.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/IMAGES/Residential & Commercial Pest Control.jpg"
                  alt="Our Mission"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
