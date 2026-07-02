"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { company } from "@/lib/constants";

export default function ContactPreview() {
  return (
    <section className="py-20 bg-neutral-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <span className="inline-block bg-primary/10 text-primary-light text-sm font-semibold px-4 py-2 rounded-full mb-4">
              Get in Touch
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
              We Would Love to Hear From You
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Whether you need premium furniture or professional pest control,
              our team is ready to help. Reach out to us today.
            </p>
            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary-light flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Phone</p>
                  <a
                    href={`tel:${company.phoneLink}`}
                    className="text-white font-medium hover:text-primary-light transition-colors"
                  >
                    {company.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary-light flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <a
                    href={`mailto:${company.email}`}
                    className="text-white font-medium hover:text-primary-light transition-colors"
                  >
                    {company.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary-light flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-white font-medium">{company.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary-light flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Business Hours</p>
                  <p className="text-white font-medium">
                    {company.businessHours.weekdays}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {company.businessHours.sunday}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Get in Touch
              </Button>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div className="rounded-2xl overflow-hidden shadow-xl h-[400px]">
              <iframe
                src={company.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Al Nuur Complex Location"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
