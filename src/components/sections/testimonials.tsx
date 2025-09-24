'use client';

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import type { TestimonialsData } from '@/lib/types';

export function Testimonials({ data }: { data: TestimonialsData }) {
  return (
    <section id="testimonials" className="py-16 md:py-24">
      <div className="container">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <p className="font-semibold tracking-wide text-primary uppercase">{data.subtitle}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl font-headline">{data.title}</h2>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {data.items.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center h-full">
                      <p className="flex-grow text-muted-foreground">"{testimonial.quote}"</p>
                      <div className="mt-6">
                        <Avatar className="mx-auto mb-2">
                          <AvatarImage src={testimonial.avatar.imageUrl} alt={testimonial.name} data-ai-hint={testimonial.avatar.imageHint} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
