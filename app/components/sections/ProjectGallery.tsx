'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Braces, Cpu, ExternalLink, Layers3, Smartphone } from 'lucide-react';
import type { ProjectCategory } from '@/lib/projects';
import type { ProjectCardData } from '@/lib/project-presentation';
import { Reveal } from '@/app/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { DeductionText } from '@/app/components/motion/DeductionText';
import { EvidenceText } from '@/app/components/motion/EvidenceText';

const categories: ('All' | ProjectCategory)[] = ['All', 'Web & Platforms', 'AI & Research', 'Developer Tools', 'Mobile & Systems'];
const icons = { 'Web & Platforms': Layers3, 'AI & Research': Cpu, 'Developer Tools': Braces, 'Mobile & Systems': Smartphone };

export function ProjectGallery({ projects }: { projects: ProjectCardData[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const [limit, setLimit] = useState(6);
  const filtered = category === 'All' ? projects : projects.filter(project => project.category === category);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects by category">
        {categories.map(item => (
          <button key={item} type="button" aria-pressed={category === item} aria-controls="project-grid"
            onClick={() => { setCategory(item); setLimit(6); }}
            className="rounded-full border border-border/60 bg-surface px-4 py-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-primary/25 aria-pressed:bg-primary/10 aria-pressed:text-primary">
            {item}
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="mb-5 font-mono text-[11px] text-muted-foreground">
        {String(Math.min(limit, filtered.length)).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')} projects
      </p>
      <div id="project-grid" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, limit).map((project, index) => {
          const Icon = icons[project.category];
          return (
            <Reveal key={project.slug} from={index % 3 === 0 ? 'left' : index % 3 === 2 ? 'right' : 'up'} delay={(index % 3) * 0.055} className="min-w-0">
              <article className="glass-panel project-card group flex h-full flex-col overflow-hidden" aria-labelledby={`project-${project.slug}`}>
                <Link href={`/projects/${project.slug}`} prefetch={false} tabIndex={-1} aria-hidden="true" className="project-art relative block aspect-[16/10] overflow-hidden border-b border-border/30">
                  {project.img ? (
                    <Image src={project.img} alt="" fill sizes="(min-width: 1152px) 326px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035]" />
                  ) : (
                    <div className="relative flex h-full items-center justify-center p-7">
                      <div aria-hidden className="hero-grid absolute inset-0 opacity-60" />
                      <div className="relative flex flex-col items-center gap-4 text-center">
                        <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/15 bg-primary/5 text-primary transition-transform duration-500 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-3"><Icon className="size-6" /></span>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-primary uppercase">{project.category}</span>
                      </div>
                    </div>
                  )}
                  <span className="absolute top-3 left-3 rounded-full border border-border/50 bg-background/95 px-2.5 py-1 font-mono text-[9px] text-foreground">{project.status}</span>
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="project-file-number"><span>CASE / {String(project.id).padStart(3, '0')}</span><span aria-hidden>↗</span></p>
                  <p className="mb-2 font-mono text-[9px] tracking-[0.15em] text-primary uppercase">{project.category}</p>
                  <h3 id={`project-${project.slug}`} className="text-lg font-semibold tracking-tight">
                    <Link href={`/projects/${project.slug}`} prefetch={false} className="rounded-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"><DeductionText>{project.title}</DeductionText></Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground"><EvidenceText>{project.description}</EvidenceText></p>
                  <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Selected technologies">
                    {project.stack.slice(0, 4).map(tech => <span key={tech} className="rounded-md bg-control/45 px-2 py-1 font-mono text-[9px] text-muted-foreground">{tech}</span>)}
                    {project.stack.length > 4 && <span className="rounded-md px-1 py-1 font-mono text-[9px] text-muted-foreground">+{project.stack.length - 4}</span>}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border/40 pt-5 text-xs">
                    <Link href={`/projects/${project.slug}`} prefetch={false} className="mt-5 inline-flex items-center gap-1.5 rounded-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">View details <ArrowUpRight aria-hidden className="size-3.5 transition-transform motion-safe:group-hover:translate-x-0.5" /></Link>
                    <a href={project.action.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">{project.action.label} <ExternalLink aria-hidden className="size-3" /></a>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      {limit < filtered.length && (
        <div className="mt-10 text-center">
          <Button type="button" variant="outline" size="lg" aria-controls="project-grid" className="rounded-full" onClick={() => setLimit(value => value + 6)}>
            Show more projects <ArrowDown aria-hidden className="size-4" />
          </Button>
        </div>
      )}
      <noscript><p className="mt-6 text-center text-sm text-muted-foreground">Explore every project in the <Link className="text-primary underline" href="/projects" prefetch={false}>full project index</Link>.</p></noscript>
    </div>
  );
}
