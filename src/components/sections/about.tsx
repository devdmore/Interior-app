import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { AboutData } from '@/lib/types';

export function About({ data }: { data: AboutData }) {
  return (
    <section id="about" className="py-16 md:py-24 bg-card text-card-foreground">
      <div className="container">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <div className="relative w-full h-80 md:h-full rounded-lg overflow-hidden shadow-lg">
            <Image
              src={data.image.imageUrl}
              alt={data.image.description}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint={data.image.imageHint}
            />
          </div>
          <div className="space-y-6 text-center md:text-left">
            <div className="space-y-2">
              <p className="font-semibold tracking-wide text-primary uppercase">{data.subtitle}</p>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">{data.title}</h2>
            </div>
            <p className="text-muted-foreground">
              {data.description}
            </p>
            <Button asChild size="lg" variant="outline">
              <Link href="#contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
