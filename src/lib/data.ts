import { PlaceHolderImages } from './placeholder-images';
import type { SiteConfig, Project, AdminUser } from './types';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Image with id "${id}" not found.`);
  }
  return image;
};

export const siteConfig: SiteConfig = {
  name: 'Karni Interior',
  description: 'Transforming spaces with creativity and expertise. Your vision, our design.',
  nav: [
    { title: 'Home', href: '#home' },
    { title: 'About', href: '#about' },
    { title: 'Services', href: '#services' },
    { title: 'Projects', href: '#projects' },
    { title: 'Testimonials', href: '#testimonials' },
    { title: 'Contact', href: '#contact' },
  ],
  hero: {
    slides: [
      {
        title: 'Innovative Interior Design',
        subtitle: 'Creating beautiful and functional spaces tailored to your lifestyle.',
        image: findImage('hero-1'),
      },
      {
        title: 'Timeless & Modern Aesthetics',
        subtitle: 'Where elegance meets comfort. We design interiors that tell your story.',
        image: findImage('hero-2'),
      },
      {
        title: 'Expertise in Every Detail',
        subtitle: 'From concept to completion, our team ensures perfection.',
        image: findImage('hero-3'),
      },
    ],
  },
  about: {
    title: 'About Karni Interior',
    subtitle: 'Designing Dreams, Building Reality',
    description: 'For over a decade, Karni Interior has been at the forefront of interior design, transforming residential and commercial spaces into living works of art. Our philosophy is simple: to create environments that are not only aesthetically pleasing but also a true reflection of our clients\' personality and needs. Our team of passionate designers brings a wealth of experience, creativity, and attention to detail to every project, ensuring a seamless journey from initial concept to final execution.',
    image: findImage('about-us'),
  },
  services: {
    title: 'Our Services',
    subtitle: 'What We Offer',
    items: [
      {
        title: 'Residential Design',
        description: 'Personalized interior solutions to make your house a home. We craft spaces that are comfortable, functional, and uniquely you.',
        image: findImage('service-residential'),
      },
      {
        title: 'Commercial Design',
        description: 'Innovative designs for offices, retail, and public spaces that enhance brand identity and user experience.',
        image: findImage('service-commercial'),
      },
      {
        title: 'Hospitality Design',
        description: 'Creating memorable experiences for hotels, restaurants, and cafes with stunning and practical interior designs.',
        image: findImage('service-hospitality'),
      },
    ],
  },
  projects: {
    title: 'Our Projects',
    subtitle: 'A Glimpse of Our Work',
    items: [
      { id: '1', title: 'Luxury Apartment', category: 'Residential', image: findImage('project-1') },
      { id: '2', title: 'Corporate HQ', category: 'Commercial', image: findImage('project-2') },
      { id: '3', title: 'Boutique Hotel', category: 'Hospitality', image: findImage('project-3') },
      { id: '4', title: 'Modern Villa', category: 'Residential', image: findImage('project-4') },
      { id: '5', title: 'Creative Hub', category: 'Commercial', image: findImage('project-5') },
      { id: '6', title: 'Urban Cafe', category: 'Hospitality', image: findImage('project-6') },
    ],
  },
  testimonials: {
    title: 'Client Testimonials',
    subtitle: 'What Our Clients Say',
    items: [
      {
        quote: 'Karni Interior completely transformed our home. The team was professional, creative, and attentive to every detail. We couldn\'t be happier with the result!',
        name: 'Jane Doe',
        role: 'Homeowner',
        avatar: findImage('avatar-1'),
      },
      {
        quote: 'Working with Karni Interior on our new office was a fantastic experience. They understood our brand and created a space that is both functional and inspiring for our team.',
        name: 'John Smith',
        role: 'CEO, Tech Solutions',
        avatar: findImage('avatar-2'),
      },
      {
        quote: 'The design for our restaurant is simply stunning, thanks to Karni Interior. We have received countless compliments from our customers. Highly recommended!',
        name: 'Emily White',
        role: 'Restaurant Owner',
        avatar: findImage('avatar-3'),
      },
    ],
  },
  contact: {
    title: 'Get in Touch',
    subtitle: 'Let\'s Create Something Beautiful Together',
    address: '123 Design Lane, Creativity City, 56789',
    phone: '+1 (234) 567-890',
    email: 'contact@karniinterior.com',
  },
};

export const adminUsers: AdminUser[] = [
    { id: '1', name: 'Admin User', email: 'admin@karniinterior.com', role: 'Admin', canPost: true },
    { id: '2', name: 'Editor User', email: 'editor@karniinterior.com', role: 'Editor', canPost: true },
    { id: '3', name: 'Viewer User', email: 'viewer@karniinterior.com', role: 'Editor', canPost: false },
];

export const projectData: Project[] = siteConfig.projects.items;
