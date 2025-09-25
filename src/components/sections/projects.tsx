import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ProjectsData } from '@/lib/types';

export function Projects({ data }: { data: ProjectsData }) {
  return (
    <section id="projects" className="py-16 md:py-24 bg-card text-card-foreground">
      <div className="container">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <p className="font-semibold tracking-wide text-primary uppercase">{data.subtitle}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl font-headline">{data.title}</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((project) => (
            <Card key={project.id} className="overflow-hidden group">
              <CardContent className="p-0">
                <div className="relative w-full aspect-w-4 aspect-h-3 min-h-[300px]">
                  <Image
                    src={project.image.imageUrl}
                    alt={project.image.description}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    data-ai-hint={project.image.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="text-lg font-semibold text-white font-headline">{project.title}</h3>
                    <Badge variant="secondary" className="mt-1">{project.category}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
