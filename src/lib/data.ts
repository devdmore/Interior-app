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
  description: 'Karni Interior is a leading interior design studio specializing in creating bespoke, luxurious, and functional spaces. We believe in turning dreams into reality through meticulous craftsmanship and innovative design.',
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
        title: 'Crafting Exquisite Interiors',
        subtitle: 'We design personalized spaces that blend elegance, comfort, and functionality to reflect your unique style.',
        image: findImage('hero-1'),
      },
      {
        title: 'Your Vision, Our Expertise',
        subtitle: 'From concept to completion, our team of experts ensures every detail is perfect, creating timeless and inspiring environments.',
        image: findImage('hero-2'),
      },
      {
        title: 'Transforming Spaces, Enhancing Lives',
        subtitle: 'Discover the art of living with our innovative design solutions that elevate your home and lifestyle.',
        image: findImage('hero-3'),
      },
    ],
  },
  about: {
    title: 'Welcome to Karni Interior',
    subtitle: 'Where Design Meets Excellence',
    description: 'Karni Interior is a premier interior design firm dedicated to creating exceptional and personalized living spaces. With years of experience and a passion for design, we have established ourselves as a trusted name in the industry. Our mission is to transform your vision into a beautifully crafted reality, ensuring every project is a perfect blend of aesthetics and functionality. We pride ourselves on our commitment to quality, attention to detail, and creating interiors that are not only beautiful but also a true reflection of our clients\' lifestyles.',
    image: findImage('about-us'),
  },
  services: {
    title: 'Our Professional Services',
    subtitle: 'What We Do',
    items: [
      {
        title: 'Residential Design',
        description: 'Creating dream homes with bespoke interiors. We tailor every detail to your lifestyle, from custom furniture to lighting, ensuring a perfect blend of comfort and style that feels uniquely yours.',
        image: findImage('service-residential'),
      },
      {
        title: 'Commercial Design',
        description: 'Designing functional and inspiring commercial spaces. We create environments that enhance productivity and reflect your brand’s identity, from offices to retail stores.',
        image: findImage('service-commercial'),
      },
      {
        title: 'Corporate & Office',
        description: 'Specializing in corporate interiors that foster collaboration and innovation. Our designs promote a professional yet welcoming atmosphere that boosts employee morale.',
        image: findImage('service-corporate'),
      },
       {
        title: 'Hospitality Design',
        description: 'Crafting memorable experiences for hotels and restaurants. We design inviting and luxurious spaces that captivate guests and encourage them to return.',
        image: findImage('service-hospitality'),
      },
      {
        title: 'Exterior & Landscape',
        description: 'Enhancing curb appeal with beautiful and functional outdoor designs. We create harmonious transitions between indoor and outdoor living spaces for you to enjoy.',
        image: findImage('service-exterior'),
      },
      {
        title: '3D Visualization',
        description: 'Bringing your vision to life with realistic 3D renderings. See your future space in stunning detail before construction begins, allowing for confident decision-making.',
        image: findImage('service-3d'),
      },
    ],
  },
  whyChooseUs: {
    title: 'Why Choose Us',
    subtitle: 'Our Commitment to You',
    items: [
      {
        title: 'Creative Ideas',
        description: 'We bring fresh and innovative ideas to every project, ensuring your space is unique and inspiring.',
        icon: 'Lightbulb',
      },
      {
        title: 'Best Materials',
        description: 'We use only the highest quality materials to ensure a luxurious and long-lasting finish.',
        icon: 'ShieldCheck',
      },
      {
        title: 'Professional Team',
        description: 'Our team of experienced designers and craftsmen are dedicated to delivering excellence.',
        icon: 'Users',
      },
      {
        title: 'Reasonable Cost',
        description: 'We offer competitive pricing without compromising on quality or design.',
        icon: 'DollarSign',
      },
      {
        title: '100% Satisfaction',
        description: 'Your satisfaction is our top priority, and we work tirelessly to exceed your expectations.',
        icon: 'ThumbsUp',
      },
      {
        title: '24/7 Support',
        description: 'We are always here to help, providing ongoing support whenever you need it.',
        icon: 'Clock',
      },
    ],
  },
  projects: {
    title: 'Our Latest Projects',
    subtitle: 'Our Portfolio',
    items: [
      { id: '1', title: 'Modern Living Room', category: 'Residential', image: findImage('project-1') },
      { id: '2', title: 'Executive Office', category: 'Corporate', image: findImage('project-2') },
      { id: '3', title: 'Luxury Hotel Suite', category: 'Hospitality', image: findImage('project-3') },
      { id: '4', title: 'Contemporary Villa', category: 'Residential', image: findImage('project-4') },
      { id: '5', title: 'Innovative Workspace', category: 'Commercial', image: findImage('project-5') },
      { id: '6', title: 'Chic Restaurant Design', category: 'Hospitality', image: findImage('project-6') },
      { id: '7', title: 'Urban Loft Apartment', category: 'Residential', image: findImage('project-7') },
      { id: '8', title: 'Boutique Hotel Lobby', category: 'Hospitality', image: findImage('project-8') },
      { id: '9', title: 'Modern Kitchen Remodel', category: 'Residential', image: findImage('project-9') },
    ],
  },
  testimonials: {
    title: 'What Our Clients Say',
    subtitle: 'Testimonials',
    items: [
      {
        quote: 'Karni Interior transformed our house into a dream home. Their attention to detail and creativity is unmatched. We are thrilled with the outcome!',
        name: 'Priya Sharma',
        role: 'Homeowner',
        avatar: findImage('avatar-1'),
      },
      {
        quote: 'The team at Karni Interior delivered a stunning design for our new office. They perfectly captured our brand\'s essence and created a vibrant, functional workspace.',
        name: 'Rahul Verma',
        role: 'CEO, Creative Minds',
        avatar: findImage('avatar-2'),
      },
      {
        quote: 'Our hotel lobby and rooms look absolutely amazing, all thanks to Karni Interior. Their design has significantly enhanced our guests\' experience.',
        name: 'Anjali Mehta',
        role: 'Hotel Manager',
        avatar: findImage('avatar-3'),
      },
      {
        quote: 'The team at Karni Interior delivered a stunning design for our new office. They perfectly captured our brand\'s essence and created a vibrant, functional workspace.',
        name: 'Hitesh Thakur',
        role: 'Manager, Thakur Enterprises',
        avatar: findImage('avatar-2'),
      },
      {
        quote: 'Our hotel lobby and rooms look absolutely amazing, all thanks to Karni Interior. Their design has significantly enhanced our guests\' experience.',
        name: 'Rajesh Mehta',
        role: 'Hotel Business Manager',
        avatar: findImage('avatar-3'),
      },
    ],
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'Get In Touch',
    address: '1st Floor, 18, Gopalbari, Near Ajmer Puliya, Jaipur – 302001, Rajasthan, India',
    phone: '+91-9829150811',
    email: 'info@karniinterior.com',
  },
};

export const adminUsers: AdminUser[] = [
    { id: '1', name: 'Admin User', email: 'admin@karniinterior.com', role: 'Admin', canPost: true },
    { id: '2', name: 'Editor User', email: 'editor@karniinterior.com', role: 'Editor', canPost: true },
    { id: '3', name: 'Viewer User', email: 'viewer@karniinterior.com', role: 'Editor', canPost: false },
];

export const projectData: Project[] = siteConfig.projects.items;
