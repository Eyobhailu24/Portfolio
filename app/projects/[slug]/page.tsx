import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, GitFork } from 'lucide-react';
import { projects } from '@/lib/projects';
import { projectAction } from '@/lib/project-presentation';
import { profile } from '@/lib/content';
import { ThemeToggle } from '@/app/components/layout/ThemeToggle';
import { ScrollReveal } from '@/app/components/motion/ScrollReveal';
import { Reveal } from '@/app/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { ProjectDemoAccess } from '@/app/components/sections/ProjectDemoAccess';
import { DeductionText } from '@/app/components/motion/DeductionText';
import { EvidenceText } from '@/app/components/motion/EvidenceText';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return { title: `${project.title} — ${profile.name}`, description: project.description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  const action = projectAction(project);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <div className="min-h-screen text-foreground">
      <ScrollReveal />
      <a href="#case-study" className="skip-link">Skip to content</a>
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-7">
        <Link href="/#projects" className="inline-flex items-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"><ArrowLeft aria-hidden className="size-4" />Back to projects</Link>
        <ThemeToggle />
      </header>
      <main id="case-study" tabIndex={-1} className="mx-auto max-w-5xl overflow-x-clip px-6 pt-12 pb-20 outline-none sm:pt-20">
        <p className="project-dossier-header mb-5 font-mono text-[11px] tracking-[0.2em] text-primary uppercase">Case / {String(project.id).padStart(3, '0')} <span className="mx-2 text-muted-foreground">/</span>{project.category} <span className="mx-2 text-muted-foreground">/</span> {project.status}</p>
        <h1 className="max-w-4xl text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-6xl"><DeductionText annotate>{project.title}</DeductionText><span className="text-primary">.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"><EvidenceText>{project.description}</EvidenceText></p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild className="rounded-full"><a href={action.href} target="_blank" rel="noopener noreferrer">{action.label} <ArrowUpRight aria-hidden className="size-4" /></a></Button>
          {project.repoUrl && project.repoUrl !== action.href && <Button asChild variant="outline" className="rounded-full"><a href={project.repoUrl} target="_blank" rel="noopener noreferrer">View repository <GitFork aria-hidden className="size-4" /></a></Button>}
          {project.docsUrl && <Button asChild variant="outline" className="rounded-full"><a href={project.docsUrl} target="_blank" rel="noopener noreferrer">Documentation <ArrowUpRight aria-hidden className="size-4" /></a></Button>}
          {project.demoAccess && <Button asChild variant="outline" className="rounded-full"><a href="#demo-access">Try the dashboards <ArrowUpRight aria-hidden className="size-4" /></a></Button>}
        </div>
        {project.img && <div className="glass-panel project-dossier-image relative mt-12 aspect-video overflow-hidden"><Image src={project.img} alt={`${project.title} website preview`} fill sizes="(min-width: 1024px) 976px, 92vw" className="object-cover" /></div>}
        {project.demoAccess && <ProjectDemoAccess access={project.demoAccess} />}
        <div className="mt-14 grid gap-10 border-t border-border/50 pt-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal from="left"><p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-primary uppercase">The overview</p><h2 className="text-2xl font-semibold tracking-tight"><DeductionText>What I built.</DeductionText></h2><p className="mt-4 text-sm leading-7 text-muted-foreground"><EvidenceText>{project.overview}</EvidenceText></p></Reveal>
          <Reveal from="right"><h2 className="mb-4 font-mono text-[10px] tracking-[0.2em] text-primary uppercase">Technology stack</h2><ul className="flex flex-wrap gap-2">{project.stack.map(tech => <li key={tech} className="rounded-sm border border-border/40 bg-surface px-3 py-2 font-mono text-[11px] text-muted-foreground"><DeductionText>{tech}</DeductionText></li>)}</ul></Reveal>
        </div>
        <div className="mt-14 grid items-start gap-5 md:grid-cols-2">
          {project.sections.map((section, index) => (
            <Reveal key={section.title} from={index % 2 ? 'right' : 'left'} delay={index % 2 ? 0.06 : 0}>
              <section className="glass-panel rounded-2xl p-6 sm:p-7" aria-labelledby={`feature-${index}`}>
                <p className="mb-5 font-mono text-[10px] text-primary">{String(index + 1).padStart(2, '0')} /</p>
                <h2 id={`feature-${index}`} className="text-lg font-semibold tracking-tight"><DeductionText effect="redact">{section.title}</DeductionText></h2>
                <ul className="mt-5 space-y-4">{section.items.map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><Check aria-hidden className="mt-1 size-3.5 shrink-0 text-primary/75" /><span><EvidenceText>{item}</EvidenceText></span></li>)}</ul>
              </section>
            </Reveal>
          ))}
        </div>
        {project.commands && <Reveal><section className="glass-panel mt-10 overflow-hidden rounded-2xl p-6 sm:p-7"><h2 className="mb-5 text-lg font-semibold">Try the package.</h2><pre className="overflow-x-auto font-mono text-xs leading-8 text-primary"><code>{project.commands.join('\n')}</code></pre></section></Reveal>}
        <Reveal><section className="mt-14 border-t border-border/50 pt-10"><h2 className="text-2xl font-semibold tracking-tight">From input to outcome.</h2><ol className="mt-7 grid gap-6 md:grid-cols-3">{project.workflow.map((step, index) => <li key={step}><span className="mb-3 block font-mono text-xs text-primary">{String(index + 1).padStart(2, '0')}</span><p className="text-sm leading-relaxed text-muted-foreground">{step}</p></li>)}</ol><p className="mt-8 rounded-xl border border-border/30 bg-surface p-5 text-xs leading-relaxed text-muted-foreground">{project.note}</p></section></Reveal>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-border/50 pt-8">
          <Link href="/projects" className="rounded-sm text-sm text-muted-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">All projects</Link>
          <Link href={`/projects/${next.slug}`} prefetch={false} className="inline-flex items-center gap-2 rounded-sm text-sm text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Next: {next.title} <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </main>
    </div>
  );
}
