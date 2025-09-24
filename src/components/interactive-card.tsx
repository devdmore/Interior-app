'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Service } from '@/lib/types';

export function InteractiveCard({ service }: { service: Service }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const width = card.offsetWidth;
    const height = card.offsetHeight;

    const rotateY = ((x - width / 2) / width) * 20;
    const rotateX = -((y - height / 2) / height) * 20;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
    });
  };

  const onMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)',
    });
  };

  return (
    <Card
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={style}
      className="transition-transform duration-300 ease-out transform-gpu will-change-transform group"
    >
      <div className="relative w-full h-80 overflow-hidden rounded-t-lg">
        <Image
          src={service.image.imageUrl}
          alt={service.image.description}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          data-ai-hint={service.image.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-4 right-4 p-2 rounded-full bg-black/30 backdrop-blur-sm group-hover:bg-accent transition-colors">
            <ArrowUpRight className="w-5 h-5 text-white"/>
        </div>
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
        <CardDescription>{service.description}</CardDescription>
      </CardHeader>
    </Card>
  );
}
