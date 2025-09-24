import Link from 'next/link';
import { Logo } from '@/components/logo';
import { siteConfig } from '@/lib/data';
import { Facebook, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Instagram, href: '#', name: 'Instagram' },
  ];

  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start gap-4">
            <Logo />
            <p className="text-sm text-muted-foreground">{siteConfig.description}</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 md:col-span-2 md:grid-cols-3">
            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-wider uppercase">Navigate</h3>
              <ul className="space-y-2">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm transition-colors text-muted-foreground hover:text-primary">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-wider uppercase">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>{siteConfig.contact.address}</li>
                <li>{siteConfig.contact.email}</li>
                <li>{siteConfig.contact.phone}</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-wider uppercase">Follow Us</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-muted-foreground hover:text-primary"
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <social.icon className="w-5 h-5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="pt-8 mt-8 border-t">
          <p className="text-sm text-center text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
