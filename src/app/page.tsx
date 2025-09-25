import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Projects } from '@/components/sections/projects';
import { Testimonials } from '@/components/sections/testimonials';
import { Contact } from '@/components/sections/contact';
import { siteConfig } from '@/lib/data';
import { WhyChooseUs } from '@/components/sections/why-choose-us';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <Hero data={siteConfig.hero} />
        <About data={siteConfig.about} />
        <Services data={siteConfig.services} />
        <WhyChooseUs />
        <Projects data={siteConfig.projects} />
        <Testimonials data={siteConfig.testimonials} />
        <Contact data={siteConfig.contact} />
      </main>
      <Footer />
    </div>
  );
}
