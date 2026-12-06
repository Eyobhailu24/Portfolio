import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/projects';
import { ThemeToggle } from '@/app/components/layout/ThemeToggle';
import { DeductionText } from '@/app/components/motion/DeductionText';
import { EvidenceText } from '@/app/components/motion/EvidenceText';
import { Reveal } from '@/app/components/motion/Reveal';
import { ScrollReveal } from '@/app/components/motion/ScrollReveal';

export const metadata = { title: 'All projects — Eyob Hailu', description: 'Web platforms, research tools, mobile applications, and developer packages by Eyob Hailu.' };

export default function ProjectIndex() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-8 sm:py-12">
      <ScrollReveal />
      <div className="mb-16 flex items-center justify-between gap-4"><Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft aria-hidden className="size-4" />Back to portfolio</Link><ThemeToggle /></div>
      <p className="project-dossier-header mb-4 font-mono text-xs tracking-widest text-primary uppercase">The project archive / Complete collection</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl"><DeductionText annotate>Projects</DeductionText><span className="text-primary">.</span></h1>
      <p className="mt-5 max-w-xl text-muted-foreground">From connected platforms to research workbenches and reusable packages. Explore the story behind each build.</p>
      <ul className="my-12 grid gap-4 sm:grid-cols-2">{projects.map(project => <Reveal as="li" key={project.slug} className="glass-panel project-index-card p-6"><p className="font-mono text-[10px] tracking-wide text-primary uppercase">{String(project.id).padStart(3, '0')} / {project.category}</p><h2 className="mt-3 text-xl font-semibold"><Link href={`/projects/${project.slug}`} prefetch={false} className="inline-flex items-center gap-2 rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"><DeductionText>{project.title}</DeductionText><ArrowUpRight aria-hidden className="size-4 shrink-0" /></Link></h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground"><EvidenceText>{project.description}</EvidenceText></p></Reveal>)}</ul>
    </main>
  );
}
