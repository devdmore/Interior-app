import type { ImagePlaceholder } from './placeholder-images';

export type NavItem = {
  title: string;
  href: string;
};

export type HeroData = {
  slides: {
    title: string;
    subtitle: string;
    image: ImagePlaceholder;
  }[];
};

export type AboutData = {
  title: string;
  subtitle: string;
  description: string;
  image: ImagePlaceholder;
};

export type Service = {
  title: string;
  description: string;
  image: ImagePlaceholder;
};

export type ServicesData = {
  title: string;
  subtitle: string;
  items: Service[];
};

export type Project = {
  id: string;
  title: string;
  category: string;
  image: ImagePlaceholder;
};

export type ProjectsData = {
  title: string;
  subtitle: string;
  items: Project[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: ImagePlaceholder;
};

export type TestimonialsData = {
  title: string;
  subtitle: string;
  items: Testimonial[];
};

export type ContactData = {
  title: string;
  subtitle: string;
  address: string;
  phone: string;
  email: string;
};

export type SiteConfig = {
  name: string;
  description: string;
  nav: NavItem[];
  hero: HeroData;
  about: AboutData;
  services: ServicesData;
  projects: ProjectsData;
  testimonials: TestimonialsData;
  contact: ContactData;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor';
  canPost: boolean;
};
