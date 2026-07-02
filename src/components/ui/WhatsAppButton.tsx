"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { company } from "@/lib/constants";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={company.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      className="fixed bottom-20 right-6 z-50 flex items-center gap-2 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-600 transition-colors"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={22} />
      <span className="text-sm font-semibold hidden md:inline">Chat with us</span>
    </motion.a>
  );
}
