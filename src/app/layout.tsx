import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import LoadingScreen from "@/components/ui/LoadingScreen";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Al Nuur Complex Furnitures & Pest Control | Mombasa, Kenya",
    template: "%s | Al Nuur Complex",
  },
  description:
    "Your trusted partner for premium home and office furniture, appliances, and professional pest control services across Kenya. Based in Mombasa.",
  keywords: [
    "furniture Mombasa",
    "pest control Kenya",
    "office furniture",
    "home furniture",
    "pest control services",
    "Al Nuur Complex",
    "fumigation Kenya",
    "furniture store Mombasa",
  ],
  openGraph: {
    title: "Al Nuur Complex Furnitures & Pest Control",
    description:
      "Premium furniture, appliances, and professional pest control services in Mombasa, Kenya.",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="font-sans antialiased">
        <LoadingScreen />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <BackToTop />
        <WhatsAppButton />
      </body>
    </html>
  );
}
