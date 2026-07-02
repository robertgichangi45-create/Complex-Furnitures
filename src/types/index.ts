export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  images: string[];
}

export interface ProductItem {
  src: string;
  title: string;
  category: string;
  description?: string;
}

export interface GalleryImage {
  src: string;
  title: string;
  category: string;
  subcategory?: string;
}

export interface Testimonial {
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface WhyChoose {
  title: string;
  description: string;
  icon: string;
}

export interface FAQ {
  q: string;
  a: string;
}
