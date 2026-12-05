import Link from 'next/link';
import { projects } from '@/lib/projects';
import { projectAction } from '@/lib/project-presentation';
import { SectionHeading } from '@/app/components/motion/SectionHeading';
import { ProjectGallery } from './ProjectGallery';

export function Projects() {
  const cards = projects.map(({ id, slug, title, category, description, stack, img, status, ...links }) => ({
    id, slug, title, category, description, stack, img, status, action: projectAction(links),
  }));
  return (
    <section id="projects" className="relative px-6 py-24 md:py-32">
      <SectionHeading eyebrow="Selected & ongoing work" title="Ideas, brought to life." subtitle="Platforms, research experiments, and tools made to be useful." />
      <ProjectGallery projects={cards} />
      <p className="mx-auto mt-8 max-w-5xl text-center text-xs text-muted-foreground"><Link href="/projects" prefetch={false} className="rounded-sm underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Browse the complete project index</Link></p>
    </section>
  );
}
