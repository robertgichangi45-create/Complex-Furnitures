"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { company } from "@/lib/constants";
import { usePageTitle } from "@/lib/usePageTitle";

export default function ContactPage() {
  usePageTitle("Contact Us");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    const fd = new FormData(formRef.current);
    const name = fd.get("name") as string;
    const email = fd.get("email") as string;
    const phone = fd.get("phone") as string;
    const subject = fd.get("subject") as string;
    const message = fd.get("message") as string;

    const text = [
      `*Company:* Al Nuur Complex Furnitures & Pest Control`,
      ``,
      `*Name:* ${name}`,
      `*Email:* ${email}`,
      `*Phone:* ${phone}`,
      `*Subject:* ${subject || "N/A"}`,
      `*Message:* ${message}`,
    ].join("\n");

    window.open(
      `https://wa.me/${company.phoneLink}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };
  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-neutral-dark via-neutral-dark to-primary-dark">
        <div className="absolute inset-0 bg-[url('/IMAGES/Residential & Commercial Pest Control 1.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto"
          >
            We are here to help. Reach out to us anytime.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal direction="left">
                <div className="bg-neutral-light p-6 rounded-xl flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-dark">Phone</h3>
                    <a
                      href={`tel:${company.phoneLink}`}
                      className="text-neutral-gray hover:text-primary transition-colors"
                    >
                      {company.phone}
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={0.1}>
                <div className="bg-neutral-light p-6 rounded-xl flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                    <MessageCircle size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-dark">WhatsApp</h3>
                    <a
                      href={company.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-gray hover:text-green-600 transition-colors"
                    >
                      {company.phone}
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={0.2}>
                <div className="bg-neutral-light p-6 rounded-xl flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-dark">Email</h3>
                    <a
                      href={`mailto:${company.email}`}
                      className="text-neutral-gray hover:text-primary transition-colors"
                    >
                      {company.email}
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={0.3}>
                <div className="bg-neutral-light p-6 rounded-xl flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-dark">Location</h3>
                    <p className="text-neutral-gray">{company.location}</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={0.4}>
                <div className="bg-neutral-light p-6 rounded-xl flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Clock size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-dark">
                      Business Hours
                    </h3>
                    <p className="text-neutral-gray">
                      {company.businessHours.weekdays}
                    </p>
                    <p className="text-neutral-gray">
                      {company.businessHours.sunday}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-3">
              <ScrollReveal direction="right">
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                  <h2 className="font-heading text-2xl font-bold text-neutral-dark mb-6">
                    Send Us a Message
                  </h2>
                  <form ref={formRef} onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-neutral-dark mb-2">
                          Full Name *
                        </label>
                        <input
                          name="name"
                          required
                          placeholder="Your name"
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-neutral-dark mb-2">
                          Email *
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-neutral-dark mb-2">
                          Phone *
                        </label>
                        <input
                          name="phone"
                          required
                          placeholder="07XX XXX XXX"
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-neutral-dark mb-2">
                          Subject
                        </label>
                        <input
                          name="subject"
                          placeholder="How can we help?"
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div className="mt-5">
                      <label className="block text-sm font-semibold text-neutral-dark mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell us more about your needs..."
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-6 w-full bg-primary text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-3 shadow-lg"
                    >
                      <Send size={20} />
                      Send via WhatsApp
                    </button>
                  </form>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="h-[450px]">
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
      </section>
    </>
  );
}
