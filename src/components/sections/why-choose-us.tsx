import { siteConfig } from '@/lib/data';
import { cn } from '@/lib/utils';
import { DollarSign, Lightbulb, ShieldCheck, ThumbsUp, Users, Clock } from 'lucide-react';

const iconMap = {
  Lightbulb,
  ShieldCheck,
  Users,
  DollarSign,
  ThumbsUp,
  Clock,
};

export const WhyChooseUs = () => {
  const { title, subtitle, items } = siteConfig.whyChooseUs;

  return (
    <section id="why-choose-us" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl font-headline">{title}</h2>
          <p className="mt-4 text-lg text-gray-600">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-primary/20"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="bg-primary text-white p-4 rounded-full mb-6 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 group-hover:text-primary transition-colors duration-300">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};