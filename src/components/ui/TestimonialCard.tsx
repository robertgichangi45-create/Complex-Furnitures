"use client";

import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  location: string;
  text: string;
  rating: number;
}

export default function TestimonialCard({
  name,
  location,
  text,
  rating,
}: TestimonialCardProps) {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border border-gray-100">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }, (_, i) => (
          <Star key={i} size={18} className="fill-warning text-warning" />
        ))}
      </div>
      <p className="text-neutral-dark leading-relaxed italic">&ldquo;{text}&rdquo;</p>
      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="font-semibold text-neutral-dark">{name}</p>
        <p className="text-sm text-neutral-gray">{location}</p>
      </div>
    </div>
  );
}
