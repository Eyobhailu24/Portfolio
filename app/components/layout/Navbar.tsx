'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Menu, X } from 'lucide-react';
import { navItems, profile } from '@/lib/content';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from '@/components/ui/sheet';
import { ThemeToggle } from './ThemeToggle';

const initials = profile.name
  .split(' ')
  .map((n) => n[0])
  .join('');

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#Home');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = ['#Home', ...navItems.map(item => item.href)];
    const visible = new Set<string>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const href = `#${entry.target.id}`;
        if (entry.isIntersecting) visible.add(href);
        else visible.delete(href);
      });
      const current = [...sections].reverse().find(href => visible.has(href));
      if (current) setActiveSection(current);
    }, { rootMargin: '-112px 0px -55% 0px', threshold: 0 });
    sections.forEach(href => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <div
        className="navbar-shell pointer-events-auto mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-full px-4 py-3 sm:px-5"
      >
        <a href="#Home" aria-label={`${profile.name}, back to top`} className="shrink-0 rounded-full px-2 font-mono text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          {initials}
          <span className="text-brand">_</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href ? 'location' : undefined}
              className="relative rounded-full px-3 py-2.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase transition-colors hover:bg-accent/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current=location]:bg-accent aria-[current=location]:text-primary"
            >
              <span className="relative z-10">{item.name}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden rounded-full px-4 sm:inline-flex">
            <a href="#contact">
              Let&apos;s Talk <ArrowUpRight className="size-3.5" />
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" showCloseButton={false} className="mobile-nav-panel" overlayClassName="mobile-nav-overlay">
              <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/10 blur-3xl" />
              <SheetHeader className="relative px-6 pt-7 pb-4">
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-2xl font-semibold">{initials}<span className="text-brand">_</span></span>
                  <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <SheetClose asChild>
                      <Button variant="ghost" size="icon" className="rounded-full" aria-label="Close menu"><X aria-hidden className="size-4" /></Button>
                    </SheetClose>
                  </div>
                </div>
                <SheetTitle className="text-2xl font-semibold tracking-tight">Take a look around.</SheetTitle>
                <SheetDescription className="mt-1.5 text-sm">A little about me, and what I build.</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="relative px-4">
                <ul className="space-y-1.5">
                  {navItems.map((item, index) => (
                    <li key={item.href}>
                      <SheetClose asChild>
                        <a
                          href={item.href}
                          aria-current={activeSection === item.href ? 'location' : undefined}
                          className="group flex min-h-14 items-center gap-4 rounded-2xl px-4 py-3 text-foreground/90 transition-colors hover:bg-control/60 focus-visible:outline-2 focus-visible:outline-ring aria-[current=location]:bg-primary/10 aria-[current=location]:text-primary"
                        >
                          <span className="font-mono text-[10px] text-muted-foreground group-aria-[current=location]:text-primary">{String(index + 1).padStart(2, '0')}</span>
                          <span className="flex-1 text-lg font-medium tracking-tight">{item.name}</span>
                          <ArrowUpRight aria-hidden className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-aria-[current=location]:text-primary motion-reduce:transition-none" />
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="relative mt-auto px-6 pt-8 pb-6">
                <p className="mb-3 text-sm text-muted-foreground">Have something in mind?</p>
                <SheetClose asChild>
                  <Button asChild className="h-12 w-full justify-between rounded-2xl px-4">
                    <a href="#contact">Let&apos;s Talk <ArrowUpRight aria-hidden className="size-4" /></a>
                  </Button>
                </SheetClose>
                <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin aria-hidden className="size-3" />{profile.location}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
