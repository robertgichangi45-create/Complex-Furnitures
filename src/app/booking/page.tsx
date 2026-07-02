"use client";

import { useState, Suspense } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Calendar,
  Clock,
  MapPin,
  Building,
  MessageSquare,
  Send,
  CheckCircle,
} from "lucide-react";
import { company } from "@/lib/constants";
import { usePageTitle } from "@/lib/usePageTitle";

const schema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  location: z.string().min(2, "Location is required"),
  propertyType: z.string().min(1, "Select property type"),
  service: z.string().min(1, "Select a service"),
  preferredDate: z.string().min(1, "Select a date"),
  preferredTime: z.string().min(1, "Select a time"),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const propertyTypes = ["Residential", "Commercial", "Industrial", "Hotel/Hospitality", "Other"];
const timeSlots = [
  "8:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM",
];

const allServices = [
  "Furniture Purchase",
  "Living Room Furniture",
  "Bedroom Furniture",
  "Dining Furniture",
  "Office Furniture",
  "Outdoor Furniture",
  "Home Appliances",
  "Bed Bug Treatment",
  "Cockroach Control",
  "Mosquito Control",
  "Rat & Rodent Control",
  "Residential Pest Control",
  "Commercial Pest Control",
  "General Fumigation",
  "Other",
];

function BookingForm() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  usePageTitle("Book a Service");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      service: searchParams.get("service") || "",
    },
  });

  const onSubmit = (data: FormData) => {
    const message = [
      `*Company:* Al Nuur Complex Furnitures & Pest Control`,
      ``,
      `*Customer Name:* ${data.fullName}`,
      `*Phone Number:* ${data.phone}`,
      `*Email:* ${data.email}`,
      `*Location:* ${data.location}`,
      `*Property Type:* ${data.propertyType}`,
      `*Requested Service:* ${data.service}`,
      `*Preferred Date:* ${data.preferredDate}`,
      `*Preferred Time:* ${data.preferredTime}`,
      `*Additional Notes:* ${data.notes || "N/A"}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${company.phoneLink}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="pt-32 pb-20 bg-neutral-light min-h-screen flex items-center justify-center">
        <div className="max-w-lg mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 mx-auto bg-success rounded-full flex items-center justify-center mb-6"
          >
            <CheckCircle size={40} className="text-white" />
          </motion.div>
          <h2 className="font-heading text-3xl font-bold text-neutral-dark mb-4">
            Request Submitted!
          </h2>
          <p className="text-neutral-gray mb-8">
            Your booking details have been sent via WhatsApp. Our team will
            get back to you shortly.
          </p>
          <a
            href={company.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
          >
            <MessageSquare size={20} />
            Open WhatsApp
          </a>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          >
            Book a Service
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-primary-light max-w-2xl mx-auto"
          >
            Fill in the details and we will reach out to confirm your booking
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-neutral-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-10"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-2">
                    Full Name *
                  </label>
                  <input
                    {...register("fullName")}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-accent">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-2">
                    Phone Number *
                  </label>
                  <input
                    {...register("phone")}
                    placeholder="07XX XXX XXX"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-accent">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-2">
                    Email Address *
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-accent">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-2">
                    Location *
                  </label>
                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-gray"
                    />
                    <input
                      {...register("location")}
                      placeholder="Mombasa, Kenya"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>
                  {errors.location && (
                    <p className="mt-1 text-sm text-accent">
                      {errors.location.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-2">
                    Property Type *
                  </label>
                  <div className="relative">
                    <Building
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-gray"
                    />
                    <select
                      {...register("propertyType")}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none bg-white"
                    >
                      <option value="">Select property type</option>
                      {propertyTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.propertyType && (
                    <p className="mt-1 text-sm text-accent">
                      {errors.propertyType.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-2">
                    Service Required *
                  </label>
                  <select
                    {...register("service")}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none bg-white"
                  >
                    <option value="">Select a service</option>
                    {allServices.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-sm text-accent">
                      {errors.service.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-2">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-gray"
                    />
                    <input
                      {...register("preferredDate")}
                      type="date"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>
                  {errors.preferredDate && (
                    <p className="mt-1 text-sm text-accent">
                      {errors.preferredDate.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-dark mb-2">
                    Preferred Time *
                  </label>
                  <div className="relative">
                    <Clock
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-gray"
                    />
                    <select
                      {...register("preferredTime")}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none bg-white"
                    >
                      <option value="">Select time</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.preferredTime && (
                    <p className="mt-1 text-sm text-accent">
                      {errors.preferredTime.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-dark mb-2">
                  Additional Notes
                </label>
                <textarea
                  {...register("notes")}
                  rows={4}
                  placeholder="Tell us more about your requirements..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-3 shadow-lg"
              >
                <Send size={20} />
                Book Service via WhatsApp
              </button>

              <p className="text-xs text-neutral-gray text-center">
                By submitting, you agree to receive communication via WhatsApp.
                Your data is handled securely.
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-20 bg-neutral-light min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    }>
      <BookingForm />
    </Suspense>
  );
}
