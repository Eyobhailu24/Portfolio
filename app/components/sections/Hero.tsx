import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '@/lib/content';
import { Button } from '@/components/ui/button';

const stack = ['React', 'Next.js', 'Node.js', 'Hono'];

function DeveloperCard() {
  return (
    <div className="hero-arrival hero-arrival-card relative min-w-0 lg:pl-4">
      <div aria-hidden className="hero-grid absolute -inset-6 rounded-3xl opacity-50" />
      <div className="hero-code-panel glass-panel relative overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div aria-hidden className="flex gap-1.5">
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="size-2 rounded-full bg-primary/70" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">developer.ts</span>
          <span aria-hidden className="font-mono text-[11px] text-primary">&lt;/&gt;</span>
        </div>
        <div className="p-5 sm:p-7">
          <p className="font-mono text-xs text-muted-foreground">{'// Ideas in. Real products out.'}</p>
          <div className="mt-6 space-y-2 font-mono text-xs leading-7 sm:text-sm">
            <p><span className="text-primary">const</span> developer = {'{'}</p>
            <p className="pl-4">name: <span className="text-primary">&apos;Eyob Hailu&apos;</span>,</p>
            <p className="pl-4">focus: <span className="text-primary">&apos;Full-stack engineering&apos;</span>,</p>
            <p className="pl-4">craft: [</p>
            <p className="pl-8 text-primary">&apos;Thoughtful interfaces&apos;,</p>
            <p className="pl-8 text-primary">&apos;Reliable systems&apos;</p>
            <p className="pl-4">],</p>
            <p>{'}'};</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-2 border-t border-border pt-5" aria-label="Primary technologies">
            {stack.map(tech => <span key={tech} className="rounded-md bg-primary/8 px-2.5 py-1 font-mono text-[10px] text-primary sm:text-xs">{tech}</span>)}
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-border bg-primary/5 px-5 py-3 font-mono text-[10px] text-muted-foreground sm:text-xs">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-primary" />
          From the first pixel to the final endpoint.
        </div>
      </div>
      <div className="relative mt-4 flex items-center justify-end gap-2 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
        <span aria-hidden className="h-px w-8 bg-primary/50" /> Design. Develop. Deliver.
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="Home" aria-labelledby="hero-heading" className="relative overflow-hidden px-6">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 pt-16 pb-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-24 lg:pb-20">
        <div className="hero-arrival min-w-0">
          <p className="text-brand mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase">
            <span aria-hidden className="h-px w-8 bg-primary" /> Hello, I&apos;m
          </p>
          <h1 id="hero-heading" tabIndex={-1} className="text-6xl leading-[0.95] font-semibold tracking-[-0.06em] outline-none sm:text-8xl lg:text-[6.5rem]">
            Eyob{' '}<span className="text-brand block">Hailu<span className="text-foreground">.</span></span>
          </h1>
          <p className="mt-6 text-lg font-medium tracking-tight sm:text-xl">{profile.role}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Thoughtful interfaces. Reliable systems. I turn ideas into fast, intuitive web apps that people enjoy using.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full">
              <a href="#projects">Explore my work <ArrowUpRight aria-hidden className="size-4" /></a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <a href={profile.resumeUrl} download>Resume <Download aria-hidden className="size-4" /></a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin aria-hidden className="size-3.5" />{profile.location}</p>
            <div className="flex items-center gap-4 border-l border-border pl-5 xl:hidden">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"><FaGithub className="size-4" /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"><FaLinkedin className="size-4" /></a>
            </div>
          </div>
        </div>
        <DeveloperCard />
      </div>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 border-t border-border py-6 font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
        <span>Built with care. From front to back.</span>
        <a href="#about" className="flex shrink-0 items-center gap-2 rounded-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Scroll to explore <ArrowDown aria-hidden className="size-3" /></a>
      </div>
    </section>
  );
}
