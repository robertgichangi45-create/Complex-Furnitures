import ScrollReveal from "./ScrollReveal";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionTitleProps) {
  return (
    <ScrollReveal className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2
        className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold ${
          light ? "text-white" : "text-neutral-dark"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl mx-auto text-base md:text-lg ${
            light ? "text-gray-300" : "text-neutral-gray"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mx-auto mt-4 h-1 w-20 rounded-full bg-primary ${
          centered ? "mx-auto" : ""
        }`}
      />
    </ScrollReveal>
  );
}
