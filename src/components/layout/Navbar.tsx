"use client";

import { useState, useEffect, startTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, MessageCircle } from "lucide-react";
import { company } from "@/lib/constants";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Furniture",
    href: "/furniture",
    children: [
      { label: "Living Room", href: "/furniture/living-room" },
      { label: "Bedroom", href: "/furniture/bedroom" },
      { label: "Dining", href: "/furniture/dining" },
      { label: "Office", href: "/furniture/office" },
      { label: "Outdoor", href: "/furniture/outdoor" },
      { label: "Appliances", href: "/furniture/appliances" },
    ],
  },
  {
    label: "Pest Control",
    href: "/pest-control",
    children: [
      { label: "Bed Bug Treatment", href: "/pest-control/bed-bug" },
      { label: "Cockroach Control", href: "/pest-control/cockroach" },
      { label: "Mosquito Control", href: "/pest-control/mosquito" },
      { label: "Rodent Control", href: "/pest-control/rat-rodent" },
      { label: "Residential Pest Control", href: "/pest-control/residential" },
      { label: "Commercial Pest Control", href: "/pest-control/commercial" },
      { label: "Fumigation", href: "/pest-control/fumigation" },
      { label: "All Services", href: "/pest-control" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    startTransition(() => {
      setMobileOpen(false);
      setActiveDropdown(null);
    });
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[9997] transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-2"
            : "bg-transparent py-4"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="shrink-0">
              <span
                className={`font-heading text-xl md:text-2xl font-bold transition-colors ${
                  scrolled ? "text-primary" : "text-white"
                }`}
              >
                Al Nuur
                <span className="block text-xs font-sans font-normal tracking-wider">
                  FURNITURES & PEST CONTROL
                </span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() =>
                    link.children && setActiveDropdown(link.href)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1 ${
                      pathname === link.href
                        ? scrolled
                          ? "text-primary bg-primary/10"
                          : "text-primary-light bg-white/10"
                        : scrolled
                          ? "text-neutral-dark hover:text-primary hover:bg-gray-100"
                          : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                    {link.children && <ChevronDown size={14} />}
                  </Link>
                  {link.children && activeDropdown === link.href && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2"
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-neutral-dark hover:text-primary hover:bg-primary/5 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${company.phoneLink}`}
                className="flex items-center gap-2 text-sm font-medium text-secondary hover:text-secondary-light transition-colors"
              >
                <Phone size={16} />
                {company.phone}
              </a>
              <Link
                href="/booking"
                className="bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors shadow-lg"
              >
                Book Now
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-neutral-dark" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9995] bg-black/50 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white shadow-2xl overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-heading text-xl font-bold text-primary">
                    Al Nuur
                  </span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 text-neutral-dark hover:text-primary"
                  >
                    <X size={24} />
                  </button>
                </div>
                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <div key={link.href}>
                      {link.children ? (
                        <>
                          <button
                            onClick={() =>
                              setActiveDropdown(
                                activeDropdown === link.href ? null : link.href
                              )
                            }
                            className="flex items-center justify-between w-full px-4 py-3 text-neutral-dark hover:text-primary hover:bg-gray-50 rounded-lg transition-colors"
                          >
                            {link.label}
                            <ChevronDown
                              size={16}
                              className={`transition-transform ${
                                activeDropdown === link.href ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {activeDropdown === link.href && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="ml-4 border-l-2 border-gray-100 pl-4 py-1 space-y-1">
                                  {link.children.map((child) => (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      className="block px-4 py-2 text-sm text-neutral-gray hover:text-primary rounded-lg transition-colors"
                                      onClick={() => setMobileOpen(false)}
                                    >
                                      {child.label}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={link.href}
                          className={`block px-4 py-3 rounded-lg transition-colors ${
                            pathname === link.href
                              ? "text-primary bg-primary/5 font-medium"
                              : "text-neutral-dark hover:text-primary hover:bg-gray-50"
                          }`}
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.label}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-gray-100 space-y-4">
                  <a
                    href={`tel:${company.phoneLink}`}
                    className="flex items-center gap-3 px-4 py-3 bg-secondary/10 text-secondary rounded-lg font-medium"
                  >
                    <Phone size={18} />
                    {company.phone}
                  </a>
                  <a
                    href={company.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 bg-green-50 text-green-600 rounded-lg font-medium"
                  >
                    <MessageCircle size={18} />
                    WhatsApp Us
                  </a>
                  <Link
                    href="/booking"
                    className="block text-center bg-primary text-white px-5 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
