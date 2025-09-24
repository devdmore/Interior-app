'use client';

import { PageHeader } from '@/components/admin/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { siteConfig } from '@/lib/data';

function SectionForm({ children, title }: { children: React.ReactNode, title: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-6">
          {children}
          <Button>Save Changes</Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function AdminContentPage() {
  return (
    <>
      <PageHeader
        title="Content Management"
        description="Update the content displayed on your website."
      />
      <Tabs defaultValue="hero" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 md:grid-cols-3 lg:grid-cols-5">
          <TabsTrigger value="hero">Hero</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
        </TabsList>

        <TabsContent value="hero">
          <SectionForm title="Hero Section">
            {siteConfig.hero.slides.map((slide, index) => (
                <div key={index} className="grid gap-3 p-4 border rounded-lg">
                    <h3 className="font-semibold">Slide {index + 1}</h3>
                    <div className="grid gap-2">
                        <Label htmlFor={`hero-title-${index}`}>Title</Label>
                        <Input id={`hero-title-${index}`} defaultValue={slide.title} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor={`hero-subtitle-${index}`}>Subtitle</Label>
                        <Input id={`hero-subtitle-${index}`} defaultValue={slide.subtitle} />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor={`hero-image-${index}`}>Image</Label>
                        <Input id={`hero-image-${index}`} type="file" />
                    </div>
                </div>
            ))}
          </SectionForm>
        </TabsContent>

        <TabsContent value="about">
          <SectionForm title="About Section">
            <div className="grid gap-2">
              <Label htmlFor="about-subtitle">Subtitle</Label>
              <Input id="about-subtitle" defaultValue={siteConfig.about.subtitle} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="about-title">Title</Label>
              <Input id="about-title" defaultValue={siteConfig.about.title} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="about-description">Description</Label>
              <Textarea id="about-description" defaultValue={siteConfig.about.description} rows={5} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="about-image">Image</Label>
              <Input id="about-image" type="file" />
            </div>
          </SectionForm>
        </TabsContent>

         <TabsContent value="services">
          <SectionForm title="Services Section">
            {siteConfig.services.items.map((service, index) => (
                <div key={index} className="grid gap-3 p-4 border rounded-lg">
                    <h3 className="font-semibold">Service {index + 1}: {service.title}</h3>
                    <div className="grid gap-2">
                        <Label htmlFor={`service-title-${index}`}>Title</Label>
                        <Input id={`service-title-${index}`} defaultValue={service.title} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor={`service-desc-${index}`}>Description</Label>
                        <Textarea id={`service-desc-${index}`} defaultValue={service.description} />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor={`service-image-${index}`}>Image</Label>
                        <Input id={`service-image-${index}`} type="file" />
                    </div>
                </div>
            ))}
          </SectionForm>
        </TabsContent>

        <TabsContent value="testimonials">
          <SectionForm title="Testimonials Section">
             {siteConfig.testimonials.items.map((item, index) => (
                <div key={index} className="grid gap-3 p-4 border rounded-lg">
                    <h3 className="font-semibold">Testimonial {index + 1}</h3>
                    <div className="grid gap-2">
                        <Label htmlFor={`testimonial-quote-${index}`}>Quote</Label>
                        <Textarea id={`testimonial-quote-${index}`} defaultValue={item.quote} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor={`testimonial-name-${index}`}>Name</Label>
                        <Input id={`testimonial-name-${index}`} defaultValue={item.name} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor={`testimonial-role-${index}`}>Role</Label>
                        <Input id={`testimonial-role-${index}`} defaultValue={item.role} />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor={`testimonial-avatar-${index}`}>Avatar</Label>
                        <Input id={`testimonial-avatar-${index}`} type="file" />
                    </div>
                </div>
            ))}
          </SectionForm>
        </TabsContent>

        <TabsContent value="contact">
          <SectionForm title="Contact Information">
            <div className="grid gap-2">
              <Label htmlFor="contact-address">Address</Label>
              <Input id="contact-address" defaultValue={siteConfig.contact.address} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-phone">Phone</Label>
              <Input id="contact-phone" defaultValue={siteConfig.contact.phone} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input id="contact-email" defaultValue={siteConfig.contact.email} type="email" />
            </div>
          </SectionForm>
        </TabsContent>
      </Tabs>
    </>
  );
}
