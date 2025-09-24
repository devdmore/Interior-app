import { InteractiveCard } from '@/components/interactive-card';
import type { ServicesData } from '@/lib/types';

export function Services({ data }: { data: ServicesData }) {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <p className="font-semibold tracking-wide text-primary uppercase">{data.subtitle}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl font-headline">{data.title}</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((service, index) => (
            <InteractiveCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
