import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin } from 'lucide-react';
import type { ContactData } from '@/lib/types';

export function Contact({ data }: { data: ContactData }) {
  const contactInfo = [
    { icon: MapPin, text: data.address },
    { icon: Phone, text: data.phone },
    { icon: Mail, text: data.email },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-card text-card-foreground">
      <div className="container">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <p className="font-semibold tracking-wide text-primary uppercase">{data.subtitle}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl font-headline">{data.title}</h2>
        </div>
        <div className="grid max-w-4xl gap-12 mx-auto md:grid-cols-2">
          <div className="space-y-6">
            <form className="space-y-4">
              <Input placeholder="Your Name" />
              <Input type="email" placeholder="Your Email" />
              <Input placeholder="Subject" />
              <Textarea placeholder="Your Message" rows={5} />
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                Send Message
              </Button>
            </form>
          </div>
          <div className="space-y-6">
            {contactInfo.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-md flex items-center justify-center bg-primary/10 text-primary">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
