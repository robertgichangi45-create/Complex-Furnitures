import Hero from "@/components/sections/Hero";
import FeaturedServices from "@/components/sections/FeaturedServices";
import FeaturedFurniture from "@/components/sections/FeaturedFurniture";
import PestControlHighlight from "@/components/sections/PestControlHighlight";
import Statistics from "@/components/sections/Statistics";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import LatestProducts from "@/components/sections/LatestProducts";
import ContactPreview from "@/components/sections/ContactPreview";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedServices />
      <FeaturedFurniture />
      <PestControlHighlight />
      <Statistics />
      <WhyChooseUs />
      <Testimonials />
      <LatestProducts />
      <ContactPreview />
      <FAQ />
    </>
  );
}
