'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/data';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header id="home" className="sticky top-0 z-50 w-full border-b backdrop-blur-sm bg-background/80">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center">
          <Logo />
        </Link>

        <nav className="items-center hidden space-x-6 md:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium transition-colors text-muted-foreground hover:text-primary"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="items-center hidden md:flex">
          <Button asChild>
            <Link href="#contact">Get a Quote</Link>
          </Button>
        </div>

        <button
          className="p-2 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div
          className={cn(
            "fixed inset-0 top-16 z-40 grid h-[calc(100vh-4rem)] grid-flow-row auto-rows-max overflow-auto p-6 pb-32 shadow-md animate-in slide-in-from-bottom-80 md:hidden"
          )}
        >
          <div className="relative z-20 grid gap-6 p-4 rounded-md shadow-md bg-popover text-popover-foreground">
            <nav className="grid grid-flow-row text-sm auto-rows-max">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center w-full p-2 text-base font-medium transition-colors rounded-md hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {item.title}
                </Link>
              ))}
            </nav>
            <Button asChild>
                <Link href="#contact" onClick={() => setIsOpen(false)}>Get a Quote</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
