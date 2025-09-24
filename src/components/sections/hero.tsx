'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import type { HeroData } from '@/lib/types';
import Autoplay from "embla-carousel-autoplay"

export function Hero({ data }: { data: HeroData }) {
  return (
    <section id="hero-section" className="relative w-full h-[calc(100dvh-4rem)]">
      <Carousel 
        className="w-full h-full"
        plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: true,
            }),
        ]}
        opts={{
            loop: true,
        }}
        >
        <CarouselContent className="h-full">
          {data.slides.map((slide, index) => (
            <CarouselItem key={index} className="h-full pl-0">
              <div className="relative w-full h-full">
                <Image
                  src={slide.image.imageUrl}
                  alt={slide.image.description}
                  fill
                  priority={index === 0}
                  className="object-cover"
                  data-ai-hint={slide.image.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                  <div className="container px-4">
                    <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl font-headline">
                      {slide.title}
                    </h1>
                    <p className="max-w-3xl mx-auto mt-4 text-lg md:text-xl text-primary-foreground/80">
                      {slide.subtitle}
                    </p>
                    <div className="mt-8">
                      <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Link href="#services">Our Services</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <CarouselPrevious className="static text-white translate-y-0 bg-white/10 hover:bg-white/30 border-white/20" />
            <CarouselNext className="static text-white translate-y-0 bg-white/10 hover:bg-white/30 border-white/20" />
        </div>
      </Carousel>
    </section>
  );
}
